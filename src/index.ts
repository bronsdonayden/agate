// index.ts
// Everything agate offers in one place
// import { segment, toNifti } from 'agate'

export { segment, type Options } from './segment.js';
export { createEngine, requestDevice } from './engine/engine.js';
export { runContract, type Contract, type Step, type OnStep } from './contract.js';
export { loadNifti } from './nifti.js';
export { toNifti } from './toNifti.js';
export { upload, readback } from './gpu.js';
export type { Header, Volume, HostVolume } from './volume.js';

// the steps themselves for anyone who wants to call them by hand
export { orient } from './orient.js';
export { spacing } from './spacing.js';
export { scaleIntensity } from './scaleIntensity.js';
export { minMax } from './minMax.js';
export { zScore } from './zScore.js';
export { slidingWindow, type Model } from './slidingWindow.js';
export { softmax } from './softmax.js';
export { resample } from './resample.js';
export { argmax } from './argmax.js';
export { keepLargest } from './keepLargest.js';
