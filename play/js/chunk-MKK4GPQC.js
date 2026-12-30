var D=[2.4,4].map(t=>({x:Math.cos(t)*1.9,z:Math.sin(t)*1.9,yaw:t,length:1.3,radius:.2}));function A(t,p){let d=8175705,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,r={x:t.warehouse.x+2.75,z:t.warehouse.z+1.75},s=[],a=[],c=(e,n,i,l,m,f)=>s.push([e,n,i,l,m,f]);for(let e of D){let n=(e.length-.13)*Math.cos(e.yaw),i=(e.length-.13)*Math.sin(e.yaw),l=e.x-.5*n,m=e.z-.5*i;c(l-.15,m-.06,n,i,.49,.59),c(l,m,n,i,.34,1)}c(r.x-.12,r.z-.05,.09,.04,.57,.97),c(r.x-.56,r.z-.26,.39,.18,.12,.48);let o=[[-2.7,1.66],[-2.12,.53],[-2.03,3.54],[-1.4,4.2],[-.42,3.56],[1.32,4.44],[1.86,3.63],[2.57,2.52],[3.38,1.65],[1.64,.52],[2.46,-.44],[4.57,-1.45],[5.67,-2.14],[6.66,-3.69],[-2.59,-1.39],[-4.6,.65],[-5.37,.15],[-6.65,1.82],[2.75,-6.69]];for(let e=0;e<o.length;e++){let[n,i]=o[e];for(let l=0;l<8;l++){let m=h()*6.28,f=l?.25+.78*h():0,u=n+f*Math.cos(m),g=i+f*Math.sin(m)*.67;if(p.room(u,g)<-.04||p.track(u,g)<.8||Math.hypot(u,g)<2.26)continue;let v=(.62+h()*.54)*(1-f*.38);a.push({x:u,z:g,size:v,yaw:h()*6.28,kind:l===0?e%3+1:0}),c(u-.105*v,g-.04*v,.11*v,.04*v,.24*v,.49)}}return{stump:r,shadows:s,shoots:a}}function C(t,p,d){for(let[h,r,s,a,c,o]of t.shadows){let e=s*s+a*a||1;p(h,r,h+s,r+a,c,(n,i,l)=>{let m=Math.max(0,Math.min(1,(i*s+l*a)/e)),f=Math.hypot(i-s*m,l-a*m)/c;if(f>=1)return;let u=1-f*f*(3-2*f);d[n+2]=Math.max(d[n+2],Math.round(255*o*u))})}}function q(t,p,d){let h=Math.PI*2,r=t.ps.length/3;for(let{x:a,z:c,size:o,yaw:e,kind:n}of d){let i=p.offsetAt(a,c),l=(f,u,g)=>[a+o*u*Math.cos(f),i+o*g,c+o*u*Math.sin(f)];for(let f=0;f<6;f++){let u=f*2.4+e,g=.18+.075*Math.cos(2.4*f-1.6)+.025*Math.sin(e),v=.59+f*.034,b=l(u+v,.071,-.014),x=l(u-v,.071,-.014),M=l(u+.09,.19+.052*Math.sin(f+e),g),y=l(u,.061,.042);t.face(b,M,y,f%2?"#829b45":"#9da94b"),t.face(y,M,x,f%2?"#687f3b":"#748637");for(let z=t.cs.length-18;z<t.cs.length;z+=9)for(let L=0;L<3;L++)t.cs[z+L]*=.42,t.cs[z+3+L]*=1.42,t.cs[z+6+L]*=.64}if(!n)continue;let m=["","#f39153","#a79ae3","#ffd06a"][n];for(let f=0;f<3;f++){let u=e+f*h/3,g=.32+.12*Math.sin(u+.3),[v,b,x]=l(u,.12,g);t.face(l(u+.36,.043,-.01),[v,b,x],l(u-.36,.043,-.01),"#688a41");let M=(y,z,L)=>[v+o*z*Math.cos(y),b+o*L,x+o*z*Math.sin(y)];for(let y=0;y<5;y++){let z=u+y*h/5;t.face([v,b,x],M(z+.54,.062,.032),M(z-.54,.062,.039),m,.84+.06*y)}t.face(M(0,.028,.024),M(-2,.028,.021),M(2,.028,.02),"#ffe793",1.22)}}let s=t.ps.length/3;return a=>{for(let c=r;c<s;c++){let o=a.getX(c)*.27,e=a.getZ(c)*.27;a.setXYZ(c,o,Math.sqrt(1-o*o-e*e),e)}}}function I(t,p,d){let h=q(t,p,d.shoots),{x:r,z:s}=d.stump;for(let e=0;e<17;e++){let n=e*2.4,i=.42+.21*(1+Math.sin(e*17)),l=r+Math.cos(n)*i,m=s+Math.sin(n)*i,f=p.offsetAt(l,m)+.022;t.face([l-.042,f,m-.018],[l+.04,f+.018,m+.052*Math.sin(e)],[l+.06,f,m-.024],["#b77845","#efc081","#cb9258"][e%3])}let a=[r-.09,.57,s],c=-.91,o=(e,n,i,l,m,f)=>t.box(a[0]+e*Math.cos(c)-n*Math.sin(c),a[1]+e*Math.sin(c)+n*Math.cos(c),s,i,l,m,f,c);return o(0,.38,.077,.84,.075,"#9b562f"),o(.008,.66,.095,.25,.093,"#b64429"),o(.01,.806,.111,.051,.098,"#6f351f"),o(-.04,0,.26,.154,.112,"#475052"),o(.124,-.01,.14,.212,.088,"#859295"),o(.198,-.01,.043,.245,.054,"#d7e3de"),o(-.11,0,.073,.173,.127,"#5e6a70"),h}function B(t,p,d,h,r,s){let a=(n,i)=>t.map((l,m)=>{let f=l+(p[m]-l)*n,u=d[m]+(h[m]-d[m])*n;return(f+(u-f)*i)*(m===1?1:1.024)}),c=.12+.08*Math.sin(4.2*r),o=.79+.14*Math.cos(1.7*r),e=r%3===0?"#5d3c28":"#c68c56";s(a(.29,c),a(.34,o),a(.49,c+.18),e,.84),s(a(.69,1-o),a(.58,.8),a(.78,.68),"#5b3928",.8)}function _(t,p){Object.assign(t.uniforms,p.campGround238.districts)}var H=`
uniform sampler2D districtNoise, districtInk, districtLitter;
uniform vec4 districtLight;

float groundNoise(vec2 p) {
  vec2 q=fract(p);
  q=q*q*(3.-2.*q);
  return texture2D(districtNoise,(floor(p)+q+.5)/128.).r;
}
float contact(vec2 p,vec2 origin,vec2 size,float spread) {
  vec2 v=max(vec2(0.),abs(p-origin)-size)/spread;
  float t=max(0.,1.-dot(v,v));
  return t*t;
}
vec3 pathWatercolour(vec2 p,vec3 base,float broad,float fine) {
  vec2 offset=vec2(fine*.31,broad*.27);
  vec2 specks=texture2D(districtInk,(p+offset)*.172).rg-vec2(128./255.);
  vec4 leaf=texture2D(districtLitter,p*.398+offset*.18);
  float daylight=1.-districtLight.z;
  float stroke=leaf.r-.52;
  float field=smoothstep(.15,.83,broad*.52+fine*.27+leaf.r*.21);
  float turf=smoothstep(-.012,.084,base.g-base.r);
  vec3 shade=mix(vec3(.48,.66,.82),vec3(1.09,1.08,.93),field);
  float streak=(p.x+p.y*.46)*1.59+broad*4.05+fine*.65+districtLight.w;
  float beam=smoothstep(.23,.94,sin(streak))*smoothstep(.2,.72,fine+stroke*.28);
  base*=mix(vec3(.77,.90,1.03),shade,daylight);
  base+=base*daylight*beam*vec3(.29,.215,.055);
  base*=mix(vec3(1.),vec3(.84,.966,.97),turf);
  base*=1.+stroke*.29+(leaf.a-.58)*.12+(specks.x+.35*specks.y)*1.33;
  base*=1.-leaf.b*(.23-.13*turf);
  base=mix(base,vec3(.46,.395,.126),leaf.g*turf*(.14+.26*field));
  vec2 foot=p-districtLight.xy;
  vec2 contactPoint=vec2(foot.x-foot.y*.46+.22,foot.y*1.67);
  float hero=max(0.,1.-dot(contactPoint,contactPoint));
  return base*(1.-.44*hero*hero);
}`,N=`
  float porch=contact(p,vec2(-43.32,-36.52),vec2(1.77,1.98),.82);
  float eating=contact(p,vec2(-42.58,-34.06),vec2(.73,.41),.53);
  float delivery=contact(p,vec2(-43.,-33.),vec2(.63,.39),.36);
  float warm=contact(p,vec2(-43.25,-34.81),vec2(1.39,.24),1.72);
  col*=1.-max(max(.52*porch,.42*eating),.36*delivery);
  col+=districtLight.z*vec3(.476,.217,.022)*warm;
`,Y=`
  float platform=contact(p,vec2(-55.62,-27.94),vec2(.91,.55),.45);
  float post=contact(p,vec2(-56.87,-30.65),vec2(.18,.15),.41);
  float gravel=1.-smoothstep(.65,1.16,ballast+.18*f);
  land*=1.-max(max(.5*platform,.43*post),.37*gravel);
  land+=districtLight.z*vec3(.5,.205,.03)*contact(p,vec2(-55.,-27.55),vec2(0.),1.81);
`,K=`
  float stand=contact(p,vec2(-141.,-30.7),vec2(.45,.32),.58);
  float gate=contact(p,vec2(-134.8,-30.6),vec2(.45,.32),.58);
  float lobby=contact(p,vec2(-140.47,-33.5),vec2(2.67,1.57),.85)*step(1.5,trailStage);
  float warm=contact(p,vec2(-140.41,-31.85),vec2(1.3,0.),2.11)*step(1.5,trailStage);
  grove*=1.-max(max(.44*gate,.49*stand),.62*lobby);
  grove+=vec3(.58,.253,.03)*districtLight.z*warm;
  if (p.x > -134. && p.x < -129. && p.y < -30. && p.y > -37.) {
    float hoof=0.;
    for(int i=0;i<3;i++) {
      if(i==2 && trailStage<1.5) break;
      vec2 h=p-herdXZ[i];
      float scale=i==2?1.66:1.;
      vec2 projectedHoof=(h-vec2(.24,.13))*vec2(.83,1.14)*scale;
      hoof=max(hoof,.36*max(0.,1.-dot(projectedHoof,projectedHoof))+.20*max(0.,1.-dot(h,h)*scale*scale*3.2));
    }
    grove*=1.-hoof;
  }
`;function w(t,p,d){let h=t.geometry.attributes.position,r=new Float32Array(h.count);for(let o=0;o<r.length;o++)r[o]=d(o,h);t.geometry.setAttribute("lampLevel",new h.constructor(r,1));let s=t.material,a=s.onBeforeCompile,c=s.customProgramCacheKey();return s.customProgramCacheKey=()=>c+":lamp-glass-v1",s.onBeforeCompile=function(o,e){a.call(this,o,e),o.uniforms.lampTime=p,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
      attribute float lampLevel;
      varying float vLampLevel;
    `).replace("#include <begin_vertex>",`#include <begin_vertex>
      vLampLevel=lampLevel;
    `),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      uniform vec4 lampTime;
      varying float vLampLevel;
    `).replace("#include <opaque_fragment>",`
      float late=smoothstep(.04,.86,lampTime.z);
      float lantern=step(1.01,vLampLevel);
      vec3 amber=mix(vec3(1.25,.475,.087),vec3(3.2,1.65,.44),lantern);
      outgoingLight=mix(outgoingLight,amber*vLampLevel,late*min(1.,vLampLevel*1.6));
      #include <opaque_fragment>
    `)},t}function F(t,p){t.traverse(d=>{d.isMesh&&(d.geometry=d.geometry.clone(),d.material=d.material.clone(),w(d,p,(h,r)=>{let s=Math.abs(r.getX(h))-.79,a=r.getY(h),c=r.getZ(h)-1.76;return a>1.41&&a<1.69&&s*s+c*c<.135*.135?1.15:0}))})}function k(t,p,d){let h=[];for(let[r,s,a,c]of d)for(let o=0;o<a;o++){let e=o*2.4+r+s,n=o?.17*Math.sqrt(o):0;h.push({x:r+Math.cos(e)*n,z:s+Math.sin(e)*n*.59,yaw:e,size:c*(.88+.2*Math.cos(o*1.3)),kind:o%2?0:o/2%3+1})}return q(t,{offsetAt:()=>p},h)}function S(t,p,d,h,r,s,a,c){let o=r/2,e=(a-.02)/2;for(let n=0;n<4;n++){let i=h+(n-1.5)*a,l=c[n%c.length],m=(x,M)=>[[p-x,d+M,i-e],[p-x,d+M,i+e],[p+x,d+M,i+e],[p+x,d+M,i-e]],f=m(o,0),u=m(o,s-.017),g=m(o-.021,s);t.quad(...g,l,1.1);for(let x=0;x<4;x++){let M=(x+1)%4;t.quad(f[x],f[M],u[M],u[x],l,x%2?.82:.68),t.quad(u[x],u[M],g[M],g[x],l,x%2?.97:1.16)}let v=d+s+.002,b=n%2?1:-1;t.face([p-o*.93,v,i+.024*b],[p-o*.91,v,i+.062*b],[p+o*.43,v,i+.049*b],l,.77);for(let x of[p-o+.103,p+o-.103])t.face([x-.022,v,i-.016],[x,v,i+.023],[x+.022,v,i-.016],"#564530")}}function O(t){return S(t,0,.038,0,1.38,.08,.262,["#8d6743","#af8960","#976d47","#bc9466"]),t.mesh("settlement-landing")}function V(t,p){for(let[c,o]of[[-29,-20],[-30,-27],[-36,-29],[-43,-33]])S(t,c,.037,o,1.32,.07,.31,["#bd8e56","#a77c49","#c69b64","#a6784c"]);let d=k(t,.016,[[-44.93,-34.53,7,1.03],[-41.31,-34.77,8,1.22],[-41.28,-33.95,4,.72],[-44.35,-31.79,4,.78],[-41.87,-32.12,3,.83]]),h=t.ps.length/3,r=Math.cos(.13),s=Math.sin(.13);for(let c of[-1.13,1.13]){let o=(e,n,i)=>[-43.4+(c+e)*r+(1.434+i)*s,n,-36.55-(c+e)*s+(1.434+i)*r];for(let e of[-1,1]){let n=.046*e;t.quad(o(-.04,1.54,n),o(.04,1.54,n),o(.04,1.64,n),o(-.04,1.64,n),"#f4c368"),t.quad(o(n,1.54,-.04),o(n,1.54,.04),o(n,1.64,.04),o(n,1.64,-.04),"#f4c368")}}let a=t.mesh("river-landings");return d(a.geometry.attributes.normal),w(a,p,c=>c>=h?1.2:0)}function W(t,p,d){let h=["#837664","#a59882","#62675e","#918671","#6c6961"];for(let e of[-1,1])for(let n=0;n<53;n++){let i=2.4*n+e,l=-57.42+n*.118+.024*Math.cos(i),m=e*(1.015+.102*Math.sin(i)),{x:f,z:u}=p(l,m);if(e>0&&f>-56.42&&f<-54.65)continue;let g=.075+.044*Math.cos(1.7*i),v=.103+.68*g,b=x=>[f+Math.cos(x+i)*g,.032,u+Math.sin(x+i)*g*1.14];for(let x=0;x<4;x++)t.face(b(x*Math.PI/2),[f+.026*Math.sin(i),v,u],b((x+1)*Math.PI/2),h[n%5],.72+.1*x)}let r=-54.85,s=-27.52;t.box(r,.784,s,.126,1.1,.126,"#88552f"),t.box(r,.316,s,.176,.163,.176,"#504c43"),t.box(r,1.28,s,.19,.074,.19,"#583e28"),t.box(r,1.343,s,.302,.058,.302,"#3a514b"),t.box(r,1.705,s,.32,.07,.32,"#3c5954"),t.box(r,1.767,s,.19,.065,.19,"#566860"),t.box(r,1.835,s,.068,.084,.068,"#daa365");for(let e of[-.119,.119])for(let n of[-.119,.119])t.box(r+e,1.52,s+n,.026,.316,.026,"#53463a");t.box(-55.52,.6,-27.077,.85,.195,.022,"#304f54");for(let e of[-.078,.078])t.box(-55.52,.6+e,-27.06,.83,.019,.016,"#d7ad6f");for(let e of[-.23,0,.23])t.box(-55.52+e,.6,-27.057,.128,.034,.016,"#fee19a");let a=k(t,.045,[[-54.18,-27.86,5,.9],[-56.83,-30.83,6,.86],[-57.19,-27.71,4,.72]]),c=t.ps.length/3;t.box(r,1.518,s,.229,.304,.229,"#ffcb71");let o=t.mesh("station-verge");return a(o.geometry.attributes.normal),w(o,d,e=>e>=c?1.12:0)}function E(t,p){for(let[a,c,o]of[[-31.63,.163,1.25],[-31.9,.27,1.17]]){t.box(-140.3,(c+.068)*.5,a,o-.054,c-.068,.267,"#895833"),t.box(-140.3,c-.022,a,o,.049,.277,"#bd8e59");for(let e of[-1,1])t.box(-140.3+e*(o*.5-.087),c+.005,a,.033,.01,.036,"#674d38")}let h=k(t,.07,[[-141.86,-31.79,11,1.13],[-142.68,-31.82,5,.91],[-138.86,-31.65,11,1.15],[-137.93,-31.87,6,.86]]),r=t.ps.length/3;for(let a of[-1,1]){let c=-140.3+1.45*a;for(let o of[-.28,.28])for(let[e,n]of[[1.095,1.485],[1.555,1.97]]){let i=(m,f)=>[c+o+m,f,-32.204];t.quad(i(-.245,e),i(.245,e),i(.245,n),i(-.245,n),"#779c89");let l=(m,f)=>[c+o+m,f,-32.201];t.quad(l(-.193,e+.002),l(-.12,e+.002),l(.173,n-.002),l(.103,n-.002),"#9bb598")}}let s=t.mesh("guest-porch");return h(s.geometry.attributes.normal),w(s,p,(a,c)=>a<r?0:.72+.28*(c.getY(a)-1.09))}function J(t){let p=k(t,.073,[[-131.84,-32.46,7,.55],[-130.14,-35.23,9,.78],[-132.61,-35.96,8,.64],[-136.68,-31.63,6,.57],[-142.6,-29.88,7,.68],[-145.12,-25.03,7,.54],[-133.03,-33.95,5,.43],[-132.83,-32.12,5,.52],[-131.94,-31.08,4,.48],[-129.37,-33.38,8,.73],[-128.64,-31.15,7,.76]]),d=t.mesh("meadow-herbs");return p(d.geometry.attributes.normal),d.castShadow=!1,d}function Q(t,p,d){for(let[s,a]of p){for(let c of[-.39,.39])t.box(s+c,.486,a-.062,.105,.837,.1,"#95603a"),t.box(s+c,.11,a-.04,.153,.083,.46,"#775036"),t.box(s+c,.862,a-.05,.108,.07,.455,"#ab7747");t.box(s,.818,a-.064,.803,.093,.074,"#734d34");for(let c=0;c<3;c++)t.box(s,.948,a-.05+(c-1)*.185,1,.104,.18,c===1?"#bd8552":"#c89662");t.box(s,1.005,a-.04,.73,.021,.36,"#749181")}let[h,r]=p[0];for(let s=0;s<3;s++)t.box(h-.21+.16*s,1.02,r-.044,.16,.012,.302,s===1?"#f8e6bf":"#dfce99"),t.box(h-.21+.16*s,1.03,r-.068+.041*Math.cos(s*3),.11,.006,.02,"#598581");t.box(h+.242,1.025,r-.044,.037,.023,.255,"#b95437"),t.box(h+.242,1.025,r+.09,.03,.021,.034,"#eeb765");for(let[s,a]of d){t.box(s,.46,a,.111,.8,.111,"#896645"),t.box(s,.848,a,.137,.04,.137,"#c5985e");let c=n=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,l])=>[s+1.72*n,.69-.12*n+.043*i,a-.14*n+.043*l]),o=c(0),e=c(1);for(let n=0;n<4;n++){let i=(n+1)%4;t.quad(o[n],o[i],e[i],e[n],"#b7996b",.86+.09*n)}t.quad(...e,"#8e653c")}return t.mesh("wildlife-trail-desks")}export{D as a,A as b,C as c,q as d,I as e,B as f,_ as g,H as h,N as i,Y as j,K as k,w as l,F as m,O as n,V as o,W as p,E as q,J as r,Q as s};
