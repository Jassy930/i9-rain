export const skyVertex = `
varying vec3 dir;
void main(){
  dir=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
  gl_Position.z=gl_Position.w;
}`

export const skyFragment = `
varying vec3 dir;
uniform sampler2D skyline, storms;
uniform float time, flash;
void main(){
  vec3 r=normalize(dir);
  float u=atan(r.x,-r.z)/6.283185+.50;
  float y=asin(clamp(r.y,-1.,1.));
  float farBank=1.-smoothstep(.20,.39,u)+smoothstep(.75,.92,u);
  float elevation=y*(1.+1.65*farBank);
  vec2 cityUV=vec2(u+.006,elevation*.967+.048);
  vec3 city=texture2D(skyline,cityUV).rgb;
  float skylineWeight=smoothstep(.30,.43,cityUV.x)*(1.-smoothstep(.75,.84,cityUV.x));
  vec3 cloud=texture2D(storms,vec2(u-.1+time*.00045,clamp(y*.73+.07,0.,1.))).rgb;
  float density=smoothstep(.44,.97,cloud.r);
  vec3 sky=mix(vec3(.008,.018,.045),vec3(.086,.167,.292),density)*(.28+.72*exp(-y*3.));
  sky+=vec3(.018,.039,.079)*exp(-abs(y)*7.);
  sky+=vec3(.32,.57,.77)*flash*density;
  float windows=smoothstep(.42,.87,max(city.r,city.b))*smoothstep(.36,.72,max(city.g,city.r));
  vec3 buildings=pow(city,vec3(3.25,2.95,2.50))*vec3(.34,.39,.62);
  buildings+=pow(city,vec3(4.))*windows*1.21;
  buildings=mix(buildings*vec3(.21,.15,.23),buildings,skylineWeight);
  float mask=clamp((city.g-.42)*3.+.8*windows+(1.-smoothstep(.04,.12,city.r)),0.,1.)*(1.-smoothstep(.27,.42,elevation));
  vec3 col=mix(sky,buildings,mix(1.-smoothstep(.01,.185,elevation),1.,mask)*(.74+.26*skylineWeight));
  col+=vec3(.088,.036,.023)*farBank*exp(-abs(y)*10.);
  col=mix(col,vec3(.04,.086,.15),.27*exp(-abs(y)*3.));
  if(y<-.018){
    float depth=-.04/y;
    float ripple=texture2D(storms,vec2(u*24.+time*.04,fract(depth*4.+time*.07))).r-.55;
    vec2 mirror=vec2(cityUV.x+.009*ripple,.048-(y+.018)*(1.+1.65*farBank)+ripple*.09);
    vec3 river=texture2D(skyline,mirror).rgb;
    river=pow(river,vec3(3.8))*vec3(.34,.42,.66)*max(.06,ripple*2.+.4);
    river*=mix(vec3(1.),vec3(.41,.28,.25)*exp(y*7.),farBank);
    col=mix(col,river+vec3(.008,.018,.032),smoothstep(.018,.029,-y));
  }
  gl_FragColor=vec4(col,1.);
}`

export const roadVertex = `
varying vec2 path;
varying vec3 pos;
void main(){
 path=uv;pos=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`
