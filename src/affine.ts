// affine.ts
// Small 4x4 matrix math in float64 for orient spacing and resample
// const both = multiply(left, right)
// const back = invert(affine)

export type Matrix = Float64Array;

export function get(matrix: Matrix, row: number, column: number): number {
  return matrix[row * 4 + column];
}

// one column of the top three rows like an axis direction or the origin
export function column(matrix: Matrix, n: number): number[] {
  return [get(matrix, 0, n), get(matrix, 1, n), get(matrix, 2, n)];
}

// how big a voxel is along one axis which is the length of that column
export function voxelSize(matrix: Matrix, axis: number): number {
  return Math.hypot(...column(matrix, axis));
}

export function multiply(left: Matrix, right: Matrix): Matrix {
  const result = new Float64Array(16);
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 4; column++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += left[row * 4 + k] * right[k * 4 + column];
      result[row * 4 + column] = sum;
    }
  }
  return result;
}

function cross(u: number[], v: number[]): number[] {
  return [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
}

export function dot(u: number[], v: number[]): number {
  return u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
}

// undoes an affine so world positions go back to voxel positions
export function invert(affine: Matrix): Matrix {
  const [x, y, z, move] = [0, 1, 2, 3].map((n) => column(affine, n));
  // each row is at a right angle to the other two axes and scaled so it gives 1 on its own axis
  const rows = [cross(y, z), cross(z, x), cross(x, y)];
  const scale = dot(x, rows[0]);
  const result = new Float64Array(16);
  rows.forEach((row, n) => {
    for (let k = 0; k < 3; k++) result[n * 4 + k] = row[k] / scale;
    // the translation moves back the other way
    result[n * 4 + 3] = -dot(row, move) / scale;
  });
  result[15] = 1;
  return result;
}
