// gpu.ts
// Moves volumes on and off the GPU and runs the WGSL for each step
// const volume = upload(device, scan)
// const mask = await readback(device, volume)

import type { HostVolume, Volume } from './volume.js';

// every step writes a WGSL function called apply that handles one voxel
// this main runs apply once for every voxel
// it is 2D because one direction stops at 65535 groups which is too few for a CT
const MAIN = /* wgsl */ `
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
  apply(id.x + id.y * groups.x * 64u);
}
`;

export function createBuffer(device: GPUDevice, bytes: number): GPUBuffer {
  const limit = Math.min(device.limits.maxStorageBufferBindingSize, device.limits.maxBufferSize);
  if (bytes > limit) throw new Error(`volume needs ${bytes} bytes but this GPU allows ${limit}`);
  return device.createBuffer({
    size: bytes,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST,
  });
}

export function upload(device: GPUDevice, volume: HostVolume): Volume {
  const buffer = createBuffer(device, volume.data.byteLength);
  device.queue.writeBuffer(buffer, 0, volume.data);
  return { header: volume.header, buffer };
}

export async function readback(device: GPUDevice, volume: Volume): Promise<HostVolume> {
  // the CPU can only read a mappable buffer so copy into one first
  const bytes = volume.buffer.size;
  const readable = device.createBuffer({ size: bytes, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
  const encoder = device.createCommandEncoder();
  encoder.copyBufferToBuffer(volume.buffer, 0, readable, 0, bytes);
  device.queue.submit([encoder.finish()]);

  await readable.mapAsync(GPUMapMode.READ);
  const data = new Float32Array(readable.getMappedRange().slice(0));
  readable.destroy();
  return { header: volume.header, data };
}



// each WGSL compiles once per GPU device because a pipeline only works on the device that made it
// agate's engine and ONNX Runtime each have their own device so one page can need both
const compiled = new WeakMap<GPUDevice, Map<string, GPUComputePipeline>>();

// settings go to binding 0 and the buffers go to binding 1 and up in order
// pass an encoder to record into it so many kernels reach the GPU in one submit
export function runKernel(device: GPUDevice, wgsl: string, settings: ArrayBuffer, buffers: GPUBuffer[], count: number, encoder?: GPUCommandEncoder): void {
  
  const code = wgsl + MAIN;
  if (!compiled.has(device)) compiled.set(device, new Map());
  const pipelines = compiled.get(device)!;
  let pipeline = pipelines.get(code);
  if (!pipeline) {
    const shader = device.createShaderModule({ code });
    pipeline = device.createComputePipeline({ layout: 'auto', compute: { module: shader, entryPoint: 'main' } });
    pipelines.set(code, pipeline);
  }

  const settingsBuffer = device.createBuffer({
    size: Math.ceil(settings.byteLength / 16) * 16,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
  device.queue.writeBuffer(settingsBuffer, 0, settings);

  const entries = [settingsBuffer, ...buffers].map((buffer, n) => ({ binding: n, resource: { buffer } }));
  const bindGroup = device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });

  const groups = Math.ceil(count / 64);
  const groupsX = Math.min(groups, 65535);
  const groupsY = Math.ceil(groups / groupsX);

  const commands = encoder ?? device.createCommandEncoder();
  const pass = commands.beginComputePass();
  pass.setPipeline(pipeline);
  pass.setBindGroup(0, bindGroup);
  pass.dispatchWorkgroups(groupsX, groupsY);
  pass.end();
  // a borrowed encoder is submitted later so its settings buffer is left for the garbage collector
  if (!encoder) {
    device.queue.submit([commands.finish()]);
    settingsBuffer.destroy();
  }
}
