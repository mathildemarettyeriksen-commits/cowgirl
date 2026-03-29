const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const statsEl = document.getElementById("stats");
const messageEl = document.getElementById("message");

const TILE = 28;
const WORLD_W = canvas.width;
const WORLD_H = canvas.height;
const INTERACT_DIST = 44;

const state = {
  resources: { wood: 0, stone: 0, food: 0 },
  buildings: { campfire: 0, house: 0, stable: 0 },
  horse: { level: 1, speedBonus: 0 },
  pets: ["Hest"],
  player: { x: 120, y: 110, speed: 130 },
  nodes: [],
  animals: [],
  keys: new Set(),
  lastActionAt: 0,
  message: "Byg din lejr op trin for trin!",
};

const HORSE_UPGRADES = {
  1: { wood: 12, stone: 8, speedBonus: 10 },
  2: { wood: 18, stone: 14, speedBonus: 12 },
  3: { wood: 28, stone: 20, speedBonus: 14 },
};

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnWorld() {
  state.nodes = [];
  state.animals = [];

  for (let i = 0; i < 22; i += 1) {
    state.nodes.push({ type: "tree", x: rand(60, WORLD_W - 70), y: rand(70, WORLD_H - 70), amount: 3 });
  }
  for (let i = 0; i < 16; i += 1) {
    state.nodes.push({ type: "stone", x: rand(60, WORLD_W - 70), y: rand(70, WORLD_H - 70), amount: 3 });
  }

  const species = ["Kanin", "Ræv", "Ged"];
  for (let i = 0; i < 8; i += 1) {
    state.animals.push({
      x: rand(90, WORLD_W - 90),
      y: rand(90, WORLD_H - 90),
      vx: rand(-40, 40),
      vy: rand(-40, 40),
      tamed: false,
      kind: species[i % species.length],
    });
  }
}

function setMessage(text) {
  state.message = text;
  messageEl.textContent = text;
}

function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function nearest(list, filter = () => true) {
  return list
    .filter(filter)
    .map((item) => ({ item, d: dist(state.player, item) }))
    .sort((a, b) => a.d - b.d)[0];
}

function interactGather() {
  const now = performance.now();
  if (now - state.lastActionAt < 220) return;
  state.lastActionAt = now;

  const found = nearest(state.nodes, (n) => n.amount > 0);
  if (!found || found.d > INTERACT_DIST) {
    setMessage("Ingen træ/sten tæt nok på.");
    return;
  }

  const node = found.item;
  if (node.type === "tree") {
    state.resources.wood += 2;
    setMessage("Du huggede træ (+2 træ).");
  } else {
    state.resources.stone += 2;
    setMessage("Du samlede sten (+2 sten).");
  }

  node.amount -= 1;
  if (node.amount <= 0) {
    state.nodes = state.nodes.filter((n) => n !== node);
  }
}

function interactLasso() {
  const found = nearest(state.animals, (a) => !a.tamed);
  if (!found || found.d > INTERACT_DIST + 12) {
    setMessage("Intet vildt dyr tæt nok på til lasso.");
    return;
  }

  found.item.tamed = true;
  found.item.vx = 0;
  found.item.vy = 0;
  state.pets.push(found.item.kind);
  state.resources.food += 2;
  setMessage(`Du tæmmede en ${found.item.kind}! (+2 mad)`);
}

function canPay(cost) {
  return Object.entries(cost).every(([key, value]) => state.resources[key] >= value);
}

function pay(cost) {
  Object.entries(cost).forEach(([key, value]) => {
    state.resources[key] -= value;
  });
}

function build(type, cost) {
  if (!canPay(cost)) {
    setMessage("Du mangler ressourcer.");
    return;
  }
  pay(cost);
  state.buildings[type] += 1;
  if (type === "campfire") state.resources.food += 3;
  setMessage(`Bygget: ${type === "campfire" ? "Bål" : type === "house" ? "Hus" : "Stald"}.`);
}

function upgradeHorse() {
  if (state.buildings.stable < 1) {
    setMessage("Du skal bygge en stald først.");
    return;
  }

  if (state.horse.level >= 4) {
    setMessage("Din hest er allerede max niveau (4).");
    return;
  }

  const recipe = HORSE_UPGRADES[state.horse.level];
  if (!canPay(recipe)) {
    setMessage(`Mangler ressourcer til opgradering (N${state.horse.level + 1}).`);
    return;
  }

  pay(recipe);
  state.horse.level += 1;
  state.horse.speedBonus += recipe.speedBonus;
  setMessage(`Hesten er opgraderet til niveau ${state.horse.level}!`);
}

