import assert from 'node:assert/strict';
import test from 'node:test';
import {arrangeLabels, clearMarker, markerLayout} from '../src/js/wayfinding.js';

const label = (x,y,half,height,pack=false) => ({x,y,half,height,pack,el:{style:{}}});
const hall = () => ({
  w:390,h:844,panels:[],placed:[],
  pending:[label(242,342,58,33,true),label(252,309,110,32)]
});

test('the hall cost moves above a full pack and returns when the player leaves', () => {
  const ui = hall();
  const [pack,cost] = ui.pending;
  arrangeLabels(ui);
  assert.ok(pack.shown && cost.shown && cost.bottom < pack.top);
  const position = cost.last;
  ui.pending.shift();
  ui.placed.length = 0;
  arrangeLabels(ui);
  assert.ok(cost.shown && cost.bottom === 315 && cost.last !== position);
});

test('a price behind controls can safely disappear and return after a rotation', () => {
  const ui = hall(), cost = ui.pending[1];
  ui.panels.push({left:80,top:112,right:270,bottom:336});
  arrangeLabels(ui);
  assert.equal(cost.el.style.visibility,'hidden');
  ui.placed.length = 0;
  ui.panels.length = 0;
  arrangeLabels(ui);
  assert.equal(cost.el.style.visibility,'');
});

test('tight landscape compass avoids the guide, camera controls and backpack', () => {
  const panels = [
    {left:278,top:126,right:554,bottom:312},
    {left:454,top:67,right:556,bottom:115},
    {left:5,top:60,right:177,bottom:166}
  ];
  const placed=[{left:242,right:311,top:102,bottom:135}];
  let shown = 0;
  for (let i=0;i<60;i++) {
    const point = markerLayout(568,320,284+3000*Math.cos(i),160+3000*Math.sin(i),false,280,158,panels[0]);
    if (!point) continue;
    const final = clearMarker(point,568,320,280,158,panels,placed);
    if (!final) continue;
    shown++;
    assert.equal(final.angle,point.angle);
    assert.ok(final.x>=29 && final.x<=539 && final.y>=29 && final.y<=291);
    for (const r of [...panels,...placed]) {
      assert.ok(final.x+29<=r.left || final.x-29>=r.right || final.y+29<=r.top || final.y-29>=r.bottom);
    }
  }
  assert.ok(shown>36, 'too many unreachable bearings: '+shown);
});

test('guest-house price stays below the doorway and moves past an open card', () => {
  const ui = hall(), cost = ui.pending[1];
  cost.porch=true;
  cost.y=575;
  arrangeLabels(ui);
  assert.equal(cost.bottom,581);
  ui.panels.push({left:80,top:520,right:250,bottom:580});
  ui.placed.length=0;
  arrangeLabels(ui);
  assert.ok(cost.shown && cost.top>580);
  ui.panels[0].bottom=ui.h;
  ui.placed.length=0;
  arrangeLabels(ui);
  assert.ok(!cost.shown);
});

test('a customer can show an order beside the pack, with space for its quantity', () => {
  const ui=hall(), [pack,bubble]=ui.pending;
  Object.assign(ui,{hx:195,hy:388});
  Object.assign(pack,{x:195,y:469,half:46});
  Object.assign(bubble,{x:217,y:465,half:45,height:58,bubble:true,wish:true});
  arrangeLabels(ui);
  assert.ok(pack.shown && bubble.shown);
  assert.ok(bubble.left>pack.right+3 || bubble.right<pack.left-3);
  assert.ok(bubble.bottom<ui.h && bubble.top>0 && bubble.right<=ui.w && bubble.left>=0);
  ui.panels.push({left:0,top:350,right:390,bottom:600});
  ui.placed.length=0;
  arrangeLabels(ui);
  assert.equal(bubble.shown,false);
});

test('a fair receipt can move next to the cashier on a narrow phone', () => {
  const ui={w:320,h:568,hx:160,hy:257,placed:[],panels:[
    {left:15,top:170,right:305,bottom:228},
    {left:14,top:351,right:306,bottom:555}
  ]};
  const pack=label(160,319,41,31,true);
  const buyer={...label(90,330,24,41),bubble:true};
  const slip={px:111,py:205,el:{style:{}}};
  ui.pending=[pack,buyer,slip];
  arrangeLabels(ui);
  assert.ok(pack.shown && buyer.shown && slip.shown);
  assert.ok(slip.top>228 && slip.bottom<351 && slip.right<320 && slip.left>0);
  assert.ok(slip.left>pack.right+3 || slip.right<pack.left-3 || slip.bottom<pack.top-3 || slip.top>pack.bottom+3);
});
