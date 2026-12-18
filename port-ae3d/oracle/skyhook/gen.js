const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const NLVL=18;
const LEVELS=[
{name:'FIRST SWING',time:150,par:45,tip:'Hold the mouse button to hook a gold ring.',
 isl:[[0,0,10,7,0],[-3,1,-20,5,0],[3,2,-48,5,0],[-2,4,-76,5,0],[0,6,-104,7,2]],
 rings:[[-1.5,11,-6],[0,12,-34],[0.5,13,-62],[-1,15,-90]],
 orbs:[[-1.5,8,-13],[0,9.5,-41],[0.5,11,-69]],cp:[2],wind:[]},
{name:'CLIMB HIGH',time:160,par:60,tip:'Islands rise here — reel in hard to gain height.',
 isl:[[0,0,10,6,0],[7,4,-22,4.5,0],[-4,9,-52,4.5,3],[5,15,-84,4.5,0],[0,21,-114,6,2]],
 rings:[[3,11,-8],[2,17,-38],[-1,23,-69],[2,29,-100]],
 orbs:[[4,9,-20],[0,15,-50],[3,21,-82],[1,27,-98]],cp:[2],wind:[]},
{name:'THE DESCENT',time:150,par:55,tip:'Two rings drift side to side — time your release.',
 isl:[[0,14,10,6,0],[-6,11,-24,4,0],[5,8,-52,4,0],[0,5,-82,4,3],[-4,2,-110,4,0],[0,0,-136,6,2]],
 rings:[[-3,20,-6],[0,16,-38,6,1.1],[2.5,13,-67],[-2,10,-96,6,1.3],[0,7,-124]],
 orbs:[[-2,15,-20],[1,11,-50],[0,8,-94],[-2,5,-122]],cp:[3],wind:[]},
{name:'WINDY HOLLOW',time:170,par:70,tip:'Wind zones (white streaks) push you — fight or ride them.',
 isl:[[0,0,10,6,0],[4,1,-20,4,0],[-5,3,-48,4,3],[6,5,-78,4,0],[-3,7,-108,4,0],[0,9,-134,6,2]],
 rings:[[2,11,-8],[-1,12,-34],[1,14,-63],[2,16,-93],[-1,18,-121]],
 orbs:[[0,9,-27],[-3,11,-61],[4,13,-91],[-1,15,-119]],cp:[2],
 wind:[[0,5,-34,34,18,28,9,0,0],[0,7,-93,34,18,32,-10,0,0]]},
{name:'CRUMBLEWAY',time:160,par:75,tip:'RUSTY platforms collapse a moment after you land — keep moving!',
 isl:[[0,0,10,6,0],[2,2,-18,3,1],[-3,4,-40,3,1],[3,7,-64,3.5,0],[-2,10,-90,3,1],[2,13,-116,3,1],[0,16,-140,6,2]],
 rings:[[1,12,-6],[0,13,-29],[-1,16,-52],[1,19,-77],[0,22,-103],[1,25,-128]],
 orbs:[[0,10,-27],[1,14,-62],[0,20,-101]],cp:[3],wind:[],
 moveR:[4,6]},
{name:'SKY GAUNTLET',time:185,par:90,tip:'Everything at once. Breathe. Swing.',
 isl:[[0,0,10,6,0],[5,2,-20,3,1],[-4,5,-46,4,0],[4,9,-74,3,1],[-5,13,-102,4,3],[3,17,-130,3,1],[0,21,-156,6,2]],
 rings:[[2,12,-8],[-1,16,-33],[0,20,-60],[0,24,-88,-1,0.9],[-1,28,-116],[1,32,-144,7,1.2]],
 orbs:[[1,13,-27],[-2,18,-58],[0,26,-100],[2,30,-142]],cp:[2,4],
 wind:[[-2,10,-60,30,20,26,8,0,0]],moveR:[3]},
// ---- R3 new content -------------------------------------------------------
// new fields: pads:[[x,y,z]] launch pads · haz:[[x,y,z,ax,ay,az,spd]] storm wisps
//             up:[[x,y,z,r,h]] updraft columns · mov:[[isleIdx,axis,amp,spd]] drifting isles
{name:'SPRING ISLES',time:165,par:65,tip:'GOLD PADS launch you skyward — land on one and keep the swing alive.',
 isl:[[0,0,10,6,0],[6,1,-22,4,0],[0,4,-48,4,0],[-6,8,-74,4,0],[0,13,-100,4,0],[0,17,-128,6,2]],
 rings:[[3,12,-8],[3,17,-35],[-3,22,-61],[-3,27,-88],[0,31,-115]],
 orbs:[[3,10,-20],[-2,19,-46],[-4,25,-72],[0,29,-98]],cp:[2],
 pads:[[6,1,-22],[0,4,-48]],up:[],haz:[],mov:[],wind:[]},
{name:'THE DRIFT',time:170,par:75,tip:'ISLES DRIFT sideways — time your hook or ride them.',
 isl:[[0,0,10,6,0],[5,3,-22,4,0],[-3,7,-50,4,0],[4,11,-78,4,0],[-3,15,-104,4,0],[0,19,-132,6,2]],
 rings:[[2,13,-8],[1,18,-36,5,0.8],[-1,23,-64],[-1,28,-91,6,1.2],[0,32,-119]],
 orbs:[[3,12,-20],[-1,20,-48],[2,25,-76],[-1,30,-102]],cp:[2],
 pads:[],up:[],haz:[],wind:[],mov:[[1,0,7,0.55],[2,0,8,0.42],[3,0,9,0.6]]},
{name:'STORM PEAKS',time:175,par:80,tip:'RED SKY WISPS knock you off course (-4s) — and the UPDRAFTS throw you high.',
 isl:[[0,0,10,6,0],[5,2,-22,4,0],[-4,5,-50,4,0],[3,10,-80,4,0],[-4,14,-110,4,0],[0,18,-140,6,2]],
 rings:[[2,12,-8],[0,16,-36,6,1.0],[-1,20,-65],[0,25,-95,6,1.1],[-2,29,-126]],
 orbs:[[1,11,-20],[-2,18,-48],[2,22,-78],[-2,27,-108],[0,30,-134]],cp:[2],
 pads:[],up:[[0,10,-36,6,26],[0,22,-95,6,26]],
 haz:[[-1,13,-64,7,2.5,9,0.5],[2,24,-108,8,2.5,10,0.42]],mov:[],wind:[]},
{name:'THE FINAL ASCENT',time:200,par:95,tip:'Every trap at once. Pads, drift, wisps, updrafts. Breathe. Swing.',
 isl:[[0,0,10,6,0],[5,3,-20,3,1],[-4,7,-46,4,0],[4,12,-74,3,1],[-4,17,-102,4,0],[3,22,-130,3,1],[0,27,-158,6,2]],
 rings:[[2,13,-8],[-1,18,-33],[0,23,-60],[-1,28,-88,7,1.0],[-1,33,-116],[0,38,-146]],
 orbs:[[1,14,-27],[-2,21,-58],[0,30,-100],[2,35,-144]],cp:[2,4],
 pads:[[5,3,-20]],up:[[0,16,-74,6,28]],
 haz:[[2,26,-88,9,3,10,0.45],[-2,36,-130,8,3,9,0.5]],mov:[[2,0,7,0.5]],
 wind:[[-2,22,-60,30,20,26,7,0,0]],moveR:[3]},
// ---- R8 new skies ---------------------------------------------------------
// new field: gates:[[x,y,z,width,yaw]] SKY GATES — fly THROUGH one for +3s, +score and a
//             slingshot shove. gates = optional route through the traps.
//            mines:[[x,y,z]] STORM MINES — drifting spiked charges. Touch = -5s and a blast.
//             A PERFECT release next to one detonates it safely for +400.
{name:'THUNDERHEAD',time:200,par:105,tip:'SKY GATES: fly through one for +3s and a slingshot shove.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[]},
{name:'AURORA RIFT',time:210,par:112,tip:'STORM MINES: a PERFECT release beside one blows it up. Gates are safe.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[]},
// ---- R13: three skies that change the RULES, not just the trap count ----
// new fields: wells:[[x,y,z,r]] GRAVITY WELLS (void orbs) pull you in; a PERFECT release beside
//             one collapses it.  ice: count of ICE ISLES (type 3 — you slide, no grip).
//             mods: rule mutators for the whole sky (see MODS).
{name:'VOID GARDEN',time:215,par:118,tip:'VOID WELLS drag you in — swing wide, or PERFECT-release beside one to collapse it.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[],wells:[]},
{name:'GLASS REEF',time:215,par:118,tip:'ICE ISLES: no grip — you slide off them. Land fast, leave fast.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[],wells:[],ice:2},
{name:'LAST LIGHT',time:220,par:124,tip:'THE LAST SKY: every trap, plus a GALE that shoves you backwards all the way.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[],wells:[],ice:1},
// ---- R18 TEMPEST PACK: three skies with two brand-new mechanics ----
// lances: ARC LANCES — storm pylons that fire a LIGHTNING COLUMN on a cycle. Cross while it is
//         dark, or a PERFECT release next to a dark one GROUNDS it for good (+450).
// shards: CHRONO SHARDS — gold crystals parked OFF the racing line. +6 s each; grab them all.
{name:'TEMPEST SPIRE',time:215,par:120,tip:'ARC LANCES: cross a lightning column while it is DARK — or PERFECT-release beside one to GROUND it for good.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[],wells:[],ice:0,lance:5,shard:2},
{name:'SHARD FALL',time:220,par:126,tip:'CHRONO SHARDS: gold crystals hang OFF the route — every one is +6 seconds. Grab them all.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[],wells:[],ice:1,lance:3,shard:5},
{name:'THE ECLIPSE',time:230,par:132,tip:'THE SUN DIES: the light goes out, the lances never sleep, and the shards are the only glow left.',
 isl:[],rings:[],orbs:[],cp:[],wind:[],pads:[],haz:[],up:[],mov:[],gates:[],mines:[],wells:[],ice:1,lance:7,shard:4}
];
// ---------- R6: COURSE GENERATOR ----------
// Every sky used to be 5 hand-placed isles in a straight line down the middle of the frame,
// which a decent player crossed in 6 seconds — no challenge, no shape, half the screen empty.
// Each course is now generated along an S-curved path with one ring + one orb per gap, and
// each sky adds ONE new idea on top of the last (drifting rings, wind, crumble, pads, drift,
// wisps, updrafts) so the difficulty curve is real and the frame is always full.
const rr2=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x);};
const CCFG=[
// R9: SKY 1 was a 9-second tutorial that ended before you learned anything. It is now a real
// 9-isle crossing with ONE sky gate on it, so the gate mechanic is taught by the first level
// instead of hiding in sky 11 where most players never get.
{n:9, rise: 5, amp: 5, gap:24,mv:0,crumb:0,wind:0,pad:0,drift:0,wisp:0,up:0,gate:1,mine:0},
{n:9, rise:18, amp: 7, gap:25,mv:0,crumb:0,wind:0,pad:0,drift:0,wisp:0,up:0,gate:1,mine:0},
{n:9, rise:-14,amp: 9, gap:25,mv:1,crumb:0,wind:0,pad:0,drift:0,wisp:0,up:0,gate:1,mine:0,mod:['MOON']},
{n:9, rise: 6, amp:12, gap:26,mv:1,crumb:0,wind:1,pad:0,drift:0,wisp:0,up:0},
{n:9, rise:10, amp:11, gap:26,mv:1,crumb:1,wind:0,pad:0,drift:0,wisp:0,up:0},
{n:10,rise:13, amp:13, gap:27,mv:2,crumb:1,wind:1,pad:0,drift:0,wisp:0,up:0},
{n:10,rise:16, amp:12, gap:27,mv:2,crumb:0,wind:1,pad:1,drift:0,wisp:0,up:0,gate:0,mod:['DOUBLE']},
{n:11,rise:18, amp:14, gap:27,mv:2,crumb:1,wind:1,pad:1,drift:1,wisp:0,up:0},
{n:11,rise:20, amp:14, gap:28,mv:2,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1},
{n:12,rise:24, amp:15, gap:28,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:0,mine:0,mod:['SLICK']},
{n:13,rise:26, amp:16, gap:29,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:3,mine:0},
{n:14,rise:28, amp:17, gap:29,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:4,mine:4},
// ---- R13: the three rule-change skies ----
{n:13,rise:22, amp:16, gap:28,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:2,mine:1,well:3,mod:['HEAVY']},
{n:13,rise:14, amp:18, gap:27,mv:2,crumb:0,wind:1,pad:0,drift:1,wisp:0,up:1,gate:3,mine:1,well:1,ice:3,mod:['SHORTROPE']},
{n:14,rise:26, amp:19, gap:29,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:3,mine:2,well:2,ice:1,mod:['GALE','NOGLIDE']},
// ---- R18: the tempest pack. lance = ARC LANCE count, shard = CHRONO SHARD count ----
{n:14,rise:20, amp:18, gap:29,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:3,mine:2,well:1,ice:0,lance:5,shard:2,mod:['STORMFRONT']},
{n:15,rise:24, amp:20, gap:30,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:4,mine:3,well:1,ice:2,lance:3,shard:5,mod:['FEVER']},
{n:15,rise:28, amp:21, gap:30,mv:3,crumb:1,wind:1,pad:1,drift:1,wisp:1,up:1,gate:3,mine:3,well:2,ice:1,lance:7,shard:4,mod:['ECLIPSE','NOGLIDE']}];
// ---------- R13 MODIFIERS ----------
// Eleven rounds of the same note: "difficulty is just more traps of the same kind". A sky now
// changes a RULE for its whole length — the force on the body, the reach of the hook, the air
// itself — and says so on a HUD chip and on the level card, so it is a new puzzle, not a new
// pile of mines.
const MODS={
 GALE:{n:'GALE',d:'a headwind shoves you backwards the whole way',c:'#8ff5ff'},
 NOGLIDE:{n:'NO GLIDE',d:'the thin air will not catch you — you fall fast',c:'#ff9d8a'},
 SHORTROPE:{n:'SHORT ROPE',d:'the hook reaches only 62% of its range',c:'#ffd166'},
 HEAVY:{n:'HEAVY SKY',d:'gravity is heavier — you must pump harder',c:'#ffa8d2'},
 // R14 three more rules: a FLOATY sky, a sky where NOTHING grips, and the risk/reward one
 MOON:{n:'MOON AIR',d:'thin air — you hang, float and fly much further',c:'#b9c8ff'},
 SLICK:{n:'SLICK STONE',d:'every isle is glass — grip is a quarter, you slide',c:'#a8f0ff'},
 DOUBLE:{n:'DOUBLE SKY',d:'everything scores x2 — and there are no gates to hide in',c:'#ffd166'},
 // ---- R18: three rules for the tempest pack ----
 STORMFRONT:{n:'STORM FRONT',d:'the arc lances barely rest and a headwind bites',c:'#9fd0ff'},
 FEVER:{n:'FEVER SKY',d:'everything scores x3 — but the clock burns 1.4x',c:'#ffb347'},
 ECLIPSE:{n:'THE ECLIPSE',d:'the sun is dead — dark skies, x1.5 score, glowing lances',c:'#c9a8ff'}};
// R15 COURSE LENGTH. Eleven rounds of shots showed a sky ending in 9-15 seconds: nine isles at
// a 24 m gap is a 215 m crossing and the swing covers 20 m a second, so the level was over
// before the second idea landed. Every course is ~30 % longer now (two extra isles on the early
// skies, one on the late ones, +3 m of gap everywhere) which also lifts par — and par is what
// the clock is built from, so the level gets longer AND the clock gets meaner together.
for(const c of CCFG){c.n+=(c.n<11?2:1);c.gap+=3;}
function genCourse(n){
 const c=CCFG[n],L=LEVELS[n];
 const isl=[],rings=[],orbs=[],wind=[],pads=[],haz=[],up=[],mov=[],cp=[],runways=[];
 // R11: the launch isle was a 7.5 m radius disc, so from the follow camera its flat top was
 // the bottom 45 % of every level-start frame. 5.4 m with the props on it reads as a platform.
 isl.push([0,0,12,5.0,0]);   // R13: a 5.4 m launch plate filled the bottom third of the frame
 let px=0,py=0,pz=12;
 for(let i=1;i<c.n;i++){
  const t=i/(c.n-1),last=i===c.n-1;
  const gap=c.gap+(i>2?rr2(i,n)*7:0);
  const z=pz-gap;
  const x=Math.sin(i*1.18+n*0.8)*c.amp*(0.45+t*0.75)+(rr2(i*3,n)-0.5)*4;
  const y=clamp(c.rise*t+(rr2(i*5,n)-0.45)*4,-12,44);
  let r=last?9.2:Math.max(3.9,6.3-t*1.9-rr2(i*11,n)*1.1);   // R16: +28 % — the isles were 40 px
  let type=last?2:0;
  if(!last&&c.crumb&&i>1&&i<c.n-1&&(i%3===0||rr2(i*13,n)<0.30))type=1;
  // R13 ICE ISLES: a glassy shelf with no grip — a landing you slide straight off
  if(!last&&c.ice&&i>1&&i<c.n-1&&i%Math.max(2,Math.floor((c.n-1)/(c.ice+1)))===0)type=3;
  // R14 THE ICE RUNWAY: ice used to be a penalty with no goal. One isle per ice sky is now a
  // long glass RUNWAY (8.5 m) with a line of orbs down its middle: land on it, keep your
  // speed, skate through every orb and the flow meter fills while you do. It is the one
  // place in the game where carrying speed IN is the reward instead of the punishment.
  let rr3=false;
  if(c.ice&&i===Math.max(3,Math.floor(c.n*0.45))){type=3;rr3=true;r=10.5;
   for(let k=-2;k<=2;k++)orbs.push([+(x+k*0.9).toFixed(1),+(y+2.2).toFixed(1),+(z-k*3.6).toFixed(1)]);}
  isl.push([+x.toFixed(1),+y.toFixed(1),+z.toFixed(1),+r.toFixed(1),type]);
  if(rr3)runways.push([+x.toFixed(1),+y.toFixed(1),+z.toFixed(1)]);
  // the ring for this gap sits between the two isles, high enough to swing under
  const rz=+(pz-gap*0.50).toFixed(1),rx=+(px+(x-px)*0.60).toFixed(1);
  const ry=+(Math.max(py,y)+9.5+rr2(i*17,n)*2.2).toFixed(1);
  const amp=(c.mv&&rr2(i*19,n)<0.36)?+(3+rr2(i*23,n)*4).toFixed(1):0;
  rings.push([rx,ry,rz,amp,+(0.8+rr2(i*29,n)*0.6).toFixed(2)]);
  // orb hanging on the swing arc, just past the ring toward the next isle
  // the orb sits on the GLIDE ARC: over the midpoint of the gap, at the height a good
  // release peaks at. (Anchoring it to the ring put it out of reach — nobody collected one.)
  orbs.push([+(rx+(x-rx)*0.18).toFixed(1),+(ry-1.0).toFixed(1),+(rz-4).toFixed(1)]);
  if(!last&&c.pad&&(i===2||i===5))pads.push([+x.toFixed(1),+y.toFixed(1),+z.toFixed(1)]);
  if(!last&&c.drift&&i%3===1)mov.push([isl.length-1,0,+(5+rr2(i*31,n)*5).toFixed(1),+(0.42+rr2(i*37,n)*0.3).toFixed(2)]);
  if(c.wisp&&i===Math.floor(c.n*0.55)||c.wisp&&i===Math.floor(c.n*0.85))
   haz.push([rx,ry+2,rz-6,+(6+rr2(i*41,n)*4).toFixed(1),2.4,8,+(0.4+rr2(i*43,n)*0.2).toFixed(2)]);
  if(c.up&&i===Math.floor(c.n*0.7))up.push([rx,y+11,rz,5.5,26]);
  px=x;py=y;pz=z;}
 // wind zones sit over the middle of the course
 if(c.wind){const a=isl[Math.floor(c.n*0.4)],b=isl[Math.floor(c.n*0.75)];
  wind.push([+((a[0]+b[0])/2).toFixed(1),+((a[1]+b[1])/2+4).toFixed(1),+((a[2]+b[2])/2).toFixed(1),34,20,30,9,0,0]);
  if(c.n>9)wind.push([+((isl[2][0]+isl[4][0])/2).toFixed(1),+((isl[2][1]+isl[4][1])/2+4).toFixed(1),+((isl[2][2]+isl[4][2])/2).toFixed(1),34,20,28,-9,0,0]);}
 // ---- R8 SKY GATES: a readable second route. Each gate is dropped past one ring, pushed
 // to the OUTSIDE of the curve, so threading it is a detour you choose, not a coin flip.
 const gates=[],mines=[];
 for(let k=0;k<(c.gate||0);k++){
  const j=clamp(1+Math.round((c.n-2)*(k+0.5)/Math.max(1,c.gate)),1,rings.length-1);
  const a=isl[j],b=isl[j+1]||isl[j],r0=rings[j];
  const dx=b[0]-a[0],dz=b[2]-a[2],dl=Math.hypot(dx,dz)||1;
  const nx=-dz/dl,nz=dx/dl;                                   // lateral axis
  const side=(k%2?1:-1)*(6.5+rr2(j,n)*4);
  const gx=r0[0]*0.35+b[0]*0.65+nx*side, gz=r0[2]*0.35+b[2]*0.65+nz*side;
  const gy=Math.max(a[1],b[1])+6.5+rr2(j,3)*2.5;
  gates.push([+gx.toFixed(1),+gy.toFixed(1),+gz.toFixed(1),11,+Math.atan2(dx,dz).toFixed(2)]);}
 // ---- R8 STORM MINES: spiked charges hanging on the racing line
 for(let k=0;k<(c.mine||0);k++){
  const j=clamp(2+Math.round((c.n-3)*(k+0.5)/Math.max(1,c.mine)),1,rings.length-1);
  const a=isl[j],b=isl[j+1]||isl[j],r0=rings[j];
  const dx=b[0]-a[0],dz=b[2]-a[2],dl=Math.hypot(dx,dz)||1;
  const off=(k%2?-1:1)*(3.2+rr2(j,7)*2.6);
  mines.push([+(r0[0]*0.45+(a[0]+b[0])/2*0.55-dz/dl*off).toFixed(1),
              +(Math.max(a[1],b[1])+7.5+rr2(j,9)*2).toFixed(1),
              +(r0[2]*0.45+(a[2]+b[2])/2*0.55+dx/dl*off).toFixed(1)]);}
 // ---- R13 GRAVITY WELLS: a void orb hanging ON the racing line, off to one side, that pulls
 // you off your arc. Sitting beside one is dangerous and profitable — a PERFECT release next
 // to it collapses it for good score, exactly the storm-mine contract, one mechanic later.
 const wells=[];
 for(let k=0;k<(c.well||0);k++){
  const j=clamp(2+Math.round((c.n-3)*(k+0.62)/Math.max(1,c.well||1)),1,rings.length-1);
  const a=isl[j],b=isl[j+1]||isl[j],r0=rings[j];
  const dx=b[0]-a[0],dz=b[2]-a[2],dl=Math.hypot(dx,dz)||1;
  // R14: the FIRST well of a sky sits ON the racing line (3-5 m off centre, inside the pull
  // radius) so the swing has to bend around it or through it — R13's wells sat 10-14 m out of
  // the way and a good player never felt them at all. The rest stay off-line as scenery.
  const off=(k===0?(k%2?1:-1)*(3.0+rr2(j,13)*2.0):(k%2?1:-1)*(9.5+rr2(j,13)*4.5));
  wells.push([+(r0[0]*0.5+(a[0]+b[0])/2*0.5+dx/dl*off).toFixed(1),
              +(Math.max(a[1],b[1])+7.0+rr2(j,17)*2.5).toFixed(1),
              +(r0[2]*0.42+(a[2]+b[2])/2*0.58+dz/dl*off*0.25).toFixed(1),
              +(9+rr2(j,21)*3).toFixed(1)]);}
 // ---- R18 ARC LANCES: a TIMED hazard. Every other trap in the game is a place you can see
 // and steer around; a lance is a WHEN. It cycles dark -> charge -> LIVE and the racing line
 // crosses it, so a crossing becomes a timing decision. Half sit ON the line (cross them dark
 // or ground them), half sit just off it (scenery you route around).
 const lances=[],shards=[];
 for(let k=0;k<(c.lance||0);k++){
  const j=clamp(2+Math.round((c.n-3)*(k+0.5)/Math.max(1,c.lance)),1,rings.length-1);
  const a=isl[j],b=isl[j+1]||isl[j],r0=rings[j];
  const dx=b[0]-a[0],dz=b[2]-a[2],dl=Math.hypot(dx,dz)||1;
  const onLine=k%2===0;
  const off=(onLine?(k%4<2?1:-1)*(2.4+rr2(j,23)*1.8):(k%2?1:-1)*(8.5+rr2(j,27)*3.0));
  lances.push([+(r0[0]*0.42+(a[0]+b[0])/2*0.58+dx/dl*off).toFixed(1),
              +(Math.max(a[1],b[1])+8.5+rr2(j,31)*1.5).toFixed(1),
              +(r0[2]*0.42+(a[2]+b[2])/2*0.58+dz/dl*off*0.3).toFixed(1),
              +rr2(j,29).toFixed(3)]);}
 // ---- R18 CHRONO SHARDS: a detour objective. They never sit on the arc — they hang 9-14 m
 // off it, so every shard is a deliberate "spend a swing and some clock" decision.
 for(let k=0;k<(c.shard||0);k++){
  const j=clamp(1+Math.round((c.n-2)*(k+0.5)/Math.max(1,c.shard)),1,rings.length-1);
  const a=isl[j],b=isl[j+1]||isl[j],r0=rings[j];
  const dx=b[0]-a[0],dz=b[2]-a[2],dl=Math.hypot(dx,dz)||1;
  const side=(k%2?1:-1)*(9+rr2(j,37)*5.0);
  shards.push([+(r0[0]*0.30+(a[0]+b[0])/2*0.70-dz/dl*side).toFixed(1),
              +(Math.max(a[1],b[1])+7.2+rr2(j,41)*2.6).toFixed(1),
              +(r0[2]*0.30+(a[2]+b[2])/2*0.70+dx/dl*side*0.35).toFixed(1)]);}
 cp.push(Math.max(2,Math.floor(c.n/2)));
 L.isl=isl;L.rings=rings;L.orbs=orbs;L.cp=cp;L.wind=wind;L.pads=pads;L.haz=haz;L.up=up;L.mov=mov;
 L.gates=gates;L.mines=mines;L.wells=wells;L.lances=lances;L.shards=shards;
 L.mods=c.mod||[];L.tipTip=LEVELS[n].tip;
 // R9: par was a formula on the isle COUNT, so a long straight sky paid the same as a long
 // winding one and the 3rd star was free. Par now comes from the real path length.
 let clen=0;
 for(let i=1;i<isl.length;i++){const a=isl[i-1],b=isl[i];
  clen+=Math.hypot(b[0]-a[0],(b[1]-a[1])*0.55,b[2]-a[2]);}
 L.clen=Math.round(clen);
 // R19 THE CLOCK FINALLY BITES. Fifteen rounds of notes said the same thing: the test bot
 // crossed sky 1 with 79 of its 90 seconds left, so the fail condition was decoration and the
 // "one more try" pressure did not exist. The old budget was a multiplier on par (2.3x for the
 // early skies) which is 5-6x the time a good line actually takes. The budget is now derived
 // straight from the path length at a metres-per-second a REAL player manages, plus a small
 // flat start allowance — 9.4 m/s for the first skies easing to 11.4 m/s for the last, where
 // the traps have already eaten your speed. A clean run lands with a third of the clock left
 // and a messy one dies in the last ten seconds.
 const mps=n<4?9.4:n<8?10.0:n<12?10.6:n<16?11.0:11.4;
 L.par=Math.round(clen/12.5+7);
 L.time=Math.round(clen/mps+13);
 // R19 SCORE TARGET. Every sky now has a number to beat that is visible while you fly, so a
 // run has a purpose beyond "reach the beacon". It is scaled from the course content (path
 // length + every collectable on it), not from a magic constant.
// R21 THE TARGET WAS UNREACHABLE. The formula paid 6000 per ring, so sky 1 asked for 71 200
// and sky 16 for 116 100 — numbers only the test autopilot (which chains x8 for 20 seconds
// straight) ever saw. A human clearing the sky cleanly lands near a third of that, so the goal
// chip sat at 20 % all run and the win panel ended on "115 051 short" next to three stars.
// The weights are cut to roughly what a clean human run actually banks, which makes the bar
// under the chip a real progress bar: it closes near the beacon and flips green.
 L.target=Math.round((rings.length*2900+orbs.length*550+gates.length*700+mines.length*700+
  wells.length*900+lances.length*800+shards.length*1100)/100)*100;
}
for(let i=0;i<NLVL;i++)genCourse(i);
// ---------- shared geometry / materials ----------
const out=[];for(let i=0;i<18;i++){const L=LEVELS[i];out.push([i,L.isl.length,L.rings.length,L.orbs.length,L.gates.length,L.mines.length,L.wells.length,L.lances.length,L.shards.length,L.clen,L.time,L.par,L.target].join(' '));}
console.log(out.join("\n"));console.log(JSON.stringify(LEVELS[10].isl.slice(0,3)),JSON.stringify(LEVELS[17].lances));
