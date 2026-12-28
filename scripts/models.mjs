import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('public/models', { recursive: true });
const profiles = {
  '9013': { color: [0.92,0.87,0.77], flute: 0.035, count: 32, profile: [[0,-.85],[.62,-.85],[.66,-.8],[.72,-.3],[.83,.35],[.99,.82],[1,.86],[.97,.88],[.93,.83],[.78,.34],[.67,-.3],[.59,-.77],[0,-.77]] },
  '8000': { color: [.57,.19,.085], profile: [[0,-.78],[.6,-.78],[.64,-.74],[.72,-.4],[.74,-.38],[.74,-.35],[.72,-.33],[.82,.35],[.84,.4],[.94,.42],[.98,.48],[.98,.59],[.94,.65],[.88,.65],[.87,.58],[.78,.35],[.66,-.65],[0,-.65]] },
  '4013': { color: [.89,.85,.76], profile: [[0,-.8],[.61,-.8],[.67,-.73],[.79,.1],[.83,.7],[.82,.77],[.77,.78],[.75,.7],[.71,.1],[.58,-.7],[0,-.7]] },
  'pot': { color: [.64,.79,.84], flute: .07, count: 10, profile: [[0,-.8],[.69,-.8],[.72,-.75],[.62,-.67],[.58,-.48],[.74,-.22],[.8,.1],[.94,.72],[.94,.78],[.88,.78],[.74,.1],[.54,-.48],[0,-.63]] },
  '9005': { color: [.9,.85,.79], square: true, profile: [[0,-.85],[.59,-.85],[.63,-.8],[.72,.1],[.9,.8],[.9,.84],[.84,.84],[.66,.1],[.56,-.74],[0,-.74]] }
};

for (const [id, spec] of Object.entries(profiles)) {
  const vertices = [], indices = [], n = 128;
  for (const [radius, y] of spec.profile) {
    for (let i=0; i<n; i++) {
      const a = i/n*Math.PI*2, c = Math.cos(a), s = Math.sin(a);
      const shape = spec.square ? Math.pow(Math.pow(Math.abs(c), 10)+Math.pow(Math.abs(s), 10), -.1) : 1;
      const r = radius * shape * (1 + (spec.flute || 0)*Math.cos((spec.count || 1)*a));
      vertices.push(r*c,y,r*s);
    }
  }
  for(let j=0;j<spec.profile.length-1;j++) for(let i=0;i<n;i++) {
    const a=j*n+i,b=j*n+(i+1)%n,c=(j+1)*n+i,d=(j+1)*n+(i+1)%n;
    indices.push(a,c,b,b,c,d);
  }
  const normal = new Float32Array(vertices.length);
  for (let k=0;k<indices.length;k+=3) {
    const [a,b,c]=indices.slice(k,k+3).map(i=>i*3);
    const u=[0,1,2].map(i=>vertices[b+i]-vertices[a+i]);
    const v=[0,1,2].map(i=>vertices[c+i]-vertices[a+i]);
    const cross=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    for(const p of [a,b,c]) for(let i=0;i<3;i++) normal[p+i]+=cross[i];
  }
  for(let i=0;i<normal.length;i+=3) {
    const length=Math.hypot(normal[i],normal[i+1],normal[i+2]) || 1;
    for(let j=0;j<3;j++) normal[i+j]/=length;
  }
  const min=[0,1,2].map(axis=>Math.min(...vertices.filter((_,i)=>i%3===axis)));
  const max=[0,1,2].map(axis=>Math.max(...vertices.filter((_,i)=>i%3===axis)));
  const pos = Buffer.from(new Float32Array(vertices).buffer);
  const norm = Buffer.from(normal.buffer,normal.byteOffset,normal.byteLength);
  const idx = Buffer.from(new Uint32Array(indices).buffer);
  const bin = Buffer.concat([pos,norm,idx]);
  const json = {
    asset:{version:'2.0',generator:'Global Kitchen Center'}, scene:0, scenes:[{nodes:[0]}],
    nodes:[{mesh:0}], meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material:0}]}],
    materials:[{doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...spec.color,1],metallicFactor:0,roughnessFactor:.34}}],
    buffers:[{byteLength:bin.length}],
    bufferViews:[{buffer:0,byteOffset:0,byteLength:pos.length},{buffer:0,byteOffset:pos.length,byteLength:norm.length},{buffer:0,byteOffset:pos.length+norm.length,byteLength:idx.length}],
    accessors:[{bufferView:0,componentType:5126,count:vertices.length/3,type:'VEC3',min,max},
      {bufferView:1,componentType:5126,count:vertices.length/3,type:'VEC3'},
      {bufferView:2,componentType:5125,count:indices.length,type:'SCALAR'}]
  };
  let js = Buffer.from(JSON.stringify(json));
  js = Buffer.concat([js,Buffer.alloc((4-js.length%4)%4,32)]);
  const header=Buffer.alloc(12), jh=Buffer.alloc(8), bh=Buffer.alloc(8);
  header.writeUInt32LE(0x46546c67,0); header.writeUInt32LE(2,4); header.writeUInt32LE(28+js.length+bin.length,8);
  jh.writeUInt32LE(js.length,0); jh.writeUInt32LE(0x4e4f534a,4);
  bh.writeUInt32LE(bin.length,0); bh.writeUInt32LE(0x004e4942,4);
  writeFileSync('public/models/'+id+'.glb',Buffer.concat([header,jh,js,bh,bin]));
}
