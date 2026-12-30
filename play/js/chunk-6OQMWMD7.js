var k=Object.freeze({x:-45.04,z:-99.33}),d=Object.freeze({brace:{name:["Стальные крепи","Steel supports"],iron:10,coal:4,metal:0,time:10,effect:["С крепями можно углубить штольню до II без плавильни II. Вагонетка ездит на 25% быстрее.","Unlock Adit II without a level II smelter. The ore cart runs 25% faster."]},drum:{name:["Барабан лебёдки","Winch drum"],iron:14,coal:8,metal:2,time:14,effect:["Портовый кран грузит брёвна на 25% быстрее.","Speeds up all cargo crane operations by 25%."]},axle:{name:["Ведущие мосты","Drive axles"],iron:18,coal:12,metal:4,time:16,effect:["Все бригады едут за лесом и обратно на 25% быстрее.","All crews drive to the logging sites and back 25% faster."]},rings:{name:["Швартовные кольца","Mooring rings"],iron:6,coal:4,metal:0,time:12,price:154,effect:["Верфь платит 154 $ за партию колец. Заказ можно повторять.","The shipyard pays $154 per batch of rings. Repeat as often as you like."]}}),g=Object.keys(d),z=["iron","coal","metal"],O=e=>Number.isSafeInteger(e)&&e>0?Math.min(1e9,e):0,b=(e,t)=>t==="rings"?e.sold>0:e[t]===!0;function v(e,t,o){if(!t?.open||!(t.largest>=1e3)||!(o?.phase>=2)||e?.installed!==!0)return null;let r={installed:!0,brace:e.brace===!0,drum:e.drum===!0,axle:e.axle===!0,sold:O(e.sold),last:"",job:"",left:0};g.includes(e.last)&&b(r,e.last)&&(r.last=e.last);let n=e.job;return g.includes(n)&&(n==="rings"||!b(r,n))&&Number.isFinite(e.left)&&e.left>0&&e.left<=d[n].time&&(r.job=n,r.left=e.left),r}function R(e){if(e.expedition?.forge)return"ready";if(!e.expedition?.anchored||!e.expedition.started||!e.port160?.open||!(e.port160.largest>=1e3))return"voyage";if(!(e.mine184?.phase>=2))return"hamlet";let t=e.world?.hero;return t&&Math.abs(t.x-k.x)<2.55&&Math.abs(t.z-k.z)<1.48?"clear":e.mine184.cash>=2450?"buy":"cash"}function U(e,t){if(t!=="foundry/2450"||R(e)!=="buy")return!1;let o=v({installed:!0},e.port160,e.mine184);return o?(e.mine184.cash-=2450,e.expedition.spent=Math.min(9e12,e.expedition.spent+2450),e.expedition.forge=o,!0):!1}function E(e,t){let o=e.expedition?.forge,r=e.mine184?.haul?.store;if(!o?.installed||!r||!g.includes(t)||o.job||t!=="rings"&&b(o,t))return!1;let n=d[t];return(!n.price||e.mine184.cash<=9e12-n.price)&&z.every(i=>Number.isSafeInteger(r[i])&&r[i]>=n[i])}function W(e,t){if(!E(e,t))return!1;let o=e.mine184.haul.store,r=e.expedition.forge,n=d[t];for(let i of z)o[i]-=n[i];return r.job=t,r.left=n.time,!0}function A(e,t){let o=e.expedition?.forge;if(!o?.job||!Number.isFinite(t)||t<=0||!g.includes(o.job))return!1;let r=o.job,n=d[r];if(o.left=Math.max(0,o.left-t),o.left>1e-7)return!1;if(n.price){if(e.mine184.cash>9e12-n.price)return o.left=1e-7,!1;e.mine184.cash+=n.price,o.sold=Math.min(1e9,o.sold+1)}else o[r]=!0;return o.last=r,o.job="",o.left=0,!0}function V(e,t){return t?.axle&&(e.phase==="out"||e.phase==="haul")?1.25:1}function H(e){return e?.job?Math.min(1,Math.max(0,1-e.left/d[e.job].time)):e?.last?1:0}var p=Object.freeze({48:{seconds:18,dollars:90,coins:1e3},200:{seconds:22,dollars:420,coins:4200},500:{seconds:26,dollars:1100,coins:9400,legacy:16e3},1e3:{seconds:36,dollars:2300,coins:18e3,legacy:34750,previous:500,level:3},5e3:{seconds:60,dollars:12500,coins:75e3,legacy:192500,previous:1e3,level:3},1e4:{seconds:80,dollars:27e3,coins:14e4,previous:5e3,level:3}}),Q=Object.keys(p).map(Number);var N=6,q=8,_=2100,P=3800,I=30,y=(e,t=9e12)=>Number.isSafeInteger(e)?Math.min(t,Math.max(0,e)):0,S="harbor",x=Object.freeze({tractor:{prices:[75,320,900],rates:[1,2,4,8],name:["Лесные тягачи","Haul tractors"],icon:"tractor"},crane:{prices:[90,380,1e3],rates:[48,96,192,384],name:["Лебёдка крана","Cargo winch"],icon:"winch"},mill:{prices:[90,290,740],rates:[1,1.35,1.7,2.1],name:["Ленточная пила","Band saw"],icon:"saw"},drill:{prices:[85,260,650],rates:[1,1.5,2,3],name:["Буровой молот","Power drill"],icon:"drill"},beacon:{prices:[420],name:["Маяк бухты","Harbor beacon"],icon:"beacon",unlock:500},pilot:{prices:[4600,14e3],rates:[1,1.5,2],name:["Лоцманский катер","Pilot boat"],icon:"pilot",unlock:1e3,second:1e4}});function F(e,t){let o=p[e];return!!(t?.open&&Number.isSafeInteger(e)&&o&&(!o.level||t.works172.level>=o.level)&&(!o.previous||t.largest>=o.previous))}function m(e,t=S){let o=p[e];if(!Number.isSafeInteger(e)||!o)return null;let r=t!==S&&!!o.legacy;return{qty:e,coins:r?o.legacy:o.coins,dollars:o.dollars,till:r}}function Y(e){if(!e||!p[+e.qty])return null;let t=m(+e.qty,e.till?"":S);if(!e.dollars){let{coins:o,qty:r}=m(+e.qty,"");return{qty:r,coins:o,dollars:0,till:!0}}return t}function L(e,t,o){let r=p[1e4].dollars;if(!t?.open||t.largest!==1e4)return null;let n=(l,u,f)=>Number.isSafeInteger(l)&&l>=u&&l<=f,i=l=>n(l?.trips,1,t.done)&&n(l.logs,1e4,t.shipped)&&n(l.dollars,r,t.dollars),s={trips:t.done,logs:t.shipped,dollars:t.dollars};if(!i(s))return null;let a=i(e)?e:s,c=a.captain??o;return{trips:a.trips,logs:a.logs,dollars:a.dollars,captain:c==="goblin"?"goblin":"forester",opened:a.opened===!0}}function Z(e,t,o,r,n){let s=(t?.stamped===10||!!o?.open)&&e?.started===!0,a=s&&(o?.open||e.anchored===!0),c=s&&!a&&Number.isFinite(e.casting)?Math.max(0,Math.min(q,e.casting)):0,l={};for(let[h,T]of Object.entries(x))l[h]=s?y(e?.kits?.[h],T.prices.length):0;let u=e?.repeatLeft===void 0?0:e.repeatLeft,f=l.beacon&&F(e?.repeat,o)&&Number.isInteger(u)&&u>=0&&u<=5?e.repeat:0;return{started:s,anchored:a,casting:c,forge:s?v(e.forge,o,n):null,charter:s?L(e.charter,o,r):null,shift:s&&o?.order?.state==="loading"&&Number.isFinite(e.shift)?Math.min(15,Math.max(0,e.shift)):0,credit:s?y(e.credit,_+(a?P:0)):0,kits:l,spent:s?y(e?.spent):0,repeat:f,repeatLeft:f?u:0,repeatSailing:!!(f&&e.repeatSailing===!0&&o.order?.qty===f&&o.order.state==="sailing"&&o.ship.phase==="sailing")}}function w(e){return e.campJournal?.stamped===10||!!e.port160?.open}function ee(e){let t=e.expedition;if(!w(e)||!t||t.started)return!1;let o=e.port160;return t.started=!0,t.charter=L(null,o,e.heroKind),t.anchored=!!(o.open||o.works172.left>0),t.credit=!t.anchored&&!e.mine184.phase&&!e.mine184.building?_:0,!0}function te(e){let t=e.expedition,o=e.mine184?.haul?.store;return!t?.started||t.anchored||t.casting||!e.mine184.phase||!(o?.iron>=N)?!1:(o.iron-=N,t.casting=q,!0)}function oe(e,t){let o=e.expedition;return!o?.casting||!o.started||o.anchored||!Number.isFinite(t)||t<=0||(o.casting=Math.max(0,o.casting-t),o.casting>1e-7)?!1:(o.casting=0,o.anchored=!0,!e.port160.open&&!e.port160.works172.left&&(o.credit+=P),!0)}function re(e,t,o,r,n,i){if(!r||!e.expedition.started||!Number.isSafeInteger(o)||o<0)return null;let s=Math.max(0,r.boards-n),a=Math.min(s,i),c=s-a,l=r.coins+c*I,u=Math.min(l,e.expedition.credit),f=l-u,h=[t,o,n,a,u,f].join("/");return{place:t,stage:o,need:s,own:a,imported:c,plankPrice:I,total:l,credit:u,coins:f,token:h}}function ne(e,t,o,r){if(!t||t.token!==o||t.coins>e.coins||t.credit>e.expedition.credit)return!1;let n=0;for(let[i,s]of r){if(new Set(s).size!==s.length||s.some(a=>!i[a]?.startsWith("plank_")))return!1;n+=s.length}if(n!==t.own)return!1;for(let[i,s]of r)for(let a of s.sort((c,l)=>l-c))i.splice(a,1);return e.expedition.credit-=t.credit,e.coins-=t.coins,!0}function G(e,t){let o=x[t];if(!Object.hasOwn(x,t)||!e.expedition?.started||o.unlock&&e.port160.largest<o.unlock)return null;let r=e.expedition.kits[t];return!Number.isInteger(r)||!o.prices[r]||r&&o.second&&e.port160.largest<o.second?null:{price:o.prices[r],level:r,token:t+"/"+r+"/"+o.prices[r]}}function ie(e,t,o){let r=G(e,t);return!r||r.token!==o||!(e.mine184.cash>=r.price)?!1:(e.mine184.cash-=r.price,e.expedition.spent=Math.min(9e12,e.expedition.spent+r.price),e.expedition.kits[t]++,!0)}function se(e,t){let o=e?.expedition?.kits?.[t]||0;return x[t].rates[o]}var D=Object.freeze([1,3,5,0]);function ae(e,t,o=0){let r=e.expedition;return!r?.started||!r.kits.beacon||!D.includes(o)||t!==0&&(r.repeat||!F(t,e.port160))?!1:(r.repeat=t,r.repeatLeft=t?o:0,r.repeatSailing=!1,!0)}function le(e){let{repeat:t,repeatLeft:o,repeatSailing:r}=e.expedition;if(!t)return null;let{order:n,ship:i}=e.port160,s=n?.qty===t&&(i.phase!=="sailing"||r),a=m(t),c=o||1,l=s?m(t,n.terms??""):a;return{qty:t,left:o,current:s,waiting:!!n&&!s,logs:t*c,coins:a.coins*(c-1)+l.coins,dollars:a.dollars*c,till:l.till}}function K(e){return Object.values(e.expedition.kits).reduce((t,o)=>t+o,0)}function ce(e){let t=e.expedition,o=e.port160;return!t?.started||!t.anchored?11:o.done?o.largest<500||o.works172.level<2||K(e)<2?13:o.largest>=1e4?15:14:12}function ue(e,t,o,r){if(t.order!==o||!o||t.ship.phase!=="sailing"||o.state!=="sailing"||r!==o.qty)return!1;let n=m(o.qty,o.terms??"");if(!n||t.ship.elapsed<p[n.qty].seconds||!e.mine184||e.mine184.cash>9e12-n.dollars)return!1;let i=e.expedition;return i?.repeatSailing&&(i.repeatSailing=!1,i.repeat===o.qty&&i.repeatLeft&&--i.repeatLeft===0&&(i.repeat=0)),t.order=null,t.done++,t.shipped+=n.qty,t.gross=Math.min(Number.MAX_SAFE_INTEGER,t.gross+n.coins),t.dollars=Math.min(Number.MAX_SAFE_INTEGER,(t.dollars||0)+n.dollars),t.largest=Math.max(t.largest,n.qty),n.qty===1e4&&i?.started&&!i.charter&&(i.charter=L(null,t,e.heroKind)),t.last=n,t.ship.phase="return",t.ship.elapsed=t.ship.progress=0,e.mine184.cash+=n.dollars,n.till?e.table=(e.table||0)+n.coins:e.coins+=n.coins,e.stats&&(e.stats.earned=(e.stats.earned||0)+n.coins),!0}function me(e,t){let o=e.material;return o.customProgramCacheKey=()=>"pass-tools-v1",o.onBeforeCompile=r=>{r.uniforms.soot=t.campGround238.districts.districtNoise,r.vertexShader=`varying vec3 steelLocal,steelSide,steelWorld;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      steelLocal=position;steelSide=abs(normal);
      steelWorld=(modelMatrix*vec4(position,1.)).xyz;
    `),r.fragmentShader=`varying vec3 steelLocal,steelSide,steelWorld;
      uniform sampler2D soot;
`+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 metalColour=diffuseColor.rgb;
      float enamel=smoothstep(.22,.53,metalColour.r-metalColour.b);
      float steel=1.-smoothstep(.004,.072,metalColour.r-metalColour.b);
      float timber=(1.-steel)*(1.-enamel);
      vec2 steelUV=steelSide.y>.77?steelLocal.xz:vec2(steelSide.x>.62?steelLocal.z:steelLocal.x,steelLocal.y);
      if(steelSide.x>.84 && steelLocal.y>2.58) steelUV=steelUV.yx;
      vec2 u=steelUV*vec2(4.,1.);
      float rust=texture2D(soot,steelUV*.205).r;
      float grain=texture2D(soot,(u+rust*.081)*vec2(.359,.078)).r;
      float pith=texture2D(soot,u*.37).r;
      float bruise=smoothstep(.55,.91,grain*.54+rust*.79);
      float slope=smoothstep(.58,.91,steelSide.y)*smoothstep(1.12,1.7,steelWorld.y);
      float weathering=1.-slope*steel*.706;
      diffuseColor.rgb*=1.+weathering*((.14+.48*timber)*(grain-.5)+.21*(pith-.5)-.26*bruise);
      diffuseColor.rgb+=vec3(.099,.057,.029)*(1.-timber)*bruise*weathering*max(0.,2.*pith-.86);
      diffuseColor.rgb*=.51+.49*smoothstep(.03,.54,steelWorld.y);
    `).replace("#include <opaque_fragment>",`
      vec3 ray=reflect(-normalize(vViewPosition),normal)*mat3(viewMatrix);
      float hedge=smoothstep(.15,.43,ray.y);
      float tunnel=1.-smoothstep(-56.9,-53.8,steelWorld.x);
      float seamGlare=smoothstep(.934,.996,dot(ray,normalize(vec3(.82,.43,-.38))));
      float edge=1.-abs(dot(normal,normalize(vViewPosition)));
      float gleam=.61*edge*edge+.31*hedge;
      gleam+=slope*.053*(.5+sin(ray.x*12.+ray.z*6.)*.5);
      vec3 ironSpec=mix(vec3(.035,.058,.081),vec3(.29,.393,.441),gleam);
      ironSpec+=vec3(.72,.47,.18)*seamGlare;
      outgoingLight+=(.1+steel*.54+enamel*.14)*ironSpec*(1.-.4*bruise)*(.76-.25*tunnel);
      outgoingLight+=diffuseColor.rgb*vec3(.166,.128,.081)*tunnel;
      outgoingLight/=1.+.42*tunnel*outgoingLight;
      #include <opaque_fragment>`)},e}function he(e,t,o){e.customProgramCacheKey=()=>o?"forwarder-enamel-v4":e.transparent?"forwarder-glass-v1":"forwarder-windows-v3",e.onBeforeCompile=r=>{r.uniforms.dayColour=t,o&&(r.uniforms.chassisGrain=o.soot,r.uniforms.beaconTime=o.clock,r.defines={...r.defines,FOREST_TRUCK:1}),r.vertexShader=`attribute float surface; varying float coating; varying vec3 localCab;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        coating=surface;
        localCab=position;
      `),r.fragmentShader=(o?`uniform float beaconTime; uniform sampler2D chassisGrain;
`:"")+`uniform vec4 dayColour; varying float coating; varying vec3 localCab;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
        float night=dayColour.z;
        #ifdef FOREST_TRUCK
        if(coating>2.5) {
          vec2 lens=normalize(localCab.xz-vec2(.443,.681)+vec2(.0003));
          vec2 direction=vec2(cos(beaconTime*4.17),sin(beaconTime*4.17));
          float amber=smoothstep(.25,.987,dot(lens,direction));
          outgoingLight+=vec3(1.,.288,.018)*(.32+amber*(1.52+.72*night));
        } else
        #endif
        if(coating>1.5) {
          outgoingLight+=(localCab.z<0.?vec3(1.91,.074,.012):vec3(3.41,1.56,.36))*(.18+.82*night);
        } else {
          vec3 eye=normalize(vViewPosition);
          vec3 bounce=reflect(-eye,normal);
          vec3 world=vec3(bounce*mat3(viewMatrix));
          float shine=clamp(dot(bounce,normalize(vec3(.33,.86,.27))),0.,1.);
          if(coating>.5) {
            float t=world.x*4.+world.z*2.;
            float line=.12+.08*sin(t*2.15)+.04*sin(t*7.7)+.09*(localCab.y-1.6);
            float horizon=smoothstep(line-.046,line+.055,world.y);
            float streak=smoothstep(.45,.46,localCab.y*.31+localCab.x*.24)*
              (1.-smoothstep(.48,.53,localCab.y*.31+localCab.x*.24));
            vec3 sky=mix(vec3(.047,.134,.109),vec3(.31,.562,.664),horizon);
            float edge=pow(max(0.,1.-abs(dot(eye,normal))),2.);
            outgoingLight=mix(outgoingLight*.34,sky,(.35+edge*.49)*(1.-night*.8));
            outgoingLight+=vec3(.135,.18,.19)*(.04+.65*streak+pow(shine,14.))*(1.-night*.85);
            outgoingLight+=vec3(.112,.047,.015)*night*smoothstep(1.84,2.1,localCab.y);
            diffuseColor.a=min(1.,diffuseColor.a+.38*edge+.094*streak);
          } else {
            float dirt=1.-smoothstep(.16,1.32,localCab.y);
            #ifdef FOREST_TRUCK
            // Model-space spray, so dried mud stays on the door and the
            // step while the cab leans. No added draw pass for the enamel.
            vec3 axis=abs(normal*mat3(viewMatrix));
            vec2 uv=axis.y>.72?localCab.xz:vec2(axis.x>.7?localCab.z:localCab.x,localCab.y);
            float grit=texture2D(chassisGrain,uv*.219).r;
            float dirtHue=texture2D(chassisGrain,uv*.083).r;
            float grime=smoothstep(.54,.86,.51*grit+.73*dirtHue)*dirt;
            float shineEdge=1.-abs(dot(eye,normal));
            float spec=shineEdge*shineEdge*(.037+.123*smoothstep(-.1,.62,world.y));
            float paint=smoothstep(.073,.42,diffuseColor.r-diffuseColor.b);
            outgoingLight*=1.+(.44*dirt+.101)*(grit-.5);
            outgoingLight=mix(outgoingLight,vec3(.205,.105,.041)*(.99-.73*night),.78*grime);
            vec3 forestSky=mix(vec3(.211,.291,.284),vec3(.731,.831,.902),smoothstep(.1,.37,world.y));
            outgoingLight+=forestSky*(spec+.013*paint)*(1.-.81*night)*(1.-grime);
            #else
            float dirtHue=fract(dot(floor(localCab*21.),vec3(.378,.673,.449)));
            #endif
            outgoingLight=mix(outgoingLight,outgoingLight*vec3(.71,.63,.54),dirt*dirtHue);
            outgoingLight+=vec3(.86,.64,.44)*(.11*pow(shine,22.)+.025*max(0.,world.y))*(1.-night);
          }
        }
        #include <opaque_fragment>
      `)}}export{k as a,d as b,g as c,R as d,U as e,E as f,W as g,A as h,V as i,H as j,p as k,Q as l,N as m,q as n,S as o,x as p,F as q,m as r,Y as s,Z as t,w as u,ee as v,te as w,oe as x,re as y,ne as z,G as A,ie as B,se as C,D,ae as E,le as F,K as G,ce as H,ue as I,me as J,he as K};
