const test = require("node:test");
const assert = require("node:assert/strict");
const kit = require("../examples/frame-inspector.js");
function target(width=1440,height=900) {
  const commands=[];
  const ctx=new Proxy({}, {
    get:(_,key)=>(...args)=>commands.push(["call",key,...args]),
    set:(_,key,value)=>{commands.push(["set",key,value]);return true;}
  });
  return {width,height,commands,getContext:kind=>kind==="2d"?ctx:null};
}
test("state clamps and settles",()=>{
  assert.equal(kit.stateAt(-1).percent,0);
  assert.equal(kit.stateAt(NaN).time,0);
  assert.equal(kit.stateAt(6).phase,"Complete");
  assert.equal(kit.stateAt(99).frame,359);
  assert.equal(kit.stateAt(2.4).phase,"Transferring");
});
test("progress is monotone and independent of seek order",()=>{
  let prev=0;
  for(let n=0;n<360;n++){const p=kit.stateAt(n/60).progress;assert.ok(p>=prev);prev=p;}
  const first=kit.stateAt(1.25);kit.stateAt(5.9);assert.deepEqual(kit.stateAt(1.25),first);
});
test("same frame and palette produce the same drawing commands",()=>{
  const c=target();kit.renderAt(1.25,c,"black");const first=c.commands.slice();
  c.commands.length=0;kit.renderAt(4.1,c,"black");
  c.commands.length=0;kit.renderAt(1.25,c,"black");assert.deepEqual(c.commands,first);
});
test("palette and target geometry are explicit",()=>{
  const a=target(800,800),b=target(800,800);
  kit.renderAt(2,a,"black");kit.renderAt(2,b,"white");
  assert.notDeepEqual(a.commands,b.commands);
  assert.ok(a.commands.some(v=>v[1]==="scale"));
  assert.throws(()=>kit.renderAt(1,{width:0,height:0}));
});