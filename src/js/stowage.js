import {atlasHeight,barkUV,needleV,timberLight} from "./bark.js";

// BL-04 cargo plan. Units are in the ship's local space, with the bow on +Z.
// Stow near the centre of mass first, then load paired port/starboard
// stacks, from the bottom up. Keep the deck at the bow and bridge clear.
const holds=[-.78,2.14,-3.62,5.04];
const layouts={
  48:[2,1,1,1.35,1.54,.70],
  200:[4,1,1,1.63,2.16,.81],
  500:[4,2,1,1.46,2.14,.77],
  1000:[4,2,1,1.70,2.51,.85],
  5000:[4,2,2,1.70,2.51,.85],
  10000:[4,2,3,1.70,2.51,.85]
};
const plans={};
export function deckPlan(qty) {
  if(plans[qty]) return plans[qty];
  if(!layouts[qty]) return [];
  const [bays,cols,rows,width,length,height]=layouts[qty];
  const result=[];
  for(let row=0; row<rows; row++) for(let bay=0; bay<bays; bay++) for(let side=0; side<cols; side++) {
    const x=cols===1?0:(side===0?-1:1)*(width*.5+.026);
    const y=1.233+row*height;
    result.push({x,y,z:holds[bay],width,length,height,bay,row,side});
  }
  return plans[qty]=result;
}
export function stowed(loaded,qty) {
  const capacity=deckPlan(qty).length;
  return loaded>0 && capacity>0 ? Math.max(1,Math.min(capacity,Math.floor(loaded*capacity/qty))) : 0;
}

// The fork and crane use the same tally as the hold, even when several
// lifts are needed to fill one slot, or a stronger winch fills several.
export function setDown(qty,loaded,amount) {
  const before=stowed(loaded,qty),after=stowed(loaded+amount,qty);
  const slot=deckPlan(qty)[Math.max(0,after-1)];
  if(!slot) return null;
  return {x:slot.x,y:slot.y+(before===after?slot.height:0),z:slot.z};
}

// One reusable bundle. Build the cylinder sides, end grain, buckles and
// straps only once. The straps stay on the curved outline of the stack.
export function boundLogs(b) {
  const bark=["#9a5832","#be7941","#805035","#a76235","#bb6935","#a96744","#985430"];
  const cut=["#e5a662","#f8c785","#df9d60"];
  const uv=[];
  // The standing trees, timber rigs, hoist, deck and receiving port all
  // use the same sRGB atlas. Opaque white is reserved for straps and iron.
  const grain=(k,z,num)=>{
    const angle=k*Math.PI/4+num*1.72;
    const x=z>0?64:192;
    return [(x+Math.cos(angle)*56)/256,(64+Math.sin(angle)*56)/atlasHeight];
  };
  let num=0;
  for(let row=0;row<2;row++) for(let i=0;i<4-row;i++,num++) {
    const cx=(i-1.5+row*.5)*.24,cy=row?.716:.32;
    const rx=.121,ry=.257,lo=-.486+Math.sin(num*4)*.014,hi=.486+Math.cos(num*5)*.014;
    const point=(k,z,r=1)=>[cx+Math.cos(k*Math.PI/4)*rx*r,cy+Math.sin(k*Math.PI/4)*ry*r,z];
    for(let k=0;k<8;k++) {
      // Only remove buried surfaces. The slings cover the outer seams.
      if(row || k===0 || k===3 || i===0 || i===3) {
        const a=k/8,c=(k+1)/8;
        const left=num%2===0?.01:.99;
        b.quad(point(k,lo),point(k+1,lo),point(k+1,hi),point(k,hi),bark[num],
          timberLight*(.84+.22*Math.sin((k+.5)*Math.PI/4)));
        uv.push(...barkUV(a,left),...barkUV(c,left),...barkUV(c,1-left),
                ...barkUV(a,left),...barkUV(c,1-left),...barkUV(a,1-left));
      }
      if(k>0 && k<7) for(const end of [-1,1]) {
        const z=end>0?hi:lo;
        b.face(point(0,z),point(k,z),point(k+1,z),cut[num%3],1.32);
        uv.push(...grain(0,z,num),...grain(k,z,num),...grain(k+1,z,num));
      }
    }
  }
  for(const z of [-.336,.336]) {
    b.box(0,.044,z,.987,.081,.088,"#86512e");
    const strap=(x,y)=>[[x,y,z-.024],[x,y,z+.024]];
    for(const s of [-1,1]) {
      const line=[strap(s*.49,.04),strap(s*.49,.36),strap(s*.364,.82),strap(s*.24,.99),strap(0,.99)];
      for(let j=1;j<line.length;j++) b.quad(...line[j-1],line[j][1],line[j][0],"#35423b");
      const x=s*.462;
      b.quad([x,.445,z-.048],[x,.445,z+.048],[x-s*.03,.56,z+.048],[x-s*.03,.56,z-.048],"#edad57");
    }
  }
  while(3*uv.length<2*b.ps.length) uv.push(.04,needleV(.91));
  return uv;
}

