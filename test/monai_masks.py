# monai_masks.py
# Runs the real MONAI version of the spleen contract on every scan in data/scans
# python test/monai_masks.py
# the masks land in data/monai and scans that already have a mask get skipped

import json
from pathlib import Path

import nibabel as nib
import numpy as np
import onnxruntime as ort
import torch
from monai.data import MetaTensor
from monai.inferers import SlidingWindowInferer
from monai.transforms import (
    Activationsd,
    AsDiscreted,
    Compose,
    EnsureChannelFirstd,
    Invertd,
    LoadImaged,
    Orientationd,
    ScaleIntensityRanged,
    Spacingd,
)

root = Path(__file__).resolve().parent.parent
contract_path = root / "models/spleen_ct/contract.json"
contract = json.loads(contract_path.read_text())
out = root / "data/monai"
out.mkdir(exist_ok=True)


# the MONAI transform for each agate step
def pre_step(s):
    if s["step"] == "orient":
        return Orientationd("image", axcodes=s["axcodes"])
    if s["step"] == "spacing":
        return Spacingd("image", pixdim=s["pixdim"], mode=s["mode"])
    if s["step"] == "scaleIntensity":
        return ScaleIntensityRanged("image", a_min=s["aMin"], a_max=s["aMax"], b_min=s["bMin"], b_max=s["bMax"], clip=s["clip"])
    raise ValueError(f"agate does not know the step {s['step']}")


def post_step(s, pre):
    if s["step"] == "softmax":
        return Activationsd("pred", softmax=True)
    if s["step"] == "resample" and s["to"] == "original":
        return Invertd("pred", transform=pre, orig_keys="image", nearest_interp=s["mode"] == "nearest")
    if s["step"] == "argmax":
        return AsDiscreted("pred", argmax=True)
    raise ValueError(f"agate does not know the step {s['step']}")


load = Compose([LoadImaged("image", reader="NibabelReader"), EnsureChannelFirstd("image")])
pre = Compose([pre_step(s) for s in contract["pre"]])
post = Compose([post_step(s, pre) for s in contract["post"]])

window = contract["inference"]
if window["step"] != "slidingWindow":
    raise ValueError(f"agate does not know the step {window['step']}")
inferer = SlidingWindowInferer(roi_size=window["cubeSize"], sw_batch_size=1, overlap=window["overlap"])

# the same model file the browser uses so any difference comes from the steps
session = ort.InferenceSession(str(contract_path.parent / contract["model"]), providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
print("model runs on", session.get_providers()[0])


def model(cube):
    scores = session.run(None, {session.get_inputs()[0].name: cube.detach().cpu().numpy()})[0]
    return torch.from_numpy(scores)


for scan_path in sorted((root / "data/scans").glob("*.nii.gz")):
    mask_path = out / scan_path.name.replace(".nii.gz", ".nii")
    if mask_path.exists():
        continue
    print("segmenting", scan_path.name)
    data = pre(load({"image": str(scan_path)}))
    with torch.no_grad():
        scores = inferer(data["image"][None], model)[0]
    data["pred"] = MetaTensor(np.asarray(scores), affine=data["image"].affine)
    mask = np.asarray(post(data)["pred"][0])
    nib.save(nib.Nifti1Image(mask.astype(np.float32), nib.load(scan_path).affine), mask_path)
