/**
 * app.js - Neurobot Academy
 * Flujo progresivo de 3 pestañas: 1. Teoría -> 2. Ejemplos -> 3. Programación (Blockly)
 * - Guardado automático en localStorage (sesiones completadas e intentos)
 * - Pistas progresivas por sesión
 * - Validación de bloques sueltos antes de ejecutar / avanzar
 */

let activeLevelFilter = 1;
let currentSession = null;
let completedSessions = new Set();
let sessionAttempts = {};
let currentHintIndex = 0;

// Estado de navegación progresiva en la sesión actual
let unlockedExamples = false;
let unlockedPractice = false;

try {
  const savedDone = localStorage.getItem("neurobot_academy_done");
  if (savedDone) completedSessions = new Set(JSON.parse(savedDone));
  const savedAttempts = localStorage.getItem("neurobot_academy_attempts");
  if (savedAttempts) sessionAttempts = JSON.parse(savedAttempts);
} catch (e) {}

function saveProgress() {
  try {
    localStorage.setItem("neurobot_academy_done", JSON.stringify([...completedSessions]));
    localStorage.setItem("neurobot_academy_attempts", JSON.stringify(sessionAttempts));
  } catch (e) {}
  document.getElementById("globalProgress").textContent = `${completedSessions.size} / 30 Sesiones`;
}

// -----------------------------------------------------------------------------
// NAVEGACIÓN ENTRE VISTAS
// -----------------------------------------------------------------------------
function showView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.view === viewName);
  });
  if (viewName === "levels") renderLevelsView();
  if (viewName === "classroom" && workspace) {
    setTimeout(() => Blockly.svgResize(workspace), 60);
  }
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => showView(btn.dataset.view));
});
document.getElementById("goHomeBtn").addEventListener("click", () => showView("welcome"));
document.getElementById("startCourseBtn").addEventListener("click", () => showView("levels"));
document.getElementById("resumeBtn").addEventListener("click", () => openSession(1));
document.getElementById("backToLevelsBtn").addEventListener("click", () => showView("levels"));

// Tarjetas interactivas de los 3 niveles en la pantalla de bienvenida
document.querySelectorAll("[data-open-level]").forEach(card => {
  card.addEventListener("click", () => {
    activeLevelFilter = Number(card.dataset.openLevel);
    showView("levels");
  });
});

function goToNextSession() {
  if (!currentSession || !completedSessions.has(currentSession.id)) return;
  const nextId = currentSession.id + 1;
  if (nextId <= SESSIONS.length) openSession(nextId);
  else showView("levels");
}
document.getElementById("nextSessionBtn").addEventListener("click", goToNextSession);
document.getElementById("finishSessionBtn").addEventListener("click", goToNextSession);

// -----------------------------------------------------------------------------
// LISTADO DE NIVELES Y 30 SESIONES
// -----------------------------------------------------------------------------
function renderLevelsView() {
  const tabsEl = document.getElementById("levelTabs");
  const bannerEl = document.getElementById("levelBanner");
  const gridEl = document.getElementById("sessionsGrid");

  tabsEl.innerHTML = "";
  COURSE_LEVELS.forEach(lvl => {
    const btn = document.createElement("button");
    btn.className = `level-tab ${lvl.id === activeLevelFilter ? "active" : ""}`;
    btn.textContent = `Nivel ${lvl.id} (${lvl.range})`;
    btn.onclick = () => {
      activeLevelFilter = lvl.id;
      renderLevelsView();
    };
    tabsEl.appendChild(btn);
  });

  const currentLvl = COURSE_LEVELS.find(l => l.id === activeLevelFilter);
  bannerEl.innerHTML = `
    <h3>${currentLvl.name} • ${currentLvl.range}</h3>
    <p>${currentLvl.objective}</p>
    <a href="${currentLvl.platformUrl}" target="_blank" rel="noopener noreferrer">
      🌐 Plataforma: ${currentLvl.platform} ↗
    </a>
  `;

  gridEl.innerHTML = "";
  SESSIONS.filter(s => s.level === activeLevelFilter).forEach(s => {
    const isDone = completedSessions.has(s.id);
    const tries = sessionAttempts[s.id] || 0;
    const card = document.createElement("div");
    card.className = `session-card ${isDone ? "done" : ""}`;
    card.innerHTML = `
      <div>
        <div class="session-meta">
          <span class="session-num">Sesión ${s.id}</span>
          <span class="session-num">${tries > 0 ? `Intentos: ${tries}` : ""}</span>
        </div>
        <h4>${s.title}</h4>
        <p>${s.topic}</p>
      </div>
      <div class="session-status">${isDone ? "✅ Completada" : "▶ Abrir sesión"}</div>
    `;
    card.onclick = () => openSession(s.id);
    gridEl.appendChild(card);
  });
}

