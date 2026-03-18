/* ------------------------------
   Stroop Task Configuration
------------------------------ */
const WEB_APP_URL = "여기에_URL_입력";

const CONFIG = {
  timings: {
    fixationMs: 800,
    itiMs: 500,
    practiceFeedbackMs: 700
  },
  trials: {
    practice: 8,
    main: 40
  },
  practice: {
    includeNeutral: true
  }
};

/* ------------------------------
   Color set and response mapping
------------------------------ */
const COLOR_DEFS = [
  { label: "\uBE68\uAC15", css: "#dc2626", key: "r" },
  { label: "\uD30C\uB791", css: "#2563eb", key: "b" },
  { label: "\uCD08\uB85D", css: "#16a34a", key: "g" },
  { label: "\uB178\uB791", css: "#ffd60a", key: "y" }
];

const CONDITION_LABELS = {
  congruent: "congruent(\uC77C\uCE58)",
  incongruent: "incongruent(\uBD88\uC77C\uCE58)",
  neutral: "neutral(\uC911\uB9BD)"
};

const KO_TEXT = {
  practice: "\uC5F0\uC2B5",
  main: "\uBCF8 \uC2E4\uD5D8",
  pressOrPad: "\uC0C9\uC0C1\uC5D0 \uB9DE\uB294 \uD0A4\uB97C \uB204\uB974\uAC70\uB098 \uC544\uB798 \uD328\uB4DC\uB97C \uD130\uCE58\uD558\uC138\uC694.",
  noDataToSave: "\uC800\uC7A5\uD560 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
  localModeOnly: "\uB85C\uCEEC \uBAA8\uB4DC\uC785\uB2C8\uB2E4. \uC790\uB3D9 \uC800\uC7A5\uC740 Apps Script \uC6F9\uC571\uC5D0\uC11C\uB9CC \uB3D9\uC791\uD569\uB2C8\uB2E4.",
  webAppUrlMissing: "WEB_APP_URL\uC774 \uC124\uC815\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. Apps Script Web App URL\uC744 \uC785\uB825\uD55C \uB4A4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
  alreadySynced: "\uC774\uBBF8 Google Sheets\uC5D0 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
  syncing: "Google Sheets\uC5D0 \uC800\uC7A5 \uC911...",
  syncDone: "Google Sheets \uC800\uC7A5 \uC644\uB8CC",
  syncDoneDetail: "Google Sheets \uC800\uC7A5 \uC644\uB8CC (trial: {trials} rows, summary: {summary} row)",
  syncPartialTrial: "trial \uB370\uC774\uD130\uB294 \uC800\uC7A5\uB418\uC5C8\uC9C0\uB9CC summary \uC800\uC7A5\uC740 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.",
  syncPartialSummary: "summary \uB370\uC774\uD130\uB294 \uC800\uC7A5\uB418\uC5C8\uC9C0\uB9CC trial \uC800\uC7A5\uC740 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4.",
  syncFail: "Google Sheets \uC800\uC7A5 \uC2E4\uD328. \uAD8C\uD55C/\uBC30\uD3EC \uC124\uC815\uC744 \uD655\uC778\uD558\uACE0 \uC7AC\uC2DC\uB3C4\uD558\uC138\uC694.",
  accuracy: "\uC815\uD655\uB3C4",
  meanRt: "\uD3C9\uADE0 RT",
  overallAccuracy: "\uC804\uCCB4 \uC815\uD655\uB3C4",
  overallMeanRt: "\uC804\uCCB4 \uD3C9\uADE0 RT",
  totalRows: "\uCD1D \uAE30\uB85D \uC218",
  chartRt: "\uC870\uAC74\uBCC4 \uD3C9\uADE0 RT (seconds)",
  chartAccuracy: "\uC870\uAC74\uBCC4 \uC815\uD655\uB3C4 (%)",
  correct: "\uC815\uB2F5",
  incorrect: "\uC624\uB2F5",
  answer: "\uC815\uB2F5",
  noDataToDownload: "\uB2E4\uC6B4\uB85C\uB4DC\uD560 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."
};

