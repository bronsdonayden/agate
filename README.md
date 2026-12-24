# agate

![agate segmenting a spleen CT, then the segmented spleen in 3D](assets/teaser.gif)

**[Try the live demo](https://bronsdonayden.github.io/agate/examples/niivue/)** in a browser with WebGPU, like a recent Chrome or Edge. The write up with figures and results is at [aydenbronsdon.com/agate.html](https://aydenbronsdon.com/agate.html).

agate runs medical image segmentation models in the browser with WebGPU and ONNX Runtime Web. It gives you simple GPU functions for the usual preprocessing and postprocessing steps, like orient, resample, scale, sliding window and argmax, so you can line them up to match whatever pipeline your model was trained with.

## Quick start

```
npm install @bronsdonayden/agate
```

It needs a browser with WebGPU, such as a recent Chrome or Edge. Models and contracts aren't part of the package. Copy a model folder from `models/` here (spleen CT or prostate MRI) next to your page, or host your own `model.onnx` and `contract.json` side by side.

Segment a scan and save the mask:

```ts
import { segment, toNifti } from '@bronsdonayden/agate';

// file is a .nii or .nii.gz, as a File from an <input type="file"> or an ArrayBuffer
const mask = await segment('/models/spleen_ct/contract.json', file);
const maskFile = new File([toNifti(mask)], 'mask.nii');
```

Or draw it over the scan in [NiiVue](https://github.com/niivue/niivue):

```ts
import NiiVue from '@niivue/niivue';
import { segment, toNifti } from '@bronsdonayden/agate';

const viewer = new NiiVue();
await viewer.attachToCanvas(document.querySelector('canvas')!);

const mask = await segment('/models/spleen_ct/contract.json', file);
const maskFile = new File([toNifti(mask)], 'mask.nii');
await viewer.loadVolumes([
  { url: file, name: file.name },
  { url: maskFile, name: maskFile.name, colormap: 'red', opacity: 0.5 },
]);
```

Add `{ engine: 'agate' }` as the third argument to `segment` to run the model on agate's faster engine (see below).

## Examples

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
import { segment, toNifti } from '@bronsdonayden/agate';

const mask = await segment('/models/spleen_ct/contract.json', file);
const maskFile = new File([toNifti(mask)], 'mask.nii');
```

`file` is a `.nii` or `.nii.gz` as a File or an ArrayBuffer. The contract and model load on the first call and get reused after. `model` is relative to the contract file, and a step agate doesn't know throws an error with its name.

For more control, `runContract(device, session, contract, scan)` runs a contract with your own ONNX Runtime session, and every step is exported so you can call them yourself like `examples/byhand/main.ts` does.

### Faster engine (experimental)

```ts
const mask = await segment('/models/spleen_ct/contract.json', file, { engine: 'agate' });
```

runs the model on agate's own WebGPU convolution kernels instead of ONNX Runtime. ONNX Runtime's WebGPU Conv3D does one output value per thread ([issue 34087](https://github.com/microsoft/onnxruntime/issues/34087)), while agate's runs the convolution as a tiled matrix multiply. On an RTX 2060 a whole scan, from reading the file to the finished mask, takes 1.3 s instead of 13.7 s for spleen CT and 3.0 s instead of 39.5 s for prostate MRI (see the table below). It lives in `src/engine` and reads the graph straight out of `model.onnx` and knows Conv, ConvTranspose, BatchNormalization, PRelu, Add and Concat, so it covers MONAI's UNet but not every model.

## Where the model comes from

agate did not train the spleen model. `models/spleen_ct/model.onnx` is MONAI's pretrained [spleen_ct_segmentation](https://github.com/Project-MONAI/model-zoo/tree/dev/models/spleen_ct_segmentation) bundle from the MONAI Model Zoo, a 3D UNet that MONAI trained on the spleen CT scans of the [Medical Segmentation Decathlon](http://medicaldecathlon.com/) (Task09, CC-BY-SA 4.0). Its weights were exported to ONNX with a fixed 96x96x96 input, and `contract.json` is the bundle's `inference.json` rewritten in agate's step names.

To rebuild it from the bundle:

```
python test/export_model.py spleen_ct_segmentation spleen_ct
```

This downloads the bundle into `data/bundles`, writes `models/spleen_ct/model.onnx` and checks that ONNX Runtime gives the same output as PyTorch. The same command works for other MONAI bundles.

## Testing against MONAI

Every test script takes a model folder name from `models/`. Scans live in `data/scans/<dataset>` and masks in `data/masks/<model>`, and `test/models.json` says which dataset each model is tested on.

The test runs a model's contract through real MONAI and through agate in your browser, then compares every voxel of every mask. It needs Python 3.12 and a browser with WebGPU.

Exact matching isn't a fair target, because the same model on two kinds of hardware adds floats in a different order. Where the model's top two classes are nearly tied, that alone can flip a voxel, and MONAI on CPU and MONAI on GPU disagree with each other that way too. So `monai_masks.py` also saves a tie map of the voxels where MONAI's top two classes were within 0.001 of each other, and `check.py` allows a voxel to differ only there. A voxel more than 0.01 away from MONAI anywhere else fails the test.

```
py -3.12 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r test/requirements.txt

python test/get_data.py spleen          # downloads the spleen scans once and keeps 20 plus flipped and swapped copies (or prostate)
python test/monai_masks.py spleen_ct      # MONAI masks and tie maps into data/masks/spleen_ct
node test/agate_masks.mjs spleen_ct       # opens a browser tab and saves agate masks into data/masks/spleen_ct/agate
python test/check.py spleen_ct            # same, ties or FAIL for every scan
python test/monai_masks.py spleen_ct cpu  # optional: MONAI on the CPU to see how much MONAI disagrees with itself
python test/check.py spleen_ct monai_cpu  # checks MONAI on the CPU against MONAI on the GPU
```

Each dataset has 20 scans plus 10 flipped or axis swapped copies. Results on an RTX 2060, every mask compared with MONAI on the GPU:

| Model | Run | Voxels that differ from MONAI | Not at a tie | Time per scan |
|---|---|---|---|---|
| spleen_ct (CT) | agate engine | 1 of 696,778,752 | 0 | 1.30 s |
| | ONNX Runtime WebGPU | 0 | 0 | 13.70 s |
| | MONAI on the CPU | 1 | 0 | |
| prostate_mri (MRI) | agate engine | 10 of 57,688,064 | 0 | 2.95 s |
| | ONNX Runtime WebGPU | 10 | 0 | 39.46 s |
| | MONAI on the CPU | 0 | 0 | |

Every scan passes, and every voxel that differs sits at a tie. agate's engine disagrees with MONAI about as much as MONAI disagrees with itself when it moves from GPU to CPU. On prostate, ONNX Runtime and the agate engine differ on the same 10 voxels, so those come from agate's steps around the model, not from the engine. The times cover the whole scan from reading the file to the finished mask and leave out the first scan, which also loads the model.

The test scans come from the same datasets the models were trained on, which is fine here because the test checks that agate matches MONAI, not how accurate the model is.

To find the step where one scan goes wrong, run just that scan on both sides and compare what every step made:

```
python test/monai_masks.py prostate_mri prostate_18
node test/agate_masks.mjs prostate_mri agate prostate_18
python test/check_steps.py prostate_mri prostate_18
```

Run `node test/agate_masks.mjs spleen_ct agate` to make the agate masks with the faster engine instead. Both print how long each scan took.

`monai_masks.py` skips scans that already have a mask and a tie map, so delete `data/masks/spleen_ct/monai` after changing the contract. To run MONAI's side on an NVIDIA GPU, swap in the GPU build of ONNX Runtime, which brings NVIDIA's CUDA and cuDNN files along with it: `python -m pip uninstall -y onnxruntime` then `python -m pip install "onnxruntime-gpu[cuda,cudnn]"`.

## What's next

- [nnU-Net](https://github.com/MIC-DKFZ/nnUNet) and [TotalSegmentator](https://github.com/wasserth/TotalSegmentator) models, read from their own plans files and checked voxel by voxel against the originals the same way as MONAI
- InstanceNormalization and LeakyRelu in the faster engine, which nnU-Net needs
- Numbers from GPUs other than one RTX 2060

If agate doesn't run your model or gets a different answer than MONAI, open an issue with the model and the step where it goes wrong.

## Acknowledgements

- **Models:** MONAI Model Zoo [spleen_ct_segmentation](https://github.com/Project-MONAI/model-zoo/tree/dev/models/spleen_ct_segmentation) and [prostate_mri_anatomy](https://github.com/Project-MONAI/model-zoo/tree/dev/models/prostate_mri_anatomy) (Apache-2.0). agate did not train either one, and each `contract.json` is that bundle's `inference.json` rewritten in agate's step names.
- **Data:** [Medical Segmentation Decathlon](http://medicaldecathlon.com/) (Antonelli et al., Nature Communications 2022), CC-BY-SA 4.0. The test scans come from Task09 Spleen and Task05 Prostate, and `examples/niivue/spleen_3.nii.gz` is one of the spleen scans, unchanged.
- **MONAI:** agate's steps are written from scratch to reproduce what MONAI's transforms do (Apache-2.0), and the tests compare against MONAI itself.
- **Libraries:** [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT), [NiiVue](https://github.com/niivue/niivue) (BSD-2-Clause), [nifti-reader-js](https://github.com/rii-mango/NIFTI-Reader-JS) (MIT), [esbuild](https://esbuild.github.io/) (MIT) and TypeScript (Apache-2.0). The `bundle.js` files in `examples/` include ONNX Runtime Web, NiiVue and nifti-reader-js code built with esbuild.
- **AI assistance:** much of the engine's code was written with Claude (Anthropic) under my direction, and AI assistance was also used on the rest of the library to a lesser extent. The teaser GIF was rendered from agate's real output by a Python script Claude wrote.
- **3D convolution:** [A General Overview of 3D Convolution](https://sarosijbose.github.io/files/talks/A%20General%20Overview%20of%203D%20Convolution%20.pdf) by Sarosij Bose helped me understand the engine's convolutions. 
