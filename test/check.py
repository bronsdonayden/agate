# check.py
# Checks every agate mask of a model against the MONAI mask for the same scan
# python test/check.py spleen_ct
# python test/check.py spleen_ct monai_cpu checks MONAI on the CPU against MONAI on the GPU instead
# a voxel differs when it is more than 0.01 away from MONAI
# raw values are compared because some bundles blend labels into exact halves that rounding would split at random
# a voxel may only differ where monai_masks.py found a tie, which is where the top two classes were within 0.001
# so float noise on any machine could pick either one, and any other difference fails

import sys
from pathlib import Path

import nibabel as nib
import numpy as np

model = sys.argv[1] if len(sys.argv) > 1 else ""
other = sys.argv[2] if len(sys.argv) > 2 else "agate"
masks = Path(__file__).resolve().parent.parent / "data/masks" / model
if not model or not masks.exists():
    raise SystemExit("pick a model that has masks in data/masks")
monai_paths = sorted((masks / "monai").glob("*.nii"))
if not monai_paths:
    raise SystemExit(f"no MONAI masks in data/masks/{model}/monai so run monai_masks.py first")
failed = 0
all_voxels = 0
all_different = 0
all_not_tie = 0

for monai_path in monai_paths:
    other_path = masks / other / monai_path.name
    tie_path = masks / "ties" / (monai_path.name + ".gz")
    if not other_path.exists():
        print(f"{monai_path.name:28} FAIL no {other} mask")
        failed += 1
        continue
    monai = np.asarray(nib.load(monai_path).dataobj)
    mask = np.asarray(nib.load(other_path).dataobj)
    if monai.shape != mask.shape:
        print(f"{monai_path.name:28} FAIL shapes {monai.shape} and {mask.shape}")
        failed += 1
        continue
    if not tie_path.exists():
        print(f"{monai_path.name:28} no tie map so every difference counts, run monai_masks.py again to make one")
    tie = np.asarray(nib.load(tie_path).dataobj) > 0 if tie_path.exists() else np.zeros(monai.shape, bool)

    different = np.abs(monai - mask) > 0.01
    not_tie = different & ~tie
    verdict = "FAIL" if not_tie.any() else "ties" if different.any() else "same"
    print(f"{monai_path.name:28} {verdict}  voxels that differ {different.sum():>4}  not at a tie {not_tie.sum():>4}")
    all_voxels += monai.size
    all_different += different.sum()
    all_not_tie += not_tie.sum()
    failed += not_tie.any()
    # where the first few real differences are and how many of their 26 neighbors MONAI calls foreground
    for x, y, z in np.argwhere(not_tie)[:5]:
        around = (monai[max(x - 1, 0) : x + 2, max(y - 1, 0) : y + 2, max(z - 1, 0) : z + 2] >= 0.5).sum() - (monai[x, y, z] >= 0.5)
        print(f"    voxel {x} {y} {z} MONAI {monai[x, y, z]:.2f} {other} {mask[x, y, z]:.2f} with {around} of 26 neighbors foreground")

print(f"{all_different} of {all_voxels:,} voxels differ ({all_different / max(all_voxels, 1):.1e}) and {all_not_tie} of them are not at a tie")
print(f"{failed} failed")
raise SystemExit(1 if failed else 0)