// -----------------------------------------------------------------------------
// MAPAS PROGRESIVOS PARA EL SIMULADOR
// -----------------------------------------------------------------------------
const STAGE_TEMPLATES = [
  { start: { x: 1, y: 2, dir: 1 }, goal: { x: 3, y: 2 }, map: [[1,1,1,1,1],[1,1,1,1,1],[1,0,0,0,1],[1,1,1,1,1],[1,1,1,1,1]] },
  { start: { x: 1, y: 1, dir: 1 }, goal: { x: 3, y: 3 }, map: [[1,1,1,1,1],[1,0,0,0,1],[1,1,1,0,1],[1,1,1,0,1],[1,1,1,1,1]] },
  { start: { x: 1, y: 3, dir: 0 }, goal: { x: 3, y: 3 }, map: [[1,1,1,1,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,1,0,1],[1,1,1,1,1]] },
  { start: { x: 1, y: 1, dir: 2 }, goal: { x: 3, y: 3 }, map: [[1,1,1,1,1],[1,0,0,0,1],[1,0,1,0,1],[1,0,0,0,1],[1,1,1,1,1]] },
  { start: { x: 0, y: 2, dir: 1 }, goal: { x: 4, y: 2 }, map: [[1,1,1,1,1],[1,1,1,1,1],[0,0,0,0,0],[1,1,1,1,1],[1,1,1,1,1]] }
];

let activeStage = STAGE_TEMPLATES[0];

// -----------------------------------------------------------------------------
// AULA VIRTUAL (3 PESTAÑAS CON NAVEGACIÓN PROGRESIVA)
// -----------------------------------------------------------------------------
function openSession(sessionId) {
  currentSession = SESSIONS.find(s => s.id === sessionId);
  if (!currentSession) return;

  activeLevelFilter = currentSession.level;
  activeStage = STAGE_TEMPLATES[(currentSession.id - 1) % STAGE_TEMPLATES.length];
  currentHintIndex = 0;

  const lvl = COURSE_LEVELS.find(l => l.id === currentSession.level);
  const isAlreadyDone = completedSessions.has(currentSession.id);

  // Si ya estaba completada, las 3 pestañas aparecen desbloqueadas
  unlockedExamples = isAlreadyDone;
  unlockedPractice = isAlreadyDone;

  document.getElementById("openLabBtn").style.display = "inline-block";
  document.getElementById("classLevelTag").textContent = `Nivel ${currentSession.level}`;
  document.getElementById("classSessionTitle").textContent = `${currentSession.id}. ${currentSession.title}`;

  const platLink = document.getElementById("platformLink");
  platLink.href = lvl.platformUrl;
  platLink.textContent = `🌐 ${lvl.platform} ↗`;

  // Pestaña 1: Teoría
  document.getElementById("theoryTopicTitle").textContent = currentSession.topic;
  document.getElementById("theoryText").textContent = currentSession.theory;
  document.getElementById("theoryExample").textContent = currentSession.dailyExample;

  const qList = document.getElementById("theoryQuestions");
  qList.innerHTML = "";
  currentSession.questions.forEach(q => {
    const li = document.createElement("li");
    li.textContent = q;
    qList.appendChild(li);
  });

  // Pestaña 2: Ejemplos
  document.getElementById("exampleProblem").textContent = currentSession.exampleProblem;
  document.getElementById("exampleSteps").textContent = currentSession.exampleSteps;

  const bList = document.getElementById("exampleBlocks");
  bList.innerHTML = "";
  currentSession.exampleBlocks.forEach(b => {
    const li = document.createElement("li");
    li.textContent = b;
    bList.appendChild(li);
  });

  // Pestaña 3: Programación
  document.getElementById("labChallengeTitle").textContent = currentSession.challengeTitle;
  document.getElementById("labObjective").textContent = currentSession.objective;
  document.getElementById("labInstructions").textContent = currentSession.instructions;
  document.getElementById("labExtra").textContent = currentSession.extra;

  const hintBox = document.getElementById("hintBox");
  hintBox.style.display = "none";
  hintBox.textContent = "";

  // Reiniciar checkboxes de comprensión
  const checkTheory = document.getElementById("confirmTheoryCheck");
  const checkExamples = document.getElementById("confirmExamplesCheck");
  checkTheory.checked = isAlreadyDone;
  checkExamples.checked = isAlreadyDone;
  document.getElementById("toExamplesBtn").disabled = !isAlreadyDone;
  document.getElementById("toPracticeBtn").disabled = !isAlreadyDone;

  updateTabLocks();
  updateAttemptsUI();
  updateCompletionUI();

  workspace.updateToolbox({
    kind: "flyoutToolbox",
    contents: currentSession.tools.map(type => ({ kind: "block", type }))
  });
  workspace.clear();

  switchClassTab("theory");
  showView("classroom");
  resetStage();
}

