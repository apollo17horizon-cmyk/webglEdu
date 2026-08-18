# Hello Cube

방법론 레이어를 큐브 하나에 축소한 예제입니다.

| 파일 | 레이어 |
| --- | --- |
| `src/main.js` | App |
| `src/loop.js` | Loop |
| `src/scene/camera.js`, `src/scene/cube.js` | Scene / Camera |
| `src/render/renderer.js` | Renderer |
| `src/core/*` | Program / Geometry / GL |
| `src/shaders/*` | Vertex / Fragment |

실행:

```bash
npm install
npm run dev
```

프로세스 문서의 1~4단계(컨텍스트, 메쉬, MVP, 조명)까지를 통과한 상태입니다.
