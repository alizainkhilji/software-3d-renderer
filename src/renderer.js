import { vec, transformPoint, project } from "./math3d.js";
// Software rasteriser: transforms every vertex, culls back faces, shades with
// a Lambert diffuse model and fills triangles into a pixel buffer guarded by
// a z-buffer. No GPU, no WebGL — every pixel is computed in JavaScript.
export function renderScene({ width, height, mesh, modelMatrix, color = [90,150,255],
                              lightDirection = [-0.5,-0.8,-0.6], background = [10,14,28] }) {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const zbuffer = new Float32Array(width * height).fill(Infinity);
  for (let i = 0; i < width * height; i++) {
    pixels[i*4] = background[0]; pixels[i*4+1] = background[1];
    pixels[i*4+2] = background[2]; pixels[i*4+3] = 255;
  }
  const light = vec.normalize(lightDirection);
  const world = mesh.vertices.map(v => transformPoint(modelMatrix, v));
  let drawn = 0, culled = 0;
  for (const face of mesh.faces) {
    const [a,b,c] = face.map(i => world[i]);
    const normal = vec.normalize(vec.cross(vec.sub(b,a), vec.sub(c,a)));
    if (normal[2] > 0) { culled++; continue; } // back-face culling (camera looks down +z)
    const intensity = 0.18 + 0.82 * Math.max(0, vec.dot(normal, vec.scale(light,-1)));
    const shade = color.map(v => Math.min(255, Math.round(v * intensity)));
    const pts = [a,b,c].map(p => project(p, width, height));
    rasterizeTriangle(pts, shade, pixels, zbuffer, width, height);
    drawn++;
  }
  return { pixels, zbuffer, drawn, culled };
}
function rasterizeTriangle(pts, shade, pixels, zbuffer, width, height) {
  const [[x0,y0,z0],[x1,y1,z1],[x2,y2,z2]] = pts;
  const minX = Math.max(0, Math.floor(Math.min(x0,x1,x2)));
  const maxX = Math.min(width-1, Math.ceil(Math.max(x0,x1,x2)));
  const minY = Math.max(0, Math.floor(Math.min(y0,y1,y2)));
  const maxY = Math.min(height-1, Math.ceil(Math.max(y0,y1,y2)));
  const area = (x1-x0)*(y2-y0) - (y1-y0)*(x2-x0);
  if (area === 0) return;
  for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
    const w0 = ((x1-x)*(y2-y) - (y1-y)*(x2-x)) / area;
    const w1 = ((x2-x)*(y0-y) - (y2-y)*(x0-x)) / area;
    const w2 = 1 - w0 - w1;
    if (w0 < 0 || w1 < 0 || w2 < 0) continue;
    const z = 1 / (w0/z0 + w1/z1 + w2/z2); // perspective-correct depth
    const idx = y * width + x;
    if (z >= zbuffer[idx]) continue;
    zbuffer[idx] = z;
    pixels[idx*4] = shade[0]; pixels[idx*4+1] = shade[1];
    pixels[idx*4+2] = shade[2]; pixels[idx*4+3] = 255;
  }
}
