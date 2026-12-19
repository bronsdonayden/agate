# get_data.py
# Downloads a Decathlon dataset and keeps 20 of its scans in data/scans/<dataset>
# python test/get_data.py spleen
# python test/get_data.py prostate
# the first 5 also get flipped and swapped copies so orient gets tested
# each prostate file holds a T2 and an ADC scan and only the T2 is kept

import shutil
import sys
import tarfile
import urllib.request
from pathlib import Path

import nibabel as nib

TASKS = {"spleen": "Task09_Spleen", "prostate": "Task05_Prostate"}

name = sys.argv[1] if len(sys.argv) > 1 else ""
if name not in TASKS:
    raise SystemExit(f"pick a dataset: {' or '.join(TASKS)}")
task = TASKS[name]
url = f"https://msd-for-monai.s3-us-west-2.amazonaws.com/{task}.tar"
data = Path(__file__).resolve().parent.parent / "data"
scans = data / "scans" / name

if scans.exists():
    print(f"data/scans/{name} already exists so delete it to start over")
    raise SystemExit

data.mkdir(exist_ok=True)
download = data / f"{task}.tar"
print("downloading", url)
urllib.request.urlretrieve(url, download, lambda blocks, size, total: print(f"\r{blocks * size * 100 // total}%", end=""))
print()

scans.mkdir(parents=True)
with tarfile.open(download) as tar:
    members = sorted((m for m in tar.getmembers() if f"/imagesTr/{name}_" in m.name), key=lambda m: m.name)[:20]
    tar.extractall(data, members, filter="data")
for member in members:
    path = data / member.name
    image = nib.load(path)
    if image.ndim == 4:
        # the last axis is the scan type and 0 is the T2
        nib.save(nib.Nifti1Image(image.dataobj[..., 0], image.affine, image.header), scans / path.name)
    else:
        shutil.move(path, scans / path.name)
shutil.rmtree(data / task)
download.unlink()

# the same voxels stored in another order with an affine that says so
OPPOSITE = {"R": "L", "L": "R", "A": "P", "P": "A", "S": "I", "I": "S"}
for path in sorted(scans.glob("*.nii.gz"))[:5]:
    image = nib.load(path)
    codes = nib.aff2axcodes(image.affine)
    copies = {"flip": "".join(OPPOSITE[c] for c in codes), "swap": codes[1] + codes[2] + codes[0]}
    start = nib.orientations.io_orientation(image.affine)
    for label, target in copies.items():
        change = nib.orientations.ornt_transform(start, nib.orientations.axcodes2ornt(target))
        nib.save(image.as_reoriented(change), path.with_name(path.name.replace(".nii.gz", f"_{label}.nii.gz")))

print(len(list(scans.glob("*.nii.gz"))), f"scans in data/scans/{name}")
