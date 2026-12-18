As of right now this is a super early version. You can hand agate a contract.json that describes the pipeline, and it calls the steps for you. This is the one for the spleen model in `models/spleen_ct/contract.json`:

```json
{
  "model": "model.onnx",
  "pre": [
    { "step": "orient", "axcodes": "RAS" },
    { "step": "spacing", "pixdim": [1.5, 1.5, 2.0], "mode": "bilinear" },
    { "step": "scaleIntensity", "aMin": -57, "aMax": 164, "bMin": 0, "bMax": 1, "clip": true }
  ],
  "inference": { "step": "slidingWindow", "cubeSize": [96, 96, 96], "overlap": 0.5 },
  "post": [
    { "step": "softmax" },
    { "step": "resample", "to": "original", "mode": "bilinear" },
    { "step": "argmax" }
  ]
}
```

Then `const volume = await runContract(device, session, contract, scan)` runs every step on the GPU. `model` is relative to the contract file, and a step agate doesn't know throws an error with its name. You can also call the functions yourself in the same order like `examples/niivue/main.ts` does.

## Testing against MONAI

The test runs the spleen contract through real MONAI and through agate in your browser, then checks that every voxel of every mask matches. It needs Python 3.12 and a browser with WebGPU.

```
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r test/requirements.txt

python test/get_data.py      # downloads the spleen scans once and keeps 20 plus flipped and swapped copies
python test/monai_masks.py   # MONAI masks into data/monai
node test/agate_masks.mjs    # opens a browser tab and saves agate masks into data/agate
python test/check.py         # PASS or FAIL for every scan
```

`monai_masks.py` skips scans that already have a mask, so delete `data/monai` after changing the contract. On a machine with CUDA install `onnxruntime-gpu` instead of `onnxruntime` and MONAI's side runs the model on the GPU.
