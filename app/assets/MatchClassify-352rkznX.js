// tsrc5/MatchClassify.tsx
import { r as React2 } from "./index-ab026483.js";

// tsrc5/Quiz.tsx
const React = React2, useEffect = React2.useEffect, useRef = React2.useRef, useState = React2.useState;
import { a as ar, s as shuffle, k as sfxGood, g as sfxTry, e as sfxWin } from "./index-ab026483.js";
import { h as hasClip, m as prefetchClips, c as speak } from "./index-ab026483.js";
var PRAISE = ["\u0623\u064E\u062D\u0652\u0633\u064E\u0646\u0652\u062A\u064E!", "\u0631\u064E\u0627\u0626\u0650\u0639\u064C!"];
var PRAISE_KEYS = ["pr_ahsan", "pr_raie"];
var RETRY = ["\u062D\u064E\u0627\u0648\u0650\u0644\u0652 \u0645\u064E\u0631\u064E\u0651\u0629\u064B \u0623\u064F\u062E\u0652\u0631\u064E\u0649", "\u0642\u064E\u0631\u0650\u064A\u0628\u064C! \u062D\u064E\u0627\u0648\u0650\u0644\u0652 \u0645\u064E\u0631\u064E\u0651\u0629\u064B \u0623\u064F\u062E\u0652\u0631\u064E\u0649"];
var RETRY_KEYS = ["rt_1", "rt_2"];
function Quiz({ title, make, onExit, color = "#2563eb" }) {
  const [qs, setQs] = useState(() => make().map((q2) => ({ ...q2, options: shuffle(q2.options) })));
  const [i, setI] = useState(0);
  const [done, setDone] = useState(null);
  const [wrong, setWrong] = useState([]);
  const [shake, setShake] = useState(null);
  const [msg, setMsg] = useState("");
  const [credited, setCredited] = useState([]);
  const [failed, setFailed] = useState([]);
  const firstTry = credited.length;
  const [finished, setFinished] = useState(false);
  const top = useRef(null);
  useEffect(() => {
    top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [i, finished]);
  useEffect(() => {
    if (finished) {
      sfxWin();
      setTimeout(() => speak(["win_fusha"], "\u0623\u064E\u062D\u0652\u0633\u064E\u0646\u0652\u062A\u064E! \u0627\u0646\u0652\u062A\u064E\u0647\u064E\u064A\u0652\u0646\u064E\u0627"), 900);
    }
  }, [finished]);
  useEffect(() => {
    prefetchClips([...PRAISE_KEYS, ...RETRY_KEYS, "win_fusha", "sh_next", ...qs.flatMap((q2) => [...q2.vkeys || [], ...q2.options.flatMap((o) => o.v || [])])]);
  }, [qs]);
  const restart = () => {
    setQs(make().map((q2) => ({ ...q2, options: shuffle(q2.options) })));
    setI(0);
    setDone(null);
    setWrong([]);
    setMsg("");
    setCredited([]);
    setFailed([]);
    setFinished(false);
  };
  if (finished) return /* @__PURE__ */ React.createElement("div", { className: "k-card k-final", ref: top }, /* @__PURE__ */ React.createElement("div", { className: "k-confetti", "aria-hidden": true }, "\u{1F389}\u2B50\u{1F388}\u2B50\u{1F389}"), /* @__PURE__ */ React.createElement("h2", null, "\u0623\u064E\u062D\u0652\u0633\u064E\u0646\u0652\u062A\u064E! \u0627\u0646\u0652\u062A\u064E\u0647\u064E\u064A\u0652\u0646\u064E\u0627"), /* @__PURE__ */ React.createElement("div", { className: "k-stars-big", "aria-label": `${firstTry} \u0645\u0646 ${qs.length}` }, qs.map((_, n) => /* @__PURE__ */ React.createElement("span", { key: n, className: n < firstTry ? "on" : "" }, "\u2B50"))), /* @__PURE__ */ React.createElement("p", { className: "k-sub" }, ar(firstTry), " \u0645\u0650\u0646\u0652 ", ar(qs.length), " \u0645\u0650\u0646\u0652 \u0623\u064E\u0648\u064E\u0651\u0644\u0650 \u0645\u064E\u0631\u064E\u0651\u0629\u064D"), /* @__PURE__ */ React.createElement("div", { className: "k-row" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "k-btn k-btn-main", style: { background: color }, onClick: restart }, "\u{1F501} \u0646\u064E\u0644\u0652\u0639\u064E\u0628\u064F \u0645\u064E\u0631\u064E\u0651\u0629\u064B \u0623\u064F\u062E\u0652\u0631\u064E\u0649"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "k-btn", onClick: onExit }, "\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")));
  const q = qs[i];
  const canSay = !!q.speak && !!q.vkeys && q.vkeys.every(hasClip);
  const choose = (o) => {
    if (done) return;
    const wait = o.v && o.v.length ? 1100 : 0;
    if (o.v) speak(o.v);
    if (o.key === q.answer) {
      setDone(o.key);
      const pi = Math.floor(Math.random() * PRAISE.length);
      const p = PRAISE[pi];
      setMsg(p + " \u2B50");
      sfxGood();
      setTimeout(() => speak([PRAISE_KEYS[pi]], p), 250 + wait);
      if (wrong.length === 0 && !failed.includes(i)) setCredited((c) => c.includes(i) ? c : [...c, i]);
    } else {
      setWrong((w) => w.includes(o.key) ? w : [...w, o.key]);
      setFailed((f) => f.includes(i) ? f : [...f, i]);
      setShake(o.key);
      setTimeout(() => setShake(null), 450);
      const ri = Math.floor(Math.random() * RETRY.length);
      const r = RETRY[ri];
      setMsg(r);
      sfxTry();
      setTimeout(() => speak([RETRY_KEYS[ri]], r), 200 + wait);
    }
  };
  const next = () => {
    if (i + 1 >= qs.length) setFinished(true);
    else {
      setI(i + 1);
      setDone(null);
      setWrong([]);
      setMsg("");
    }
  };
  const goNext = () => {
    if (hasClip("sh_next")) {
      speak(["sh_next"], "\u0627\u0644\u062A\u064E\u0651\u0627\u0644\u0650\u064A");
      setTimeout(next, 700);
    } else next();
  };
  const prev = () => {
    if (i > 0) {
      setI(i - 1);
      setDone(null);
      setWrong([]);
      setMsg("");
    }
  };
  return /* @__PURE__ */ React.createElement("div", { ref: top }, /* @__PURE__ */ React.createElement("div", { className: "k-progress", "aria-label": `\u0633\u0624\u0627\u0644 ${i + 1} \u0645\u0646 ${qs.length}` }, qs.map((_, n) => /* @__PURE__ */ React.createElement("span", { key: n, className: n < i ? "done" : n === i ? "cur" : "", style: n <= i ? { background: color } : void 0 }))), /* @__PURE__ */ React.createElement("div", { className: "k-card" }, /* @__PURE__ */ React.createElement("div", { className: "k-qhead" }, /* @__PURE__ */ React.createElement("h2", null, title), /* @__PURE__ */ React.createElement("button", { type: "button", className: "k-icon", "aria-label": "\u0627\u0633\u0645\u0639", onClick: () => canSay && speak(q.vkeys, q.speak), style: { visibility: canSay ? "visible" : "hidden" } }, "\u{1F50A}")), /* @__PURE__ */ React.createElement("div", { className: "k-prompt", key: i }, q.prompt), /* @__PURE__ */ React.createElement("div", { className: `k-opts ${q.layout === "col" ? "col" : q.layout === "grid" ? "grid" : q.layout === "names" ? "grid names" : "row"}` }, q.options.map((o) => {
    const isRight = done === o.key;
    const isWrong = wrong.includes(o.key);
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        key: o.key,
        onClick: () => choose(o),
        disabled: !!done && !isRight,
        className: `k-opt${isRight ? " right" : ""}${isWrong ? " wrong" : ""}${shake === o.key ? " shake" : ""}`
      },
      o.visual,
      o.big && /* @__PURE__ */ React.createElement("span", { className: "k-opt-big" }, o.big),
      o.label && /* @__PURE__ */ React.createElement("span", { className: "k-opt-label" }, o.label),
      isRight && /* @__PURE__ */ React.createElement("span", { className: "k-check", "aria-hidden": true }, "\u2714")
    );
  })), /* @__PURE__ */ React.createElement("div", { className: "k-nav" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "k-btn k-prev", "aria-label": "\u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u0633\u0627\u0628\u0642", onClick: prev, disabled: i === 0 }, "\u279C"), done ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "k-btn k-btn-main k-next", style: { background: color }, onClick: goNext }, i + 1 >= qs.length ? "\u0627\u0646\u0652\u062A\u064E\u0647\u064E\u064A\u0652\u0646\u064E\u0627 \u{1F389}" : "\u0627\u0644\u062A\u064E\u0651\u0627\u0644\u0650\u064A \u25C0") : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "k-next-ph" }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "k-btn k-prev k-skip", "aria-label": "\u062A\u062E\u0637\u064A \u0627\u0644\u0633\u0624\u0627\u0644", onClick: next }, /* @__PURE__ */ React.createElement("span", { className: "k-flip" }, "\u279C")))), /* @__PURE__ */ React.createElement("div", { className: `k-msg${done ? " good" : ""}`, role: "status", "aria-live": "polite" }, msg || "\xA0")));
}
var HardHead = () => /* @__PURE__ */ React.createElement("h3", { className: "k-hard" }, "\u2B50 \u0645\u0633\u062A\u0648\u0649 \u0623\u0639\u0644\u0649");
var MENU_COLORS = ["#7c3aed", "#0f9d8a", "#2563eb", "#f97316", "#db2777", "#16a34a", "#0369a1", "#be185d"];

