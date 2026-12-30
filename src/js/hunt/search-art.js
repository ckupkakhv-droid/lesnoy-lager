// Each fork uses the same two or three landmarks. They face the path and
// are part of the existing static footprint batch. Nothing marks the answer.
export function depots(b,r,api) {
  const {rod}=api;
  const snow=r.def.biome===3;
  for(const post of r.posts) {
    const begin=b.ps.length/3;
    for(const p of post.xs) {
      const {x,z,side}=p;
      const wood=["#ac764a","#875632","#ba8756","#77533c"];
      const pale=snow?"#e3ecfd":"#d5b679";
      if(side<0) {
        // Split stump, heartwood, rings and three short oyster mushrooms.
        rod(b,[x,0,z],[x-.027,.55,z],.279,.215,"#795134",9);
        for(let i=0;i<9;i++) {
          const t=Math.PI*2*i/9;
          const off=Math.cos(t),f=Math.sin(t);
          rod(b,[x+.257*off,.012,z+f*.257],[x+.185*off-.027,.558,z+f*.185],.064,.049,wood[i%4],5);
        }
        for(let i=0;i<4;i++)
          rod(b,[x-.027,.548+.008*i,z],[x-.027,.56+.008*i,z],.218-i*.051,.218-i*.051,
            i===0?pale:i%2?wood[0]:pale,9);
        for(let i=0;i<3;i++)
          rod(b,[x-.042+.077*i,.234+i*.059,z+.226],[x-.042+.077*i,.271+i*.059,z+.226],.041,.09,"#eca765",7);
      } else if(side>0) {
        // A lichen-covered cairn crossed by a painted stripe.
        for(let j=0;j<3;j++) {
          const height=.027+j*.196;
          const dx=x+Math.sin(j*6.74)*.053;
          const width=.369-.054*j;
          rod(b,[dx,height-.052,z],[dx,height+.144,z+.012],width*.83,width,
            ["#615e5a","#756f65","#858172"][j],7);
          rod(b,[dx,height+.143,z+.012],[dx,height+.191,z],width,width*.835,
            j===2?pale:"#9a9a7e",7);
        }
        b.box(x,.252,z+.312,.206,.067,.038,"#f8dfa8",.021);
      } else {
        for(const s of [-1,1]) {
          rod(b,[x,.086,z],[x+s*.339,.642,z],.054,.017,"#6c4730");
          for(let j=0;j<5;j++) {
            const ang=j*.914+s;
            const u=x+s*.22+.16*Math.cos(ang),v=z+Math.sin(ang)*.137;
            rod(b,[u,.18+j*.072,v],[u,.462+j*.067,v],.184,.049,
              snow && j>2?"#dde5e2":j%2?"#536539":"#778947",5);
            rod(b,[u,.31+j*.076,v+.113],[u+.022,.375+j*.076,v+.099],.041,.033,"#c83f27",5);
          }
        }
      }
      // Three cap stones on the near lip, lit and dark faces alternating.
      for(let i=0;i<3;i++)
        rod(b,[x-.293+i*.15,.004,z+.467],[x-.282+i*.15,.049+.018*i,z+.46],
          .098,.066,snow?"#d2dee8":i%2?"#927447":"#998664",5);
    }
    post.first=begin;
    post.count=b.ps.length/3-begin;
  }
}