function update(dt) {
  const p = state.player;
  const baseSpeed = p.speed + state.horse.speedBonus;
  let dx = 0;
  let dy = 0;

  if (state.keys.has("w") || state.keys.has("arrowup")) dy -= 1;
  if (state.keys.has("s") || state.keys.has("arrowdown")) dy += 1;
  if (state.keys.has("a") || state.keys.has("arrowleft")) dx -= 1;
  if (state.keys.has("d") || state.keys.has("arrowright")) dx += 1;

  if (dx || dy) {
    const len = Math.hypot(dx, dy) || 1;
    p.x += (dx / len) * baseSpeed * dt;
    p.y += (dy / len) * baseSpeed * dt;
  }

  p.x = Math.max(14, Math.min(WORLD_W - 14, p.x));
  p.y = Math.max(14, Math.min(WORLD_H - 14, p.y));

  state.animals.forEach((a) => {
    if (a.tamed) return;
    a.x += a.vx * dt;
    a.y += a.vy * dt;

    if (a.x < 12 || a.x > WORLD_W - 12) a.vx *= -1;
    if (a.y < 12 || a.y > WORLD_H - 12) a.vy *= -1;

    if (Math.random() < 0.02) {
      a.vx += rand(-20, 20);
      a.vy += rand(-20, 20);
      const speed = Math.hypot(a.vx, a.vy);
      const limit = 55;
      if (speed > limit) {
        a.vx = (a.vx / speed) * limit;
        a.vy = (a.vy / speed) * limit;
      }
    }
  });
}

function drawBackground() {
  ctx.fillStyle = "#9bcd77";
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  ctx.fillStyle = "#9cc17f";
  for (let x = 0; x < WORLD_W; x += TILE) {
    for (let y = 0; y < WORLD_H; y += TILE) {
      if ((x / TILE + y / TILE) % 2 === 0) ctx.fillRect(x, y, TILE, TILE);
    }
  }
}

function drawNodes() {
  state.nodes.forEach((node) => {
    if (node.type === "tree") {
      ctx.fillStyle = "#694126";
      ctx.fillRect(node.x - 4, node.y + 2, 8, 11);
      ctx.beginPath();
      ctx.fillStyle = "#2f6a2a";
      ctx.arc(node.x, node.y - 5, 11, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#7b7b86";
      ctx.beginPath();
      ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function drawAnimals() {
  state.animals.forEach((a) => {
    ctx.beginPath();
    ctx.fillStyle = a.tamed ? "#f3b26d" : "#f7f7f7";
    ctx.arc(a.x, a.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2a2a2a";
    ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
  });
}

function drawBuildings() {
  const x = 12;
  let y = WORLD_H - 18;
  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#2a1d17";
  if (state.buildings.campfire) {
    ctx.fillText(`🔥 Bål x${state.buildings.campfire}`, x, y);
    y -= 18;
  }
  if (state.buildings.house) {
    ctx.fillText(`🏠 Hus x${state.buildings.house}`, x, y);
    y -= 18;
  }
  if (state.buildings.stable) {
    ctx.fillText(`🐎 Stald x${state.buildings.stable}`, x, y);
  }
}

function drawPlayer() {
  const p = state.player;
  ctx.beginPath();
  ctx.fillStyle = "#d26a5f";
  ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#3d2618";
  ctx.beginPath();
  ctx.arc(p.x, p.y, INTERACT_DIST, 0, Math.PI * 2);
  ctx.stroke();
}

function render() {
  drawBackground();
  drawNodes();
  drawAnimals();
  drawBuildings();
  drawPlayer();

  statsEl.innerHTML = `
    <strong>Ressourcer:</strong> 🌲 ${state.resources.wood} | 🪨 ${state.resources.stone} | 🍖 ${state.resources.food}<br>
    <strong>Kæledyr:</strong> ${state.pets.join(", ")}<br>
    <strong>Hest:</strong> Niveau ${state.horse.level} (+${state.horse.speedBonus} fart)
  `;
}

let prev = performance.now();
function loop(now) {
  const dt = Math.min(0.033, (now - prev) / 1000);
  prev = now;
  update(dt);
  render();
  requestAnimationFrame(loop);
}

window.addEventListener("keydown", (e) => {
  state.keys.add(e.key.toLowerCase());
  if (e.key.toLowerCase() === "e") interactGather();
  if (e.key.toLowerCase() === "l") interactLasso();
});
window.addEventListener("keyup", (e) => state.keys.delete(e.key.toLowerCase()));

document.getElementById("buildCampfire").addEventListener("click", () => build("campfire", { wood: 10, stone: 4 }));
document.getElementById("buildHouse").addEventListener("click", () => build("house", { wood: 20, stone: 12 }));
document.getElementById("buildStable").addEventListener("click", () => build("stable", { wood: 30, stone: 20 }));
document.getElementById("upgradeHorse").addEventListener("click", upgradeHorse);

spawnWorld();
render();
requestAnimationFrame(loop);
