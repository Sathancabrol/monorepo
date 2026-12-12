// Run: node smoke-test.cjs (requires the pinned ./three.min.js documented in README).
// Real Three r158 geometry, mock DOM/WebGL renderer. No network or real agent data.
const fs=require("node:fs"),assert=require("node:assert/strict"),path=require("node:path");
const js=fs.readFileSync(path.join(__dirname,"index.html"),"utf8").match(/<script>([\s\S]*?)<\/script>/)[1];
const mod={exports:{}};new Function("module","exports","console",fs.readFileSync(path.join(__dirname,"three.min.js"),"utf8"))(mod,mod.exports,{warn(){},log(){},error(){}});
const T=mod.exports;let callbacks=[],events={},frameCount=0;T.WebGLRenderer=class{constructor(){this.info={render:{calls:0}}}setPixelRatio(){}setSize(){}render(s,c){s.updateMatrixWorld(true);c.updateMatrixWorld(true);frameCount++;this.info.render.calls=s.children.length}};
function element(tag=""){return {tag,value:"",style:{},textContent:"",children:[],classList:{toggle(){}},events:{},replaceChildren(...a){this.children=a},appendChild(a){this.children.push(a);if(a.tag==="script")a.onload?.()},addEventListener(k,v){(this.events[k]??=[]).push(v)},getContext(){return {fillRect(){},strokeRect(){},fillText(){}}},getBoundingClientRect(){return {width:1000,height:650,left:0,top:0}},focus(){},click(){this.onclick?.()},setPointerCapture(){}}}
let els={};const document={hidden:false,getElementById(id){return els[id]??=element()},createElement:element,head:element()};const win={THREE:T,addEventListener(k,v){events[k]=v}};
const run=new Function("window","document","THREE","devicePixelRatio","ResizeObserver","requestAnimationFrame","performance","location","setInterval","clearInterval","fetch","AbortSignal",js+"\nreturn {registry:REGISTRY,city:()=>city,pan:()=>pantheon,cosmos:()=>cosmos,player:()=>player,validate,apply,stop,inspect,actors,locations,cam,getMode:()=>mode};");
const api=run(win,document,T,1,class{observe(){}},fn=>callbacks.push(fn),{now:()=>1000},{href:"http://localhost/"},()=>1,()=>{},async()=>{throw Error("mock only")},{timeout:()=>null});
function tick(t){let cb=callbacks.shift();if(cb)cb(t)}
let n=0;function check(name,x){assert.ok(x,name);console.log("PASS "+name);n++}
check("Three r158 geometry initialized",T.REVISION==="158"&&api.city()?.children.length>20);
check("21 historical avatars and 15 locations",Object.keys(api.actors).length===21&&Object.keys(api.locations).length===15);
check("55 unique canonical entities",new Set(api.registry.map(x=>x.id)).size===55);
check("city starts with 21 buttons",els.agents.children.length===21);
els.pantheon.click();check("pantheon visible, city hidden, 55 entries",api.pan().visible&&!api.city().visible&&els.agents.children.length===55);
els.search.value="themis";els.search.oninput();check("accent-independent filter",els.agents.children.length===1);els.agents.children[0].click();check("inspection from source",els.paneltitle.textContent==="Thémis"&&els.detail.children.some(x=>x.textContent.includes("Laplace")));
els.city.click();els.walk.click();check("player exploration mode",api.player().visible);let before=api.player().position.clone();els.world.events.keydown.forEach(fn=>fn({key:"z",preventDefault(){}}));tick(1010);tick(1050);check("avatar keyboard movement",before.distanceTo(api.player().position)>0);els.world.events.keydown.forEach(fn=>fn({key:"Escape",preventDefault(){}}));check("Escape leaves player mode",!api.player().visible);
let rejected=0;for(let s of [null,{places:[],agents:[]},{places:{},agents:[null]},{places:{},agents:[],chronique:{}},{places:{},agents:[],drama:{beats:[null]}}]){try{api.validate(s)}catch{rejected++}}check("five malformed snapshots rejected",rejected===5);
api.apply({places:{},agents:[{id:"sol",interactions:3}],chronique:[{texte:"fixture test"}]});api.inspect("sol");check("snapshot data presented",els.detail.children.some(x=>x.textContent.includes("3")));api.stop();check("disconnect clears data",els.detail.children.some(x=>x.textContent.includes("non mesurée"))&&api.getMode()==="offline");check("render loop executed (mock renderer)",frameCount>=2);
console.log(n+" checks passed; no actual WebGL pixels or GPU performance measured.");