// One small mesh is swapped onto the muzzle only once the item is found.
export function makeFind(api,index) {
  const b=new api.Batch();
  const dark="#56382a",cloth="#efe2bd",brass="#e8b14b",metal="#555654",rim="#e1dbc2";
  const rod=(a,t,r,q,color,n=8)=>api.rod(b,a,t,r,q,color,n);
  // Narrow canvas loop. The find hangs below the teeth. At the final
  // handoff the hunter and the dog face each other, so repeat hardware on
  // the back where it would be visible from the side of the trail.
  for(const s of [-1,1]) rod([0,0,0],[s*.04,-.065,0],.01,.011,dark,6);
  if(index===0 || index===8) {
    const c=index?"#4576a1":"#c34328";
    b.box(0,-.132,0,.117,.136,.067,c,.19);
    b.box(-.018,-.073,0,.134,.039,.077,cloth,.19);
    b.box(.066,-.139,0,.046,.073,.053,c,-.278);
    if(index===8) {
      for(let i=0;i<4;i++)
        b.box(.055-i*.03,-.211-i*.002,0,.027,.061,.047,dark,.19);
      b.box(-.003,-.118,0,.121,.021,.069,brass,.19);
    } else {
      b.box(.013,-.207,0,.091,.031,.056,c,.19);
      for(const s of [-1,1]) b.box(0,-.125,.035*s,.03,.031,.009,brass,.75);
    }
  } else if(index===2 || index===7) {
    const lens=index===7;
    const frame=lens?metal:brass;
    rod([0,-.129,-.032],[0,-.129,.032],.089,.089,frame,14);
    for(const s of [-1,1]) {
      rod([0,-.129,.031*s],[0,-.129,.04*s],.073,.073,lens?"#64b6c3":cloth,14);
      if(lens) {
        b.box(-.025,-.12,.041*s,.018,.081,.007,"#d2fffa",-.72);
        b.box(.012,-.097,.041*s,.022,.025,.007,"#94dfe2",-.72);
      } else {
        b.box(0,-.129,.041*s,.018,.122,.009,"#b53d2a",-.72);
        b.box(0,-.129,.047*s,.017,.017,.006,metal);
      }
    }
  } else if(index===10) {
    // Short steel whistle, flared resonator and dark air slot.
    rod([-.029,-.119,-.047],[-.029,-.119,.047],.067,.067,brass,10);
    b.box(.062,-.121,0,.141,.063,.085,brass,.05);
    b.box(.043,-.089,0,.026,.006,.048,dark,.05);
    for(const s of [-1,1])
      rod([-.029,-.119,s*.047],[-.029,-.119,s*.052],.042,.045,metal,10);
    b.box(.13,-.116,0,.019,.077,.092,metal,.05);
  } else if([4,5,9].includes(index)) {
    const map=index===9,thermos=index===4;
    const c=map?cloth:thermos?"#496b5d":"#9a5834";
    rod([-.117,-.105,0],[.117,-.105,0],.056,.056,c,10);
    for(const s of [-1,1]) {
      const x=s*(map?.061:.102);
      rod([x,-.105,0],[x+s*.024,-.105,0],.06,.06,thermos?rim:map?dark:brass,10);
    }
    if(thermos) {
      rod([.118,-.105,0],[.155,-.105,0],.037,.036,metal,9);
      b.box(-.023,-.158,.005,.116,.023,.054,metal);
    } else if(map) {
      rod([-.122,-.106,0],[-.116,-.106,0],.032,.032,dark);
      b.box(0,-.117,.052,.03,.062,.012,"#a44c32",.64);
    } else b.box(0,-.121,.059,.046,.04,.014,"#ae3f28",.75);
  } else if(index===6) {
    b.box(0,-.131,0,.215,.155,.087,"#e1e3c9");
    b.box(0,-.07,0,.222,.029,.092,"#38655f");
    for(const s of [-1,1]) {
      b.box(0,-.142,.044*s,.032,.088,.008,"#36725a");
      b.box(0,-.142,.044*s,.088,.032,.008,"#36725a");
    }
  } else if(index===11) {
    b.box(0,-.134,0,.23,.158,.131,"#bf8748");
    b.box(0,-.134,0,.036,.164,.135,cloth);
    b.box(0,-.134,0,.234,.028,.139,cloth);
    b.box(-.065,-.101,.066,.059,.035,.009,"#3b7166",.16);
  } else {
    const bag=index===3;
    b.box(0,-.135,0,.192,.151,.078,bag?"#a26135":"#496e63");
    b.box(0,-.098,.039,.194,.077,.019,bag?"#7a472c":cloth);
    b.box(.027,-.121,.056,.036,.043,.016,brass);
    b.box(-.081,-.136,0,.031,.148,.083,dark);
    if(bag) b.box(0,-.16,-.037,.15,.081,.056,"#87522d");
    else b.box(.03,-.186,0,.018,.089,.082,"#a53b2d");
  }
  const mesh=b.mesh("Iskra · retrieved gear");
  mesh.castShadow=mesh.receiveShadow=false;
  mesh.rotation.y=.43;
  return mesh;
}

export function noseCamera(camera,focus,origin,r,aspect,s,aperture) {
  const p=r.dog,f=r.fork,h=r.hero;
  // Keep the line of sight parallel to the path during decisions.
  // Only cut to the side once the scent is no longer a choice.
  const together=r.phase==="nose" || r.phase==="returnDog" || r.phase==="give" || r.phase==="finish";
  const arrive=r.phase==="fetch";
  const intro=r.phase==="nose";
  const fit=1/Math.max(.16,aspect*aperture);
  let x,z,y,dx,dz,dy;
  if(together) {
    x=h.x+(p.x-h.x)*.57;
    z=h.z+(p.z-h.z)*.54;
    y=.619;
    const dist=Math.max(2.68,(intro?1.26:1.13)*fit);
    dx=(intro?-.16:-.25)*dist;dy=.271*dist;dz=.934*dist;
  } else if(arrive) {
    x=p.x;z=p.z;y=.542;
    const dist=Math.max(2.16,fit*.953);
    dx=dist*(p.x>0?-.761:.761);dy=.247*dist;dz=.605*dist;
  } else {
    x=0;z=f.z+1.99;y=.32;
    const dist=Math.max(6.7,fit*2.92);
    dx=0;dy=dist*.699;dz=dist*.701;
  }
  camera.position.lerp(origin.set(x+dx,y+dy,z+dz),s);
  focus.lerp(origin.set(x,y,z),s);
  camera.lookAt(focus);
  camera.updateMatrixWorld();
}