const MAIN_CONDITION_ORDER = ["congruent", "incongruent"];

const KEY_TO_COLOR = COLOR_DEFS.reduce((acc, color) => {
  acc[color.key] = color;
  return acc;
}, {});

/* ------------------------------
   DOM references
------------------------------ */
const screens = {
  welcome: document.getElementById("screen-welcome"),
  task: document.getElementById("screen-task"),
  practiceEnd: document.getElementById("screen-practice-end"),
  result: document.getElementById("screen-result")
};

const participantIdInput = document.getElementById("participant-id");
const startPracticeBtn = document.getElementById("start-practice-btn");
const repeatPracticeBtn = document.getElementById("repeat-practice-btn");
const startMainBtn = document.getElementById("start-main-btn");
const downloadCsvBtn = document.getElementById("download-csv-btn");
const restartBtn = document.getElementById("restart-btn");
const retrySyncBtn = document.getElementById("retry-sync-btn");

const blockTitleEl = document.getElementById("block-title");
const progressTextEl = document.getElementById("progress-text");
const stimulusTextEl = document.getElementById("stimulus-text");
const statusTextEl = document.getElementById("status-text");
const practiceSummaryEl = document.getElementById("practice-summary");
const resultSummaryEl = document.getElementById("result-summary");
const syncStatusEl = document.getElementById("sync-status");
const conditionStatsEl = document.getElementById("condition-stats");
const rtChartEl = document.getElementById("rt-chart");
const accuracyChartEl = document.getElementById("accuracy-chart");
const colorPadButtons = Array.from(document.querySelectorAll(".pad-btn"));

/* ------------------------------
   Runtime state
------------------------------ */
const state = {
  participantId: "",
  allRows: [],
  currentBlock: "",
  currentTrials: [],
  currentBlockRows: [],
  trialCursor: 0,
  activeTrial: null,
  awaitingResponse: false,
  stimulusOnsetMs: 0,
  timeoutIds: [],
  hasSavedToSheet: false,
  hasSavedSummaryToSheet: false,
  isSavingToSheet: false,
  latestSummaryRow: null
};

/* ------------------------------
   Utility helpers
------------------------------ */
function showScreen(screenEl) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screenEl.classList.add("active");
}

function setStatus(text, tone = "") {
  statusTextEl.textContent = text;
  statusTextEl.classList.remove("correct", "incorrect");
  if (tone) statusTextEl.classList.add(tone);
}

function setSyncStatus(text, tone = "") {
  if (!syncStatusEl) return;
  syncStatusEl.textContent = text;
  syncStatusEl.classList.remove("pending", "success", "error");
  if (tone) syncStatusEl.classList.add(tone);
}

function setManagedTimeout(callback, delayMs) {
  const id = window.setTimeout(() => {
    state.timeoutIds = state.timeoutIds.filter((timeoutId) => timeoutId !== id);
    callback();
  }, delayMs);
  state.timeoutIds.push(id);
  return id;
}

function clearAllTimeouts() {
  state.timeoutIds.forEach((id) => window.clearTimeout(id));
  state.timeoutIds = [];
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function average(numbers) {
  if (numbers.length === 0) return null;
  return numbers.reduce((acc, value) => acc + value, 0) / numbers.length;
}

function countCorrect(rows) {
  return rows.filter((row) => row.correct === 1).length;
}

function calculateAccuracy(rows) {
  if (rows.length === 0) return 0;
  return Number(((countCorrect(rows) / rows.length) * 100).toFixed(1));
}

function formatSeconds(value) {
  if (value === null || value === undefined) return "-";
  return value.toFixed(3);
}

function generateParticipantId() {
  const now = new Date();
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0")
  ].join("");
  return `P-${stamp}`;
}

function conditionLabel(code) {
  return CONDITION_LABELS[code] || code;
}

function toPercentLabel(value) {
  return `${value.toFixed(1)}%`;
}

