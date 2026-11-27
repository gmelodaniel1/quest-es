/**
 * Smoke Test Local (Zero Dependências) — Q·CONCURSOS Web App
 * Executa: node smoke_test.js
 * Valida: banco de questões, filtros (incluindo Com Anotações), eliminação,
 *         respostas/placar, aba de anotações no localStorage, mapa de questões e importação JSON.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

// 1. Mock minimalista de DOM e localStorage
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
      if (this._innerHTML === "") children.length = 0;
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
      if (sel === ".seg-btn") return children;
      return [];
    }
  };
  return el;
}

const elementsById = {};
const ids = [
  "statHits", "statTotalAnswered", "statPct", "progressBar",
  "filterDisciplina", "filterAssunto", "filterOrigem", "filterStatus",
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

// Segmented buttons de origem
["todas", "real", "ia"].forEach(origem => {
  const b = createElementMock("button");
  b.dataset.origem = origem;
  if (origem === "todas") b.classList.add("active");
  elementsById.filterOrigem.appendChild(b);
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

// 2. Carregar e executar app.js
const appCode = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
vm.createContext(sandbox);
vm.runInContext(appCode, sandbox);
assert.ok(domReadyCallback, "DOMContentLoaded listener deve ser registrado");
domReadyCallback();

// 3. Testes de Comportamento Externo
let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  [PASS] ${name}`);
}

console.log("\n=== SMOKE TEST: Q·CONCURSOS WEB APP ===\n");

test("Banco inicial carrega 26 questões válidas (SUS, EBSERH e Fisioterapia)", () => {
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 26");
  const discOpts = elementsById.filterDisciplina.children.map(o => o.value);
  assert.ok(discOpts.includes("Legislação do SUS"));
  assert.ok(discOpts.includes("Legislação EBSERH"));
  assert.ok(discOpts.includes("Fisioterapia Específica"));
});

test("Filtro por Disciplina ('Fisioterapia Específica') e Origem ('ia') funciona", () => {
  elementsById.filterDisciplina.value = "Fisioterapia Específica";
  elementsById.filterDisciplina.dispatch("change");
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 8");

  const btnIa = elementsById.filterOrigem.children.find(b => b.dataset.origem === "ia");
  btnIa.dispatch("click");
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 4");
  assert.strictEqual(elementsById.qOriginBadge.textContent, "GERADA POR IA");
});

test("Riscar alternativa (tesoura) elimina distrator e persiste", () => {
  const firstOpt = elementsById.optionsList.children[0];
  const cutBtn = firstOpt.children[1];
  cutBtn.dispatch("click");
  const updatedFirstOpt = elementsById.optionsList.children[0];
  assert.ok(updatedFirstOpt.classList.contains("is-eliminated"));
});

test("Selecionar alternativa, clicar em Responder e atualizar placar + localStorage", () => {
  // Questão atual é FIS-05 (gabarito índice 1)
  const secondOptBtn = elementsById.optionsList.children[1].children[0];
  secondOptBtn.dispatch("click");
  assert.strictEqual(elementsById.btnResponder.disabled, false);

  elementsById.btnResponder.dispatch("click");
  assert.strictEqual(elementsById.feedbackPanel.hidden, false);
  assert.strictEqual(elementsById.statHits.textContent, 1);
  assert.strictEqual(elementsById.statTotalAnswered.textContent, 1);
  assert.strictEqual(elementsById.statPct.textContent, "100%");
  assert.ok(localStorageMock.getItem("qconcursos_answers_v1").includes("FIS-05"));
});

test("Aba de Anotações salva no localStorage, marca 'has-note' no Mapa e filtra por 'Com Anotações'", () => {
  elementsById.qNotesInput.value = "Lembrar: 3 MHz penetra 1-2 cm e aquece 3x mais rápido!";
  elementsById.qNotesInput.dispatch("input");
  assert.strictEqual(elementsById.notesSavedBadge.hidden, false);
  assert.ok(localStorageMock.getItem("qconcursos_notes_v1").includes("3 MHz"));

  // Abrir Mapa e verificar classe has-note
  elementsById.btnOpenDrawer.dispatch("click");
  assert.ok(elementsById.questionGrid.children[0].classList.contains("has-note"));

  // Limpar filtros e testar filtro 'com_anotacoes'
  elementsById.btnClearFilters.dispatch("click");
  elementsById.filterStatus.value = "com_anotacoes";
  elementsById.filterStatus.dispatch("change");
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 1");
  assert.strictEqual(elementsById.qIdTag.textContent, "#FIS-05");
});

test("Importação de nova questão via JSON sem API adiciona ao banco", () => {
  elementsById.btnClearFilters.dispatch("click");
  elementsById.jsonInputArea.value = JSON.stringify([
    {
      id: "CUSTOM-01",
      disciplina: "Fisioterapia Específica",
      assunto: "Teste Importado",
      origem: "ia",
      banca: "Custom",
      enunciado: "Questão de teste importada via JSON.",
      alternativas: ["A", "B", "C", "D", "E"],
      gabarito: 2,
      comentario: "Comentário de teste."
    }
  ]);
  elementsById.btnConfirmImport.dispatch("click");
  assert.strictEqual(elementsById.navPositionLabel.textContent, "1 / 27");
  assert.ok(elementsById.importFeedback.textContent.includes("1 questão(ões) importada(s)"));
});

console.log(`\nResultado: ${passed}/${passed} testes passaram com sucesso!\n`);
