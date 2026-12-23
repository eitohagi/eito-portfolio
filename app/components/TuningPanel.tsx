"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { params, type Param } from "../design";

type Size = "mobile" | "pc";
type State = {
  mobile: Record<string, number>;
  pc: Record<string, number>;
  dummy: boolean;
};

const STORAGE_KEY = "hagi-tuning";
const PC_QUERY = "(min-width: 768px)";
const empty: State = { mobile: {}, pc: {}, dummy: false };
const sizeLabel = { mobile: "スマホ", pc: "PC" };

const noSubscribe = () => () => {};
const subscribeSize = (notify: () => void) => {
  const query = matchMedia(PC_QUERY);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

function load(): State {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    return empty;
  }
}

function toInstruction(state: State) {
  const lines: string[] = [];
  for (const size of ["pc", "mobile"] as const) {
    for (const p of params) {
      const value = state[size][p.key];
      if (value === undefined || value === p[size]) continue;
      lines.push(
        `- 【${sizeLabel[size]}】${p.group}／${p.label}: ${p[size]}${p.unit} → ${value}${p.unit}（${p.key}）`,
      );
    }
  }
  return lines.length
    ? `app/design.ts を次の値に変更してください。\n${lines.join("\n")}`
    : "";
}

function Panel() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<State>(load);
  const [copied, setCopied] = useState(false);
  const isPc = useSyncExternalStore(
    subscribeSize,
    () => matchMedia(PC_QUERY).matches,
  );
  const size: Size = isPc ? "pc" : "mobile";

  useEffect(() => {
    const root = document.documentElement;
    for (const p of params) {
      const value = state[size][p.key];
      if (value === undefined) root.style.removeProperty(`--${p.key}`);
      else root.style.setProperty(`--${p.key}`, `${value}${p.unit}`);
    }
    root.toggleAttribute("data-dummy", state.dummy);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, size]);

  const update = (next: State) => {
    setState(next);
    setCopied(false);
  };
  const setParam = (p: Param, value: number) =>
    update({ ...state, [size]: { ...state[size], [p.key]: value } });

  const instruction = toInstruction(state);

  if (!open) {
    return (
      <button type="button" className="tuning-open" onClick={() => setOpen(true)}>
        調整
      </button>
    );
  }

  return (
    <aside className="tuning" aria-label="表示の調整">
      <header>
        <strong>{sizeLabel[size]}表示を調整中</strong>
        <button type="button" onClick={() => setOpen(false)}>
          閉じる
        </button>
      </header>

      <div className="tuning-body">
        <label className="tuning-choice">
          <input
            type="checkbox"
            checked={state.dummy}
            onChange={(e) => update({ ...state, dummy: e.target.checked })}
          />
          仮の作品を足して12点で見る
        </label>

        {[...new Set(params.map((p) => p.group))].map((group) => (
          <fieldset key={group}>
            <legend>{group}</legend>
            {params
              .filter((p) => p.group === group)
              .map((p) => {
                const value = state[size][p.key] ?? p[size];
                return (
                  <label key={p.key} className="tuning-param">
                    <span>{p.label}</span>
                    <output>
                      {value}
                      {p.unit}
                    </output>
                    <input
                      type="range"
                      min={p.min}
                      max={p.max}
                      step={p.step}
                      value={value}
                      onChange={(e) => setParam(p, Number(e.target.value))}
                    />
                  </label>
                );
              })}
          </fieldset>
        ))}
      </div>

      <footer>
        <button
          type="button"
          disabled={!instruction}
          onClick={async () => {
            await navigator.clipboard.writeText(instruction);
            setCopied(true);
          }}
        >
          {copied ? "コピーしました" : "指示文をコピー"}
        </button>
        <button type="button" onClick={() => update(empty)}>
          元に戻す
        </button>
      </footer>
    </aside>
  );
}

export default function TuningPanel() {
  const mounted = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  return mounted ? <Panel /> : null;
}
