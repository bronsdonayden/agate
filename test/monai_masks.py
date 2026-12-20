# monai_masks.py
# Runs the real MONAI version of a model's contract on every scan that model is tested on
# python test/monai_masks.py spleen_ct
# python test/monai_masks.py spleen_ct spleen_18 runs only that scan and saves what every step made in data/steps
# python test/monai_masks.py spleen_ct cpu runs the model on the CPU into data/masks/<model>/monai_cpu to see how much MONAI disagrees with itself
# test/models.json says which scans each model uses
# the masks land in data/masks/<model>/monai and scans that already have a mask get skipped
# it also saves a tie map in data/masks/<model>/ties of the voxels where the top two classes were nearly equal

import json
import sys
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
    KeepLargestConnectedComponentd,
    LoadImaged,
    NormalizeIntensityd,
    Orientationd,
    ScaleIntensityd,
    ScaleIntensityRanged,
    Spacingd,
)

root = Path(__file__).resolve().parent.parent
models = json.loads((root / "test/models.json").read_text())
model_name = sys.argv[1] if len(sys.argv) > 1 else ""
if model_name not in models:
    raise SystemExit(f"pick a model: {' or '.join(models)}")
contract_path = root / "models" / model_name / "contract.json"
contract = json.loads(contract_path.read_text())
scans = root / "data/scans" / models[model_name]
cpu = len(sys.argv) > 2 and sys.argv[2] == "cpu"
only = sys.argv[2] if len(sys.argv) > 2 and not cpu else None
out = root / "data/masks" / model_name / ("monai_cpu" if cpu else "monai")
out.mkdir(parents=True, exist_ok=True)
ties = root / "data/masks" / model_name / "ties"
ties.mkdir(parents=True, exist_ok=True)
# two classes closer than this are a tie and float noise on any machine can pick either one
TIE = 1e-3
steps = root / "data/steps" / model_name / "monai" / str(only)


# the MONAI transform for each agate step
def pre_step(s):
    if s["step"] == "orient":
        return Orientationd("image", axcodes=s["axcodes"])
    if s["step"] == "spacing":
        return Spacingd("image", pixdim=s["pixdim"], mode=s["mode"])
    if s["step"] == "scaleIntensity":
        return ScaleIntensityRanged("image", a_min=s["aMin"], a_max=s["aMax"], b_min=s["bMin"], b_max=s["bMax"], clip=s["clip"])
    if s["step"] == "minMax":
        return ScaleIntensityd("image", minv=s["min"], maxv=s["max"])
    if s["step"] == "zScore":
        return NormalizeIntensityd("image")
    raise ValueError(f"agate does not know the step {s['step']}")


def post_step(s, pre):
    if s["step"] == "softmax":
        return Activationsd("pred", softmax=True)
    if s["step"] == "resample" and s["to"] == "original":
        return Invertd("pred", transform=pre, orig_keys="image", nearest_interp=s["mode"] == "nearest")
    if s["step"] == "argmax":
        return AsDiscreted("pred", argmax=True)
    if s["step"] == "keepLargest":
        return KeepLargestConnectedComponentd("pred", applied_labels=s["labels"])
    raise ValueError(f"agate does not know the step {s['step']}")


load = Compose([LoadImaged("image", reader="NibabelReader"), EnsureChannelFirstd("image")])
pre = Compose([pre_step(s) for s in contract["pre"]])
post = Compose([post_step(s, pre) for s in contract["post"]])

window = contract["inference"]
if window["step"] != "slidingWindow":
    raise ValueError(f"agate does not know the step {window['step']}")
inferer = SlidingWindowInferer(roi_size=window["cubeSize"], sw_batch_size=1, overlap=window["overlap"])

# the GPU build of onnxruntime needs NVIDIA's CUDA and cuDNN files loaded before the model
if "CUDAExecutionProvider" in ort.get_available_providers() and not cpu:
    ort.preload_dlls(directory="")

# the same model file the browser uses so any difference comes from the steps
providers = ["CPUExecutionProvider"] if cpu else ["CUDAExecutionProvider", "CPUExecutionProvider"]
session = ort.InferenceSession(str(contract_path.parent / contract["model"]), providers=providers)
print("model runs on", session.get_providers()[0])


def model(cube):
    scores = session.run(None, {session.get_inputs()[0].name: cube.detach().cpu().numpy()})[0]
    return torch.from_numpy(scores)


# saves what a step made when one scan was picked so check_steps.py can compare it
def save_step(number, name, volume):
    if not only:
        return
    # MONAI keeps channels first and NIfTI keeps them last
    array = np.moveaxis(np.asarray(volume, np.float32), 0, -1)
    if array.shape[-1] == 1:
        array = array[..., 0]
    steps.mkdir(parents=True, exist_ok=True)
    nib.save(nib.Nifti1Image(array, np.asarray(volume.affine)), steps / f"{number}_{name}.nii")
    print("saved step", f"{number}_{name}.nii")


for scan_path in sorted(scans.glob("*.nii.gz")):
    mask_path = out / scan_path.name.replace(".nii.gz", ".nii")
    tie_path = ties / scan_path.name
    if only and scan_path.name != f"{only}.nii.gz":
        continue
    if not only and mask_path.exists() and (cpu or tie_path.exists()):
        continue
    print("segmenting", scan_path.name)

    # one transform at a time so every step can be saved
    data = load({"image": str(scan_path)})
    number = 0
    for transform, step in zip(pre.transforms, contract["pre"]):
        data = transform(data)
        number += 1
        save_step(number, step["step"], data["image"])

    with torch.no_grad():
        scores = inferer(data["image"][None], model)[0]
    data["pred"] = MetaTensor(np.asarray(scores), affine=data["image"].affine)
    number += 1
    save_step(number, window["step"], data["pred"])

    tie = None
    for transform, step in zip(post.transforms, contract["post"]):
        if step["step"] == "argmax":
            # the gap between the best and second best class at every voxel
            top = torch.topk(torch.as_tensor(np.asarray(data["pred"])), 2, dim=0).values
            tie = {"image": data["image"], "pred": MetaTensor((top[0] - top[1] < TIE)[None].float(), affine=data["pred"].affine)}
        elif tie and step["step"] == "resample":
            # the ties go back to the scan's grid the same way the labels do so a voxel blended from a tie counts as one
            tie = transform(tie)
        data = transform(data)
        number += 1
        save_step(number, step["step"], data["pred"])

    affine = nib.load(scan_path).affine
    mask = np.asarray(data["pred"][0])
    nib.save(nib.Nifti1Image(mask.astype(np.float32), affine), mask_path)
    if tie and not cpu:
        nib.save(nib.Nifti1Image((np.asarray(tie["pred"][0]) > 1e-6).astype(np.uint8), affine), tie_path)
