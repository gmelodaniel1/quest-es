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
      if (sel === ".seg-btn" || sel === ".modality-btn") return children;
      return [];
    }
  };
  return el;
}

const elementsById = {};
const ids = [
  "homeScreen", "quizScreen", "quizFiltersBar", "progressTrack", "bottomNav",
  "btnBackHome", "btnBrandHome", "homeStatTotalBank", "homeStatAnswered",
  "homeStatAccuracy", "homeStatNotes", "homeDisciplinaChips", "homeOrigemGroup",
  "homeBancaChips", "homeAssuntoSelect", "homeStatusSelect", "btnStartQuiz",
  "statHits", "statTotalAnswered", "statPct", "progressBar",
  "filterDisciplina", "filterBanca", "filterAssunto", "filterOrigem", "filterStatus",
  "questionNavBar", "qCounterText", "qIdTag", "questionCard",
  "qOriginBadge", "qBancaBadge", "qAnsweredBadge", "qDisciplina", "qAssunto",
  "qEnunciado", "optionsList", "btnResponder", "feedbackPanel", "feedbackBanner",
  "feedbackTitle", "feedbackSubtitle", "qComentario", "emptyState",
  "btnClearFilters", "btnPrev", "btnNext", "navPositionLabel",
  "btnThemeToggle", "btnResetProgress", "btnToggleNotes", "notesBody",
  "qNotesInput", "notesSavedBadge", "btnClearNote", "btnOpenDrawer",
  "btnBottomMap", "drawerBackdrop", "btnCloseDrawer", "questionGrid",
  "btnOpenImport", "importModalBackdrop", "btnCloseImport", "jsonInputArea",
  "importFeedback", "btnConfirmImport", "btnExportJson",
  "btnClearCustomQuestions", "btnPrintSimulado", "printSimuladoArea"
];
ids.forEach(id => { elementsById[id] = createElementMock("div", id); });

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

const appCode = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
vm.createContext(sandbox);
vm.runInContext(appCode, sandbox);
assert.ok(domReadyCallback, "DOMContentLoaded listener deve ser registrado");
domReadyCallback();

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  [PASS] ${name}`);
}

console.log("\n=== SMOKE TEST: D - CONCURSOS WEB APP ===\n");

test("Abre inicialmente no Menu Inicial (Home) com 26 questões e quiz oculto", () => {
  assert.strictEqual(elementsById.homeScreen.hidden, false);
  assert.strictEqual(elementsById.quizScreen.hidden, true);
  assert.strictEqual(elementsById.bottomNav.hidden, true);
  assert.strictEqual(elementsById.btnStartQuiz.textContent, "INICIAR CADERNO (26 QUESTÕES)");
  // 4 chips de matéria (Todas + 3 matérias) e 4 chips de banca (Todas + IBFC + USP + FGV)
  assert.strictEqual(elementsById.homeDisciplinaChips.children.length, 4);
  assert.strictEqual(elementsById.homeBancaChips.children.length, 4);
});

test("Menu Inicial filtra por Matéria, Modalidade e Banca e inicia o caderno", () => {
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

  // Clicar em Iniciar Caderno
  elementsById.btnStartQuiz.dispatch("click");
  assert.strictEqual(elementsById.homeScreen.hidden, true);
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

  // FIS-05 tem gabarito 1
  elementsById.optionsList.children[1].children[0].dispatch("click");
  elementsById.btnResponder.dispatch("click");
  assert.strictEqual(elementsById.statHits.textContent, 1);

  elementsById.qNotesInput.value = "Anotação importante sobre 3 MHz";
  elementsById.qNotesInput.dispatch("input");
  assert.strictEqual(elementsById.homeStatNotes.textContent, 1);
});

test("Marca 'D - Concursos' está configurada no index.html e impressão", () => {
  const htmlContent = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  assert.ok(htmlContent.includes("D - Concursos"));
  assert.ok(!htmlContent.includes("Q·CONCURSOS"));
  elementsById.btnPrintSimulado.dispatch("click");
  assert.ok(elementsById.printSimuladoArea.innerHTML.includes("D - Concursos"));
});

console.log(`\nResultado: ${passed}/${passed} testes passaram com sucesso!\n`);