function updateTabLocks() {
  const exBtn = document.getElementById("tabBtnExamples");
  const prBtn = document.getElementById("tabBtnPractice");

  exBtn.disabled = !unlockedExamples;
  exBtn.classList.toggle("locked", !unlockedExamples);
  exBtn.textContent = unlockedExamples ? "💡 2. Ejemplos (10 min)" : "🔒 2. Ejemplos (10 min)";

  prBtn.disabled = !unlockedPractice;
  prBtn.classList.toggle("locked", !unlockedPractice);
  prBtn.textContent = unlockedPractice ? "🧩 3. Programación (35 min)" : "🔒 3. Programación (35 min)";
}

function updateAttemptsUI() {
  const tries = currentSession ? (sessionAttempts[currentSession.id] || 0) : 0;
  document.getElementById("attemptsBadge").textContent = `Intentos: ${tries}`;
}

function updateCompletionUI() {
  const badge = document.getElementById("sessionStatusBadge");
  const nextTop = document.getElementById("nextSessionBtn");
  const finishBtn = document.getElementById("finishSessionBtn");
  const isDone = currentSession && completedSessions.has(currentSession.id);
  const hasNext = currentSession && currentSession.id < SESSIONS.length;

  badge.textContent = isDone ? "✅ Completada" : "🔒 Pendiente";
  badge.classList.toggle("done", isDone);
  nextTop.style.display = isDone && hasNext ? "inline-block" : "none";
  finishBtn.style.display = isDone ? "block" : "none";
  finishBtn.textContent = hasNext
    ? "Finalizar sesión e ir a la siguiente ➡"
    : "🎉 Finalizar curso y volver al temario";
}

function switchClassTab(tabName) {
  if (tabName === "examples" && !unlockedExamples) return;
  if (tabName === "practice" && !unlockedPractice) return;

  document.querySelectorAll(".tab-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  if (tabName === "practice" && workspace) {
    setTimeout(() => Blockly.svgResize(workspace), 50);
  }
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchClassTab(btn.dataset.tab));
});
document.querySelectorAll("[data-goto-tab]").forEach(btn => {
  btn.addEventListener("click", () => switchClassTab(btn.dataset.gotoTab));
});

// Desbloqueo progresivo mediante checkboxes
document.getElementById("confirmTheoryCheck").addEventListener("change", (e) => {
  document.getElementById("toExamplesBtn").disabled = !e.target.checked;
});
document.getElementById("toExamplesBtn").addEventListener("click", () => {
  unlockedExamples = true;
  updateTabLocks();
  switchClassTab("examples");
});

