# agate

agate runs medical image segmentation models in the browser with WebGPU and ONNX Runtime Web. It gives you simple GPU functions for the usual preprocessing and postprocessing steps, like orient, resample, scale, sliding window and argmax, so you can line them up to match whatever pipeline your model was trained with.

There are two spleen CT examples. Try them live or run them yourself with `npm install` then `npm start` and open the same paths on http://127.0.0.1:8000

- [examples/niivue](https://bronsdonayden.github.io/agate/examples/niivue/) segments a scan with one `segment` call and draws the mask over it in NiiVue
- [examples/byhand](https://bronsdonayden.github.io/agate/examples/byhand/) calls every step by hand in order and prints the spleen volume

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

Then one call segments a scan:

```ts
import { segment, toNifti } from './src/index.js';

const mask = await segment('/models/spleen_ct/contract.json', file);
const maskFile = new File([toNifti(mask)], 'mask.nii');
```

`file` is a `.nii` or `.nii.gz` as a File or an ArrayBuffer. The contract and model load on the first call and get reused after. `model` is relative to the contract file, and a step agate doesn't know throws an error with its name.

For more control, `runContract(device, session, contract, scan)` runs a contract with your own ONNX Runtime session, and every step is exported so you can call them yourself like `examples/byhand/main.ts` does.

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

On 30 spleen CT scans (20 originals plus 10 flipped or axis swapped copies) agate matches MONAI voxel for voxel on 29. The last differs by one voxel on the edge of the spleen.

`monai_masks.py` skips scans that already have a mask, so delete `data/monai` after changing the contract. On a machine with CUDA install `onnxruntime-gpu` instead of `onnxruntime` and MONAI's side runs the model on the GPU.
