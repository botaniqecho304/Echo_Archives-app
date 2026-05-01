function goTo(page) {
  document.querySelectorAll(".portal, .page").forEach(el => {
    el.classList.add("hidden");
  });

  const target = document.getElementById(page);
  if (target) target.classList.remove("hidden");
}

/* 🌫 SIMPLE WORKING FOG */
const fog = document.getElementById("fog");

const ctx = document.createElement("canvas").getContext("2d");
fog.appendChild(ctx.canvas);

function resize() {
  ctx.canvas.width = window.innerWidth;
  ctx.canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let dots = [];

for (let i = 0; i < 40; i++) {
  dots.push({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 3 + 1
  });
}

function draw() {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  dots.forEach(d => {
    d.y += 0.2;

    if (d.y > ctx.canvas.height) d.y = 0;

    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,0,200,0.15)";
    ctx.fill();
  });

  requestAnimationFrame(draw);
}

draw();
