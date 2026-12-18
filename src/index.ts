// index.ts
// Everything agate offers in one place
// import { segment, toNifti } from 'agate'

export { segment } from './segment.js';
export { runContract, type Contract, type Step } from './contract.js';
export { loadNifti } from './nifti.js';
export { toNifti } from './toNifti.js';
export { upload, readback } from './gpu.js';
export type { Header, Volume, HostVolume } from './volume.js';

// the steps themselves for anyone who wants to call them by hand
export { orient } from './orient.js';
export { spacing } from './spacing.js';
export { scaleIntensity } from './scaleIntensity.js';
export { slidingWindow } from './slidingWindow.js';
export { softmax } from './softmax.js';
export { resample } from './resample.js';
export { argmax } from './argmax.js';
