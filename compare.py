# compare.py
# Runs the real MONAI spleen pipeline on a scan and checks it against the mask agate made
# python compare.py spleen_1.nii.gz mask.nii
# needs Python 3.12 and pip install monai nibabel onnxruntime torch==2.8.0
# newer torch breaks MONAI
# use onnxruntime-gpu instead on a machine with CUDA to run the model on the GPU
# it also saves monai_mask.nii so you can test this script on itself and expect dice 1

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
    LoadImaged,
    Orientationd,
    ScaleIntensityRanged,
    Spacingd,
)

scan_path = sys.argv[1]
agate_path = sys.argv[2]
model_path = Path(__file__).parent / "models/spleen_ct/model.onnx"

# the same steps main.ts calls in the same order
load = Compose([LoadImaged("image", reader="NibabelReader"), EnsureChannelFirstd("image")])
pre = Compose([
    Orientationd("image", axcodes="RAS"),
    Spacingd("image", pixdim=[1.5, 1.5, 2.0], mode="bilinear"),
    ScaleIntensityRanged("image", a_min=-57, a_max=164, b_min=0, b_max=1, clip=True),
])
post = Compose([
    Activationsd("pred", softmax=True),
    Invertd("pred", transform=pre, orig_keys="image", nearest_interp=False),
    AsDiscreted("pred", argmax=True),
])

# the same model file the browser uses so any difference comes from the steps
session = ort.InferenceSession(str(model_path), providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
print("model runs on", session.get_providers()[0])


def model(cube):
    scores = session.run(None, {session.get_inputs()[0].name: cube.detach().cpu().numpy()})[0]
    return torch.from_numpy(scores)


data = pre(load({"image": scan_path}))
with torch.no_grad():
    scores = SlidingWindowInferer(roi_size=[96, 96, 96], sw_batch_size=1, overlap=0.5)(data["image"][None], model)[0]
data["pred"] = MetaTensor(np.asarray(scores), affine=data["image"].affine)
monai_mask = np.asarray(post(data)["pred"][0])

nib.save(nib.Nifti1Image(monai_mask.astype(np.float32), nib.load(scan_path).affine), "monai_mask.nii")
agate_mask = nib.load(agate_path).get_fdata()

monai_spleen = monai_mask == 1
agate_spleen = np.round(agate_mask) == 1
dice = 2 * (monai_spleen & agate_spleen).sum() / (monai_spleen.sum() + agate_spleen.sum())
print("dice", dice)
print("voxels that differ", (monai_spleen != agate_spleen).sum(), "of", monai_spleen.size)
