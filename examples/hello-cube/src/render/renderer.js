import { normalMatrix } from "../math/mat4.js";

export function createRenderer(gl, program) {
  const nMat = new Float32Array(9);
  const lightDir = new Float32Array([0.45, 0.8, 0.35]);

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0.07, 0.08, 0.1, 1);

  return {
    render(scene, camera) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      program.use();

      const u = program.uniforms;
      gl.uniformMatrix4fv(u.uView, false, camera.view);
      gl.uniformMatrix4fv(u.uProjection, false, camera.projection);
      gl.uniform3fv(u.uLightDir, lightDir);
      gl.uniform3f(u.uLightColor, 1, 0.96, 0.9);
      gl.uniform3fv(u.uCameraPos, camera.eye);

      for (const drawable of scene.drawables) {
        normalMatrix(nMat, drawable.model);
        gl.uniformMatrix4fv(u.uModel, false, drawable.model);
        gl.uniformMatrix3fv(u.uNormalMatrix, false, nMat);
        gl.uniform3fv(u.uAlbedo, drawable.albedo);
        drawable.geometry.draw();
      }
    },
  };
}
