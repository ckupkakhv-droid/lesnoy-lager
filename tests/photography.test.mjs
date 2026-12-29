import test from 'node:test';
import assert from 'node:assert/strict';
import {FieldLighting,lensWidth,printPortrait,printWidth,printHeight} from '../src/js/photography.js';

test('a 3:2 live view has a bounded cost while each capture has two samples per axis',()=>{
  for (const preset of ['low','lite','medium','high']) {
    const live=lensWidth(preset,false),photo=lensWidth(preset,true);
    assert.ok(live>=printWidth && live<=photo);
    assert.equal(live%3,0);
    assert.equal(photo,printWidth*2);
    assert.equal(photo*2/3,printHeight*2);
  }
  assert.equal(lensWidth('low',false),432);
});

test('one transfer at the shutter, JPEG retries reuse it and respect the save budget',()=>{
  let copied=0,levels=[];
  const image={width:864,height:576};
  const paint={drawImage(...args){
    assert.deepEqual(args,[image,0,0,432,288]);
    copied++;
  }};
  const canvas={
    getContext:()=>paint,
    toDataURL(type,q){
      assert.equal(type,'image/jpeg');
      levels.push(q);
      return 'data:image/jpeg;base64,'+'x'.repeat(Math.ceil(q*84000));
    }
  };
  const url=printPortrait(canvas,image);
  assert.equal(copied,1);
  assert.equal(canvas.width,432);
  assert.equal(canvas.height,288);
  assert.deepEqual(levels,[.9,.8,.68]);
  assert.ok(url.length<=58000 && url.length>0);
  canvas.toDataURL=()=> 'data:,';
  assert.equal(printPortrait(canvas,image),'');
  assert.equal(printPortrait(canvas,{width:0,height:0}),'');
  assert.equal(copied,2);
});

test('wildlife lighting and hidden people are restored even on a failed render',()=>{
  class Value {
    constructor(x){this.x=x}
    clone(){return new Value(this.x)}
    set(x){this.x=x;return this}
    copy(v){return this.set(v.x)}
    normalize(){return this}
    multiplyScalar(k){return this.set(this.x*k)}
    add(v){return this.set(this.x+v.x)}
  }
  const guest=visible=>({root:{visible}});
  const stage={
    hero:guest(true),carry:{frame:{mesh:{visible:false}}},
    sun:{intensity:.7,color:new Value(1),position:new Value(2),target:{position:new Value(17)}},
    hemi:{intensity:1,color:new Value(4),groundColor:new Value(5)},
    scene:{children:[{visible:false},{visible:true},{visible:true,isLight:true}],fog:{near:34,far:80,color:new Value(8)}}
  };
  const view={parts:{watch_hide:{visible:true},trail_gate:{visible:false}},
    people:[guest(true),guest(false)]};
  const before=JSON.stringify([stage,view]);
  const light=new FieldLighting(stage);
  for(let i=0;i<2;i++) {
    assert.throws(()=>{
      try {
        light.begin(view);
        assert.equal(stage.scene.children[1].visible,false);
        assert.equal(stage.scene.children[2].visible,true);
        assert.equal(view.people[0].root.visible,false);
        assert.equal(stage.hero.root.visible,false);
        assert.ok(stage.scene.fog.near<5);
        assert.ok(stage.sun.intensity>2);
        throw Error('renderer unavailable');
      } finally {
        light.restore();
      }
    },/renderer unavailable/);
    assert.equal(JSON.stringify([stage,view]),before);
  }
});
