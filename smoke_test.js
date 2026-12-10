/**
 * Smoke Test Local (Zero Dependências) — D - Concursos Web App
 * Executa: node smoke_test.js
 * Valida: Menu Inicial (Matéria / Modalidade / Banca), transição Menu <-> Questões,
 *         eliminação, respostas/placar, aba de anotações e importação JSON.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

function createElementMock(tag = "div", id = "") {
  const listeners = {};
  const classSet = new Set();
  const children = [];
  const attrs = {};
  const el = {
    tagName: tag.toUpperCase(),
    id,
    value: "",
    textContent: "",
    _innerHTML: "",
    get innerHTML() { return this._innerHTML; },
    set innerHTML(val) {
      this._innerHTML = String(val);
      if (this._innerHTML === "" || this._innerHTML.startsWith("<option")) {
        children.length = 0;
      }
    },
    hidden: false,
    disabled: false,
    title: "",
    dataset: {},
    style: {},
    children,
    classList: {
      add: (...cls) => cls.forEach(c => classSet.add(c)),
      remove: (...cls) => cls.forEach(c => classSet.delete(c)),
      toggle: (c, force) => (force === undefined ? (classSet.has(c) ? classSet.delete(c) : classSet.add(c)) : (force ? classSet.add(c) : classSet.delete(c))),
      contains: c => classSet.has(c)
    },
    get className() {
      return [...classSet].join(" ");
    },
    set className(val) {
      classSet.clear();
      String(val).split(/\s+/).filter(Boolean).forEach(c => classSet.add(c));
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k] ?? null; },
    appendChild(child) { children.push(child); return child; },
    addEventListener(evt, fn) {
      if (!listeners[evt]) listeners[evt] = [];
      listeners[evt].push(fn);
    },
    dispatch(evt, extra = {}) {
      (listeners[evt] || []).forEach(fn => fn({ target: el, ...extra }));
    },
    querySelectorAll(sel) {
      if (sel === ".seg-btn" || sel === ".modality-btn" || sel === ".edital-tab") return children;
      return [];
    }
  };
  return el;
}

const elementsById = {};
const ids = [
  "homeScreen", "quizScreen", "quizFiltersBar", "progressTrack", "bottomNav",
  "btnBackHome", "btnBrandHome", "homeStatTotalBank", "homeStatAnswered",
  "homeStatAccuracy", "homeStatSessionDetail", "btnResetScoreHome", "homeStatNotes", "homeDisciplinaChips", "homeOrigemGroup",
  "homeBancaChips", "homeAssuntoSelect", "homeStatusSelect", "btnStartQuiz",
  "statHits", "statTotalAnswered", "statPct", "progressBar",
  "filterDisciplina", "filterBanca", "filterAssunto", "filterOrigem", "filterStatus",
  "questionNavBar", "qCounterText", "qIdTag", "questionCard",
  "qOriginBadge", "qBancaBadge", "qAnsweredBadge", "qDisciplina", "qAssunto",
  "qEnunciado", "optionsList", "btnResponder", "feedbackPanel", "feedbackBanner",
  "feedbackTitle", "feedbackSubtitle", "qComentario", "emptyState",
  "btnClearFilters", "btnPrev", "btnNext", "navPositionLabel",
  "btnThemeToggle", "btnResetScore", "btnResetProgress", "btnToggleNotes", "notesBody",
  "qNotesInput", "notesSavedBadge", "btnClearNote", "btnOpenDrawer",
  "btnBottomMap", "drawerBackdrop", "btnCloseDrawer", "questionGrid",
  "btnOpenImport", "importModalBackdrop", "btnCloseImport", "jsonInputArea",
  "importFeedback", "btnConfirmImport", "btnExportJson",
  "btnClearCustomQuestions", "btnPrintSimulado", "printSimuladoArea",
  "editalSwitcher", "ms403EditalSub", "ms403Hub", "simuladosGrid", "btnQuickDaily20",
  "btnQuickExam40", "btnQuickErrors", "btnShowAllSimulados",
  "progressSyncArea", "progressSyncFeedback", "btnExportProgress", "btnImportProgress"
];
ids.forEach(id => { elementsById[id] = createElementMock("div", id); });

["ms403", "legado"].forEach(ed => {
  const b = createElementMock("button");
  b.dataset.edital = ed;
  elementsById.editalSwitcher.appendChild(b);
});

["todas", "real", "ia"].forEach(origem => {
  const b1 = createElementMock("button");
  b1.dataset.origem = origem;
  elementsById.filterOrigem.appendChild(b1);

  const b2 = createElementMock("button");
  b2.dataset.origem = origem;
  elementsById.homeOrigemGroup.appendChild(b2);
});

const storageMap = new Map();
const localStorageMock = {
  getItem: k => (storageMap.has(k) ? storageMap.get(k) : null),
  setItem: (k, v) => storageMap.set(k, String(v)),
  removeItem: k => storageMap.delete(k)
};

let domReadyCallback = null;
const documentMock = {
  documentElement: createElementMock("html"),
  getElementById: id => elementsById[id] || null,
  createElement: tag => createElementMock(tag),
  addEventListener: (evt, fn) => { if (evt === "DOMContentLoaded") domReadyCallback = fn; }
};

const sandbox = {
  console,
  document: documentMock,
  localStorage: localStorageMock,
  window: { scrollTo: () => {}, print: () => {} },
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  confirm: () => true
};

const bancoCode = fs.readFileSync(path.join(__dirname, "banco_ms403.js"), "utf8");
const appCode = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
sandbox.window.BANCO_MS403 = [];
vm.createContext(sandbox);
vm.runInContext(bancoCode, sandbox);
vm.runInContext(appCode, sandbox);
assert.ok(domReadyCallback, "DOMContentLoaded listener deve ser registrado");
domReadyCallback();

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  [PASS] ${name}`);
}

console.log("\n=== SMOKE TEST: D - CONCURSOS WEB APP (PSS MS 403 + LEGADO) ===\n");

test("Abre inicialmente no Edital PSS MS 2026 (Analista 403) com 7 simulados (560q) + pool extra real SUS", () => {
  const totalMs403 = sandbox.window.BANCO_MS403.length;
  assert.ok(totalMs403 > 560);
  assert.strictEqual(elementsById.homeScreen.hidden, false);
  assert.strictEqual(elementsById.ms403Hub.hidden, false);
  assert.strictEqual(elementsById.simuladosGrid.children.length, 7);
  assert.strictEqual(elementsById.btnStartQuiz.textContent, `INICIAR CADERNO (${totalMs403} QUESTÕES)`);
  assert.ok(elementsById.ms403EditalSub.textContent.includes("reais SUS"));
});

test("Atalhos Bateria Diária (20q) e Simulado Padrão Prova (40q) respeitam proporções do edital", () => {
  elementsById.btnQuickDaily20.dispatch("click");
  assert.strictEqual(elementsById.quizScreen.hidden, false);
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 20");
  elementsById.btnBackHome.dispatch("click");

  elementsById.btnQuickExam40.dispatch("click");
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 40");
  elementsById.btnBackHome.dispatch("click");
});

test("Card do Simulado 01 abre exatamente 80 questões", () => {
  elementsById.simuladosGrid.children[0].dispatch("click");
  assert.strictEqual(elementsById.quizScreen.hidden, false);
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 80");
  elementsById.btnBackHome.dispatch("click");
});

test("Sincronização de Progresso (Exportar/Importar PC <-> Celular) funciona", () => {
  elementsById.simuladosGrid.children[0].dispatch("click");
  elementsById.optionsList.children[0].children[0].dispatch("click");
  elementsById.btnResponder.dispatch("click");
  elementsById.btnExportProgress.dispatch("click");
  const exported = elementsById.progressSyncArea.value;
  assert.ok(exported.includes("MS-"));
  elementsById.progressSyncArea.value = exported;
  elementsById.btnImportProgress.dispatch("click");
  assert.ok(elementsById.progressSyncFeedback.textContent.includes("restaurado com sucesso"));
  elementsById.btnBackHome.dispatch("click");
});

test("Alterna para o Edital Legado (Fisioterapia & EBSERH) com 26 questões e filtros originais", () => {
  const tabLegado = elementsById.editalSwitcher.children.find(b => b.dataset.edital === "legado");
  tabLegado.dispatch("click");
  assert.strictEqual(elementsById.ms403Hub.hidden, true);
  assert.strictEqual(elementsById.btnStartQuiz.textContent, "INICIAR CADERNO (26 QUESTÕES)");

  // Selecionar matéria 'Fisioterapia Específica' (chip índice 3)
  elementsById.homeDisciplinaChips.children[3].dispatch("click");
  assert.strictEqual(elementsById.btnStartQuiz.textContent, "INICIAR CADERNO (8 QUESTÕES)");

  // Selecionar modalidade 'ia'
  const modIa = elementsById.homeOrigemGroup.children.find(b => b.dataset.origem === "ia");
  modIa.dispatch("click");
  assert.strictEqual(elementsById.btnStartQuiz.textContent, "INICIAR CADERNO (4 QUESTÕES)");

  // Selecionar banca 'FGV'
  const chipFgv = elementsById.homeBancaChips.children.find(b => b.innerHTML.includes("FGV"));
  chipFgv.dispatch("click");
  assert.strictEqual(elementsById.btnStartQuiz.textContent, "INICIAR CADERNO (2 QUESTÕES)");

  elementsById.btnStartQuiz.dispatch("click");
  assert.strictEqual(elementsById.quizScreen.hidden, false);
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 2");
});

test("Botão Voltar ao Menu retorna para a tela inicial preservando estado", () => {
  elementsById.btnBackHome.dispatch("click");
  assert.strictEqual(elementsById.homeScreen.hidden, false);
  assert.strictEqual(elementsById.quizScreen.hidden, true);

  // Voltar para o caderno
  elementsById.btnStartQuiz.dispatch("click");
  assert.strictEqual(elementsById.quizScreen.hidden, false);
});

test("Riscar alternativa (tesoura), responder e salvar anotação funcionam", () => {
  const firstOpt = elementsById.optionsList.children[0];
  firstOpt.children[1].dispatch("click");
  assert.ok(elementsById.optionsList.children[0].classList.contains("is-eliminated"));

  // FIS-05 tem gabarito 1 (1 acerto prévio do teste de sync + 1 agora = 2)
  elementsById.optionsList.children[1].children[0].dispatch("click");
  elementsById.btnResponder.dispatch("click");
  assert.strictEqual(elementsById.statHits.textContent, 2);

  elementsById.qNotesInput.value = "Anotação importante sobre 3 MHz";
  elementsById.qNotesInput.dispatch("input");
  assert.strictEqual(elementsById.homeStatNotes.textContent, 1);
});

test("Zerar Placar (%) reseta apenas acertos/erros/porcentagem da sessão, mantendo questões já feitas", () => {
  const doneBefore = elementsById.homeStatAnswered.textContent;
  assert.strictEqual(doneBefore, 2);
  assert.strictEqual(elementsById.statHits.textContent, 2);

  elementsById.btnResetScore.dispatch("click");
  assert.strictEqual(elementsById.statHits.textContent, 0);
  assert.strictEqual(elementsById.statTotalAnswered.textContent, 0);
  assert.strictEqual(elementsById.statPct.textContent, "0%");
  assert.strictEqual(elementsById.homeStatAccuracy.textContent, "0%");
  assert.strictEqual(elementsById.homeStatAnswered.textContent, doneBefore);
  assert.ok(elementsById.homeStatSessionDetail.textContent.includes("0 acertos · 0 erros"));

  // Volta para MS 403 e garante que a questão já respondida continua fora de 'nao_respondidas'
  const totalMs403 = sandbox.window.BANCO_MS403.length;
  const tabMs = elementsById.editalSwitcher.children.find(b => b.dataset.edital === "ms403");
  tabMs.dispatch("click");
  elementsById.homeStatusSelect.value = "nao_respondidas";
  elementsById.homeStatusSelect.dispatch("change");
  assert.strictEqual(elementsById.btnStartQuiz.textContent, `INICIAR CADERNO (${totalMs403 - 1} QUESTÕES)`);

  // Responde nova questão e confirma contagem exclusiva da nova sessão
  elementsById.homeStatusSelect.value = "todos";
  elementsById.homeStatusSelect.dispatch("change");
  elementsById.simuladosGrid.children[1].dispatch("click");
  elementsById.optionsList.children[0].children[0].dispatch("click");
  elementsById.btnResponder.dispatch("click");
  assert.strictEqual(elementsById.statTotalAnswered.textContent, 1);
  assert.strictEqual(elementsById.homeStatAnswered.textContent, doneBefore + 1);
});

test("Questões reais extras de 4 alternativas (A-D) renderizam e pontuam corretamente", () => {
  elementsById.btnBackHome.dispatch("click");
  elementsById.btnClearFilters.dispatch("click");
  const modReal = elementsById.homeOrigemGroup.children.find(b => b.dataset.origem === "real");
  modReal.dispatch("click");
  const chipRes = elementsById.homeBancaChips.children.find(b => b.innerHTML.includes("RESMULTI-CE/2021"));
  assert.ok(chipRes, "Banca real extra RESMULTI-CE/2021 deve aparecer no menu");
  chipRes.dispatch("click");
  elementsById.btnStartQuiz.dispatch("click");
  assert.strictEqual(elementsById.questionCard.hidden, false);
  assert.strictEqual(elementsById.optionsList.children.length, 4);
  const hitsBefore = elementsById.statHits.textContent;
  elementsById.optionsList.children[0].children[0].dispatch("click");
  elementsById.btnResponder.dispatch("click");
  assert.strictEqual(elementsById.statHits.textContent, hitsBefore + 1);
  assert.ok(elementsById.feedbackTitle.textContent.includes("Alternativa A"));
});

test("Marca 'D - Concursos' está configurada no index.html e impressão", () => {
  const htmlContent = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  assert.ok(htmlContent.includes("D - Concursos"));
  assert.ok(!htmlContent.includes("Q·CONCURSOS"));
  elementsById.btnPrintSimulado.dispatch("click");
  assert.ok(elementsById.printSimuladoArea.innerHTML.includes("D - Concursos"));
});

console.log(`\nResultado: ${passed}/${passed} testes passaram com sucesso!\n`);
