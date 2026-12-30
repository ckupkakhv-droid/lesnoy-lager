import test from "node:test";
import assert from "node:assert/strict";
import {northernFir} from "../src/js/northern-fir.js";

function plant(seed,compact,h=6) {
  const faces=[];
  northernFir({face(...args){ faces.push(args); }},8,-95,h,seed,1.49,compact);
  return faces;
}

test("Firs stay in the existing treeline with a bounded cost and no collapsed triangles",()=>{
  const lower=1.49;
  for(const compact of [false,true]) {
    for(let i=0;i<256;i++) {
      const h=1.7+(i%90)/10;
      const fir=plant(i,compact,h);
      assert.equal(fir.length,compact?35:45);
      let top=-Infinity;
      for(const [a,b,c,tone,light] of fir) {
        assert.match(tone,/^#[0-9a-f]{6}$/);
        assert.ok(light>0 && light<1.4);
        for(const [x,y,z] of [a,b,c]) {
          assert.ok(Math.hypot(x-8,z+95)<.29*h);
          assert.ok(y>=lower-.026*h && y<=lower+h);
          top=Math.max(top,y);
        }
        const [r,s,t]=a.map((n,j)=>n-b[j]);
        const [u,v,w]=a.map((n,j)=>n-c[j]);
        assert.ok(Math.hypot(s*w-t*v,t*u-r*w,r*v-s*u)>1e-6);
      }
      assert.equal(top,lower+h);
    }
  }
});

test("The same hills grow back consistently. Adjacent spruces differ in shape",()=>{
  for(const compact of [true,false]) {
    const fir=plant(92,compact);
    assert.deepEqual(plant(92,compact),fir);
    assert.notDeepEqual(plant(96,compact)[3][2],fir[3][2]);
  }
});