export const roadFragment = `
uniform sampler2D reflected, asphalt;
uniform float time, wet, brake, flash, carLength;
uniform vec2 tunnel, screen, carPos, heading;
uniform vec4 guide;
varying vec2 path;
varying vec3 pos;
float stripe(float d,float width){
 float aa=clamp(fwidth(d)*.7,.001,.18);
 return 1.-smoothstep(width-aa,width+aa,abs(d));
}
float glow(vec2 q,vec2 size){vec2 a=q/size;return exp(-dot(a,a));}
void main(){
 vec3 ray=cameraPosition-pos;
 float dist=length(ray);
 vec2 uv=gl_FragCoord.xy/screen;
 vec3 a=texture2D(asphalt,path*.208).rgb;
 vec3 b=texture2D(asphalt,(path*.059).yx).rgb;
 vec3 c=texture2D(asphalt,path*.62).rgb;
 float m=(a.b-.55)*1.45+(b.b-.55)*2.6+(c.b-.55)*.55;
 float roof=smoothstep(0.,14.,min(path.y-tunnel.x,tunnel.y-path.y));
 float water=smoothstep(-.16,.27,m+.115*wet-.19*roof);
 vec2 noise=(a.rg-.5)*.59+(b.rg-.5)*.3+(c.rg-.5)*.23;
 vec2 waves=texture2D(asphalt,path*.46+vec2(time*.009,0.)).rg-.5;
 vec2 perturb=(noise*(1.2-.84*water)+waves*.18*wet)*vec2(.039,.19);
 float fresnel=pow(1.-clamp(ray.y/dist,0.,1.),3.);
 vec2 suv=vec2(uv.x,1.-uv.y)+perturb;
 vec2 blur=vec2(.0007,.002+.009*(1.-water));
 vec3 mirror=texture2D(reflected,suv).rgb*.31;
 mirror+=.22*(texture2D(reflected,suv+blur).rgb+texture2D(reflected,suv-blur).rgb);
 mirror+=.125*(texture2D(reflected,suv+blur*2.6).rgb+texture2D(reflected,suv-blur*2.6).rgb);
 float x=abs(path.x);
 float outside=stripe(x-6.66,.084);
 float dash=stripe(x-2.24,.075)*stripe(mod(path.y+4.22,9.)-4.5,1.63);
 float tileX=stripe(fract(path.x*.95)-.5,.25);
 float tileY=stripe(fract(path.y*.95+.25)-.5,.25);
 float grid=mix(tileX,1.-tileX,tileY)*stripe(path.y-.79,.79);
 float lines=max(max(outside,dash),grid);
 float dirt=clamp(.81+m*1.8,.12,1.);
 vec3 base=vec3(.012,.018,.027)*max(.12,1.+m*3.+noise.x*1.6);
 float puddle=texture2D(asphalt,path*.023).b-.55;
 water=clamp(water+puddle*2.8,0.,1.);
 float marks=.7+.3*smoothstep(.17,.56,abs(mod(path.x+2.24,4.48)-2.24)-.82);
 base*=marks;
 base+=mix(vec3(.39,.51,.67),vec3(.86,.60,.15),outside)*lines*dirt*.58;
 vec2 car=pos.xz-carPos;
 vec2 q=vec2(dot(car,vec2(-heading.y,heading.x)),dot(car,heading));
 float shadow=length(max(abs(q)-vec2(.79,carLength*.5-.45),0.));
 float ao=mix(.13,1.,smoothstep(-.05,.83,shadow));
 float lampDist=abs(mod(path.y+6.,30.)-15.);
 float pool=glow(vec2(x-5.2,lampDist),vec2(5.,7.3));
 vec3 lamp=mix(vec3(.99,.65,.35)*pool,vec3(.89,.35,.15)*(.76+.14*sin(path.y*1.2566)),roof);
 float beam=glow(vec2(max(0.,abs(q.x)-1.),q.y-7.),vec2(1.6+max(0.,q.y)*.135,8.))*smoothstep(1.8,3.6,q.y);
 float tail=glow(vec2(q.x,q.y+2.85),vec2(1.38,1.15));
 vec3 lit=base*(.86+lamp*2.4+vec3(.87,1.25,1.5)*beam*3.+flash*3.);
 float shine=(.14+.38*fresnel+.12*wet)*(.29+.72*water)*(1.-.45*lines);
 vec3 col=lit+mirror*shine*(1.-roof*.61)+lamp*.048*dirt+vec3(.08,.115,.16)*beam*dirt;
 col+=vec3(.33,.0015,.004)*tail*(.52+brake*1.15)*dirt;
 col*=ao;
 col=mix(col,mix(vec3(.03,.068,.116),vec3(.03,.032,.05),roof),1.-exp(-dist*dist*.000052));
 if(guide.x>=0.){
   float ahead=mod(path.y-guide.x,guide.w);
   float offset=(guide.y+guide.z*ahead)*(1.-smoothstep(0.,19.,ahead));
   float side=abs(path.x-offset);
   float fade=smoothstep(carLength*.5,carLength*.5+1.3,ahead)*(1.-smoothstep(45.,96.,ahead));
   float ribbon=stripe(side,.86);
   float edge=stripe(side-.83,.038);
   float pulse=mod(ahead-time*4.+side*1.36,13.)-6.5;
   float arrow=stripe(pulse,.23)*stripe(side,.53)*(1.-smoothstep(18.,40.,ahead));
   vec3 blue=vec3(.001,.13,1.)*(ribbon*.58+.28*exp(-side*side*.72));
   blue+=vec3(.03,.69,1.85)*(edge+.78*arrow);
   col=col*(1.-.52*ribbon*fade)+blue*fade*(.86+.14*dirt);
 }
 gl_FragColor=vec4(col,1.);
}`

