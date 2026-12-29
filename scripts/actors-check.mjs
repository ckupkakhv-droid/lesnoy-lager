// Compare demand-loaded clips with a fully bound mixer on the same assets.
// Recycle real shoppers for every colour in the two model palettes, including
// a long time away from the stall and an interrupted one-shot animation.
import assert from 'node:assert/strict';
import {installDriver} from './driver.mjs';

export async function checkActors(browser,url,errors) {
  const page=await browser.newPage({viewport:{width:640,height:464}});
  page.setDefaultTimeout(155000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  try {
    await installDriver(page,888,actors,'low');
    await page.goto(url);
    await page.locator('.front45-confirm').click();
    await page.waitForFunction(()=>window.campDriver && !document.querySelector('#boot'));
    const {motion,retained,visits}=await page.evaluate(()=>window.campDriver());
    console.table(motion);
    for(const row of motion) {
      assert.equal(row.initial,1);
      assert.ok(row.available>row.initial && row.poses>100);
      assert.ok(row.maxError<1e-7,'Pose mismatch for '+row.label);
    }
    assert.equal(retained,12);
    assert.equal(visits,432);
    assert.deepEqual(errors,[]);
    console.log('Recycled '+retained+' shoppers over '+visits+' visits. Interruptions and visibility passed');
  } finally { await page.close(); }
}

async function actors() {
  const motion=[];
  const customers=p.customers;
  const pairs=[...['forester','goblin'].map(kind=>[kind,E2[kind].key]),['deer','q:A_Deer'],['shopper',Jq[0]]];
  for(const [label,key] of pairs) {
    const asset=await Xe(key);
    const a=new _n(asset,{},1.2), b=new _n(asset,{},1.2);
    const unique=model=>{
      const set=new Set();
      model.traverse(o=>{if(o.isSkinnedMesh)set.add(o.skeleton);});
      return set;
    };
    const source=unique(asset.scene), first=unique(a.model), second=unique(b.model);
    if(!first.size || first.size!==source.size || [...first].some(s=>source.has(s)||second.has(s)))
      throw Error('Skeleton isolation '+label+' '+[source.size,first.size,second.size]);
    const row={label,initial:a.mixer._actions.length,available:asset.animations.length,poses:0,maxError:0};
    const left=[],right=[];
    a.model.traverse(o=>{if(o.isBone) left.push(o);});
    b.model.traverse(o=>{if(o.isBone) right.push(o);});
    if(!left.length || left.length!==right.length) throw Error('Missing test skeleton');
    // Bind every source clip up front on the reference skeleton.
    const all=new Map();
    for(const clip of asset.animations) {
      const name=clip.name.split('|').pop(), action=b.mixer.clipAction(clip);
      action.enabled=true;
      action.setEffectiveWeight(name==='Idle'?1:0);
      if(name==='Idle') action.play();
      if(['Victory','PickUp','Jump','Punch','SwordSlash'].includes(name)) action.setLoop(qu,1);
      all.set(name,action);
    }
    b.actions=all;
    if(a.has('missing') || a.actions.get('missing')) throw Error('Unexpected motion');
    for(const name of [...all.keys()].reverse().concat(['Idle','Walk','Idle'])) {
      if(!all.has(name)) continue;
      a.play(name); b.play(name);
      for(let j=0;j<35;j++) {
        a.mixer.update(.033); b.mixer.update(.033);
        for(let k=0;k<left.length;k++) {
          const u=left[k],v=right[k];
          if (u.name!==v.name) throw Error('Bone order changed');
          u.updateMatrix(); v.updateMatrix();
          for(let i=0;i<16;i++)
            row.maxError=Math.max(row.maxError,Math.abs(u.matrix.elements[i]-v.matrix.elements[i]));
        }
        row.poses++;
      }
    }
    if(a.has('Victory')) {
      for(let i=0;i<160;i++) {
        a.once('Victory','Idle'); a.mixer.update(.06);
        a.play(a.has('Run')?'Run':'Idle'); a.mixer.update(.3);
      }
      const pending=()=>a.mixer._listeners?.finished?.length||0;
      if(pending()) throw Error(label+' '+a.cur+' interrupted one-shot still listening');
      a.once('Victory','Idle'); a.once('Victory','Idle');
      if(pending()!==1) throw Error('Duplicate listeners');
      const duration=a.actions.get('Victory').getClip().duration;
      for(let t=0;t<duration+.4;t+=.05) a.mixer.update(.05);
      if(pending() || a.cur!=='Idle') throw Error('Unfinished celebration');
      a.once('Victory','Idle');
    }
    a.dispose(); b.dispose();
    if(a.mixer._listeners?.finished?.length || Hl.has(a) || Hl.has(b)) throw Error('Disposed rig still active');
    motion.push(row);
  }

  let visits=0;
  if(n.customers.length) throw Error('Start before opening the stall');
  const update=()=>customers.update(.05,{add(){}},new Map(),()=>true);
  for(let pass=0;pass<6;pass++) {
    for(let variant=0;variant<6;variant++) for(let model=0;model<2;model++) {
      const colors=t1(variant);
      for(let j=0;j<6;j++) n.customers.push({
        id:++visits,model,variant,x:4,z:2,rot:.4,state:'walk',moving:true,want:'log_pine',got:[]
      });
      update();
      for(const {ch} of customers.views.values()) {
        if(!Hl.has(ch) || !ch.body.visible) throw Error('Shopper returned invisible');
        const skin=ch.skinMesh, attr=skin.geometry.attributes.color;
        if(!ch.shop || ch.shop.parts.length!==Object.keys(colors).length) throw Error('Incomplete outfit');
        for(const {name,first,n} of ch.shop.parts) {
          const color=new lt(colors[name]);
          for(const j of [first,first+n-1]) {
            if(Math.abs(attr.getX(j)-color.r)+Math.abs(attr.getY(j)-color.g)+Math.abs(attr.getZ(j)-color.b)>1e-6)
              throw Error('Colour changed '+name);
          }
        }
        if(skin.geometry.index.count!==3*[3364,3566][model]) throw Error('Expected compact hairstyles');
        ch.body.visible=false;
      }
      if(!pass) {
        const rig=[...customers.views.values()][0].ch;
        const geo=rig.skinMesh.geometry;
        p.setLevel('high');
        const full=rig.skinMesh.geometry;
        if(full.index.count<19000 || geo.attributes.position!==full.attributes.position)
          throw Error('Quality lost the source mesh');
        p.setLevel('low');
        if(rig.skinMesh.geometry!==geo) throw Error('Unexpected mesh allocation');
      }
      n.customers.length=0;
      update();
      if(!pass && !variant) for(let j=0;j<601;j++) b2(h.camera);
    }
  }
  const pool=[...customers.pool.values()].flat();
  if(pool.some(o=>Hl.has(o.ch) || o.ch.root.parent)) throw Error('Idle shoppers still in view');
  return {motion,visits,retained:pool.length};
}
