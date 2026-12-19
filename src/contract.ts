// contract.ts
// Runs every step a contract.json lists in order on the same GPU volume
// const contract = await (await fetch('/models/spleen_ct/contract.json')).json()
// const volume = await runContract(device, session, contract, scan)

import { upload } from './gpu.js';
import type { HostVolume, Volume } from './volume.js';
import { orient } from './orient.js';
import { spacing } from './spacing.js';
import { scaleIntensity } from './scaleIntensity.js';
import { minMax } from './minMax.js';
import { zScore } from './zScore.js';
import { slidingWindow, type Model } from './slidingWindow.js';
import { softmax } from './softmax.js';
import { resample } from './resample.js';
import { argmax } from './argmax.js';
import { keepLargest } from './keepLargest.js';

// a step is its name plus whatever settings that step needs
export type Step = { step: string; [setting: string]: any };

export interface Contract {
  // the model file next to the contract
  model: string;
  pre: Step[];
  inference: Step;
  post: Step[];
}

// called after every step with what that step made so you can time it or save it
export type OnStep = (step: Step, volume: Volume, device: GPUDevice) => void | Promise<void>;

export async function runContract(device: GPUDevice, session: Model, contract: Contract, scan: HostVolume, onStep?: OnStep): Promise<Volume> {
  let volume = upload(device, scan);
  for (const step of [...contract.pre, contract.inference, ...contract.post]) {
    const next = await runStep(device, session, step, volume, scan);
    // the last volume is not needed anymore so give its GPU memory back
    volume.buffer.destroy();
    volume = next;
    if (onStep) await onStep(step, volume, device);
  }
  return volume;
}

async function runStep(device: GPUDevice, session: Model, s: Step, volume: Volume, scan: HostVolume): Promise<Volume> {
  switch (s.step) {
    case 'orient':
      return orient(device, volume, s.axcodes);
    case 'spacing':
      return spacing(device, volume, s.pixdim, s.mode);
    case 'scaleIntensity':
      return scaleIntensity(device, volume, { aMin: s.aMin, aMax: s.aMax, bMin: s.bMin, bMax: s.bMax, clip: s.clip });
    case 'minMax':
      return minMax(device, volume, s.min, s.max);
    case 'zScore':
      return zScore(device, volume);
    case 'slidingWindow':
      return slidingWindow(device, volume, session, s.cubeSize, s.overlap);
    case 'softmax':
      return softmax(device, volume);
    case 'resample':
      if (s.to !== 'original') throw new Error(`resample can only go back to the original scan for now not ${s.to}`);
      return resample(device, volume, scan.header, s.mode);
    case 'argmax':
      return argmax(device, volume);
    case 'keepLargest':
      return keepLargest(device, volume, s.labels);
    default:
      throw new Error(`agate does not know the step ${s.step}`);
  }
}
