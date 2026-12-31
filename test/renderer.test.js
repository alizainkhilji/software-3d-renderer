import test from "node:test"; import assert from "node:assert/strict";
import { vec, matMultiply, matIdentity, matRotationY, matTranslation, transformPoint,
         project, createCube, createSphere, createTorus, renderScene } from "../src/index.js";
test("vector cross product is perpendicular", () => {
  assert.deepEqual(vec.cross([1,0,0],[0,1,0]), [0,0,1]);
});
test("identity matrix leaves points unchanged", () => {
  assert.deepEqual(transformPoint(matIdentity(), [1,2,3]), [1,2,3]);
});
test("rotation and translation compose", () => {
  const m = matMultiply(matTranslation(0,0,5), matRotationY(Math.PI));
  const p = transformPoint(m, [1,0,0]);
  assert.ok(Math.abs(p[0] + 1) < 1e-9 && Math.abs(p[2] - 5) < 1e-9);
});
test("projection centres the origin and shrinks with depth", () => {
  const near = project([1,0,2], 640, 480), far = project([1,0,4], 640, 480);
  assert.ok(near[0] > far[0] && far[0] > 320);
});
test("mesh generators produce valid faces", () => {
  for (const mesh of [createCube(), createSphere(1,8,10), createTorus(0.7,0.3,10,8)])
    assert.ok(mesh.faces.every(f => f.every(i => i < mesh.vertices.length)));
});
test("renderer fills pixels and culls back faces", () => {
  const model = matMultiply(matTranslation(0,0,3.4), matRotationY(0.5));
  const { pixels, drawn, culled } = renderScene({ width:160, height:120, mesh:createCube(1.5), modelMatrix:model });
  assert.ok(drawn > 0 && culled > 0);
  let lit = 0; for (let i=0;i<pixels.length;i+=4) if (pixels[i] > 20) lit++;
  assert.ok(lit > 500);
});
