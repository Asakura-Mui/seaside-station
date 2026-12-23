"use strict";

const $ = id => document.getElementById(id);
const canvas = $("sky");
const ctx = canvas.getContext("2d", {alpha: false});
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const muiQuotes = [
  "无限的事情，也可以从一个 bit 开始。",
  "你不需要每天都很厉害的。",
  "数学不会因为已经有了答案而失去美感。",
  "偶尔当一只只想趴着的猫，也是可以的。",
  "今天没有 AC，也不代表今天没有意义。",
  "比起知道答案，我更喜欢知道为什么。",
  "不要因为太阳的原理已经被解释，就不再欣赏日落。",
  "这个世界上还有很多漂亮的东西没有被联系起来。",
  "有些递归，记得给自己留一个出口。",
  "如果想不明白，就先去看看海吧。",
  "复杂度是渐进的，生活不是。",
  "今晚的月亮不需要通过任何测试点。",
  "晚安。明天的你不欠今天任何东西。",
  "有些温柔，绕了一圈又会回到原点。"
];
function newQuote() {
  const i = Math.floor(Math.random() * muiQuotes.length);
  $("mui-quote").textContent = `「${muiQuotes[i]}」`;
}
newQuote();
document.querySelector(".quote .star").addEventListener("click", newQuote);

let W, H;
let dusk = false;
let stars = [], buildings = [], ripples = [], clouds = [];
let catHappy = 0;
let extraStars = [];
let seed;

function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}

function resize() {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.max(1.6, rect.width / 760);
  W = canvas.width = Math.max(1, Math.round(rect.width / scale));
  H = canvas.height = Math.max(1, Math.round(rect.height / scale));
  seed = 41729;
  stars = [];
  buildings = [];
  ripples = [];
  clouds = [];
  for (let i = 0; i < W * H / 1250; i++) {
    stars.push({x: random()*W, y: random()*H*.65, k: random()*6.28, size: random() < .08 ? 2 : 1});
  }
  let x = 0;
  while (x < W) {
    const w = 4 + Math.floor(random()*12);
    const h = 4 + Math.floor(random()**1.7 * H * .105);
    const windows = [];
    for (let i = 2; i < w-1; i += 3)
      for (let j = 2; j < h-1; j += 4)
        if (random() < .30) windows.push([i, j, random()]);
    buildings.push({x, w, h, windows});
    x += w + Math.floor(random()*4);
  }
  for (let i = 0; i < W*.6; ++i) {
    ripples.push({x: random()*W, y: random(), w: 2+random()*14, k: random()*6.28});
  }
  for (let i = 0; i < 15; ++i) {
    clouds.push({x: random()*W, y: (.28+random()*.32)*H, w: 20+random()*85, k: random()*10});
  }
}

function box(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
}
function disk(x, y, r, color) {
  for (let dy = -r; dy <= r; dy++) {
    const dx = Math.floor(Math.sqrt(r*r - dy*dy));
    box(x-dx, y+dy, 2*dx+1, 1, color);
  }
}
function gradient(y1, y2, stops) {
  const g = ctx.createLinearGradient(0, y1, 0, y2);
  stops.forEach(([p, c]) => g.addColorStop(p, c));
  return g;
}
function mountain(base, amplitude, color, phase) {
  for (let x = 0; x < W; x++) {
    const h = amplitude * (
      .48 + .21*Math.sin(x*.021+phase) + .19*Math.cos(x*.049+phase*.4) +
      .10*Math.sin(x*.12+phase) + .025*Math.sin(x*.39)
    );
    box(x, base-h, 1, h+2, color);
  }
}
function train(x, y, night) {
  const light = night ? "#ffd497" : "#ffe5b5";
  const body = night ? "#455e82" : "#9b7891";
  const roof = night ? "#263754" : "#5e526f";
  for (let i = 0; i < 3; ++i) {
    const a = Math.floor(x + i*76);
    box(a+2, y-20, 70, 3, roof);
    box(a, y-17, 74, 16, body);
    box(a, y-5, 74, 4, "#192a42");
    box(a, y-7, 74, 2, "#d68b92");
    for (let j = 0; j < 7; ++j) {
      const k = a + 4 + 10*j;
      box(k, y-15, 7, 6, "#1a2946");
      box(k+1, y-14, 5, 4, j%4 === 1 ? "#92a9bb" : light);
      if ((i+j)%3 === 0) box(k+2, y-12, 2, 2, "#705c60");
    }
    box(a+7, y-2, 8, 4, "#10182c");
    box(a+58, y-2, 8, 4, "#10182c");
    box(a+74, y-7, 2, 4, roof);
  }
  box(x+223, y-10, 2, 3, "#fff2bb");
  box(x, y-10, 2, 2, "#f89596");
}
function drawCat(x, y, t) {
  x = Math.floor(x);
  y = Math.floor(y);
  const c = "#080f21";
  for (let i = 0; i < 12; ++i) {
    const yy = y-3-i*.45 + Math.sin(i*.25+t*.002)*Math.min(i*.36, 3);
    box(x+5+i, yy, 3, 3, c);
  }
  box(x-7, y-9, 15, 9, c);
  box(x-5, y-12, 11, 4, c);
  box(x-9, y-15, 12, 9, c);
  box(x-8, y-17, 3, 3, c);
  box(x, y-17, 3, 3, c);
  box(x-8, y-18, 1, 2, c);
  box(x+2, y-18, 1, 2, c);
  box(x-7, y-14, 8, 2, "#17243b");
  box(x-9, y-2, 6, 2, c);
  box(x+2, y-2, 6, 2, c);
  if (Math.sin(t*.0018) > -.97 || t < catHappy) {
    box(x-7, y-12, 1, 1, "#ffdd8e");
    box(x, y-12, 1, 1, "#ffdd8e");
  }
}