document.getElementById("confirmExamplesCheck").addEventListener("change", (e) => {
  document.getElementById("toPracticeBtn").disabled = !e.target.checked;
});
document.getElementById("toPracticeBtn").addEventListener("click", () => {
  unlockedPractice = true;
  updateTabLocks();
  switchClassTab("practice");
});

// Sistema de pistas progresivas
document.getElementById("hintBtn").addEventListener("click", () => {
  if (!currentSession || !currentSession.hints || currentSession.hints.length === 0) return;
  const hintBox = document.getElementById("hintBox");
  const hintText = currentSession.hints[currentHintIndex % currentSession.hints.length];
  hintBox.style.display = "block";
  hintBox.textContent = `💡 Pista ${currentHintIndex + 1} de ${currentSession.hints.length}: ${hintText}`;
  currentHintIndex = (currentHintIndex + 1) % currentSession.hints.length;
});

// -----------------------------------------------------------------------------
// MOTOR BLOCKLY + VALIDACIÓN DE PIEZAS SUELTAS
// -----------------------------------------------------------------------------
Blockly.defineBlocksWithJsonArray([
  { type: "robot_move", message0: "avanzar ⬆", previousStatement: null, nextStatement: null, colour: 210 },
  { type: "robot_turn_left", message0: "girar izquierda ↺", previousStatement: null, nextStatement: null, colour: 270 },
  { type: "robot_turn_right", message0: "girar derecha ↻", previousStatement: null, nextStatement: null, colour: 270 },
  {
    type: "robot_repeat",
    message0: "repetir %1 veces",
    args0: [{ type: "field_number", name: "TIMES", value: 3, min: 1, max: 12 }],
    message1: "hacer %1",
    args1: [{ type: "input_statement", name: "DO" }],
    previousStatement: null,
    nextStatement: null,
    colour: 120
  },
  {
    type: "robot_if_path",
    message0: "si hay camino adelante",
    message1: "hacer %1",
    args1: [{ type: "input_statement", name: "DO" }],
    previousStatement: null,
    nextStatement: null,
    colour: 40
  },
  {
    type: "robot_if_else_path",
    message0: "si hay camino adelante",
    message1: "hacer %1",
    args1: [{ type: "input_statement", name: "DO" }],
    message2: "si no %1",
    args2: [{ type: "input_statement", name: "ELSE" }],
    previousStatement: null,
    nextStatement: null,
    colour: 40
  }
]);

const gen = javascript.javascriptGenerator;
gen.forBlock["robot_move"] = () => "await moveForward();\n";
gen.forBlock["robot_turn_left"] = () => "await turnLeft();\n";
gen.forBlock["robot_turn_right"] = () => "await turnRight();\n";
gen.forBlock["robot_repeat"] = (b) => {
  const times = Number(b.getFieldValue("TIMES"));
  return `for (let _i=0; _i<${times}; _i++) {\n${gen.statementToCode(b, "DO")}}\n`;
};
gen.forBlock["robot_if_path"] = (b) => {
  return `if (hasPath()) {\n${gen.statementToCode(b, "DO")}}\n`;
};
gen.forBlock["robot_if_else_path"] = (b) => {
  return `if (hasPath()) {\n${gen.statementToCode(b, "DO")}} else {\n${gen.statementToCode(b, "ELSE")}}\n`;
};

const workspace = Blockly.inject("blocklyDiv", {
  toolbox: { kind: "flyoutToolbox", contents: [] },
  scrollbars: true,
  trashcan: true,
  grid: { spacing: 20, length: 3, colour: "#e2e8f0", snap: true }
});

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const gridSize = 5;
let robot = { ...activeStage.start };
let running = false;

