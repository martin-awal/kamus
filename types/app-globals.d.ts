// Names the src/app modules reach through the window bridge (their /* global */ comments) or from the static scripts.
// Typed `any` for now; tighten one by one. Only used by the src/app type check (see tsconfig.app.json).
declare var KamusSync: any, KamusStem: any, KamusCards: any, KamusTheme: any, KamusLearn: any, KamusApkg: any, KamusSrs: any, qrcode: any, jsQR: any;
declare var serverUp: any, lastResult: any, aFilter: any, aText: any, draft: any, ankiFocusIds: any, trT: any, wdSource: any;
declare var go: any, route: any, renderTts: any, renderStorage: any, renderMine: any, mineLoad: any, idLabel: any, onServerKnown: any, getIdSrc: any, kbbiData: any,
  wikiLookup: any, fetchJSON: any, cleanIpa: any, autoFill: any, getShow: any, trHint: any, wavEncode: any, wdHasModel: any, webSynth: any, webSpeak: any,
  webWavBase64: any, pushNoteUpdate: any, pushEditToAnki: any;
// Event handlers read e.target as if it were an element (e.target.closest(...), .value, ...). Loosened for now so the real problems stand out;
// replace with per-handler casts (/** @type {HTMLElement} */) when tightening.
interface EventTarget { closest(sel: string): any; matches(sel: string): boolean; value: any; id: string; dataset: any; click(): void; checked: boolean; files: any; disabled: boolean; classList: DOMTokenList; parentElement: any }
interface Node { closest(sel: string): any }
// getElementById returns HTMLElement; the page's dialogs, <video> and range inputs are read through it. Replace with casts when tightening.
interface HTMLElement { open: boolean; close(v?: any): void; showModal(): void; videoWidth: number; videoHeight: number; srcObject: any; play(): any; max: any }
interface Navigator { userAgentData?: any }
interface Window { orderOf: any }
declare var openEditCard: any, trText: any;
declare var wikiSuggest: any, closeCard: any;
