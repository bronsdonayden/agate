# check_steps.py
# Compares what every step made in MONAI and in agate for one scan to find the step where they split
# python test/check_steps.py spleen_ct spleen_18
# make the steps first with monai_masks.py and agate_masks.mjs given the same scan name

import sys
from pathlib import Path

import nibabel as nib
import numpy as np

model, scan = sys.argv[1], sys.argv[2]
steps = Path(__file__).resolve().parent.parent / "data/steps" / model

for monai_path in sorted((steps / "monai" / scan).glob("*.nii"), key=lambda p: int(p.name.split("_")[0])):
    agate_path = steps / "agate" / scan / monai_path.name
    if not agate_path.exists():
        print(f"{monai_path.name:24} no agate file")
        continue
    monai = nib.load(monai_path)
    agate = nib.load(agate_path)
    if monai.shape != agate.shape:
        print(f"{monai_path.name:24} shapes differ {monai.shape} and {agate.shape}")
        continue
    a = np.asarray(monai.dataobj, np.float64)
    b = np.asarray(agate.dataobj, np.float64)
    gap = np.abs(a - b)
    affine = np.abs(monai.affine - agate.affine).max()
    print(f"{monai_path.name:24} largest difference {gap.max():.2e}  voxels off by more than 0.01 {(gap > 0.01).sum():>8}  affine difference {affine:.1e}")
