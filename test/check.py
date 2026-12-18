# check.py
# Checks every agate mask against the MONAI mask for the same scan
# python test/check.py
# a scan passes only when every voxel matches

from pathlib import Path

import nibabel as nib
import numpy as np

data = Path(__file__).resolve().parent.parent / "data"
failed = 0

for monai_path in sorted((data / "monai").glob("*.nii")):
    agate_path = data / "agate" / monai_path.name
    if not agate_path.exists():
        print(f"{monai_path.name:28} FAIL no agate mask")
        failed += 1
        continue
    monai = np.asarray(nib.load(monai_path).dataobj).round()
    agate = np.asarray(nib.load(agate_path).dataobj).round()
    if monai.shape != agate.shape:
        print(f"{monai_path.name:28} FAIL shapes {monai.shape} and {agate.shape}")
        failed += 1
        continue
    # dice over everything that is not background
    both = ((monai > 0) & (agate > 0)).sum()
    dice = 2 * both / max((monai > 0).sum() + (agate > 0).sum(), 1)
    differ = (monai != agate).sum()
    print(f"{monai_path.name:28} {'PASS' if differ == 0 else 'FAIL'} dice {dice:.6f} voxels that differ {differ}")
    failed += differ > 0
    # where the first few differences are and how many of their 26 neighbors MONAI calls foreground
    for x, y, z in np.argwhere(monai != agate)[:5]:
        around = (monai[max(x - 1, 0) : x + 2, max(y - 1, 0) : y + 2, max(z - 1, 0) : z + 2] > 0).sum() - (monai[x, y, z] > 0)
        print(f"    voxel {x} {y} {z} MONAI {monai[x, y, z]:.0f} agate {agate[x, y, z]:.0f} with {around} of 26 neighbors foreground")

print(f"{failed} failed")
raise SystemExit(1 if failed else 0)
