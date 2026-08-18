import { identity, invert, multiply, normalMatrix, perspective } from "./mat4.js";

function approx(a, b, eps = 1e-5) {
  if (a.length !== b.length) {
    throw new Error(`길이 불일치: ${a.length} vs ${b.length}`);
  }
  for (let i = 0; i < a.length; i += 1) {
    if (Math.abs(a[i] - b[i]) > eps) {
      throw new Error(`index ${i}: ${a[i]} != ${b[i]}`);
    }
  }
}

const i = identity();
const product = multiply(new Float32Array(16), i, i);
approx(product, i);

const p = perspective(new Float32Array(16), Math.PI / 3, 16 / 9, 0.1, 100);
if (p[11] !== -1) {
  throw new Error("perspective w 행이 클립 공간 규약과 다릅니다");
}

const inv = invert(new Float32Array(16), i);
approx(inv, i);

const n = normalMatrix(new Float32Array(9), i);
approx(n, new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]));

console.log("mat4 tests passed");
