const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let zoom = 1;

let player = {
 x: 0,
 y: 0,
 r: 40,
 cells: [{x:0,y:0,r:40}]
};

let food = [];
let viruses = [];

for(let i=0;i<300;i++){
 food.push({x:Math.random()*4000-2000,y:Math.random()*4000-2000,r:4});
}

for(let i=0;i<20;i++){
 viruses.push({x:Math.random()*4000-2000,y:Math.random()*4000-2000,r:20});
}

let joy = {dx:0, dy:0};

document.getElementById("zoomIn").onclick=()=> zoom*=1.1;
document.getElementById("zoomOut").onclick=()=> zoom/=1.1;

document.getElementById("feed").onclick=()=> player.r -= 1;

document.getElementById("split").onclick=()=> splitTo(2);
document.getElementById("double").onclick=()=> splitTo(4);
document.getElementById("max").onclick=()=> splitTo(256);

function splitTo(count){
 let newCells=[];
 let baseMass = player.r;
 for(let i=0;i<count;i++){
  newCells.push({
    x:player.x + Math.random()*100,
    y:player.y + Math.random()*100,
    r: baseMass / Math.sqrt(count)
  });
 }
 player.cells = newCells;
}

let joyEl = document.getElementById("joystick");
joyEl.addEventListener("touchmove", e=>{
 let t=e.touches[0];
 let rect=joyEl.getBoundingClientRect();
 joy.dx = (t.clientX - rect.left - 50)/50;
 joy.dy = (t.clientY - rect.top - 50)/50;
});

function update(){
 player.x += joy.dx * 6;
 player.y += joy.dy * 6;

 food = food.filter(f=>{
  let dx=f.x-player.x;
  let dy=f.y-player.y;
  let d=Math.sqrt(dx*dx+dy*dy);
  if(d<player.r){
    player.r+=0.2;
    return false;
  }
  return true;
 });

 viruses = viruses.filter(v=>{
  let dx=v.x-player.x;
  let dy=v.y-player.y;
  let d=Math.sqrt(dx*dx+dy*dy);
  if(d<player.r){
    player.r += 20; // 10x boosted reward
    return false;
  }
  return true;
 });
}

function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);

 ctx.save();
 ctx.translate(canvas.width/2, canvas.height/2);
 ctx.scale(zoom,zoom);
 ctx.translate(-player.x,-player.y);

 ctx.fillStyle="lime";
 food.forEach(f=>{
  ctx.beginPath();
  ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
  ctx.fill();
 });

 ctx.fillStyle="purple";
 viruses.forEach(v=>{
  ctx.beginPath();
  ctx.arc(v.x,v.y,v.r,0,Math.PI*2);
  ctx.fill();
 });

 ctx.fillStyle="cyan";
 player.cells.forEach(c=>{
  ctx.beginPath();
  ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
  ctx.fill();
 });

 ctx.restore();
}

function loop(){
 update();
 draw();
 requestAnimationFrame(loop);
}
loop();
