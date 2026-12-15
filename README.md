As of right now this is a super early version. Eventually I want you to be able to hand agate a contract.json that describes the pipeline, and it calls the steps for you. Something like this:

```json
{
  "model": "models/spleen_ct/model.onnx",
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

For now you call the functions yourself in that same order. See `examples/niivue/main.ts`.