import { lookAt, perspective } from "../math/mat4.js";

export function createCamera() {
  const view = new Float32Array(16);
  const projection = new Float32Array(16);
  const eye = new Float32Array([2.4, 1.6, 2.8]);
  const center = new Float32Array([0, 0, 0]);
  const up = new Float32Array([0, 1, 0]);

  return {
    eye,
    view,
    projection,
    update(aspect) {
      lookAt(view, eye, center, up);
      perspective(projection, Math.PI / 4, aspect, 0.1, 100);
    },
  };
}
