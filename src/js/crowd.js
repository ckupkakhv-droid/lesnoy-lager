// Merge the original skinned primitives of customers and the cashier. Each
// base model has one set of vertex buffers shared by its colours and both LODs.
// Each actor still has its own bones, mixer, transform, hands and merchandise.
import {hairIndices} from './crowd-data.js';

const profiles=new WeakMap();

function compactHair(mesh,decoder) {
  const {index,attributes}=mesh.geometry;
  const entry=hairIndices[index.count];
  if(!entry || entry[0]!==attributes.position.count || !decoder.supported) return;
  const topology=index.array.reduce((a,b)=>Math.imul(a^b,16777619),2166136261)>>>0;
  if(topology!==entry[1]) return;
  const out=new Uint16Array(entry[2]);
  const compressed=Uint8Array.from(atob(entry[3]),ch=>ch.charCodeAt(0));
  decoder.decodeIndexBuffer(new Uint8Array(out.buffer),out.length,2,compressed);
  if(out.some(v=>v>=entry[0])) throw Error('Invalid crowd geometry');
  return out;
}

function buffers(chunks,three) {
  const {Attribute,Geometry,Surface,decoder}=three;
  const vertices=chunks.reduce((count,m)=>count+m.geometry.attributes.position.count,0);
  const position=new Float32Array(3*vertices), normal=new Float32Array(3*vertices);
  const ids=new Uint16Array(4*vertices), weights=new Float32Array(4*vertices);
  const full=[], reduced=[], parts=[];
  let base=0;
  for(const mesh of chunks) {
    const name=mesh.material.name;
    const {index,attributes:a}=mesh.geometry;
    parts.push({name,first:base,n:a.position.count});
    position.set(a.position.array,3*base);
    normal.set(a.normal.array,3*base);
    for(let i=0;i<a.position.count;i++) {
      for(let j=0;j<4;j++) {
        ids[(base+i)*4+j]=a.skinIndex.getComponent(i,j);
        weights[(base+i)*4+j]=a.skinWeight.getComponent(i,j);
      }
    }
    const smaller=name==='Hair' && compactHair(mesh,decoder);
    for(const i of index.array) full.push(base+i);
    for(const i of smaller||index.array) reduced.push(base+i);
    base+=a.position.count;
  }
  const source=new Geometry();
  source.setAttribute('position',new Attribute(position,3));
  source.setAttribute('normal',new Attribute(normal,3));
  source.setAttribute('skinIndex',new Attribute(ids,4));
  source.setAttribute('skinWeight',new Attribute(weights,4));
  const indices=[full,reduced].map(index=>new Attribute(new Uint16Array(index),1));
  source.computeBoundingBox();
  source.computeBoundingSphere();
  const material=new Surface({vertexColors:true,roughness:.62,metalness:0});
  const variants=new Map();
  function dress(colors,compact) {
    const key=parts.map(p=>colors[p.name]).join('/');
    let variantsForColor=variants.get(key);
    if(!variantsForColor) {
      const col=new Float32Array(vertices*3);
      for(const {name,first,n} of parts) {
        const color=new three.Color(colors[name]);
        for(let i=first;i<first+n;i++) color.toArray(col,i*3);
      }
      const color=new Attribute(col,3);
      variantsForColor=indices.map(index=>{
        const geometry=new Geometry();
        for(const [name,attr] of Object.entries(source.attributes)) geometry.setAttribute(name,attr);
        geometry.setAttribute('color',color);
        geometry.setIndex(index);
        geometry.boundingBox=source.boundingBox;
        geometry.boundingSphere=source.boundingSphere;
        return geometry;
      });
      variants.set(key,variantsForColor);
    }
    return variantsForColor[compact?1:0];
  }
  return {parts,material,dress};
}

export function dressShopper(actor,asset,colors,level,three) {
  const skin=actor.skinMesh;
  if(!skin) return false;
  if(!actor.shop) {
    const chunks=[];
    actor.model.traverse(m=>{if(m.isSkinnedMesh && m.visible) chunks.push(m);});
    // Different rigs or materials must continue to render as original meshes.
    if(!chunks.includes(skin) || chunks.some(m=>m.parent!==skin.parent || m.skeleton!==skin.skeleton ||
        !m.matrix.equals(skin.matrix) || !m.bindMatrix.equals(skin.bindMatrix) ||
        !Object.hasOwn(colors,m.material.name) || !m.geometry.index || m.children.length ||
        !m.geometry.attributes.normal || m.geometry.attributes.position.isInterleavedBufferAttribute)) return false;
    let profile=profiles.get(asset);
    if(!profile) {
      profile=buffers(chunks,three);
      profiles.set(asset,profile);
    }
    actor.shop=profile;
    for(const mesh of chunks) if(mesh!==skin) mesh.removeFromParent();
    skin.material=profile.material;
    skin.name='camp-shopper';
    skin.boundingBox=skin.boundingSphere=null;
  }
  actor.shopColors=colors;
  skin.geometry=actor.shop.dress(colors,level==='low' || level==='lite');
  return true;
}
