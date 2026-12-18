/**
 * app.js - Neurobot Academy
 * Flujo progresivo de 3 pestañas:
 * 1. Teoría -> 2. Ejemplo y Pseudocódigo -> 3. Práctica Interactiva (Blockly)
 * - 30 mapas únicos de 7x7 desde curriculum.js
 * - Bloques temáticos por nivel/tema + validación de condiciones y límite de pasos
 * - Mensajes de retroalimentación personalizados por tema
 */

const STORAGE_KEYS = {
  done: "neurobot_academy_done",
  attempts: "neurobot_academy_attempts"
};

let activeLevelFilter = 1;
let currentSession = null;
let completedSessions = new Set();
let sessionAttempts = {};
let currentHintIndex = 0;

// Estado de navegación progresiva en el tema actual
let unlockedExamples = false;
let unlockedPractice = false;

try {
  const savedDone = localStorage.getItem(STORAGE_KEYS.done);
  if (savedDone) completedSessions = new Set(JSON.parse(savedDone));
  const savedAttempts = localStorage.getItem(STORAGE_KEYS.attempts);
  if (savedAttempts) sessionAttempts = JSON.parse(savedAttempts);
} catch (e) {
  // Continuar en memoria si localStorage no está disponible
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEYS.done, JSON.stringify([...completedSessions]));
    localStorage.setItem(STORAGE_KEYS.attempts, JSON.stringify(sessionAttempts));
  } catch (e) {
    // Ignorar errores en modos restringidos
  }
  const totalTopics = typeof SESSIONS !== "undefined" ? SESSIONS.length : 30;
  document.getElementById("globalProgress").textContent = `${completedSessions.size} / ${totalTopics} Temas`;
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
document.getElementById("goHomeBtn").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    showView("welcome");
  }
});
document.getElementById("startCourseBtn").addEventListener("click", () => showView("levels"));
document.getElementById("resumeBtn").addEventListener("click", () => openSession(1));
document.getElementById("backToLevelsBtn").addEventListener("click", () => showView("levels"));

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
// LISTADO DE 10 NIVELES Y 30 TEMAS
// -----------------------------------------------------------------------------
function renderLevelsView() {
  const tabsEl = document.getElementById("levelTabs");
  const bannerEl = document.getElementById("levelBanner");
  const gridEl = document.getElementById("sessionsGrid");

  tabsEl.innerHTML = "";
  COURSE_LEVELS.forEach(lvl => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `level-tab ${lvl.id === activeLevelFilter ? "active" : ""}`;
    btn.textContent = `Nivel ${lvl.id} • ${lvl.range}`;
    btn.onclick = () => {
      activeLevelFilter = lvl.id;
      renderLevelsView();
    };
    tabsEl.appendChild(btn);
  });

  const currentLvl = COURSE_LEVELS.find(l => l.id === activeLevelFilter) || COURSE_LEVELS[0];
  activeLevelFilter = currentLvl.id;

  bannerEl.innerHTML = `
    <h3>${currentLvl.name} • ${currentLvl.range}</h3>
    <p>${currentLvl.objective}</p>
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
          <span class="session-num">Tema ${s.id}</span>
          <span class="session-num">${tries > 0 ? `Intentos: ${tries}` : ""}</span>
        </div>
        <h4>${s.title}</h4>
        <p>${s.learningGoal}</p>
      </div>
      <div class="session-status">${isDone ? "✅ Completado" : "▶ Abrir tema"}</div>
    `;
    card.onclick = () => openSession(s.id);
    gridEl.appendChild(card);
  });
}

// -----------------------------------------------------------------------------
// AULA VIRTUAL (3 PESTAÑAS CON NAVEGACIÓN PROGRESIVA)
// -----------------------------------------------------------------------------
function getLabConfig(session) {
  return session.lab || {
    mode: "strict_steps",
    maxSteps: 12,
    conditionText: "Llegar a la meta.",
    start: { x: 1, y: 1, dir: 1 },
    goal: { x: 5, y: 5 },
    cellValues: {},
    map: [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 0, 1],
      [1, 1, 1, 1, 1, 0, 1],
      [1, 1, 1, 1, 1, 0, 1],
      [1, 1, 1, 1, 1, 0, 1],
      [1, 1, 1, 1, 1, 1, 1]
    ],
    tools: ["robot_move", "robot_turn_left", "robot_turn_right"],
    messages: {}
  };
}

