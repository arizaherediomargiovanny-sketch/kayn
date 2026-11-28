/* Motor común de los bordes: lienzo, geometría del marco (283x305 con esquinas redondeadas) y ruido. */
var Q=new URLSearchParams(location.search);
function COL(def){var c=Q.get('color');return '#'+(c||def)}
document.documentElement.style.cssText='margin:0;height:100%;background:transparent;overflow:hidden';
document.body.style.cssText='margin:0;height:100%;background:transparent;overflow:hidden';
var cv=document.createElement('canvas');cv.style.display='block';document.body.appendChild(cv);
var X=cv.getContext('2d');
var W=283,H=305,S=1,OX=0,OY=0,DPR=1;
function fit(){DPR=window.devicePixelRatio||1;var w=innerWidth,h=innerHeight;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+'px';cv.style.height=h+'px';S=Math.min(w/331,h/356);OX=(w-331*S)/2+24*S;OY=(h-356*S)/2+30*S}
fit();addEventListener('resize',fit);
function begin(){X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.clearRect(0,0,cv.width,cv.height);X.setTransform(S*DPR,0,0,S*DPR,OX*DPR,OY*DPR)}
var R=8,LW=W-2*R,LH=H-2*R,AQ=Math.PI*R/2,PER=2*(LW+LH)+4*AQ,PI=Math.PI;
function at(d){d=((d%PER)+PER)%PER;var a;
 if(d<LW)return[R+d,0,0,-1];d-=LW;
 if(d<AQ){a=-PI/2+d/R;return[W-R+Math.cos(a)*R,R+Math.sin(a)*R,Math.cos(a),Math.sin(a)]}d-=AQ;
 if(d<LH)return[W,R+d,1,0];d-=LH;
 if(d<AQ){a=d/R;return[W-R+Math.cos(a)*R,H-R+Math.sin(a)*R,Math.cos(a),Math.sin(a)]}d-=AQ;
 if(d<LW)return[W-R-d,H,0,1];d-=LW;
 if(d<AQ){a=PI/2+d/R;return[R+Math.cos(a)*R,H-R+Math.sin(a)*R,Math.cos(a),Math.sin(a)]}d-=AQ;
 if(d<LH)return[0,H-R-d,-1,0];d-=LH;
 a=PI+d/R;return[R+Math.cos(a)*R,R+Math.sin(a)*R,Math.cos(a),Math.sin(a)]}
function pt(d,o){var a=at(d);return[a[0]+a[2]*o,a[1]+a[3]*o,a[2],a[3]]}
function ring(o){X.beginPath();for(var d=0;d<=PER;d+=3){var p=pt(d,o);d?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1])}X.closePath()}
function hash(i){var s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function n1(x){var i=Math.floor(x),f=x-i;f=f*f*(3-2*f);return hash(i)*(1-f)+hash(i+1)*f}
function n2(x,y){var i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);
 var a=hash(i+j*57),b=hash(i+1+j*57),c=hash(i+(j+1)*57),e=hash(i+1+(j+1)*57);return (a*(1-f)+b*f)*(1-g)+(c*(1-f)+e*f)*g}
function sprite(r,stops){var c=document.createElement('canvas');c.width=c.height=r*2;var g=c.getContext('2d'),gr=g.createRadialGradient(r,r,0,r,r,r);
 for(var i=0;i<stops.length;i++)gr.addColorStop(stops[i][0],stops[i][1]);g.fillStyle=gr;g.fillRect(0,0,r*2,r*2);return c}
function rgba(hex,a){hex=hex.replace('#','');var n=parseInt(hex,16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function loop(fn){var t0=performance.now(),last=t0;function f(now){var dt=Math.min(.05,(now-last)/1000);last=now;begin();fn((now-t0)/1000,dt);requestAnimationFrame(f)}requestAnimationFrame(f)}