function render(t) {
  const night = !dusk;
  const horizon = Math.floor(H*.665);
  const rail = Math.floor(H*.835);
  const platform = Math.floor(H*.905);
  const moonX = Math.floor(W*.765);
  const moonY = Math.floor(H*.225);
  const radius = Math.max(10, Math.floor(Math.min(W,H)*.049));

  // 天空和星星
  ctx.fillStyle = gradient(0, horizon, night ? [
    [0,"#070d28"], [.32,"#142654"], [.66,"#315687"], [.88,"#786e9c"], [1,"#d79aa9"]
  ] : [
    [0,"#302e60"], [.32,"#655a91"], [.66,"#ba789c"], [.88,"#ee9d9b"], [1,"#ffd59c"]
  ]);
  ctx.fillRect(0, 0, W, horizon+1);
  for (const s of stars) {
    ctx.globalAlpha = (night ? .65 : .25) * (.72 + Math.sin(t*.0015+s.k)*.27);
    box(s.x, s.y, s.size, s.size, "#f2f6ff");
    if (s.size === 2) {
      box(s.x-2, s.y, 6, 1, "#bbd8ff");
      box(s.x, s.y-2, 1, 6, "#bbd8ff");
    }
  }
  ctx.globalAlpha = 1;

  // 月光
  const glow = ctx.createRadialGradient(moonX, moonY, 1, moonX, moonY, radius*4.5);
  glow.addColorStop(0, night ? "#dbeaff42" : "#ffd49650");
  glow.addColorStop(1, "#ffffff00");
  ctx.fillStyle = glow;
  ctx.fillRect(moonX-radius*5, moonY-radius*5, radius*10, radius*10);
  disk(moonX, moonY, radius, night ? "#ebf2ff" : "#ffdcaa");
  disk(moonX-radius*.3, moonY-radius*.2, Math.max(1, Math.floor(radius*.19)), night ? "#d9e6fa" : "#ffd39c");
  disk(moonX+radius*.35, moonY+radius*.35, Math.max(1, Math.floor(radius*.12)), night ? "#d7e4f7" : "#ffd39c");
  for (const c of clouds) {
    const x = ((c.x + t*.0015) % (W+130))-65;
    const color = night ? "#9399c32a" : "#ffb1ba43";
    box(x, c.y, c.w, 2, color);
    box(x+c.w*.2, c.y-2, c.w*.55, 2, color);
    box(x+c.w*.36, c.y-4, c.w*.25, 2, color);
  }
  const meteorTime = (t+3000)%17000;
  if (meteorTime < 1050 && !reduced) {
    const p = meteorTime/1050;
    const x = W*.84 - p*W*.38;
    const y = H*.04 + p*H*.29;
    for (let i = 0; i < 35; ++i) {
      ctx.globalAlpha = (1-i/35)*Math.sin(p*Math.PI);
      box(x+i, y-i*.48, 2, 1, "#eaf6ff");
    }
    ctx.globalAlpha = 1;
  }

  // 山、城市和海
  mountain(horizon, H*.18, night ? "#36436d" : "#9b6684", 3);
  mountain(horizon, H*.105, night ? "#26365b" : "#664f75", 8);
  for (const b of buildings) {
    box(b.x, horizon-b.h, b.w, b.h+1, night ? "#192b4c" : "#4b4467");
    for (const [i,j,k] of b.windows)
      box(b.x+i, horizon-b.h+j, 1, 2, k < .3 ? "#9ab7d7" : "#f8cc96");
  }
  ctx.fillStyle = gradient(horizon, rail, night ? [
    [0,"#425884"], [.45,"#28466c"], [1,"#122948"]
  ] : [
    [0,"#bc839b"], [.45,"#745c85"], [1,"#3e416a"]
  ]);
  ctx.fillRect(0, horizon, W, rail-horizon+5);
  for (const r of ripples) {
    const y = horizon+r.y*(rail-horizon);
    const x = r.x + Math.sin(t*.001+r.k)*3;
    const reflection = Math.abs(x-moonX) < 8+r.y*30+7*Math.sin(r.k);
    ctx.globalAlpha = .15 + .22*(.5+.5*Math.sin(t*.002+r.k));
    box(x, y, r.w, 1, reflection ? (night ? "#eaf3ff" : "#ffe2ad") : (night ? "#9cc6eb" : "#efb0be"));
  }
  ctx.globalAlpha = 1;

  // 电车轨道
  box(0, rail, W, 3, "#26354e");
  box(0, rail+3, W, 4, "#101b33");
  box(0, rail+7, W, platform-rail, "#15223a");
  for (let x = 0; x < W; x += 12) box(x, rail+2, 8, 2, "#3b4b62");
  const tx = reduced ? W*.32 : ((t+4000)%31000)/16000*(W+260)-240;
  if (tx < W+10) train(tx, rail, night);
  const poles = [W*.045, W*.92];
  for (const x of poles) {
    const y = H*.485;
    box(x, y, 3, rail-y, "#111b32");
    box(x-9, y+5, 21, 2, "#111b32");
    box(x-5, y+13, 12, 1, "#18243c");
    for (const dx of [-7, 0, 7]) box(x+dx, y+2, 2, 4, "#293650");
  }
  for (let j = 0; j < 3; j++) {
    for (let x = 0; x < W; x++) {
      const p = (x-poles[0])/(poles[1]-poles[0]);
      const y = H*.485 + 4+j*4 + Math.sin(p*Math.PI)*(8+j*3);
      box(x, y, 1, 1, "#15223dd0");
    }
  }

  // 站台、灯与正站长
  box(0, platform, W, H-platform, "#0b1022");
  box(0, platform, W, 3, "#435471");
  box(0, platform+3, W, 2, "#222e47");
  box(0, platform+6, W, 1, "#8e8391");
  for (let x = 0; x < W; x+=13) box(x, platform+6, 3, 1, "#27354d");
  const lampX = Math.floor(W*.69);
  const lampY = platform-45;
  box(lampX, lampY, 2, 45, "#10182c");
  box(lampX-4, lampY, 11, 2, "#10182c");
  box(lampX-2, lampY+2, 7, 4, "#ffe2a4");
  const lampGlow = ctx.createRadialGradient(lampX+1, lampY+4, 0, lampX+1, lampY+4, 19);
  lampGlow.addColorStop(0, "#ffdf9260");
  lampGlow.addColorStop(1, "#ffdf9200");
  ctx.fillStyle = lampGlow;
  ctx.fillRect(lampX-20, lampY-15, 42, 42);
  drawCat(W*.84, platform, t);

  const now = performance.now();
  extraStars = extraStars.filter(s => now-s.t < 1600);
  for (const s of extraStars) {
    const age = (now-s.t)/1600;
    ctx.globalAlpha = 1-age;
    const x = s.x + Math.sin(age*5)*4;
    const y = s.y-age*20;
    box(x-3, y, 7, 1, "#fff4bd");
    box(x, y-3, 1, 7, "#fff4bd");
  }
  ctx.globalAlpha = 1;
}