export const screenVertex = `
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`
export const postFragment = `
uniform sampler2D image, soft;
uniform float time, wet, speed, shake;
uniform vec2 resolution;
varying vec2 vUv;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
vec3 drops(vec2 uv,float scale,float phase){
 vec2 st=uv*vec2(resolution.x/resolution.y,1.)*scale;
 float tm=time*.65+phase;
 vec2 id=floor(st),f=fract(st)-.5;
 float n=hash(id);
 float age=fract(n*32.+tm*(.14+n*.18));
 f+=vec2(hash(id+.13)-.5,hash(id+.36)-.5)*.61;
 f.y+=age*age*.21;
 f.y*=.82;
 float s=(.016+.078*n)*smoothstep(0.,.12,age)*(1.-smoothstep(.75,1.,age));
 float alpha=1.-smoothstep(s*.55,s+.0035,length(f));
 return vec3(f*alpha,alpha)*step(.62,n);
}
float luma(vec2 uv){
 float l=dot(texture2D(image,uv).rgb,vec3(.25,.65,.1));
 return l/(l+.18);
}
vec3 tone(vec3 c){
 return c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
}
void main(){
 vec2 centered=vUv-.5;
 float edge=dot(centered,centered);
 vec3 rain=drops(vUv,15.,2.)+drops(vUv,32.,0.);
 rain*=wet*smoothstep(.012,.33,edge);
 vec2 uv=vUv+rain.xy*.44;
 vec3 col=texture2D(image,uv).rgb;
 float f=clamp(speed*speed*smoothstep(.066,.4,edge)*.027+shake*.009,0.,.031);
 vec3 smear=texture2D(image,uv-centered*f).rgb+texture2D(image,uv-centered*f*.5).rgb;
 col=mix(col,smear*.5,min(.65,30.*f));
 vec3 glow=texture2D(soft,uv,-.5).rgb*.31+texture2D(soft,uv,1.6).rgb*.35;
 glow+=vec3(.045,.07,.10)*rain.z*(.55+rain.y*13.);
 float gain=1.18-.94*edge;
 col=tone((col+glow)*gain);
 // 沿高反差边缘插值，先压缩高光，避免灯带的亮像素盖住相邻暗部。
 vec2 px=.75/resolution;
 float a=luma(uv-px),b=luma(uv+vec2(px.x,-px.y));
 float c=luma(uv+vec2(-px.x,px.y)),d=luma(uv+px);
 vec2 tangent=vec2(a+b-c-d,b+d-a-c);
 float contrast=max(abs(tangent.x),abs(tangent.y));
 if(contrast>.24){
   vec2 delta=tangent*px/contrast;
   vec3 left=tone((textureLod(image,uv-delta,0.).rgb+glow)*gain);
   vec3 right=tone((textureLod(image,uv+delta,0.).rgb+glow)*gain);
   col=mix(col,(left+right)*.5,smoothstep(.24,.9,contrast)*.52);
 }
 col=pow(max(vec3(0.),col),vec3(.48,.465,.45));
 col+=.009*(hash(gl_FragCoord.xy+fract(time))-.5);
 gl_FragColor=vec4(col,1.);
}`
export const brightFragment = `
uniform sampler2D image;
varying vec2 vUv;
void main(){
 vec2 offset=.65/vec2(textureSize(image,0));
 vec3 b=texture2D(image,vUv+offset).rgb+texture2D(image,vUv-offset).rgb;
 b+=texture2D(image,vUv+offset*vec2(-1.,1.)).rgb+texture2D(image,vUv+offset*vec2(1.,-1.)).rgb;
 gl_FragColor=vec4(max(vec3(0.),b*.25-.68),1.);
}`