// tsrc5/MatchClassify.tsx
import { s as shuffle2, p as pick, a as ar2 } from "./index-ab026483.js";
import { h as hasClip2 } from "./index-ab026483.js";

// tsrc5/mcData.ts
const a_cat = "" + new URL("cat-Bh2ubhwJ.webp", import.meta.url).href;
const a_dog = "" + new URL("dog-SRIeiYYW.webp", import.meta.url).href;
const a_rabbit = "" + new URL("rabbit-V2-jdQFG.webp", import.meta.url).href;
const a_lion = "" + new URL("lion-FT6Ik3zi.webp", import.meta.url).href;
const a_horse = "" + new URL("horse-DFpw4i-L.webp", import.meta.url).href;
const a_cow = "" + new URL("cow-BmHdn6yS.webp", import.meta.url).href;
const a_sheep = "" + new URL("sheep-C1XdmkJS.webp", import.meta.url).href;
const a_chicken = "" + new URL("chicken-DfWT4mlH.webp", import.meta.url).href;
const a_bear = "" + new URL("bear-C277DFfL.webp", import.meta.url).href;
const a_fox = "" + new URL("fox-D1K9JidW.webp", import.meta.url).href;
const a_donkey = "" + new URL("donkey-CSWpD7Wt.webp", import.meta.url).href;
const a_goat = "" + new URL("goat-CBLaoQhf.webp", import.meta.url).href;
const a_bird = "" + new URL("bird-BmN4YOU2.webp", import.meta.url).href;
const a_parrot = "" + new URL("parrot-zwPXQCb3.webp", import.meta.url).href;
const a_hamster = "" + new URL("hamster-DOon4ay3.webp", import.meta.url).href;
const a_wolf = "" + new URL("wolf-D-UmRkae.webp", import.meta.url).href;
const a_tiger = "" + new URL("tiger-DrGd4zCn.webp", import.meta.url).href;
const a_crocodile = "" + new URL("crocodile-B4TlwTAV.webp", import.meta.url).href;
const t_car = "" + new URL("tr_car-Yn3ggu_D.webp", import.meta.url).href;
const t_bus = "" + new URL("tr_bus-sWL6yxRV.webp", import.meta.url).href;
const t_train = "" + new URL("tr_train-KP7gvbJm.webp", import.meta.url).href;
const t_bicycle = "" + new URL("tr_bicycle-XMetuVUB.webp", import.meta.url).href;
const t_truck = "" + new URL("tr_truck-COo9X03T.webp", import.meta.url).href;
const t_motorcycle = "" + new URL("tr_motorcycle-TuVnivAY.webp", import.meta.url).href;
const t_metro = "" + new URL("tr_metro-uH3jByZH.webp", import.meta.url).href;
const t_tractor = "" + new URL("tr_tractor-so_OKn_U.webp", import.meta.url).href;
const t_ship = "" + new URL("tr_ship-Tje5msyb.webp", import.meta.url).href;
const t_boat = "" + new URL("tr_boat-3yNUSN8Y.webp", import.meta.url).href;
const t_submarine = "" + new URL("tr_submarine-0nBsEJJC.webp", import.meta.url).href;
const t_sailboat = "" + new URL("tr_sailboat-U4YD2ewl.webp", import.meta.url).href;
const t_yacht = "" + new URL("tr_yacht-F6iGmCOk.webp", import.meta.url).href;
const t_jetski = "" + new URL("tr_jetski-NwydOM2s.webp", import.meta.url).href;
const t_helicopter = "" + new URL("tr_helicopter-hxJhIO5W.webp", import.meta.url).href;
const t_airliner = "" + new URL("tr_airliner-PumLx5uw.webp", import.meta.url).href;
const c_coat = "" + new URL("cl_coat-016cec10.webp", import.meta.url).href;
const c_scarf = "" + new URL("cl_scarf-825d1c65.webp", import.meta.url).href;
const c_beanie = "" + new URL("cl_beanie-214744fc.webp", import.meta.url).href;
const c_gloves = "" + new URL("cl_gloves-9879fa53.webp", import.meta.url).href;
const c_boots = "" + new URL("cl_boots-b20eac34.webp", import.meta.url).href;
const c_tshirt = "" + new URL("cl_tshirt-332d413e.webp", import.meta.url).href;
const c_shorts = "" + new URL("cl_shorts-c26b23d2.webp", import.meta.url).href;
const c_sandals = "" + new URL("cl_sandals-8cf0e4fe.webp", import.meta.url).href;
const c_sunglasses = "" + new URL("cl_sunglasses-01bace88.webp", import.meta.url).href;
const c_lightjacket = "" + new URL("cl_lightjacket-aa1cdb62.webp", import.meta.url).href;
const c_dress = "" + new URL("cl_dress-c28ceac1.webp", import.meta.url).href;
const c_sweater = "" + new URL("cl_sweater-dc9dd9e2.webp", import.meta.url).href;
const fd_fish = "" + new URL("f_fish-DWg6OAGI.webp", import.meta.url).href;
const fd_carrot = "" + new URL("f_carrot-jVEybuXR.webp", import.meta.url).href;
const fd_lettuce = "" + new URL("f_lettuce-BpIojsdz.webp", import.meta.url).href;
const fd_apple = "" + new URL("f_apple-B9TO_6V9.webp", import.meta.url).href;
const fd_honey = "" + new URL("f_honey-B95G4BTs.webp", import.meta.url).href;
const fd_berries = "" + new URL("f_berries-DRuVQl5v.webp", import.meta.url).href;
const p_1f333 = "" + new URL("pl_e_1f333-sj3gKiim.png", import.meta.url).href;
const p_1f339 = "" + new URL("pl_e_1f339-sFlRrrsS.png", import.meta.url).href;
const p_1f3e0 = "" + new URL("pl_e_1f3e0-iL_KGJke.png", import.meta.url).href;
const p_1f41f = "" + new URL("pl_e_1f41f-BHDLtqSu.png", import.meta.url).href;
const p_1f426 = "" + new URL("pl_e_1f426-d5QhB4i9.png", import.meta.url).href;
const p_1f431 = "" + new URL("pl_e_1f431-wRZj-P9h.png", import.meta.url).href;
const p_1f4d6 = "" + new URL("pl_e_1f4d6-zP7q9krB.png", import.meta.url).href;
const p_1f511 = "" + new URL("pl_e_1f511-iQoRxlqu.png", import.meta.url).href;
const p_1f697 = "" + new URL("pl_e_1f697-aNqxCFlk.png", import.meta.url).href;
const p_270f = "" + new URL("pl_e_270f-L-QNRU-i.png", import.meta.url).href;
const p_2b50 = "" + new URL("pl_e_2b50-BGIMpNS4.png", import.meta.url).href;
const l_2614 = "" + new URL("lg_e_2614-TNRxv5oJ.png", import.meta.url).href;
const l_1f944 = "" + new URL("lg_e_1f944-VKOkP236.png", import.meta.url).href;
const l_1f45f = "" + new URL("lg_e_1f45f-L4rAUKU9.png", import.meta.url).href;
const l_1f9b6 = "" + new URL("lg_e_1f9b6-7wp__tzd.png", import.meta.url).href;
const l_1f512 = "" + new URL("lg_e_1f512-SqJo1QcD.png", import.meta.url).href;
const l_1f9b7 = "" + new URL("lg_e_1f9b7-NgU3ohBF.png", import.meta.url).href;
const l_1faa5 = "" + new URL("lg_e_1faa5-gKFPI7C_.png", import.meta.url).href;
const l_1f4d3 = "" + new URL("lg_e_1f4d3-HW6m_vpL.png", import.meta.url).href;
const l_1f327 = "" + new URL("lg_e_1f327-xtDwcH-m.png", import.meta.url).href;
var AN = [
  ["cat", "\u0642\u0637\u0629", "pet"],
  ["dog", "\u0643\u0644\u0628", "pet"],
  ["rabbit", "\u0623\u0631\u0646\u0628", "pet"],
  ["bird", "\u0639\u0635\u0641\u0648\u0631", "pet"],
  ["parrot", "\u0628\u0628\u063A\u0627\u0621", "pet"],
  ["hamster", "\u0647\u0627\u0645\u0633\u062A\u0631", "pet"],
  ["lion", "\u0623\u0633\u062F", "wild"],
  ["wolf", "\u0630\u0626\u0628", "wild"],
  ["bear", "\u062F\u064F\u0628\u0651", "wild"],
  ["fox", "\u062B\u0639\u0644\u0628", "wild"],
  ["tiger", "\u0646\u0645\u0631", "wild"],
  ["crocodile", "\u062A\u0645\u0633\u0627\u062D", "wild"],
  ["cow", "\u0628\u0642\u0631\u0629", "farm"],
  ["sheep", "\u062E\u0631\u0648\u0641", "farm"],
  ["horse", "\u062D\u0635\u0627\u0646", "farm"],
  ["chicken", "\u062F\u062C\u0627\u062C\u0629", "farm"],
  ["goat", "\u0645\u0627\u0639\u0632", "farm"],
  ["donkey", "\u062D\u0645\u0627\u0631", "farm"]
];
var AIM = { cat: a_cat, dog: a_dog, rabbit: a_rabbit, lion: a_lion, horse: a_horse, cow: a_cow, sheep: a_sheep, chicken: a_chicken, bear: a_bear, fox: a_fox, donkey: a_donkey, goat: a_goat, bird: a_bird, parrot: a_parrot, hamster: a_hamster, wolf: a_wolf, tiger: a_tiger, crocodile: a_crocodile };
var VH = [
  ["car", "\u0633\u064A\u0627\u0631\u0629", "land"],
  ["bus", "\u0623\u0648\u062A\u0648\u0628\u064A\u0633", "land"],
  ["train", "\u0642\u0637\u0627\u0631", "land"],
  ["bicycle", "\u062F\u0631\u0627\u062C\u0629", "land"],
  ["truck", "\u0634\u0627\u062D\u0646\u0629", "land"],
  ["motorcycle", "\u062F\u0631\u0627\u062C\u0629 \u0646\u0627\u0631\u064A\u0629", "land"],
  ["metro", "\u0645\u062A\u0631\u0648", "land"],
  ["tractor", "\u062C\u0631\u0627\u0631", "land"],
  ["ship", "\u0633\u0641\u064A\u0646\u0629", "sea"],
  ["boat", "\u0642\u0627\u0631\u0628", "sea"],
  ["submarine", "\u063A\u0648\u0627\u0635\u0629", "sea"],
  ["sailboat", "\u0642\u0627\u0631\u0628 \u0634\u0631\u0627\u0639\u064A", "sea"],
  ["yacht", "\u064A\u062E\u062A", "sea"],
  ["jetski", "\u062F\u0631\u0627\u062C\u0629 \u0645\u0627\u0626\u064A\u0629", "sea"],
  ["helicopter", "\u0647\u0644\u064A\u0643\u0648\u0628\u062A\u0631", "air"],
  ["airliner", "\u0637\u0627\u0626\u0631\u0629 \u0631\u0643\u0627\u0628", "air"]
];
var VIM = { car: t_car, bus: t_bus, train: t_train, bicycle: t_bicycle, truck: t_truck, motorcycle: t_motorcycle, metro: t_metro, tractor: t_tractor, ship: t_ship, boat: t_boat, submarine: t_submarine, sailboat: t_sailboat, yacht: t_yacht, jetski: t_jetski, helicopter: t_helicopter, airliner: t_airliner };
var CL = [["coat", "\u0645\u0650\u0639\u0652\u0637\u064E\u0641"], ["scarf", "\u0648\u0650\u0634\u064E\u0627\u062D"], ["beanie", "\u0642\u064F\u0628\u064E\u0651\u0639\u064E\u0629 \u0635\u064F\u0648\u0641\u0650\u064A\u064E\u0651\u0629"], ["gloves", "\u0642\u064F\u0641\u064E\u0651\u0627\u0632\u064E\u0627\u062A"], ["boots", "\u062D\u0650\u0630\u064E\u0627\u0621 \u0637\u064E\u0648\u0650\u064A\u0644"], ["tshirt", "\u0642\u064E\u0645\u0650\u064A\u0635"], ["shorts", "\u0633\u0650\u0631\u0652\u0648\u064E\u0627\u0644 \u0642\u064E\u0635\u0650\u064A\u0631"], ["sandals", "\u0635\u064E\u0646\u0652\u062F\u064E\u0644"], ["sunglasses", "\u0646\u064E\u0638\u064E\u0651\u0627\u0631\u064E\u0629 \u0634\u064E\u0645\u0652\u0633\u0650\u064A\u064E\u0651\u0629"], ["lightjacket", "\u0633\u064F\u062A\u0652\u0631\u064E\u0629 \u062E\u064E\u0641\u0650\u064A\u0641\u064E\u0629"], ["dress", "\u0641\u064F\u0633\u0652\u062A\u064E\u0627\u0646 \u062E\u064E\u0641\u0650\u064A\u0641"], ["sweater", "\u0643\u064E\u0646\u0652\u0632\u064E\u0629"]];
var CIM = { coat: c_coat, scarf: c_scarf, beanie: c_beanie, gloves: c_gloves, boots: c_boots, tshirt: c_tshirt, shorts: c_shorts, sandals: c_sandals, sunglasses: c_sunglasses, lightjacket: c_lightjacket, dress: c_dress, sweater: c_sweater };
var FD = [["fish", "\u0633\u0645\u0643"], ["carrot", "\u062C\u0632\u0631"], ["lettuce", "\u062E\u0633"], ["apple", "\u062A\u0641\u0627\u062D\u0629"], ["honey", "\u0639\u0633\u0644"], ["berries", "\u062A\u0648\u062A"]];
var FIM = { fish: fd_fish, carrot: fd_carrot, lettuce: fd_lettuce, apple: fd_apple, honey: fd_honey, berries: fd_berries };
var ITEMS = [
  ...AN.map(([id, name, sub]) => ({ id, cat: "animal", img: AIM[id], name, clip: "nm_" + id, sub })),
  ...VH.map(([id, name, sub]) => ({ id, cat: "vehicle", img: VIM[id], name, clip: "tr_nm_" + id, sub })),
  ...CL.map(([id, name]) => ({ id, cat: "cloth", img: CIM[id], name, clip: "cl_" + id })),
  ...FD.map(([id, name]) => ({ id, cat: "food", img: FIM[id], name }))
];
var SHADOWS = [
  { id: "tree", img: p_1f333 },
  { id: "rose", img: p_1f339 },
  { id: "house", img: p_1f3e0 },
  { id: "fish", img: p_1f41f },
  { id: "bird", img: p_1f426 },
  { id: "cat", img: p_1f431 },
  { id: "book", img: p_1f4d6 },
  { id: "key", img: p_1f511, grp: "k" },
  { id: "car", img: p_1f697 },
  { id: "pencil", img: p_270f, grp: "long" },
  { id: "star", img: p_2b50 },
  { id: "umbrella", img: l_2614 },
  { id: "spoon", img: l_1f944, grp: "long" },
  { id: "shoe", img: l_1f45f, grp: "foot" },
  { id: "foot", img: l_1f9b6, grp: "foot" },
  { id: "lock", img: l_1f512, grp: "k" },
  { id: "tooth", img: l_1f9b7 },
  { id: "toothbrush", img: l_1faa5, grp: "long" },
  { id: "notebook", img: l_1f4d3, grp: "rect" },
  { id: "rain", img: l_1f327 }
];
var PET = ["cat", "dog", "rabbit", "bird", "parrot", "hamster"];
var WILD = ["lion", "wolf", "bear", "fox", "tiger", "crocodile"];
var FARM = ["cow", "sheep", "horse", "chicken", "goat", "donkey"];

