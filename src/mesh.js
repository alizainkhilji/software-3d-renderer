export function createCube(size = 1) {
  const s = size / 2;
  const vertices = [[-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],[-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s]];
  const faces = [[0,1,2],[0,2,3],[4,6,5],[4,7,6],[0,4,5],[0,5,1],[2,6,7],[2,7,3],[0,3,7],[0,7,4],[1,5,6],[1,6,2]];
  return { vertices, faces };
}
export function createSphere(radius = 1, latSegments = 18, lonSegments = 24) {
  const vertices = [], faces = [];
  for (let lat = 0; lat <= latSegments; lat++) {
    const theta = (lat / latSegments) * Math.PI;
    for (let lon = 0; lon <= lonSegments; lon++) {
      const phi = (lon / lonSegments) * Math.PI * 2;
      vertices.push([radius*Math.sin(theta)*Math.cos(phi), radius*Math.cos(theta), radius*Math.sin(theta)*Math.sin(phi)]);
    }
  }
  const row = lonSegments + 1;
  for (let lat = 0; lat < latSegments; lat++) for (let lon = 0; lon < lonSegments; lon++) {
    const a = lat*row+lon, b = a+row;
    faces.push([a,b,a+1],[b,b+1,a+1]);
  }
  return { vertices, faces };
}
export function createTorus(radius = 0.75, tube = 0.32, radial = 28, tubular = 16) {
  const vertices = [], faces = [];
  for (let i = 0; i <= radial; i++) {
    const u = (i / radial) * Math.PI * 2;
    for (let j = 0; j <= tubular; j++) {
      const v = (j / tubular) * Math.PI * 2;
      const x = (radius + tube*Math.cos(v)) * Math.cos(u);
      const y = tube * Math.sin(v);
      const z = (radius + tube*Math.cos(v)) * Math.sin(u);
      vertices.push([x,y,z]);
    }
  }
  const row = tubular + 1;
  for (let i = 0; i < radial; i++) for (let j = 0; j < tubular; j++) {
    const a = i*row+j, b = a+row;
    faces.push([a,b,a+1],[b,b+1,a+1]);
  }
  return { vertices, faces };
}
export function createIcosahedron(radius = 1) {
  const t = (1 + Math.sqrt(5)) / 2;
  let vertices = [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
  vertices = vertices.map(v => { const l = Math.hypot(...v); return v.map(x => x/l*radius); });
  const faces = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
  return { vertices, faces };
}
