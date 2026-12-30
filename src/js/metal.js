// Timber, oxide primer and machined steel use the same material program.
// Model-space positions keep grain and scratches attached to moving parts.
export function weatherIron(mesh,stage) {
  const mat=mesh.material;
  mat.customProgramCacheKey=()=>"pass-tools-v1";
  mat.onBeforeCompile=s=>{
    s.uniforms.soot=stage.campGround238.districts.districtNoise;
    s.vertexShader=`varying vec3 steelLocal,steelSide,steelWorld;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      steelLocal=position;steelSide=abs(normal);
      steelWorld=(modelMatrix*vec4(position,1.)).xyz;
    `);
    s.fragmentShader=`varying vec3 steelLocal,steelSide,steelWorld;
      uniform sampler2D soot;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      #include <opaque_fragment>`);
  };
  return mesh;
}

// Inexpensive view-dependent reflections use the existing Lambert lighting,
// plus a sky and treeline gradient on the curved glass and polished edges.
export function enamel(material,light,finish) {
  material.customProgramCacheKey=()=>finish?"forwarder-enamel-v4":material.transparent?"forwarder-glass-v1":"forwarder-windows-v3";
  material.onBeforeCompile=shader=>{
    shader.uniforms.dayColour=light;
    if(finish) {
      shader.uniforms.chassisGrain=finish.soot;
      shader.uniforms.beaconTime=finish.clock;
      shader.defines={...shader.defines,FOREST_TRUCK:1};
    }
    shader.vertexShader="attribute float surface; varying float coating; varying vec3 localCab;\n"+
      shader.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        coating=surface;
        localCab=position;
      `);
    shader.fragmentShader=(finish?"uniform float beaconTime; uniform sampler2D chassisGrain;\n":"")+"uniform vec4 dayColour; varying float coating; varying vec3 localCab;\n"+
      shader.fragmentShader.replace("#include <opaque_fragment>",`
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
      `);
  };
}
