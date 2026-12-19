// onnxModel.ts
// Reads the steps and weights out of a model.onnx file so agate can run the model on its own kernels
// const model = readOnnx(new Uint8Array(await (await fetch('model.onnx')).arrayBuffer()))
// only the parts of the ONNX format a plain convolutional network needs
//
// an ONNX file is protobuf which stores a list of numbered fields instead of named ones
// each field is either a number or a run of bytes that can hold another list of fields
// the ONNX spec says which number means what and the tables below give those numbers names

// fields of the whole model
const MODEL = { graph: 7 };
// fields of the graph which is the model's steps and weights
const GRAPH = { node: 1, weight: 5, input: 11, output: 12 };
// fields of one step like a Conv or an Add
const NODE = { input: 1, output: 2, op: 4, setting: 5 };
// fields of one setting like strides or pads
const SETTING = { name: 1, float: 2, int: 3, floats: 7, ints: 8 };
// fields of one weight array
const WEIGHT = { dims: 1, type: 2, floats: 4, name: 8, bytes: 9 };
// the type code ONNX uses for float32
const FLOAT32 = 1;

export interface OnnxNode {
  op: string;
  inputs: string[];
  outputs: string[];
  settings: Map<string, number | number[]>;
}

export interface OnnxModel {
  // the steps in an order where every step's inputs already exist
  nodes: OnnxNode[];
  // every weight array by name with its shape
  weights: Map<string, { dims: number[]; data: Float32Array<ArrayBuffer> }>;
  inputs: string[];
  outputs: string[];
}

const text = new TextDecoder();
const readText = (value: number | Uint8Array) => text.decode(value as Uint8Array);

// walks one protobuf message and hands each field number and value to visit
function eachField(bytes: Uint8Array, visit: (field: number, value: number | Uint8Array) => void) {
  let at = 0;
  // protobuf writes whole numbers seven bits per byte and the top bit says another byte follows
  function readNumber(): number {
    let value = 0;
    let scale = 1;
    while (true) {
      const byte = bytes[at++];
      value += (byte & 127) * scale;
      if (byte < 128) return value;
      scale *= 128;
    }
  }
  while (at < bytes.length) {
    // each field starts with its number times 8 plus a code for what kind of value follows
    const key = readNumber();
    const field = Math.floor(key / 8);
    const kind = key % 8;
    if (kind === 0) {
      visit(field, readNumber());
    } else if (kind === 2) {
      const length = readNumber();
      visit(field, bytes.subarray(at, at + length));
      at += length;
    } else if (kind === 5) {
      visit(field, new DataView(bytes.buffer, bytes.byteOffset + at, 4).getFloat32(0, true));
      at += 4;
    } else if (kind === 1) {
      at += 8;
    } else {
      throw new Error(`onnx file has a protobuf value kind agate does not read ${kind}`);
    }
  }
}

// a list of numbers is written one field at a time or packed together in one run of bytes
function addNumbers(list: number[], value: number | Uint8Array) {
  if (typeof value === 'number') {
    list.push(value);
    return;
  }
  let at = 0;
  while (at < value.length) {
    let number = 0;
    let scale = 1;
    while (value[at] >= 128) {
      number += (value[at++] & 127) * scale;
      scale *= 128;
    }
    list.push(number + value[at++] * scale);
  }
}

function readWeight(bytes: Uint8Array) {
  const dims: number[] = [];
  let name = '';
  let type = 0;
  let data = new Float32Array(0);
  eachField(bytes, (field, value) => {
    if (field === WEIGHT.dims) addNumbers(dims, value);
    else if (field === WEIGHT.type) type = value as number;
    else if (field === WEIGHT.name) name = readText(value);
    // copy the bytes so the floats start on a 4 byte boundary
    else if (field === WEIGHT.bytes || field === WEIGHT.floats) data = new Float32Array((value as Uint8Array).slice().buffer);
  });
  if (type !== FLOAT32) throw new Error(`weight ${name} is not float32 and agate only reads float32 weights`);
  return { name, dims, data };
}

function readSetting(bytes: Uint8Array): [string, number | number[]] {
  let name = '';
  let single: number | undefined;
  const list: number[] = [];
  eachField(bytes, (field, value) => {
    if (field === SETTING.name) name = readText(value);
    else if (field === SETTING.float || field === SETTING.int) single = value as number;
    else if (field === SETTING.floats || field === SETTING.ints) addNumbers(list, value);
  });
  return [name, single ?? list];
}

function readNode(bytes: Uint8Array): OnnxNode {
  const node: OnnxNode = { op: '', inputs: [], outputs: [], settings: new Map() };
  eachField(bytes, (field, value) => {
    if (field === NODE.input) node.inputs.push(readText(value));
    else if (field === NODE.output) node.outputs.push(readText(value));
    else if (field === NODE.op) node.op = readText(value);
    else if (field === NODE.setting) node.settings.set(...readSetting(value as Uint8Array));
  });
  return node;
}

// a graph input or output only needs its name which is its first field
function readName(bytes: Uint8Array): string {
  let name = '';
  eachField(bytes, (field, value) => {
    if (field === 1) name = readText(value);
  });
  return name;
}

export function readOnnx(bytes: Uint8Array): OnnxModel {
  const model: OnnxModel = { nodes: [], weights: new Map(), inputs: [], outputs: [] };
  eachField(bytes, (field, value) => {
    if (field !== MODEL.graph) return;
    eachField(value as Uint8Array, (graphField, item) => {
      const part = item as Uint8Array;
      if (graphField === GRAPH.node) model.nodes.push(readNode(part));
      else if (graphField === GRAPH.weight) {
        const { name, dims, data } = readWeight(part);
        model.weights.set(name, { dims, data });
      } else if (graphField === GRAPH.input) model.inputs.push(readName(part));
      else if (graphField === GRAPH.output) model.outputs.push(readName(part));
    });
  });
  // ONNX also lists weights as inputs so keep only the real ones
  model.inputs = model.inputs.filter((name) => !model.weights.has(name));
  return model;
}
