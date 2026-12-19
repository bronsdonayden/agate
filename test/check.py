# check.py
# Checks every agate mask of a model against the MONAI mask for the same scan
# python test/check.py spleen_ct
# a scan passes when no voxel is more than 0.01 away from MONAI
# raw values are compared because some bundles blend labels into exact halves that rounding would split at random

import sys
from pathlib import Path

import nibabel as nib
import numpy as np

model = sys.argv[1] if len(sys.argv) > 1 else ""
masks = Path(__file__).resolve().parent.parent / "data/masks" / model
if not model or not masks.exists():
    raise SystemExit("pick a model that has masks in data/masks")
monai_paths = sorted((masks / "monai").glob("*.nii"))
if not monai_paths:
    raise SystemExit(f"no MONAI masks in data/masks/{model}/monai so run monai_masks.py first")
failed = 0

for monai_path in monai_paths:
    agate_path = masks / "agate" / monai_path.name
    if not agate_path.exists():
        print(f"{monai_path.name:28} FAIL no agate mask")
        failed += 1
        continue
    monai = np.asarray(nib.load(monai_path).dataobj)
    agate = np.asarray(nib.load(agate_path).dataobj)
    if monai.shape != agate.shape:
        print(f"{monai_path.name:28} FAIL shapes {monai.shape} and {agate.shape}")
        failed += 1
        continue
    # dice over everything that is not background
    # rounded to 3 decimals first so an exact half like 0.4999999 and 0.5000001 counts the same on both sides
    monai_foreground = monai.round(3) >= 0.5
    agate_foreground = agate.round(3) >= 0.5
    dice = 2 * (monai_foreground & agate_foreground).sum() / max(monai_foreground.sum() + agate_foreground.sum(), 1)
    different = np.abs(monai - agate) > 0.01
    print(f"{monai_path.name:28} {'FAIL' if different.any() else 'PASS'} dice {dice:.6f} voxels that differ {different.sum()}")
    failed += different.any()
    # where the first few differences are and how many of their 26 neighbors MONAI calls foreground
    for x, y, z in np.argwhere(different)[:5]:
        around = (monai[max(x - 1, 0) : x + 2, max(y - 1, 0) : y + 2, max(z - 1, 0) : z + 2] >= 0.5).sum() - (monai[x, y, z] >= 0.5)
        print(f"    voxel {x} {y} {z} MONAI {monai[x, y, z]:.2f} agate {agate[x, y, z]:.2f} with {around} of 26 neighbors foreground")

print(f"{failed} failed")
raise SystemExit(1 if failed else 0)
