# Software 3D Renderer

A complete 3D graphics pipeline in pure JavaScript — **no WebGL, no GPU, no libraries**. Every pixel on screen is computed by the code in this repo.

## Pipeline

1. **Math core** — vectors, 4×4 matrices, rotation/translation/scale, matrix composition
2. **Procedural meshes** — cube, UV sphere, torus and icosahedron generated mathematically
3. **Vertex transform** — model matrix applied to every vertex
4. **Back-face culling** — triangles facing away from the camera are skipped via face normals
5. **Lambert shading** — diffuse lighting from face normal vs. light direction, plus ambient term
6. **Perspective projection** — field-of-view based, depth-correct
7. **Triangle rasterisation** — barycentric coordinates, perspective-correct depth interpolation, **z-buffer** hidden-surface removal

## Run it

```bash
npm test          # math + renderer test suite
npx serve .       # open /public/ — drag to orbit, switch meshes, pause spin
```

## Usage

```js
import { createTorus, renderScene, matMultiply, matRotationY, matTranslation } from "./src/index.js";

const model = matMultiply(matTranslation(0, 0, 3.4), matRotationY(0.6));
const { pixels, drawn, culled } = renderScene({
  width: 640, height: 480, mesh: createTorus(), modelMatrix: model
});
// pixels is a Uint8ClampedArray ready for canvas ImageData
```

## Architecture

| File | Role |
|---|---|
| `src/math3d.js` | Vectors, matrices, transforms, projection |
| `src/mesh.js` | Procedural cube / sphere / torus / icosahedron |
| `src/renderer.js` | Culling, shading, z-buffer rasteriser |
| `public/index.html` | Interactive orbit demo |

## Author

**Ali Zain** — Developer from Burewala, Pakistan

- Portfolio: https://alizain.indevs.in
- WhatsApp: https://wa.me/923035559246

For websites, web applications or custom software, contact on WhatsApp. Text and voice notes are both welcome.

## License

MIT — see [LICENSE](LICENSE).
