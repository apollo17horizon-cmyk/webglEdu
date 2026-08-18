import { createIndexedGeometry } from "../core/geometry.js";
import { identity, rotateY } from "../math/mat4.js";

function cubeMesh() {
  const faces = [
    { n: [0, 0, 1], corners: [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]] },
    { n: [0, 0, -1], corners: [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]] },
    { n: [0, 1, 0], corners: [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]] },
    { n: [0, -1, 0], corners: [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]] },
    { n: [1, 0, 0], corners: [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]] },
    { n: [-1, 0, 0], corners: [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]] },
  ];

  const positions = [];
  const normals = [];
  const indices = [];

  faces.forEach((face, faceIndex) => {
    const base = faceIndex * 4;
    face.corners.forEach((p) => {
      positions.push(p[0] * 0.6, p[1] * 0.6, p[2] * 0.6);
      normals.push(...face.n);
    });
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  });

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint16Array(indices),
  };
}

export function createCube(gl) {
  const mesh = cubeMesh();
  const geometry = createIndexedGeometry(gl, mesh.positions, mesh.normals, mesh.indices);
  const model = identity();
  let angle = 0.6;

  return {
    geometry,
    model,
    albedo: new Float32Array([0.85, 0.42, 0.22]),
    update(dt) {
      angle += dt * 0.8;
      identity(model);
      rotateY(model, model, angle);
    },
  };
}
