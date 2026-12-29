#!/usr/bin/env node
// Regenerate a second index stream from the game's original compressed glTF.
// Only simplify Hair. Its vertices follow one joint, so positions, animation,
// skin weights and the geometry of the face and extremities stay unchanged.
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {MeshoptDecoder,MeshoptSimplifier,MeshoptEncoder} from 'meshoptimizer';

const dir=new URL('../src/assets/models/',import.meta.url);
const data=gunzipSync(await readFile(new URL('characters.bin',dir)));
const {files,ends}=JSON.parse(await readFile(new URL('characters.json',dir),'utf8'));
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready,MeshoptSimplifier.ready]);

function hair(name) {
  const [size,...ids]=files['characters/'+name+'.glb'];
  const buf=Buffer.concat(ids.map(id=>data.subarray(id?ends[id-1]:0,ends[id])));
  assert.equal(buf.length,size);
  assert.equal(buf.toString('ascii',0,4),'glTF');
  const length=buf.readUInt32LE(12);
  const json=JSON.parse(buf.subarray(20,20+length).toString('utf8'));
  const bin=buf.subarray(28+length);
  function unpack(id) {
    const att=json.accessors[id], view=json.bufferViews[att.bufferView];
    const ext=view.extensions.EXT_meshopt_compression;
    const start=ext.byteOffset||0;
    const src=bin.subarray(start,start+ext.byteLength);
    const raw=new Uint8Array(ext.count*ext.byteStride);
    MeshoptDecoder.decodeGltfBuffer(raw,ext.count,ext.byteStride,src,ext.mode,ext.filter);
    const type=({5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array})[att.componentType];
    const values=new type(raw.buffer,att.byteOffset||0);
    const width=({SCALAR:1,VEC3:3,VEC4:4})[att.type];
    const stride=(view.byteStride||width*type.BYTES_PER_ELEMENT)/type.BYTES_PER_ELEMENT;
    const out=width===1 ? new Uint32Array(att.count) : new Float32Array(att.count*width);
    for(let j=0;j<att.count;j++) for(let k=0;k<width;k++){
      const v=values[j*stride+k];
      out[j*width+k]=att.normalized ? type===Int8Array ? Math.max(-1,v/127):v/255 : v;
    }
    return out;
  }
  const prim=json.meshes.flatMap(m=>m.primitives).find(p=>json.materials[p.material].name==='Hair');
  assert.equal(prim.mode,4);
  const a=prim.attributes;
  const joints=unpack(a.JOINTS_0), weights=unpack(a.WEIGHTS_0);
  const used=new Set();
  for(let i=0;i<joints.length;i++) if(weights[i]) used.add(joints[i]);
  assert.equal(used.size,1,'Preserve geometry if the hair is animated');
  const position=unpack(a.POSITION), normal=unpack(a.NORMAL);
  const offset=prim.extras.rhq;
  for(let i=0;i<position.length;i++) position[i]=position[i]*offset[3]+offset[i%3];
  for(let i=0;i<normal.length;i+=3) {
    const n=Math.hypot(normal[i],normal[i+1],normal[i+2])||1;
    for(let k=0;k<3;k++) normal[i+k]/=n;
  }
  return {index:unpack(prim.indices),position,normal};
}

const body=[];
for(const name of ['Casual_Male','Casual_Female','Cashier_Taiga']) {
  const {index,position,normal}=hair(name);
  // The fringe on the second model has thin, separated locks. Preserve its
  // silhouette from the top-down gameplay camera and retain all hard seams.
  const limit=name==='Casual_Female' ? .009 : .014;
  const [result,error]=MeshoptSimplifier.simplifyWithAttributes(
    index,position,3,normal,3,[.055,.055,.055],null,3*Math.floor(index.length/3*.12),limit,[]);
  assert.ok(result.length>0 && result.length<index.length*.35);
  const raw=new Uint16Array(result);
  assert.ok(result.every((v,i)=>raw[i]===v && v<position.length/3));
  const compressed=MeshoptEncoder.encodeIndexBuffer(new Uint8Array(raw.buffer),result.length,2);
  const encoded=Buffer.from(compressed).toString('base64');
  console.log(name,index.length/3,'→',result.length/3,'triangles, error',error.toFixed(5),compressed.length,'bytes');
  const topology=index.reduce((a,b)=>Math.imul(a^b,16777619),2166136261)>>>0;
  body.push('  '+index.length+':['+position.length/3+','+topology+','+result.length+',"'+encoded+'"]');
}
const generated='// Generated from characters.bin by npm run bake:crowd. Keyed by original index count.\n'+
  'export const hairIndices={\n'+body.join(',\n')+'\n};\n';
const path=new URL('../src/js/crowd-data.js',import.meta.url);
if(process.argv.includes('--check')) assert.equal(await readFile(path,'utf8'),generated,'Run npm run bake:crowd');
else await writeFile(path,generated);
