/* Malfilter: Das fertige Bild wird wie mit breitem Pinsel nachgemalt (Kuwahara), dazu Glühen, Farbstimmung und Randabdunklung */
import * as T from 'three';
export function macheMaler(ren){ const geht=ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float'); const M={geht,strich:1,glanz:1}; if(!geht){ M.render=(s,k)=>ren.render(s,k); M.proben=()=>{}; return M; }
  const neu=n=>new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,samples:n,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter}); let ziel=neu(4); const gr=new T.Vector2();
  const U={b:{value:null},px:{value:new T.Vector2()},s:{value:1},hi:{value:1}}, mat=new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D b;uniform vec2 px;uniform float s,hi;
 float r(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+1.),f.x),f.y);}
 vec3 h(vec2 o){vec3 c=min(textureLod(b,v+o*px,0.).rgb,vec3(4.));return c;}
 void feld(vec2 d,inout vec3 S,inout float W){vec3 m=vec3(0.),q=vec3(0.);for(int i=0;i<3;i++)for(int j=0;j<3;j++){vec3 c=sqrt(h(vec2(float(i),float(j))*d*1.25));m+=c;q+=c*c;}m/=9.;q=abs(q/9.-m*m);float w=1./(1e-5+pow(q.r+q.g+q.b,1.6));S+=m*w;W+=w;}
 void main(){vec3 c;float scharf_=1.-textureLod(b,v,0.).a;if(s>.01&&scharf_<.9){vec3 S=vec3(0.);float W=0.;feld(vec2(s,s),S,W);feld(vec2(-s,s),S,W);feld(vec2(s,-s),S,W);feld(vec2(-s,-s),S,W);c=S/W;c*=c;c=mix(c,h(vec2(0.)),max(.16,clamp(scharf_,0.,1.)));}else c=h(vec2(0.));
 vec3 g=max(textureLod(b,v,3.).rgb-.55,0.)*.35+max(textureLod(b,v,4.5).rgb-.45,0.)*.45+max(textureLod(b,v,6.).rgb-.35,0.)*.45;c+=min(g,vec3(1.2))*.55*hi;
 float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.96);c=mix(c*vec3(.90,.84,1.18),c*vec3(1.05,1.,.93),smoothstep(.03,.55,l));
 c=max(c,0.);c=(c*(2.35*c+.05))/(c*(2.15*c+.62)+.10);
 vec2 e=v-.5;c*=1.-.62*smoothstep(.18,.62,dot(e,e)*1.25);
 c*=.965+.07*n(gl_FragCoord.xy*vec2(.55,.13)+n(gl_FragCoord.xy*.05)*6.);
 gl_FragColor=vec4(clamp(c,0.,1.),1.);
 #include <colorspace_fragment>
 }`}), sz=new T.Scene(), ka=new T.Camera(), fl=new T.Mesh(new T.PlaneGeometry(2,2),mat); fl.frustumCulled=false; sz.add(fl);
  M.proben=n=>{ ziel.dispose(); ziel=neu(n); };
  M.render=(s,k,st=M.strich)=>{ ren.getDrawingBufferSize(gr); if(ziel.width!==gr.x||ziel.height!==gr.y) ziel.setSize(gr.x,gr.y); ren.setRenderTarget(ziel); ren.render(s,k); const i={...ren.info.render}; ren.setRenderTarget(null); U.b.value=ziel.texture; U.px.value.set(1/gr.x,1/gr.y); U.s.value=st*Math.max(.8,Math.min(gr.x,gr.y)/560); U.hi.value=M.glanz; ren.render(sz,ka); M.info=i; };
  return M; }
