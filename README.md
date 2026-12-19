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

### Faster engine (experimental)

```ts
const mask = await segment('/models/spleen_ct/contract.json', file, { engine: 'agate' });
```

runs the model on agate's own WebGPU convolution kernels instead of ONNX Runtime. ONNX Runtime's WebGPU Conv3D does one output value per thread ([issue 34087](https://github.com/microsoft/onnxruntime/issues/34087)), while agate's runs the convolution as a tiled matrix multiply. On an RTX 2060 the spleen UNet's convolutions run about 12x faster per patch. It lives in `src/engine` and reads the graph straight out of `model.onnx` and knows Conv, ConvTranspose, BatchNormalization, PRelu, Add and Concat, so it covers MONAI's UNet but not every model.

## Where the model comes from

agate did not train the spleen model. `models/spleen_ct/model.onnx` is MONAI's pretrained [spleen_ct_segmentation](https://github.com/Project-MONAI/model-zoo/tree/dev/models/spleen_ct_segmentation) bundle from the MONAI Model Zoo, a 3D UNet that MONAI trained on the spleen CT scans of the [Medical Segmentation Decathlon](http://medicaldecathlon.com/) (Task09, CC-BY-SA 4.0). Its weights were exported to ONNX with a fixed 96x96x96 input, and `contract.json` is the bundle's `inference.json` rewritten in agate's step names.

To rebuild it from the bundle:

```
python test/export_model.py spleen_ct_segmentation spleen_ct
```

This downloads the bundle into `data/bundles`, writes `models/spleen_ct/model.onnx` and checks that ONNX Runtime gives the same output as PyTorch. The same command works for other MONAI bundles.

## Testing against MONAI

Every test script takes a model folder name from `models/`. Scans live in `data/scans/<dataset>` and masks in `data/masks/<model>`, and `test/models.json` says which dataset each model is tested on.

The test runs a model's contract through real MONAI and through agate in your browser, then checks that no voxel of any mask is more than 0.01 away from MONAI. It needs Python 3.12 and a browser with WebGPU.

```
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r test/requirements.txt

python test/get_data.py spleen          # downloads the spleen scans once and keeps 20 plus flipped and swapped copies (or prostate)
python test/monai_masks.py spleen_ct    # MONAI masks into data/masks/spleen_ct/monai
node test/agate_masks.mjs spleen_ct     # opens a browser tab and saves agate masks into data/masks/spleen_ct/agate
python test/check.py spleen_ct          # PASS or FAIL for every scan
```

Each dataset has 20 scans plus 10 flipped or axis swapped copies. Results on an RTX 2060:

| Model | Scans that match MONAI | The rest | agate engine per scan |
|---|---|---|---|
| spleen_ct (CT) | 29 of 30 | 1 voxel on the edge of the spleen | 2 s |
| prostate_mri (MRI) | 26 of 30 | 2 to 4 voxels where two labels meet | 5 s |

The leftover voxels sit right at a 50/50 call between two labels, where tiny float differences tip them either way. MONAI on CPU and MONAI on GPU disagree on spleen_19 the same way. The test scans come from the same datasets the models were trained on, which is fine here because the test checks that agate matches MONAI, not how accurate the model is.

To find the step where one scan goes wrong, run just that scan on both sides and compare what every step made:

```
python test/monai_masks.py prostate_mri prostate_18
node test/agate_masks.mjs prostate_mri agate prostate_18
python test/check_steps.py prostate_mri prostate_18
```

Run `node test/agate_masks.mjs spleen_ct agate` to make the agate masks with the faster engine instead. Both print how long each scan took.

`monai_masks.py` skips scans that already have a mask, so delete `data/masks/spleen_ct/monai` after changing the contract. To run MONAI's side on an NVIDIA GPU, swap in the GPU build of ONNX Runtime, which brings NVIDIA's CUDA and cuDNN files along with it: `python -m pip uninstall -y onnxruntime` then `python -m pip install "onnxruntime-gpu[cuda,cudnn]"`.
