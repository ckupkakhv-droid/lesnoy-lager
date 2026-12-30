import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {tourStops,frameStop,travel} from '../src/js/orientation.js';
import {excerpts,seaExcerpts,tourExcerpts,tourRecording} from '../src/js/narration.js';

const camp={woodPad:{x:-1.2,z:-4},cashier:{x:5.2,z:3.2}};
const tree={id:8,x:-3,z:-.35};
const platform={x:-1.16,z:-4.1};
function stops(sold=0,english=false) {
  const hero={x:.21,z:1.5};
  const game={world:{hero},stats:{sold},pads:new Map([['pad_wood',{spot:platform}]]),cap:6,buildDef:()=>({unlock:'sold:4'})};
  return tourStops(game,camp,tree,[5.63,2.03],english);
}
test('The tour uses the live lesson tree, platform and cashier position, including older saves',()=>{
  const visit=stops();
  assert.equal(visit[1].at,tree);
  assert.equal(visit[2].at,platform);
  assert.deepEqual(visit[3].ring,{x:5.63,z:2.03,r:.95});
  assert.match(visit[1].text,/4 бревна/);
  assert.ok(!visit[1].silent);
  assert.match(stops(3)[1].text,/1 бревно\./);
  assert.ok(stops(3)[1].silent);
  assert.match(stops(2,true)[1].text,/2 logs/);
  assert.match(stops(3,true)[1].text,/1 log /);
});
test('The letter stays clear of all four camera targets after rotation',()=>{
  for(const [aspect,side,floor] of [[.46,0,.31],[.565,0,.42],[2.16,.48,0],[1.72,.36,0],[.75,0,.25],[1.21,.41,0]]) {
    const visit=stops();
    let from;
    for(const stop of visit) {
      const fov=aspect<=1?40:34;
      const to=frameStop(stop,aspect,fov,{side,floor});
      const arc=to.pitch*Math.PI/180;
      const horizontal=Math.cos(arc)*to.distance;
      const dx=stop.at.x-to.x, dy=stop.y-to.y, dz=stop.at.z-to.z;
      const right=dx*Math.cos(to.yaw)-dz*Math.sin(to.yaw);
      const forward=dx*Math.sin(to.yaw)+dz*Math.cos(to.yaw);
      const vertical=dy*Math.cos(arc)-forward*Math.sin(arc);
      const depth=to.distance-dy*Math.sin(arc)-forward*Math.cos(arc);
      const height=2*depth*Math.tan(fov*Math.PI/360);
      assert.ok(to.y+Math.sin(arc)*to.distance>1.3 && horizontal>1.8 && depth>3);
      assert.ok(Math.abs(.5+right/height/aspect-(1+side)/2)<.002);
      assert.ok(Math.abs(.5-vertical/height-(1-floor)/2)<.024);
      assert.deepEqual(travel(from,to,1),to);
      if(from) {
        assert.deepEqual(travel(from,to,0),from);
        for(let i=0;i<=30;i++){
          const shot=travel(from,to,i/30);
          assert.ok(shot.pitch<80 && shot.y+shot.distance*Math.sin(shot.pitch*Math.PI/180)>1.3);
        }
      }
      from=to;
    }
  }
});
test('The first recording is shared with the journal, and the three directions follow the northern mail',async()=>{
  const all=[...excerpts,...seaExcerpts,...tourExcerpts];
  assert.deepEqual(stops().map((_,i)=>all[tourRecording(i)]),[excerpts[0],...tourExcerpts]);
  assert.equal(new Set(all).size,19);
  for(const cue of tourExcerpts) {
    const bytes=await readFile('src/'+cue);
    assert.ok(bytes.length>20000 && bytes.length<120000);
    assert.equal(bytes.subarray(0,3).toString(),'ID3');
  }
});
