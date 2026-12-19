# export_model.py
# Downloads a MONAI Model Zoo bundle and exports its network to models/<folder>/model.onnx
# python test/export_model.py spleen_ct_segmentation spleen_ct
# the bundle lands in data/bundles and the ONNX output gets checked against PyTorch

import sys
from pathlib import Path

import numpy as np
import onnxruntime as ort
import torch
from monai.bundle import ConfigParser, download

name, folder = sys.argv[1], sys.argv[2]
root = Path(__file__).resolve().parent.parent
bundles = root / "data/bundles"
bundle = bundles / name
out = root / "models" / folder / "model.onnx"

if not bundle.exists():
    download(name=name, bundle_dir=str(bundles))

# the bundle's own config says how to build the network and where its weights are
config = ConfigParser()
config.read_config(str(next((bundle / "configs").glob("inference.*"))))
config["bundle_root"] = str(bundle)
sys.path.insert(0, str(bundle))
network = config.get_parsed_content("network_def")
loader = next(i for i, handler in enumerate(config["handlers"]) if "load_path" in handler)
weights = torch.load(config.get_parsed_content(f"handlers#{loader}#load_path"), map_location="cpu")
# some checkpoints keep the weights under a model key
network.load_state_dict(weights.get("model", weights))
network.eval()

# the cube size the bundle slides over the scan
try:
    size = list(config.get_parsed_content("inferer#roi_size"))
except Exception:
    size = [96, 96, 96]
cube = torch.randn(1, 1, *size)

out.parent.mkdir(parents=True, exist_ok=True)
torch.onnx.export(network, cube, str(out), input_names=["input"], output_names=["output"], opset_version=17, dynamo=False)

with torch.no_grad():
    expected = network(cube).numpy()
session = ort.InferenceSession(str(out), providers=["CPUExecutionProvider"])
got = session.run(None, {"input": cube.numpy()})[0]
error = np.abs(got - expected).max() / np.abs(expected).max()

megabytes = out.stat().st_size / 1e6
print(f"wrote {out} {megabytes:.0f} MB input {[1, 1, *size]} output {list(got.shape)}")
print(f"ONNX vs PyTorch relative error {error:.1e}")
if megabytes > 100:
    print("this is over GitHub's 100 MB limit so keep it out of git")
