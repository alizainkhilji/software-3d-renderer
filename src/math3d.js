export const vec = {
  add: (a,b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]],
  sub: (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]],
  scale: (a,s) => [a[0]*s, a[1]*s, a[2]*s],
  dot: (a,b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2],
  cross: (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]],
  length: a => Math.hypot(a[0],a[1],a[2]),
  normalize: a => { const l = Math.hypot(a[0],a[1],a[2]) || 1; return [a[0]/l,a[1]/l,a[2]/l]; }
};
export function matIdentity() { return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]; }
export function matMultiply(a, b) {
  const out = new Array(16).fill(0);
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
    let sum = 0;
    for (let k = 0; k < 4; k++) sum += a[row*4+k] * b[k*4+col];
    out[row*4+col] = sum;
  }
  return out;
}
export function matRotationX(angle) { const c=Math.cos(angle), s=Math.sin(angle);
  return [1,0,0,0, 0,c,-s,0, 0,s,c,0, 0,0,0,1]; }
export function matRotationY(angle) { const c=Math.cos(angle), s=Math.sin(angle);
  return [c,0,s,0, 0,1,0,0, -s,0,c,0, 0,0,0,1]; }
export function matRotationZ(angle) { const c=Math.cos(angle), s=Math.sin(angle);
  return [c,-s,0,0, s,c,0,0, 0,0,1,0, 0,0,0,1]; }
export function matTranslation(x,y,z) { return [1,0,0,x, 0,1,0,y, 0,0,1,z, 0,0,0,1]; }
export function matScale(s) { return [s,0,0,0, 0,s,0,0, 0,0,s,0, 0,0,0,1]; }
export function transformPoint(m, p) {
  const [x,y,z] = p;
  const w = m[12]*x + m[13]*y + m[14]*z + m[15] || 1;
  return [ (m[0]*x+m[1]*y+m[2]*z+m[3])/w,
           (m[4]*x+m[5]*y+m[6]*z+m[7])/w,
           (m[8]*x+m[9]*y+m[10]*z+m[11])/w ];
}
export function project(p, width, height, fov = 1.2) {
  const scale = (height / 2) / Math.tan(fov / 2);
  const z = Math.max(0.1, p[2]);
  return [width/2 + (p[0] * scale) / z, height/2 - (p[1] * scale) / z, z];
}