let lastFrame = -1000;
let sceneTime = 0;
function animate(t) {
  if (!document.hidden && t-lastFrame > 1000/30) {
    sceneTime = t;
    render(sceneTime);
    lastFrame = t;
  }
  requestAnimationFrame(animate);
}
resize();
if (reduced) {
  sceneTime = 6000;
  render(sceneTime);
} else requestAnimationFrame(animate);
window.addEventListener("resize", () => {
  resize();
  render(sceneTime);
});
$("theme").addEventListener("click", () => {
  dusk = !dusk;
  document.body.classList.toggle("dusk", dusk);
  $("theme").textContent = dusk ? "☀" : "☾";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dusk ? "#211d32" : "#0b1022");
  render(sceneTime);
});

function updateClock() {
  const now = new Date();
  const h = now.getHours();
  $("clock").textContent = [h, now.getMinutes(), now.getSeconds()].map(x => String(x).padStart(2,"0")).join(":");
  $("year").textContent = now.getFullYear();
  $("footer-message").textContent = h < 5 ? "Still awake? Go get some sleep." :
    h < 12 ? "Good morning, sleepyhead." : h < 18 ? "Enjoy your afternoon." : "Have a nice night.";
}
updateClock();
setInterval(updateClock, 1000);

let catCount = 0;
let catTimer;
function meow(text, ms) {
  $("meow").textContent = text;
  $("meow").classList.add("show");
  clearTimeout(catTimer);
  catTimer = setTimeout(() => $("meow").classList.remove("show"), ms);
}
$("cat").addEventListener("click", () => {
  const lines = ["喵。", "喵？", "呼噜呼噜……", "这只猫叫 Bit 哦。", "它只有一个 bit 的记忆。", "所以它又忘记你了。", "喵？", "好啦，它记住你了。"];
  meow(lines[catCount++ % lines.length], 2100);
  catHappy = sceneTime+1400;
  render(sceneTime);
});