function openSession(sessionId) {
  currentSession = SESSIONS.find(s => s.id === sessionId);
  if (!currentSession) return;

  activeLevelFilter = currentSession.level;
  currentHintIndex = 0;

  const isAlreadyDone = completedSessions.has(currentSession.id);
  unlockedExamples = isAlreadyDone;
  unlockedPractice = isAlreadyDone;

  document.getElementById("openLabBtn").style.display = "inline-block";
  document.getElementById("classLevelTag").textContent = `Nivel ${currentSession.level}`;
  document.getElementById("classSessionTitle").textContent = `Tema ${currentSession.id}. ${currentSession.title}`;

  // Pestaña 1: Teoría
  document.getElementById("theoryTopicTitle").textContent = `Tema ${currentSession.id}: ${currentSession.title}`;
  document.getElementById("learningGoalText").textContent = currentSession.learningGoal;
  document.getElementById("theoryExample").textContent = currentSession.conceptDiscovery;
  document.getElementById("theoryText").textContent = currentSession.theory;

  const qList = document.getElementById("theoryQuestions");
  qList.innerHTML = "";
  (currentSession.questions || []).forEach(q => {
    const li = document.createElement("li");
    li.textContent = q;
    qList.appendChild(li);
  });

  // Pestaña 2: Ejemplo resuelto, pseudocódigo y prueba de escritorio
  const worked = currentSession.workedExample || { problem: "", steps: "" };
  document.getElementById("exampleProblem").textContent = worked.problem;
  document.getElementById("exampleSteps").textContent = worked.steps;
  document.getElementById("examplePseudocode").textContent = currentSession.pseudocode || "";

  const deskBody = document.getElementById("deskCheckBody");
  deskBody.innerHTML = "";
  (currentSession.deskCheck || []).forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.step}</td>
      <td>${row.state}</td>
      <td>${row.output}</td>
    `;
    deskBody.appendChild(tr);
  });

  const bList = document.getElementById("exampleBlocks");
  bList.innerHTML = "";
  (currentSession.exampleBlocks || []).forEach(b => {
    const li = document.createElement("li");
    li.textContent = b;
    bList.appendChild(li);
  });

  // Pestaña 3: Práctica interactiva
  const lab = getLabConfig(currentSession);
  document.getElementById("labChallengeTitle").textContent = currentSession.challengeTitle;
  document.getElementById("labObjective").textContent = currentSession.objective;
  document.getElementById("labConditionText").textContent = lab.conditionText;
  document.getElementById("labInstructions").textContent = currentSession.instructions;
  document.getElementById("labExtra").textContent = currentSession.extra;

  const hintBox = document.getElementById("hintBox");
  hintBox.style.display = "none";
  hintBox.textContent = "";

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
    contents: (lab.tools || []).map(type => ({ kind: "block", type }))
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
  exBtn.textContent = unlockedExamples ? "💡 2. Ejemplo y Pseudocódigo" : "🔒 2. Ejemplo y Pseudocódigo";

  prBtn.disabled = !unlockedPractice;
  prBtn.classList.toggle("locked", !unlockedPractice);
  prBtn.textContent = unlockedPractice ? "🧩 3. Práctica Interactiva" : "🔒 3. Práctica Interactiva";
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

  badge.textContent = isDone ? "✅ Completado" : "🔒 Pendiente";
  badge.classList.toggle("done", isDone);
  nextTop.style.display = isDone && hasNext ? "inline-block" : "none";
  finishBtn.style.display = isDone ? "block" : "none";
  finishBtn.textContent = hasNext
    ? "Finalizar tema e ir al siguiente ➡"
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

document.getElementById("hintBtn").addEventListener("click", () => {
  if (!currentSession || !currentSession.hints || currentSession.hints.length === 0) return;
  const hintBox = document.getElementById("hintBox");
  const hintText = currentSession.hints[currentHintIndex % currentSession.hints.length];
  hintBox.style.display = "block";
  hintBox.textContent = `💡 Pista ${currentHintIndex + 1} de ${currentSession.hints.length}: ${hintText}`;
  currentHintIndex = (currentHintIndex + 1) % currentSession.hints.length;
});

// -----------------------------------------------------------------------------
// BLOQUES TEMÁTICOS EN BLOCKLY
// -----------------------------------------------------------------------------
Blockly.defineBlocksWithJsonArray([
  // Movimiento y control base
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
  },

  // Lógica, secuencia, descomposición y fundamentos
  { type: "logic_note_pattern", message0: "anotar patrón del camino", previousStatement: null, nextStatement: null, colour: 190 },
  { type: "seq_checkpoint", message0: "marcar paso en secuencia", previousStatement: null, nextStatement: null, colour: 190 },
  { type: "decomp_mark_part", message0: "marcar subproblema listo", previousStatement: null, nextStatement: null, colour: 190 },
  { type: "algo_emit_output", message0: "registrar salida del algoritmo", previousStatement: null, nextStatement: null, colour: 190 },

  // Variables, tipos de datos y operadores
  {
    type: "var_set_value",
    message0: "establecer valor = %1",
    args0: [{ type: "field_number", name: "VAL", value: 4, min: -50, max: 100 }],
    previousStatement: null,
    nextStatement: null,
    colour: 330
  },
  {
    type: "var_add_value",
    message0: "sumar %1 al valor",
    args0: [{ type: "field_number", name: "VAL", value: 2, min: -50, max: 100 }],
    previousStatement: null,
    nextStatement: null,
    colour: 330
  },
  { type: "dtype_set_true", message0: "validar dato lógico = VERDADERO", previousStatement: null, nextStatement: null, colour: 295 },
  {
    type: "op_mul_value",
    message0: "multiplicar valor por %1",
    args0: [{ type: "field_number", name: "VAL", value: 4, min: -20, max: 20 }],
    previousStatement: null,
    nextStatement: null,
    colour: 230
  },
  {
    type: "op_sub_value",
    message0: "restar %1 al valor",
    args0: [{ type: "field_number", name: "VAL", value: 1, min: -50, max: 50 }],
    previousStatement: null,
    nextStatement: null,
    colour: 230
  },
  { type: "cmp_gt_8", message0: "comparar si valor > 8", previousStatement: null, nextStatement: null, colour: 200 },
  {
    type: "logic_if_and",
    message0: "si hay camino Y valor >= 5",
    message1: "hacer %1",
    args1: [{ type: "input_statement", name: "DO" }],
    previousStatement: null,
    nextStatement: null,
    colour: 35
  },

  // Pseudocódigo, estructuras de datos, búsqueda, ordenamiento y depuración
  { type: "pseudo_write", message0: "ESCRIBIR valor (salida)", previousStatement: null, nextStatement: null, colour: 160 },
  { type: "list_read_cell", message0: "leer dato de casilla (lista)", previousStatement: null, nextStatement: null, colour: 260 },
  { type: "search_mark_found", message0: "marcar elemento encontrado", previousStatement: null, nextStatement: null, colour: 260 },
  { type: "sort_swap_step", message0: "intercambiar valores (burbuja)", previousStatement: null, nextStatement: null, colour: 15 },
  { type: "desk_trace_log", message0: "anotar traza en prueba de escritorio", previousStatement: null, nextStatement: null, colour: 180 }
]);

const workspace = Blockly.inject("blocklyDiv", {
  toolbox: { kind: "flyoutToolbox", contents: [] },
  scrollbars: true,
  trashcan: true,
  grid: { spacing: 20, length: 3, colour: "#e2e8f0", snap: true }
});

// -----------------------------------------------------------------------------
// SIMULADOR DE CUADRÍCULA 7x7 Y EVALUACIÓN POR TEMA
// -----------------------------------------------------------------------------
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const gridSize = 7;

let robot = { x: 1, y: 1, dir: 1 };
let running = false;

// Estado de ejecución por intento
let simState = {
  steps: 0,
  moves: 0,
  value: 0,
  usedRepeat: false,
  usedIfPath: false,
  usedIfElse: false,
  usedLogicAnd: false,
  usedCompareGt: false,
  usedBoolTrue: false,
  usedOutput: false,
  usedPattern: false,
  usedCheckpoint: false,
  usedPartMark: false,
  usedSwap: false,
  usedTrace: false,
  collectedCount: 0,
  visitedCells: new Set(),
  foundTargetCell: false
};

function updateHud() {
  const lab = currentSession ? getLabConfig(currentSession) : { maxSteps: 12 };
  const stepsEl = document.getElementById("hudSteps");
  const valEl = document.getElementById("hudValue");
  const posEl = document.getElementById("hudPos");
  const stepCard = stepsEl ? stepsEl.parentElement : null;

  if (stepsEl) stepsEl.textContent = `${simState.steps} / ${lab.maxSteps}`;
  if (valEl) valEl.textContent = `${simState.value}`;
  if (posEl) posEl.textContent = `(${robot.x}, ${robot.y})`;
  if (stepCard) stepCard.classList.toggle("warn", simState.steps > lab.maxSteps);
}

function drawStage() {
  if (!currentSession) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }
  const lab = getLabConfig(currentSession);
  const tile = canvas.width / gridSize;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const cell = lab.map[y][x];
      if (cell === 1) {
        ctx.fillStyle = "#334155";
      } else if (cell === 2) {
        ctx.fillStyle = "#fef3c7";
      } else {
        ctx.fillStyle = (x + y) % 2 === 0 ? "#f8fafc" : "#e2e8f0";
      }
      ctx.fillRect(x * tile, y * tile, tile, tile);
      ctx.strokeStyle = "#cbd5e1";
      ctx.strokeRect(x * tile, y * tile, tile, tile);

      // Mostrar valor de casillas especiales (2)
      const key = `${x},${y}`;
      if (cell === 2 && lab.cellValues && lab.cellValues[key] !== undefined) {
        ctx.fillStyle = "#92400e";
        ctx.font = `bold ${Math.floor(tile * 0.28)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(lab.cellValues[key]), x * tile + tile / 2, y * tile + tile / 2);
      }
    }
  }

  // Dibujar meta
  ctx.font = `${Math.floor(tile * 0.52)}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(currentSession.goalIcon || "⚡", lab.goal.x * tile + tile / 2, lab.goal.y * tile + tile / 2);

  // Dibujar personaje/robot
  ctx.save();
  ctx.translate(robot.x * tile + tile / 2, robot.y * tile + tile / 2);
  ctx.rotate((robot.dir * Math.PI) / 2);
  ctx.fillStyle = "#2563eb";
  ctx.fillRect(-tile * 0.25, -tile * 0.25, tile * 0.5, tile * 0.5);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(-tile * 0.08, -tile * 0.34, tile * 0.16, tile * 0.12);
  ctx.restore();

  updateHud();
}

function resetStage() {
  const lab = currentSession ? getLabConfig(currentSession) : { start: { x: 1, y: 1, dir: 1 }, maxSteps: 12 };
  robot = { ...lab.start };
  running = false;
  simState = {
    steps: 0,
    moves: 0,
    value: 0,
    usedRepeat: false,
    usedIfPath: false,
    usedIfElse: false,
    usedLogicAnd: false,
    usedCompareGt: false,
    usedBoolTrue: false,
    usedOutput: false,
    usedPattern: false,
    usedCheckpoint: false,
    usedPartMark: false,
    usedSwap: false,
    usedTrace: false,
    collectedCount: 0,
    visitedCells: new Set([`${robot.x},${robot.y}`]),
    foundTargetCell: false
  };
  document.getElementById("statusMessage").textContent = "";
  drawStage();
}

const pause = () => new Promise(r => setTimeout(r, 260));

const hasPath = () => {
  const lab = getLabConfig(currentSession);
  const nx = robot.x + [0, 1, 0, -1][robot.dir];
  const ny = robot.y + [-1, 0, 1, 0][robot.dir];
  return lab.map[ny] && lab.map[ny][nx] !== undefined && lab.map[ny][nx] !== 1;
};

function registerStepAndCheckLimit() {
  const lab = getLabConfig(currentSession);
  simState.steps += 1;
  updateHud();
  if (simState.steps > lab.maxSteps) {
    throw new Error("STEP_LIMIT");
  }
}

async function moveForward() {
  if (!hasPath()) throw new Error("WALL");
  robot.x += [0, 1, 0, -1][robot.dir];
  robot.y += [-1, 0, 1, 0][robot.dir];
  simState.moves += 1;
  simState.visitedCells.add(`${robot.x},${robot.y}`);
  drawStage();
  await pause();
  registerStepAndCheckLimit();
}

async function turnLeft() {
  robot.dir = (robot.dir + 3) % 4;
  drawStage();
  await pause();
  registerStepAndCheckLimit();
}

async function turnRight() {
  robot.dir = (robot.dir + 1) % 4;
  drawStage();
  await pause();
  registerStepAndCheckLimit();
}

async function executeBlockChain(startBlock) {
  let current = startBlock;

  while (current) {
    workspace.highlightBlock(current.id);

    switch (current.type) {
      case "robot_move":
        await moveForward();
        break;

      case "robot_turn_left":
        await turnLeft();
        break;

      case "robot_turn_right":
        await turnRight();
        break;

      case "robot_repeat": {
        simState.usedRepeat = true;
        const times = Math.max(1, Math.min(12, Number(current.getFieldValue("TIMES")) || 1));
        const innerBlock = current.getInputTargetBlock("DO");
        for (let i = 0; i < times; i++) {
          await executeBlockChain(innerBlock);
        }
        break;
      }

      case "robot_if_path": {
        simState.usedIfPath = true;
        const innerBlock = current.getInputTargetBlock("DO");
        if (hasPath()) {
          await executeBlockChain(innerBlock);
        }
        break;
      }

      case "robot_if_else_path": {
        simState.usedIfElse = true;
        const doBlock = current.getInputTargetBlock("DO");
        const elseBlock = current.getInputTargetBlock("ELSE");
        if (hasPath()) {
          await executeBlockChain(doBlock);
        } else {
          await executeBlockChain(elseBlock);
        }
        break;
      }

      case "logic_note_pattern":
        simState.usedPattern = true;
        break;

      case "seq_checkpoint":
        simState.usedCheckpoint = true;
        break;

      case "decomp_mark_part":
        if (robot.x === 3 && robot.y === 3) {
          simState.usedPartMark = true;
        }
        break;

      case "algo_emit_output":
      case "pseudo_write":
        simState.usedOutput = true;
        break;

      case "var_set_value":
        simState.value = Number(current.getFieldValue("VAL")) || 0;
        updateHud();
        break;

      case "var_add_value":
        simState.value += Number(current.getFieldValue("VAL")) || 0;
        updateHud();
        break;

      case "op_mul_value":
        simState.value *= Number(current.getFieldValue("VAL")) || 1;
        updateHud();
        break;

      case "op_sub_value":
        simState.value -= Number(current.getFieldValue("VAL")) || 0;
        updateHud();
        break;

      case "dtype_set_true":
        simState.usedBoolTrue = true;
        break;

      case "cmp_gt_8": {
        const lab = getLabConfig(currentSession);
        if (simState.value > (lab.threshold || 8)) {
          simState.usedCompareGt = true;
        }
        break;
      }

      case "logic_if_and": {
        simState.usedLogicAnd = true;
        const lab = getLabConfig(currentSession);
        const innerBlock = current.getInputTargetBlock("DO");
        if (hasPath() && simState.value >= (lab.minVal || 5)) {
          await executeBlockChain(innerBlock);
        }
        break;
      }

      case "list_read_cell": {
        const lab = getLabConfig(currentSession);
        const key = `${robot.x},${robot.y}`;
        if (lab.cellValues && lab.cellValues[key] !== undefined) {
          simState.value += Number(lab.cellValues[key]) || 0;
          simState.collectedCount += 1;
          if (lab.targetCellKey && key === lab.targetCellKey) {
            simState.foundTargetCell = true;
          }
          updateHud();
        }
        break;
      }

      case "search_mark_found": {
        const lab = getLabConfig(currentSession);
        const key = `${robot.x},${robot.y}`;
        if (lab.targetCellKey && key === lab.targetCellKey) {
          simState.foundTargetCell = true;
        }
        break;
      }

      case "sort_swap_step":
        simState.usedSwap = true;
        break;

      case "desk_trace_log":
        simState.usedTrace = true;
        break;

      default:
        break;
    }

    current = current.getNextBlock();
  }

  workspace.highlightBlock(null);
}

function evaluateTopicCondition() {
  const lab = getLabConfig(currentSession);
  switch (lab.mode) {
    case "decomposition":
      return simState.visitedCells.has("3,3") && simState.usedPartMark;
    case "algo_io":
      return simState.usedOutput;
    case "variable_target":
      return simState.value >= (lab.targetValue || 6);
    case "data_type_bool":
      return simState.usedBoolTrue;
    case "exact_value":
      return simState.value === lab.targetValue;
    case "compare_gt":
      return simState.value > (lab.threshold || 8) && simState.usedCompareGt;
    case "logic_and":
      return simState.value >= (lab.minVal || 5) && simState.usedLogicAnd;
    case "simple_if":
      return simState.usedIfPath;
    case "if_else":
      return simState.usedIfElse;
    case "require_repeat":
      return simState.usedRepeat;
    case "exact_moves_repeat":
      return simState.usedRepeat && simState.moves === (lab.requiredMoves || 5);
    case "while_safe":
      return simState.usedRepeat && simState.usedIfElse;
    case "pseudo_io":
      return simState.usedOutput;
    case "list_collect":
      return simState.collectedCount >= (lab.minCollected || 2);
    case "linear_search":
      return simState.foundTargetCell;
    case "bubble_swap":
      return simState.usedSwap;
    case "desk_trace":
      return simState.usedTrace;
    case "capstone_project":
      return simState.collectedCount >= 1 && simState.usedOutput;
    case "logic_pattern":
    case "sequence_steps":
    case "precise_instructions":
    case "first_algorithm":
    case "strict_steps":
    default:
      return true;
  }
}

document.getElementById("runBtn").addEventListener("click", async () => {
  if (running || !currentSession) return;
  const msg = document.getElementById("statusMessage");

  if (workspace.getAllBlocks(false).length === 0) {
    msg.className = "status-msg status-error";
    msg.textContent = "Arrastra al menos un bloque para programar.";
    return;
  }

  const topBlocks = workspace.getTopBlocks(true);
  if (topBlocks.length > 1) {
    msg.className = "status-msg status-error";
    msg.textContent = "⚠️ Tienes bloques sueltos. Conecta todas las piezas en una sola torre para continuar.";
    return;
  }

  sessionAttempts[currentSession.id] = (sessionAttempts[currentSession.id] || 0) + 1;
  saveProgress();
  updateAttemptsUI();

  resetStage();
  running = true;
  msg.className = "status-msg status-info";
  msg.textContent = "Ejecutando tu algoritmo en el tablero 7×7...";

  const lab = getLabConfig(currentSession);
  const customMsg = lab.messages || {};

  try {
    await executeBlockChain(topBlocks[0]);

    const reachedGoal = robot.x === lab.goal.x && robot.y === lab.goal.y;
    if (!reachedGoal) {
      msg.className = "status-msg status-error";
      msg.textContent = customMsg.goalNotReached || "El robot no llegó a la meta. ¡Revisa tu ruta o pide una pista!";
      return;
    }

    if (!evaluateTopicCondition()) {
      msg.className = "status-msg status-error";
      msg.textContent = customMsg.missingCondition || "Llegaste a la meta, pero aún falta cumplir la condición del tema.";
      return;
    }

    msg.className = "status-msg status-success";
    msg.textContent = `¡Excelente! Llegaste a ${currentSession.goalIcon} cumpliendo la condición del tema en ${simState.steps} pasos.`;
    completedSessions.add(currentSession.id);
    saveProgress();
    updateCompletionUI();
  } catch (e) {
    msg.className = "status-msg status-error";
    if (e.message === "WALL") {
      msg.textContent = "¡Cuidado! Chocaste con un muro 🧱. Ajusta tu dirección o pide una pista.";
    } else if (e.message === "STEP_LIMIT") {
      msg.textContent = customMsg.stepLimit || `Superaste el límite de ${lab.maxSteps} pasos. ¡Optimiza tu solución!`;
    } else {
      msg.textContent = "Ocurrió un error al ejecutar el algoritmo.";
    }
  } finally {
    workspace.highlightBlock(null);
    running = false;
  }
});

document.getElementById("resetBtn").addEventListener("click", resetStage);

saveProgress();
drawStage();
