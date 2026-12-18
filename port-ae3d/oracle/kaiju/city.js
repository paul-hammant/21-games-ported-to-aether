const clamp=(v,a,b)=>v<a?a:(v>b?b:v);
const PITCH=30,HALF=4;const blockCenters=[];for(let i=-HALF;i<=HALF;i++)blockCenters.push(i*PITCH);
function lay(lv){
 const rng=(()=>{let s=4243+((lv+1)*7919)%99991;return()=>{s=(s*16807)%2147483647;return s/2147483647;};})();
 const spots=[],parks=[];
 for(const bx of blockCenters)for(const bz of blockCenters){
   const dc=Math.hypot(bx,bz);
   if(dc<14)continue;
   if(rng()<0.14&&dc>24){parks.push({x:bx,z:bz});continue;}
   const n=rng()<0.42?1:(rng()<0.72?2:3);
   for(let k=0;k<n;k++){
     const w=7.5+rng()*6,d=7.5+rng()*6;
     const lim=Math.max(0,(24-Math.max(w,d))/2);
     const ox=bx+(rng()-0.5)*2*lim,oz=bz+(rng()-0.5)*2*lim;
     if(Math.hypot(ox,oz)<19)continue;
     const hMax=19+31*clamp((dc-26)/58,0,1);
     const h=9+Math.pow(rng(),1.3)*hMax;
     spots.push({x:ox,z:oz,w,d,h,r:rng(),ant:h>26&&rng()<0.6});
   }
 }
 for(let k=0;k<4;k++){const a=Math.PI/4+k*Math.PI/2;spots.push({x:Math.cos(a)*31,z:Math.sin(a)*31,w:8.5,d:8.5,h:13+k*4,r:rng(),ant:k>1});}
 return {spots,parks};
}
for(const lv of [0,8,21]){const c=lay(lv);console.log(lv,c.spots.length,c.parks.length,c.spots[5].x.toFixed(4),c.spots[5].h.toFixed(4),c.spots[0].z.toFixed(4));}