/* ------------------------------
   Web App sync bridge
------------------------------ */
function hasWebAppUrlConfigured() {
  if (!WEB_APP_URL || WEB_APP_URL === "여기에_URL_입력") return false;

  try {
    new URL(WEB_APP_URL);
    return true;
  } catch (_error) {
    return false;
  }
}

async function postToWebApp(payload) {
  const response = await fetch(WEB_APP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const rawText = await response.text();
  if (!rawText) return {};

  try {
    return JSON.parse(rawText);
  } catch (_error) {
    return { rawText };
  }
}

function getInsertedCount(result, fallback, candidateKeys) {
  if (!result || typeof result !== "object") return fallback;

  for (const key of candidateKeys) {
    const value = Number(result[key]);
    if (Number.isFinite(value) && value >= 0) {
      return value;
    }
  }

  return fallback;
}

function isSyncResultFailure(result) {
  return Boolean(result && typeof result === "object" && result.success === false);
}

async function syncDataToGoogleSheet() {
  if (state.allRows.length === 0) {
    setSyncStatus(KO_TEXT.noDataToSave);
    return;
  }

  if (!hasWebAppUrlConfigured()) {
    setSyncStatus(KO_TEXT.webAppUrlMissing, "error");
    return;
  }

  if (state.isSavingToSheet) return;
  if (state.hasSavedToSheet && state.hasSavedSummaryToSheet) {
    setSyncStatus(KO_TEXT.alreadySynced, "success");
    return;
  }

  state.isSavingToSheet = true;
  setSyncStatus(KO_TEXT.syncing, "pending");

  let trialInserted = 0;
  let summaryInserted = 0;
  let trialError = false;
  let summaryError = false;

  try {
    if (!state.hasSavedToSheet) {
      try {
        const trialResult = await postToWebApp({
          dataType: "trials",
          participantId: state.participantId,
          rows: state.allRows
        });
        if (isSyncResultFailure(trialResult)) {
          throw new Error(trialResult.message || "Trial sync failed");
        }
        state.hasSavedToSheet = true;
        trialInserted = getInsertedCount(trialResult, state.allRows.length, [
          "insertedRows",
          "trialInsertedRows",
          "rowsInserted"
        ]);
      } catch (_trialError) {
        state.hasSavedToSheet = false;
        trialError = true;
      }
    }

    if (state.latestSummaryRow && !state.hasSavedSummaryToSheet) {
      try {
        const summaryResult = await postToWebApp({
          dataType: "summary",
          participantId: state.participantId,
          row: state.latestSummaryRow
        });
        if (isSyncResultFailure(summaryResult)) {
          throw new Error(summaryResult.message || "Summary sync failed");
        }
        state.hasSavedSummaryToSheet = true;
        summaryInserted = getInsertedCount(summaryResult, 1, [
          "insertedRows",
          "summaryInsertedRows",
          "rowsInserted"
        ]);
      } catch (_summaryError) {
        state.hasSavedSummaryToSheet = false;
        summaryError = true;
      }
    }

    if (!trialError && !summaryError) {
      const statusText = KO_TEXT.syncDoneDetail
        .replace("{trials}", String(trialInserted))
        .replace("{summary}", String(summaryInserted));
      setSyncStatus(statusText, "success");
      return;
    }

    if (!trialError && summaryError) {
      setSyncStatus(KO_TEXT.syncPartialTrial, "error");
      return;
    }

    if (trialError && !summaryError) {
      setSyncStatus(KO_TEXT.syncPartialSummary, "error");
      return;
    }

    setSyncStatus(KO_TEXT.syncFail, "error");
  } finally {
    state.isSavingToSheet = false;
  }
}

/* ------------------------------
   Trial generation
------------------------------ */
function makeTrial(condition, wordDef, fontDef) {
  return {
    condition,
    wordText: wordDef,
    fontColorLabel: fontDef.label,
    fontColorCss: fontDef.css,
    correctResponse: fontDef.key
  };
}

function createCongruentTrials(count) {
  const trials = [];
  for (let i = 0; i < count; i += 1) {
    const color = COLOR_DEFS[i % COLOR_DEFS.length];
    trials.push(makeTrial("congruent", color.label, color));
  }
  return trials;
}

function createIncongruentTrials(count) {
  const trials = [];
  for (let i = 0; i < count; i += 1) {
    const fontColor = COLOR_DEFS[i % COLOR_DEFS.length];
    const wordOptions = COLOR_DEFS.filter((color) => color.key !== fontColor.key);
    const wordColor = wordOptions[Math.floor(Math.random() * wordOptions.length)];
    trials.push(makeTrial("incongruent", wordColor.label, fontColor));
  }
  return trials;
}

function createNeutralTrials(count) {
  const trials = [];
  for (let i = 0; i < count; i += 1) {
    const fontColor = COLOR_DEFS[i % COLOR_DEFS.length];
    trials.push(makeTrial("neutral", "XXXX", fontColor));
  }
  return trials;
}

function generatePracticeTrials() {
  const total = CONFIG.trials.practice;
  let neutralCount = 0;
  if (CONFIG.practice.includeNeutral && total >= 4) {
    neutralCount = Math.min(2, total - 2);
  }
  const remaining = total - neutralCount;
  const congruentCount = Math.floor(remaining / 2);
  const incongruentCount = remaining - congruentCount;

  return shuffle([
    ...createCongruentTrials(congruentCount),
    ...createIncongruentTrials(incongruentCount),
    ...createNeutralTrials(neutralCount)
  ]);
}

function generateMainTrials() {
  const total = CONFIG.trials.main;
  const congruentCount = Math.floor(total / 2);
  const incongruentCount = total - congruentCount;
  return shuffle([
    ...createCongruentTrials(congruentCount),
    ...createIncongruentTrials(incongruentCount)
  ]);
}

/* ------------------------------
   Block execution
------------------------------ */
function updateProgressText() {
  const total = state.currentTrials.length;
  const done = state.trialCursor;
  const prefix = state.currentBlock === "main" ? KO_TEXT.main : KO_TEXT.practice;
  progressTextEl.textContent = `${prefix} ${done} / ${total}`;
}

function showFixation() {
  stimulusTextEl.textContent = "+";
  stimulusTextEl.style.color = "#334155";
  stimulusTextEl.style.textShadow = "none";
}

function clearStimulus() {
  stimulusTextEl.textContent = "";
  stimulusTextEl.style.textShadow = "none";
}

function presentStimulus(trial) {
  state.activeTrial = trial;
  stimulusTextEl.textContent = trial.wordText;
  stimulusTextEl.style.color = trial.fontColorCss;
  if (trial.fontColorLabel === "\uB178\uB791") {
    stimulusTextEl.style.textShadow = "0 0 1px #111827, 0 0 2px #111827";
  } else {
    stimulusTextEl.style.textShadow = "none";
  }
  setStatus(KO_TEXT.pressOrPad);
  state.stimulusOnsetMs = performance.now();
  state.awaitingResponse = true;
}

function advanceToNextTrial() {
  state.trialCursor += 1;
  updateProgressText();
  runNextTrial();
}

function runNextTrial() {
  if (state.trialCursor >= state.currentTrials.length) {
    finishCurrentBlock();
    return;
  }

  state.awaitingResponse = false;
  state.activeTrial = null;
  setStatus("");
  showFixation();

  const trial = state.currentTrials[state.trialCursor];
  setManagedTimeout(() => presentStimulus(trial), CONFIG.timings.fixationMs);
}

function runBlock(blockType, trials) {
  clearAllTimeouts();
  state.currentBlock = blockType;
  state.currentTrials = trials;
  state.currentBlockRows = [];
  state.trialCursor = 0;
  state.activeTrial = null;
  state.awaitingResponse = false;

  blockTitleEl.textContent = blockType === "main" ? KO_TEXT.main : KO_TEXT.practice;
  updateProgressText();
  showScreen(screens.task);
  runNextTrial();
}

function buildConditionStats(rows, conditionCodes) {
  return conditionCodes.map((code) => {
    const conditionRows = rows.filter((row) => row.condition_code === code);
    return {
      code,
      label: conditionLabel(code),
      n: conditionRows.length,
      accuracy: calculateAccuracy(conditionRows),
      meanRtSec: average(conditionRows.map((row) => row.rt_s))
    };
  });
}

function findConditionStat(stats, code) {
  return stats.find((stat) => stat.code === code) || null;
}

function toSummaryNumber(value, digits = 3) {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  return Number(value.toFixed(digits));
}

function buildSummaryRow(mainRows, conditionStats, overallAccuracy, overallMeanRtSec) {
  const congruent = findConditionStat(conditionStats, "congruent");
  const incongruent = findConditionStat(conditionStats, "incongruent");

  const congruentRt = congruent ? congruent.meanRtSec : null;
  const incongruentRt = incongruent ? incongruent.meanRtSec : null;
  const stroopEffect = (congruentRt !== null && incongruentRt !== null)
    ? incongruentRt - congruentRt
    : null;

  return {
    participant_id: state.participantId,
    total_trials: mainRows.length,
    overall_accuracy_pct: toSummaryNumber(overallAccuracy, 1),
    overall_mean_rt_s: toSummaryNumber(overallMeanRtSec, 3),
    congruent_accuracy_pct: toSummaryNumber(congruent ? congruent.accuracy : null, 1),
    congruent_mean_rt_s: toSummaryNumber(congruentRt, 3),
    incongruent_accuracy_pct: toSummaryNumber(incongruent ? incongruent.accuracy : null, 1),
    incongruent_mean_rt_s: toSummaryNumber(incongruentRt, 3),
    stroop_effect_s: toSummaryNumber(stroopEffect, 3),
    saved_at: new Date().toISOString()
  };
}

function renderConditionStats(stats) {
  const lines = stats.map((stat) => {
    const rtText = formatSeconds(stat.meanRtSec);
    return `<li><strong>${stat.label}</strong>: ${KO_TEXT.accuracy} ${toPercentLabel(stat.accuracy)}, ${KO_TEXT.meanRt} ${rtText} s (n=${stat.n})</li>`;
  });
  conditionStatsEl.innerHTML = `<ul class="stats-list">${lines.join("")}</ul>`;
}

function drawBarChart(canvasEl, labels, values, options) {
  if (!canvasEl) return;

  const ctx = canvasEl.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const cssWidth = canvasEl.clientWidth || 640;
  const cssHeight = 280;

  canvasEl.width = Math.floor(cssWidth * ratio);
  canvasEl.height = Math.floor(cssHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  ctx.clearRect(0, 0, cssWidth, cssHeight);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, cssWidth, cssHeight);

  const pad = { top: 36, right: 24, bottom: 54, left: 56 };
  const plotW = cssWidth - pad.left - pad.right;
  const plotH = cssHeight - pad.top - pad.bottom;
  const maxValue = options.maxValue || Math.max(...values, 1);
  const step = maxValue / 4;

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const y = pad.top + (plotH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(pad.left + plotW, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "#94a3b8";
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(pad.left + plotW, pad.top + plotH);
  ctx.stroke();

  ctx.fillStyle = "#475569";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= 4; i += 1) {
    const value = maxValue - step * i;
    const y = pad.top + (plotH / 4) * i;
    const label = options.formatTick ? options.formatTick(value) : value.toFixed(1);
    ctx.fillText(label, pad.left - 8, y);
  }

  const barSpace = plotW / labels.length;
  const barWidth = Math.min(84, barSpace * 0.55);

  labels.forEach((label, index) => {
    const value = values[index];
    const barHeight = (value / maxValue) * plotH;
    const x = pad.left + barSpace * index + (barSpace - barWidth) / 2;
    const y = pad.top + plotH - barHeight;

    ctx.fillStyle = options.barColors[index] || "#0f766e";
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#0f172a";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    const valueLabel = options.formatValue ? options.formatValue(value) : value.toFixed(2);
    ctx.fillText(valueLabel, x + barWidth / 2, y - 4);

    ctx.fillStyle = "#334155";
    ctx.textBaseline = "top";
    ctx.fillText(label, x + barWidth / 2, pad.top + plotH + 8);
  });

  ctx.fillStyle = "#0f172a";
  ctx.font = "700 15px sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(options.title, pad.left, 10);
}

function renderResultCharts(stats) {
  const labels = stats.map((stat) => stat.label);
  const rtValues = stats.map((stat) => stat.meanRtSec || 0);
  const accValues = stats.map((stat) => stat.accuracy);

  const maxRt = Math.max(...rtValues, 0.2);
  drawBarChart(rtChartEl, labels, rtValues, {
    title: KO_TEXT.chartRt,
    maxValue: Number((maxRt * 1.2).toFixed(2)),
    barColors: ["#0f766e", "#2563eb"],
    formatTick: (v) => `${v.toFixed(2)} s`,
    formatValue: (v) => `${v.toFixed(3)} s`
  });

  drawBarChart(accuracyChartEl, labels, accValues, {
    title: KO_TEXT.chartAccuracy,
    maxValue: 100,
    barColors: ["#15803d", "#b45309"],
    formatTick: (v) => `${Math.round(v)}%`,
    formatValue: (v) => `${v.toFixed(1)}%`
  });
}

function finishCurrentBlock() {
  state.awaitingResponse = false;
  clearAllTimeouts();

  if (state.currentBlock === "practice") {
    const correctCount = countCorrect(state.currentBlockRows);
    const accuracy = calculateAccuracy(state.currentBlockRows);
    const meanRtSec = average(state.currentBlockRows.map((row) => row.rt_s));
    practiceSummaryEl.textContent =
      `${KO_TEXT.accuracy} ${toPercentLabel(accuracy)} (${correctCount}/${state.currentBlockRows.length}), ${KO_TEXT.meanRt} ${formatSeconds(meanRtSec)} s`;
    showScreen(screens.practiceEnd);
    return;
  }

  const mainRows = state.allRows.filter((row) => row.block_type === "main");
  const accuracy = calculateAccuracy(mainRows);
  const meanRtAllSec = average(mainRows.map((row) => row.rt_s));
  const conditionStats = buildConditionStats(mainRows, MAIN_CONDITION_ORDER);
  state.latestSummaryRow = buildSummaryRow(mainRows, conditionStats, accuracy, meanRtAllSec);

  resultSummaryEl.innerHTML = [
    `${KO_TEXT.overallAccuracy}: <strong>${toPercentLabel(accuracy)}</strong>`,
    `${KO_TEXT.overallMeanRt}: <strong>${formatSeconds(meanRtAllSec)} s</strong>`,
    `${KO_TEXT.totalRows}: <strong>${state.allRows.length} trials</strong>`
  ].join("<br>");

  renderConditionStats(conditionStats);
  renderResultCharts(conditionStats);
  showScreen(screens.result);
  syncDataToGoogleSheet();
}

/* ------------------------------
   Response and data logging
------------------------------ */
function submitResponse(pressed) {
  const trial = state.activeTrial;
  if (!trial) return;

  state.awaitingResponse = false;
  const rtSec = Number(((performance.now() - state.stimulusOnsetMs) / 1000).toFixed(3));
  const isCorrect = pressed === trial.correctResponse;
  const row = {
    participant_id: state.participantId,
    block_type: state.currentBlock,
    trial_index: state.trialCursor + 1,
    condition_code: trial.condition,
    condition: conditionLabel(trial.condition),
    word_text: trial.wordText,
    font_color: trial.fontColorLabel,
    correct_response: trial.correctResponse.toUpperCase(),
    user_response: pressed.toUpperCase(),
    correct: isCorrect ? 1 : 0,
    rt_s: rtSec,
    timestamp: new Date().toISOString()
  };

  state.allRows.push(row);
  state.currentBlockRows.push(row);

  if (state.currentBlock === "practice") {
    const tone = isCorrect ? "correct" : "incorrect";
    const msg = isCorrect ? KO_TEXT.correct : `${KO_TEXT.incorrect} (${KO_TEXT.answer}: ${trial.correctResponse.toUpperCase()})`;
    setStatus(msg, tone);

    setManagedTimeout(() => {
      clearStimulus();
      setManagedTimeout(advanceToNextTrial, CONFIG.timings.itiMs);
    }, CONFIG.timings.practiceFeedbackMs);
    return;
  }

  setStatus("");
  clearStimulus();
  setManagedTimeout(advanceToNextTrial, CONFIG.timings.itiMs);
}

function handleResponseKey(event) {
  if (!state.awaitingResponse) return;
  const pressed = event.key.toLowerCase();
  if (!KEY_TO_COLOR[pressed]) return;
  event.preventDefault();
  submitResponse(pressed);
}

function handlePadPress(event) {
  if (!state.awaitingResponse) return;
  event.preventDefault();
  const pressed = event.currentTarget.dataset.key;
  if (!KEY_TO_COLOR[pressed]) return;
  submitResponse(pressed);
}

/* ------------------------------
   CSV export
------------------------------ */
const CSV_HEADERS = [
  "participant_id",
  "block_type",
  "trial_index",
  "condition_code",
  "condition",
  "word_text",
  "font_color",
  "correct_response",
  "user_response",
  "correct",
  "rt_s",
  "timestamp"
];

function escapeCsvValue(value) {
  const raw = value === null || value === undefined ? "" : String(value);
  if (/[",\n]/.test(raw)) return `"${raw.replace(/"/g, "\"\"")}"`;
  return raw;
}

function buildCsv(rows) {
  const lines = [CSV_HEADERS.join(",")];
  rows.forEach((row) => {
    lines.push(CSV_HEADERS.map((header) => escapeCsvValue(row[header])).join(","));
  });
  return lines.join("\n");
}

function downloadCsv() {
  if (state.allRows.length === 0) {
    window.alert(KO_TEXT.noDataToDownload);
    return;
  }

  const csvText = `\uFEFF${buildCsv(state.allRows)}`;
  const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const safeId = (state.participantId || "participant").replace(/[^a-zA-Z0-9_-]/g, "_");
  const timeTag = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `stroop_data_${safeId}_${timeTag}.csv`;

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* ------------------------------
   Button actions
------------------------------ */
function startPracticeFlow() {
  clearAllTimeouts();
  if (!state.participantId) {
    const manualId = participantIdInput.value.trim();
    state.participantId = manualId || generateParticipantId();
  }
  const practiceTrials = generatePracticeTrials();
  runBlock("practice", practiceTrials);
}

function startMainFlow() {
  state.hasSavedToSheet = false;
  state.hasSavedSummaryToSheet = false;
  state.isSavingToSheet = false;
  state.latestSummaryRow = null;
  setSyncStatus("");
  const mainTrials = generateMainTrials();
  runBlock("main", mainTrials);
}

function restartExperiment() {
  clearAllTimeouts();
  state.participantId = "";
  state.allRows = [];
  state.currentBlock = "";
  state.currentTrials = [];
  state.currentBlockRows = [];
  state.trialCursor = 0;
  state.activeTrial = null;
  state.awaitingResponse = false;
  state.hasSavedToSheet = false;
  state.hasSavedSummaryToSheet = false;
  state.isSavingToSheet = false;
  state.latestSummaryRow = null;
  participantIdInput.value = "";
  resultSummaryEl.textContent = "";
  setSyncStatus("");
  conditionStatsEl.innerHTML = "";
  showScreen(screens.welcome);
}

/* ------------------------------
   App bootstrap
------------------------------ */
startPracticeBtn.addEventListener("click", startPracticeFlow);
repeatPracticeBtn.addEventListener("click", startPracticeFlow);
startMainBtn.addEventListener("click", startMainFlow);
downloadCsvBtn.addEventListener("click", downloadCsv);
restartBtn.addEventListener("click", restartExperiment);
if (retrySyncBtn) retrySyncBtn.addEventListener("click", syncDataToGoogleSheet);
document.addEventListener("keydown", handleResponseKey);
colorPadButtons.forEach((buttonEl) => buttonEl.addEventListener("pointerdown", handlePadPress));
