import vert from "./shaders/lit.vert.glsl";
import frag from "./shaders/lit.frag.glsl";
import { createContext, resizeToDisplaySize } from "./core/gl-context.js";
import { createProgram } from "./core/program.js";
import { createRenderer } from "./render/renderer.js";
import { createCamera } from "./scene/camera.js";
import { createCube } from "./scene/cube.js";
import { startLoop } from "./loop.js";

function boot() {
  const canvas = document.getElementById("gl-canvas");
  const fallback = document.getElementById("fallback");

  let gl;
  try {
    gl = createContext(canvas);
  } catch (error) {
    fallback.style.display = "block";
    canvas.style.display = "none";
    fallback.textContent = error.message;
    return;
  }

  const program = createProgram(gl, vert, frag);
  const renderer = createRenderer(gl, program);
  const camera = createCamera();
  const cube = createCube(gl);
  const scene = { drawables: [cube] };

  const syncCamera = () => {
    const aspect = resizeToDisplaySize(gl, canvas);
    camera.update(aspect);
  };
  syncCamera();
  window.addEventListener("resize", syncCamera);

  startLoop(
    (dt) => {
      cube.update(dt);
    },
    () => {
      renderer.render(scene, camera);
    },
  );
}

boot();