// tsrc5/MatchClassify.tsx
var CATS = { animal: "\u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064E\u0627\u062A", vehicle: "\u0645\u064E\u0631\u0652\u0643\u064E\u0628\u064E\u0627\u062A", cloth: "\u0645\u064E\u0644\u064E\u0627\u0628\u0650\u0633", food: "\u0623\u064E\u0637\u0652\u0639\u0650\u0645\u064E\u0629" };
var CAT_IDS = Object.keys(CATS);
var of = (c) => ITEMS.filter((i) => i.cat === c);
var vOf = (it) => it.clip && hasClip2(it.clip) ? [it.clip] : void 0;
var Img = ({ src, s = 84 }) => /* @__PURE__ */ React2.createElement("img", { src, alt: "", width: s, height: s, draggable: false, style: { width: s, height: s, objectFit: "contain", borderRadius: 14 } });
var pic = (it, s = 84) => ({ key: it.cat + it.id, visual: /* @__PURE__ */ React2.createElement(Img, { src: it.img, s }), v: vOf(it) });
var Ask = ({ children, sub }) => /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, children), sub && /* @__PURE__ */ React2.createElement("p", { className: "k-sub" }, sub));
var Shadow = ({ it, s }) => /* @__PURE__ */ React2.createElement("span", { style: { display: "inline-flex", background: "#f1f5f9", borderRadius: 18, padding: 8 } }, /* @__PURE__ */ React2.createElement("img", { src: it.img, alt: "", width: s, height: s, draggable: false, style: { width: s, height: s, objectFit: "contain", filter: "brightness(0) opacity(.85)" } }));
var pickDistinct = (pool, n) => {
  const out = [];
  for (const x of pool) {
    if (out.length < n && !(x.grp && out.some((o) => o.grp === x.grp))) out.push(x);
  }
  return out;
};
var makeShadow = (n) => () => pick(SHADOWS, 10).map((t) => {
  const fam = { nature: ["tree", "rose", "rain"], animals: ["fish", "bird", "cat"], home: ["house", "book", "notebook"], long: ["pencil", "spoon", "toothbrush"], wear: ["shoe", "foot"], body: ["tooth", "foot"], small: ["key", "lock"], other: ["car", "star", "umbrella"] };
  const grpId = Object.keys(fam).find((g) => fam[g].includes(t.id)) || "other";
  const sameFam = SHADOWS.filter((x) => x.id !== t.id && fam[grpId].includes(x.id));
  const rest = SHADOWS.filter((x) => x.id !== t.id && !fam[grpId].includes(x.id) && !(x.grp && x.grp === t.grp));
  const pool = [...shuffle2(sameFam).slice(0, 2), ...shuffle2(rest)];
  return {
    layout: "grid",
    prompt: /* @__PURE__ */ React2.createElement(Ask, { sub: "\u0627\u0646\u0652\u0638\u064F\u0631\u0652 \u0625\u0650\u0644\u064E\u0649 \u0627\u0644\u0634\u064E\u0651\u0643\u0652\u0644\u0650 \u062C\u064E\u064A\u0650\u0651\u062F\u064B\u0627" }, "\u0623\u064E\u064A\u064F\u0651 \u0635\u064F\u0648\u0631\u064E\u0629\u064D \u0644\u064E\u0647\u064E\u0627 \u0647\u064E\u0630\u064E\u0627 \u0627\u0644\u0638\u0650\u0651\u0644\u064F\u0651\u061F"),
    options: [t, ...pickDistinct(pool, n - 1)].map((x) => ({ key: x.id, visual: /* @__PURE__ */ React2.createElement("img", { src: x.img, alt: "", width: 84, height: 84, draggable: false, style: { width: 84, height: 84, objectFit: "contain", borderRadius: 14 } }) })),
    answer: t.id
  };
});
var withShadowPrompt = (n) => () => {
  const base = makeShadow(n)();
  return base.map((q) => {
    const t = SHADOWS.find((s) => s.id === q.answer);
    return { ...q, prompt: /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement(Shadow, { it: t, s: 130 }), /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, "\u0623\u064E\u064A\u064F\u0651 \u0635\u064F\u0648\u0631\u064E\u0629\u064D \u0644\u064E\u0647\u064E\u0627 \u0647\u064E\u0630\u064E\u0627 \u0627\u0644\u0638\u0650\u0651\u0644\u064F\u0651\u061F")) };
  });
};
var makeWord = (n) => () => {
  const named = ITEMS.filter((i) => i.clip && hasClip2(i.clip));
  const pool = named.length >= 12 ? named : ITEMS.filter((i) => i.cat !== "food");
  return pick(pool.filter((i) => i.cat !== "food"), 8).map((it) => {
    const same = pool.filter((x) => x.cat === it.cat && x.id !== it.id);
    const ds = pick(same, n - 1);
    return {
      layout: "names",
      prompt: /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement(Img, { src: it.img, s: 130 }), /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, "\u0645\u064E\u0627 \u0627\u0633\u0652\u0645\u064F \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0635\u064F\u0651\u0648\u0631\u064E\u0629\u0650\u061F")),
      options: [it, ...ds].map((x) => ({ key: x.cat + x.id, label: x.name, v: vOf(x) })),
      answer: it.cat + it.id
    };
  });
};
var Dots = ({ n, seed }) => {
  const colors = ["#ef4444", "#2563eb", "#16a34a", "#f97316", "#7c3aed"];
  const c = colors[seed % 5];
  return /* @__PURE__ */ React2.createElement("span", { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, maxWidth: 110, minHeight: 40 } }, Array.from({ length: n }, (_, i) => /* @__PURE__ */ React2.createElement("i", { key: i, style: { width: 22, height: 22, borderRadius: "50%", background: c, display: "inline-block" } })));
};
var makeCountMatch = (max, opts) => () => {
  const nums = Array.from({ length: max }, (_, i) => i + 1);
  const base = [...pick(nums, max), ...pick(nums, 10 - max)].slice(0, 10);
  return base.map((n, qi) => {
    const others = pick(nums.filter((x) => x !== n && Math.abs(x - n) <= 3), opts - 1);
    const all = [n, ...others];
    if (qi % 2 === 0) return { layout: "grid", prompt: /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement("span", { className: "k-letter" }, ar2(n)), /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, "\u0623\u064E\u064A\u064F\u0651 \u0645\u064E\u062C\u0652\u0645\u064F\u0648\u0639\u064E\u0629\u064D \u062A\u064F\u0637\u064E\u0627\u0628\u0650\u0642\u064F \u0647\u064E\u0630\u064E\u0627 \u0627\u0644\u0652\u0639\u064E\u062F\u064E\u062F\u064E\u061F")), speak: ar2(n), vkeys: hasClip2("n:" + n) ? ["n:" + n] : void 0, options: all.map((x) => ({ key: String(x), visual: /* @__PURE__ */ React2.createElement(Dots, { n: x, seed: qi }) })), answer: String(n) };
    return { layout: "grid", prompt: /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement(Dots, { n, seed: n + qi }), /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, "\u0643\u064E\u0645\u0652 \u0646\u064F\u0642\u0652\u0637\u064E\u0629\u064B \u0647\u064F\u0646\u064E\u0627\u061F")), options: all.map((x) => ({ key: String(x), big: ar2(x), v: hasClip2("n:" + x) ? ["n:" + x] : void 0 })), answer: String(n) };
  });
};
var makeOdd = (fine) => () => {
  const qs = [];
  while (qs.length < 8) {
    let same, odd;
    if (!fine) {
      const [a, b] = pick(CAT_IDS, 2);
      same = pick(of(a), 3);
      odd = pick(of(b), 1)[0];
    } else {
      const sets = [PET, WILD, FARM].map((g) => ITEMS.filter((i) => i.cat === "animal" && g.includes(i.id))).concat(["land", "sea", "air"].map((g) => ITEMS.filter((i) => i.cat === "vehicle" && i.sub === g)));
      const kind = Math.random() < 0.5 ? sets.slice(0, 3) : sets.slice(3);
      const k2 = kind.filter((g2) => g2.length >= 3);
      if (k2.length < 2) continue;
      const [A, B] = pick(k2, 2);
      same = pick(A, 3);
      odd = pick(B, 1)[0];
    }
    if (fine && ITEMS.filter((i) => i.cat === same[0].cat && i.sub === same[0].sub).length < 3) continue;
    qs.push({ layout: "grid", prompt: /* @__PURE__ */ React2.createElement(Ask, null, "\u0627\u062E\u0652\u062A\u064E\u0631\u0650 \u0627\u0644\u0635\u064F\u0651\u0648\u0631\u064E\u0629\u064E \u0627\u0644\u064E\u0651\u062A\u0650\u064A \u0644\u064E\u0627 \u062A\u064E\u0646\u0652\u062A\u064E\u0645\u0650\u064A \u0625\u0650\u0644\u064E\u0649 \u0627\u0644\u0652\u0628\u064E\u0627\u0642\u0650\u064A"), options: shuffle2([...same, odd]).map((x) => pic(x)), answer: odd.cat + odd.id });
  }
  return qs;
};
var makeBelong = (n) => () => pick(ITEMS, 8).map((it) => {
  const cats = shuffle2([it.cat, ...pick(CAT_IDS.filter((c) => c !== it.cat), n - 1)]);
  return { layout: "names", prompt: /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement(Img, { src: it.img, s: 130 }), /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, "\u0625\u0650\u0644\u064E\u0649 \u0623\u064E\u064A\u0650\u0651 \u0645\u064E\u062C\u0652\u0645\u064F\u0648\u0639\u064E\u0629\u064D\u061F")), options: cats.map((c) => ({ key: c, label: CATS[c] })), answer: it.cat };
});
var RULES = [
  { text: "\u0623\u064E\u064A\u064F\u0651 \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0652\u0645\u064E\u0631\u0652\u0643\u064E\u0628\u064E\u0627\u062A\u0650 \u062A\u064E\u0637\u0650\u064A\u0631\u064F \u0641\u0650\u064A \u0627\u0644\u0633\u064E\u0651\u0645\u064E\u0627\u0621\u0650\u061F", test: (i) => i.cat === "vehicle" && i.sub === "air", pool: (i) => i.cat === "vehicle" },
  { text: "\u0623\u064E\u064A\u064F\u0651 \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0652\u0645\u064E\u0631\u0652\u0643\u064E\u0628\u064E\u0627\u062A\u0650 \u062A\u064E\u0633\u0650\u064A\u0631\u064F \u0641\u0650\u064A \u0627\u0644\u0652\u0645\u064E\u0627\u0621\u0650\u061F", test: (i) => i.cat === "vehicle" && i.sub === "sea", pool: (i) => i.cat === "vehicle" },
  { text: "\u0623\u064E\u064A\u064F\u0651 \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0652\u0645\u064E\u0631\u0652\u0643\u064E\u0628\u064E\u0627\u062A\u0650 \u062A\u064E\u0633\u0650\u064A\u0631\u064F \u0639\u064E\u0644\u064E\u0649 \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650\u061F", test: (i) => i.cat === "vehicle" && i.sub === "land", pool: (i) => i.cat === "vehicle" },
  { text: "\u0623\u064E\u064A\u064F\u0651 \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0652\u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064E\u0627\u062A\u0650 \u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064C \u0623\u064E\u0644\u0650\u064A\u0641\u064C\u061F", test: (i) => i.sub === "pet", pool: (i) => i.cat === "animal" },
  { text: "\u0623\u064E\u064A\u064F\u0651 \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0652\u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064E\u0627\u062A\u0650 \u0645\u0650\u0646\u0652 \u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064E\u0627\u062A\u0650 \u0627\u0644\u0652\u0645\u064E\u0632\u0652\u0631\u064E\u0639\u064E\u0629\u0650\u061F", test: (i) => i.sub === "farm", pool: (i) => i.cat === "animal" },
  { text: "\u0623\u064E\u064A\u064F\u0651 \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0652\u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064E\u0627\u062A\u0650 \u0645\u064F\u0641\u0652\u062A\u064E\u0631\u0650\u0633\u064C\u061F", test: (i) => i.sub === "wild", pool: (i) => i.cat === "animal" }
];
var makeRule = (n) => () => Array.from({ length: 8 }, (_, k) => {
  const r = RULES[(k + Math.floor(Math.random() * RULES.length)) % RULES.length];
  const pool = ITEMS.filter(r.pool);
  const ok = pick(pool.filter(r.test), 1)[0];
  const no = pick(pool.filter((i) => !r.test(i)), n - 1);
  return { layout: "grid", prompt: /* @__PURE__ */ React2.createElement(Ask, null, r.text), options: shuffle2([ok, ...no]).map((x) => pic(x)), answer: ok.cat + ok.id };
});
var makeHowMany = () => Array.from({ length: 8 }, () => {
  const [a, b] = pick(CAT_IDS.filter((c) => c !== "food"), 2);
  const n = 1 + Math.floor(Math.random() * 4);
  const set = shuffle2([...pick(of(a), n), ...pick(of(b), 6 - n)]);
  const ans = n;
  const w = { animal: "\u062D\u064E\u064A\u064E\u0648\u064E\u0627\u0646\u064E\u0627\u062A", vehicle: "\u0645\u064E\u0631\u0652\u0643\u064E\u0628\u064E\u0627\u062A", cloth: "\u0645\u064E\u0644\u064E\u0627\u0628\u0650\u0633" };
  const opts = pick([1, 2, 3, 4, 5].filter((x) => x !== ans), 2).concat(ans);
  return { layout: "grid", prompt: /* @__PURE__ */ React2.createElement("div", { className: "k-eq" }, /* @__PURE__ */ React2.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 6, justifyItems: "center" } }, set.map((x) => /* @__PURE__ */ React2.createElement(Img, { key: x.cat + x.id, src: x.img, s: 72 }))), /* @__PURE__ */ React2.createElement("p", { className: "k-ask sz-ask" }, "\u0643\u064E\u0645\u0652 \u0639\u064E\u062F\u064E\u062F\u064F ", w[a], " \u0641\u0650\u064A \u0627\u0644\u0635\u064F\u0651\u0648\u0631\u064E\u0629\u0650\u061F")), options: opts.map((x) => ({ key: String(x), big: ar2(x) })), answer: String(ans) };
});
var mixQs = (fs) => () => shuffle2(fs.flatMap((f) => pick(f(), 2))).slice(0, 8);
var LV = [
  { key: "shadow", name: "\u0627\u0644\u0638\u0650\u0651\u0644\u064F\u0651 \u0627\u0644\u0635\u064E\u0651\u062D\u0650\u064A\u062D\u064F", make: withShadowPrompt(3), color: MENU_COLORS[0] },
  { key: "word", name: "\u0627\u0644\u0635\u064F\u0651\u0648\u0631\u064E\u0629\u064F \u0648\u064E\u0627\u0633\u0652\u0645\u064F\u0647\u064E\u0627", make: makeWord(3), color: MENU_COLORS[1] },
  { key: "count", name: "\u0627\u0644\u0652\u0639\u064E\u062F\u064E\u062F\u064F \u0648\u064E\u0627\u0644\u0646\u0650\u0651\u0642\u064E\u0627\u0637\u064F", make: makeCountMatch(7, 3), color: MENU_COLORS[2] },
  { key: "odd", name: "\u0645\u064E\u0646\u0650 \u0627\u0644\u0652\u0645\u064F\u062E\u0652\u062A\u064E\u0644\u0650\u0641\u064F\u061F", make: makeOdd(false), color: MENU_COLORS[3] },
  { key: "belong", name: "\u0625\u0650\u0644\u064E\u0649 \u0623\u064E\u064A\u0650\u0651 \u0645\u064E\u062C\u0652\u0645\u064F\u0648\u0639\u064E\u0629\u064D\u061F", make: makeBelong(3), color: MENU_COLORS[4] },
  { key: "rule", name: "\u062D\u064E\u0633\u064E\u0628\u064E \u0627\u0644\u0652\u0642\u064E\u0627\u0639\u0650\u062F\u064E\u0629\u0650", make: makeRule(3), color: MENU_COLORS[5] },
  { key: "howmany", name: "\u0643\u064E\u0645\u0652 \u0645\u0650\u0646\u0652 \u0643\u064F\u0644\u0650\u0651 \u0646\u064E\u0648\u0652\u0639\u064D\u061F", make: makeHowMany, color: MENU_COLORS[6] }
];
var HARD = [
  { key: "hm", name: "\u062A\u064E\u062D\u064E\u062F\u0650\u0651\u064A \u0627\u0644\u0652\u0645\u064F\u0637\u064E\u0627\u0628\u064E\u0642\u064E\u0629\u0650", make: mixQs([withShadowPrompt(4), makeWord(4), makeCountMatch(9, 4)]), color: "#7c3aed" },
  { key: "hc", name: "\u062A\u064E\u062D\u064E\u062F\u0650\u0651\u064A \u0627\u0644\u062A\u064E\u0651\u0635\u0652\u0646\u0650\u064A\u0641\u0650", make: mixQs([makeOdd(true), makeRule(4), makeBelong(4), makeHowMany]), color: "#0e7490" }
];
function MatchClassify({ onExit }) {
  const [lv, setLv] = React2.useState(null);
  React2.useEffect(() => {
    [...SHADOWS.map((x) => x.img), ...ITEMS.map((x) => x.img)].forEach((u) => {
      const i = new Image();
      i.src = u;
    });
  }, []);
  if (lv) return /* @__PURE__ */ React2.createElement("div", null, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "k-back", onClick: () => setLv(null) }, "\u21A9 \u0631\u064F\u062C\u064F\u0648\u0639"), /* @__PURE__ */ React2.createElement(Quiz, { key: lv.key, title: lv.name, make: lv.make, onExit, color: lv.color }));
  const tile = (l) => /* @__PURE__ */ React2.createElement("button", { type: "button", key: l.key, className: "k-tile wide sz-tile", style: { background: l.color }, onClick: () => setLv(l) }, /* @__PURE__ */ React2.createElement("span", { className: "sz-n" }, "\u2B50"), /* @__PURE__ */ React2.createElement("span", null, l.name));
  return /* @__PURE__ */ React2.createElement("div", { className: "k-card" }, /* @__PURE__ */ React2.createElement("h2", null, "\u0627\u0644\u0652\u0645\u064F\u0637\u064E\u0627\u0628\u064E\u0642\u064E\u0629\u064F \u0648\u064E\u0627\u0644\u062A\u064E\u0651\u0635\u0652\u0646\u0650\u064A\u0641\u064F"), /* @__PURE__ */ React2.createElement("h3", { className: "k-hard" }, "\u0627\u0644\u0652\u0645\u064F\u0637\u064E\u0627\u0628\u064E\u0642\u064E\u0629\u064F"), /* @__PURE__ */ React2.createElement("div", { className: "k-menu col" }, LV.slice(0, 3).map(tile)), /* @__PURE__ */ React2.createElement("h3", { className: "k-hard" }, "\u0627\u0644\u062A\u064E\u0651\u0635\u0652\u0646\u0650\u064A\u0641\u064F"), /* @__PURE__ */ React2.createElement("div", { className: "k-menu col" }, LV.slice(3).map(tile)), /* @__PURE__ */ React2.createElement(HardHead, null), /* @__PURE__ */ React2.createElement("div", { className: "k-menu col" }, HARD.map(tile)));
}
export {
  MatchClassify
};
/*ch:WNUKmDvq*/