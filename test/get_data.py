# get_data.py
# Downloads the MONAI spleen scans and keeps 20 of them in data/scans
# python test/get_data.py
# the first 5 also get flipped and swapped copies so orient gets tested
# it downloads 1.5 GB once and deletes the download after

import tarfile
import urllib.request
from pathlib import Path

import nibabel as nib

URL = "https://msd-for-monai.s3-us-west-2.amazonaws.com/Task09_Spleen.tar"
data = Path(__file__).resolve().parent.parent / "data"
scans = data / "scans"

if scans.exists():
    print("data/scans already exists so delete it to start over")
    raise SystemExit

data.mkdir(exist_ok=True)
download = data / "Task09_Spleen.tar"
print("downloading", URL)
urllib.request.urlretrieve(URL, download, lambda blocks, size, total: print(f"\r{blocks * size * 100 // total}%", end=""))
print()

scans.mkdir()
with tarfile.open(download) as tar:
    members = sorted((m for m in tar.getmembers() if "/imagesTr/spleen_" in m.name), key=lambda m: m.name)[:20]
    for member in members:
        (scans / Path(member.name).name).write_bytes(tar.extractfile(member).read())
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

print(len(list(scans.glob("*.nii.gz"))), "scans in data/scans")