// Both the ship and the terminal need the same four moving silhouettes.
// Kept in the ship's along/across axes to avoid a second pass or light.
export function receivingSurface(material,source,quay=null) {
  const prior=material.onBeforeCompile;
  const key=material.customProgramCacheKey();
  material.customProgramCacheKey=()=>key+(quay?":quay-v1":":deck-v1");
  material.onBeforeCompile=function(shader,renderer) {
    prior.call(this,shader,renderer);
    if(quay) {
      shader.uniforms.gritTile=quay.tile;
      shader.uniforms.gritReady=quay.ready;
      shader.fragmentShader="uniform sampler2D gritTile; uniform float gritReady;\n"+shader.fragmentShader;
    }
    shader.uniforms.cargoFootprint=source.footprint;
    shader.uniforms.cargoHeight=source.height;
    shader.vertexShader="varying vec3 vSurface;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
      vSurface=position;
    `);
    shader.fragmentShader=`
      varying vec3 vSurface;
      uniform vec4 cargoFootprint[4];
      uniform vec4 cargoHeight;
      float cargoShade(vec2 p,float base) {
        float shade=0.;
        for(int i=0;i<4;i++) {
          vec4 f=cargoFootprint[i];
          if (f.z<=0.) continue;
          float d=max(0.,cargoHeight[i]-base);
          vec2 off=abs(p-f.xy+vec2(.09,.086)*d)-f.zw;
          float penumbra=.286+d*.21;
          float edge=max(off.x,off.y);
          shade=max(shade,(1.-smoothstep(-.08,penumbra,edge))*(.67-.136*d));
        }
        return max(0.,shade);
      }
    `+shader.fragmentShader.replace("#include <opaque_fragment>",quay?quayFloor:deckFloor);
  };
}
const deckFloor=`
  if(vSurface.y<1.244) {
    vec2 p=vec2(vSurface.z,-vSurface.x);
    float bridge=1.-smoothstep(-.14,.466,max(p.x+5.14,abs(p.y)-1.81));
    outgoingLight*=1.-max(.56*bridge,cargoShade(p,1.158));
  }
  #include <opaque_fragment>
`;
const quayFloor=`
  vec3 quayPos=vSurface-vec3(159.,0.,34.64);
  vec2 surface=quayPos.xz+quayPos.y*vec2(.47,.69);
  float chip=(texture2D(gritTile,surface*.244).g-.504)*gritReady;
  float grain=clamp(chip,-.36,.34);
  outgoingLight*=1.+grain*(vSurface.y<.83?1.29:.69);
  float stain=1.-smoothstep(-.051,.456,vSurface.y+.245*grain);
  outgoingLight*=mix(vec3(1.),vec3(.38,.52,.51),stain);
  float ribs=quayPos.z*19.93;
  float sharp=1.-smoothstep(1.97,4.25,fwidth(ribs));
  if(vSurface.y>.91 && abs(abs(quayPos.x)-17.712)<3.13 && abs(quayPos.z-5.113)<2.473) {
    outgoingLight*=.925+sharp*(.078+.21*cos(ribs));
  }
  if(vSurface.y<.89) {
    vec2 p=vSurface.xz-vec2(159.,31.);
    vec2 a=abs(p-vec2(.71,8.802));
    float track=abs(a.y-3.958);
    float under=1.-smoothstep(.056,.364,track);
    float rail=under*(1.-smoothstep(9.9,10.26,a.x));
    float shoe=1.-smoothstep(-.12,.744,max(abs(a.x-7.44)-.44,track-.83));
    vec2 store=abs(vec2(abs(p.x)-17.712,p.y-8.74))-vec2(3.21,2.52);
    float bins=1.-smoothstep(-.26,.94,max(store.x,store.y));
    float stall=smoothstep(14.1,17.92,p.y);
    float edge=max(.41*stall,max(.44*bins,.54*shoe));
    float boards=1.-smoothstep(.29,.847,max(abs(p.x-.74)-5.79,abs(p.y-8.63)-1.55));
    vec2 joint=abs(fract(p*vec2(.25,.32))-.5);
    float seam=smoothstep(.479,.5,max(joint.x,joint.y));
    float overhang=1.-smoothstep(.14,.43,min(abs(p.x+7.82),abs(p.x-6.98)));
    overhang=max(overhang,1.-smoothstep(.086,.346,abs(abs(p.y-6.58)-3.36)));
    overhang*=1.-smoothstep(7.43,8.11,abs(p.x+.42));
    overhang*=1.-smoothstep(12.74,13.2,p.y);
    outgoingLight*=1.-max(edge,max(.26*rail,.17*boards));
    outgoingLight*=1.-.153*seam-.143*overhang;
    outgoingLight*=1.-cargoShade(p,.831);
  }
  #include <opaque_fragment>
`;

export function cargoHold(Batch,Instances,Matrix,light,timber) {
  const b=new Batch();
  const uv=boundLogs(b);
  const source=b.mesh("");
  const Attribute=source.geometry.attributes.position.constructor;
  source.geometry.setAttribute("uv",new Attribute(uv,2));
  source.material.map=timber;
  const first=source.material;
  // A soft fill from the four deck lamps preserves dark bark and warm
  // end grain without a new point light or an extra render pass.
  first.customProgramCacheKey=()=>"saltwind-cargo-atlas";
  first.onBeforeCompile=shader=>{
    shader.uniforms.deckTime=light;
    shader.vertexShader="varying float vTimber;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>",`#include <begin_vertex>
        vTimber=.6+position.y*.25+instanceMatrix[3].y*.07;
      `);
    shader.fragmentShader="uniform vec4 deckTime; varying float vTimber;\n"+shader.fragmentShader.replace(
      "#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.39,.29,.184)*deckTime.z;
        outgoingLight*=vTimber;
        #include <opaque_fragment>
      `);
  };
  const mesh=new Instances(source.geometry,first,deckPlan(10000).length);
  mesh.name="BL-04 · lashed sawlogs";
  mesh.castShadow=false;
  mesh.receiveShadow=true;
  mesh.count=0;
  mesh.visible=false;
  const mat=new Matrix();
  let active=0;
  const footprint={value:new Float32Array(16)},height={value:new Float32Array(4)};
  function paint(qty,amount) {
    if(qty && active!==qty) {
      const plan=deckPlan(qty);
      mesh.count=plan.length;
      for(let i=0;i<plan.length;i++){
        const s=plan[i];
        mat.makeScale(s.width,s.height,s.length).setPosition(s.x,s.y,s.z);
        mesh.setMatrixAt(i,mat);
      }
      mesh.instanceMatrix.needsUpdate=true;
      mesh.computeBoundingSphere();
      active=qty;
    }
    mesh.count=stowed(amount,qty);
    mesh.visible=mesh.count>0;
    const profile=footprint.value;
    for(let i=0;i<4;i++) profile[4*i+2]=0;
    if(mesh.count>0) {
      const plan=deckPlan(qty);
      for(let i=0;i<mesh.count && !plan[i].row;i++) {
        const s=plan[i],start=s.bay*4;
        height.value[s.bay]=1.158;
        profile[start]=s.z;
        profile[start+1]=s.side?0:-s.x;
        profile[start+2]=s.length*.5;
        profile[start+3]=s.side?s.width+.026:s.width*.5;
      }
    }
  }
  // One shared draw surface for all bundles. With the long axes across
  // the carriage, even the long export logs clear the forklift mast.
  function bundle() {
    const load=new Instances(source.geometry,first,1);
    load.name="No. 4 · bound timber in transit";
    load.castShadow=false;
    load.receiveShadow=true;
    load.frustumCulled=false;
    load.userData.shape=qty=>{
      const slot=deckPlan(qty)[0];
      if(!slot || load.userData.qty===qty) return;
      load.userData.qty=qty;
      mat.makeRotationY(Math.PI/2);
      mat.elements[0]=mat.elements[10]=0;
      mat.elements[2]=-slot.width;
      mat.elements[8]=slot.length;
      mat.elements[5]=slot.height;
      mat.setPosition(0,0,0);
      load.setMatrixAt(0,mat);
      load.instanceMatrix.needsUpdate=true;
    };
    return load;
  }
  return {mesh,paint,footprint,height,bundle};
}