function drawStage() {
  const tile = canvas.width / gridSize;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      ctx.fillStyle = activeStage.map[y][x] === 1
        ? "#334155"
        : ((x + y) % 2 === 0 ? "#f8fafc" : "#e2e8f0");
      ctx.fillRect(x * tile, y * tile, tile, tile);
      ctx.strokeStyle = "#cbd5e1";
      ctx.strokeRect(x * tile, y * tile, tile, tile);
    }
  }

  ctx.font = `${tile * 0.5}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const icon = currentSession ? currentSession.goalIcon : "⚡";
  ctx.fillText(icon, activeStage.goal.x * tile + tile / 2, activeStage.goal.y * tile + tile / 2);

  ctx.save();
  ctx.translate(robot.x * tile + tile / 2, robot.y * tile + tile / 2);
  ctx.rotate((robot.dir * Math.PI) / 2);
  ctx.fillStyle = "#2563eb";
  ctx.fillRect(-tile * 0.25, -tile * 0.25, tile * 0.5, tile * 0.5);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(-tile * 0.08, -tile * 0.34, tile * 0.16, tile * 0.12);
  ctx.restore();
}

function resetStage() {
  robot = { ...activeStage.start };
  running = false;
  document.getElementById("statusMessage").textContent = "";
  drawStage();
}

const pause = () => new Promise(r => setTimeout(r, 340));
const hasPath = () => {
  const nx = robot.x + [0, 1, 0, -1][robot.dir];
  const ny = robot.y + [-1, 0, 1, 0][robot.dir];
  return activeStage.map[ny] && activeStage.map[ny][nx] === 0;
};

async function moveForward() {
  if (!hasPath()) throw new Error("WALL");
  robot.x += [0, 1, 0, -1][robot.dir];
  robot.y += [-1, 0, 1, 0][robot.dir];
  drawStage();
  await pause();
}
async function turnLeft() {
  robot.dir = (robot.dir + 3) % 4;
  drawStage();
  await pause();
}
async function turnRight() {
  robot.dir = (robot.dir + 1) % 4;
  drawStage();
  await pause();
}

document.getElementById("runBtn").addEventListener("click", async () => {
  if (running) return;
  const msg = document.getElementById("statusMessage");

  if (workspace.getAllBlocks(false).length === 0) {
    msg.className = "status-msg status-error";
    msg.textContent = "Arrastra al menos un bloque para programar.";
    return;
  }

  // Validación estricta: no permitir bloques sueltos
  if (workspace.getTopBlocks(true).length > 1) {
    msg.className = "status-msg status-error";
    msg.textContent = "⚠️ Tienes bloques sueltos. Conecta todas las piezas en una sola torre para continuar.";
    return;
  }

  // Registrar intento
  sessionAttempts[currentSession.id] = (sessionAttempts[currentSession.id] || 0) + 1;
  saveProgress();
  updateAttemptsUI();

  resetStage();
  running = true;
  msg.className = "status-msg status-info";
  msg.textContent = "Ejecutando tu algoritmo...";

  try {
    const code = gen.workspaceToCode(workspace);
    const AsyncFn = Object.getPrototypeOf(async function () {}).constructor;
    await new AsyncFn("moveForward", "turnLeft", "turnRight", "hasPath", code)(
      moveForward, turnLeft, turnRight, hasPath
    );

    if (robot.x === activeStage.goal.x && robot.y === activeStage.goal.y) {
      msg.className = "status-msg status-success";
      msg.textContent = `¡Excelente! Llegaste a ${currentSession.goalIcon} y completaste la sesión.`;
      completedSessions.add(currentSession.id);
      saveProgress();
      updateCompletionUI();
    } else {
      msg.className = "status-msg status-error";
      msg.textContent = "El robot se detuvo antes de la meta. ¡Revisa tus bloques o pide una pista!";
    }
  } catch (e) {
    msg.className = "status-msg status-error";
    msg.textContent = e.message === "WALL"
      ? "¡Cuidado! Chocaste con una pared 🧱. Ajusta tu giro o pide una pista."
      : "Error al ejecutar.";
  } finally {
    running = false;
  }
});

document.getElementById("resetBtn").addEventListener("click", resetStage);

saveProgress();
drawStage();