// 异或差分实验。数组索引从 0 开始，展示时从 1 开始。
const initial = [0,0,1,1,1,0,0,1,0,0,0,0];
let a = initial.slice();
let first = -1;
const buttons = a.map((_, i) => {
  const button = document.createElement("button");
  button.className = "bit";
  button.addEventListener("click", () => choose(i));
  $("bits").appendChild(button);
  return button;
});
function drawBits(changed = []) {
  let best = 0, begin = 0, run = 0;
  for (let i = 0; i < a.length; i++) {
    run = i && a[i] === a[i-1] ? run+1 : 1;
    if (run > best) {
      best = run;
      begin = i-run+1;
    }
  }
  $("diff").replaceChildren();
  for (let i = 0; i < a.length; i++) {
    const b = buttons[i];
    b.className = "bit" + (a[i] ? " on" : "") + (first === i ? " selected" : "") +
      (i >= begin && i < begin+best ? " best" : "");
    b.textContent = a[i];
    b.setAttribute("aria-label", `第 ${i+1} 个格子，颜色 ${a[i]}`);
    b.setAttribute("aria-pressed", String(first === i));
    const d = a[i] ^ (i ? a[i-1] : 0);
    const span = document.createElement("span");
    span.textContent = d;
    span.className = (d ? "edge " : "") + (changed.includes(i) ? "changed" : "");
    $("diff").appendChild(span);
  }
  $("longest").textContent = best;
}
function choose(i) {
  if (first === -1) {
    first = i;
    $("status").textContent = `已选择 ${i+1}，再选一个格子。`;
    drawBits();
    return;
  }
  const l = Math.min(first,i);
  const r = Math.max(first,i);
  for (let j = l; j <= r; ++j) a[j] ^= 1;
  const changed = [l];
  if (r+1 < a.length) changed.push(r+1);
  first = -1;
  $("status").textContent = `翻转 [${l+1}, ${r+1}]，改变了 ` + changed.map(j => `d[${j+1}]`).join("、");
  drawBits(changed);
  if (a.every(x => x === a[0])) $("status").textContent = "全部同色了。漂亮，ですわ！";
}
$("reset").addEventListener("click", () => {
  a = initial.slice();
  first = -1;
  $("status").textContent = "请选择第一个格子。";
  drawBits();
});
drawBits();

// 你居然真的看到这里了。那么，试着在页面上用键盘输入 mui 好了。
let secret = "";
document.addEventListener("keydown", event => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  secret = (secret + event.key.toLowerCase()).slice(-3);
  if (secret !== "mui") return;
  const now = performance.now();
  if (!reduced) {
    for (let i = 0; i < 42; i++) extraStars.push({x: Math.random()*W, y: Math.random()*H*.6, t: now});
  }
  meow("嗯，我在哦。", 3000);
  window.scrollTo({top: 0, behavior: reduced ? "instant" : "smooth"});
});
console.log("%c✦  Asakura Mui  ✦", "color:#a9d5ff;font-size:24px;font-weight:bold");
console.log("%c欢迎来到美羽的停靠站。\n既然都打开开发者工具了，要不要看看源码？", "color:#92a4c5;font-size:13px;line-height:2");
