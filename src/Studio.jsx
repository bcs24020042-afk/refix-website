import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Layers3,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Wrench,
  X,
} from "lucide-react";
import { repairGuides } from "./data/repairGuides";
import Diagram from "./Diagram";
import { PartPreview } from "./Hardware";
import { Counter, Magnet } from "./Interactions";

export const devices = ["Smartphone", "Laptop", "Tablet", "Handheld Console"];
export const guides = [
  repairGuides[0],
  repairGuides[2],
  repairGuides[3],
  repairGuides[1],
  repairGuides[4],
  repairGuides[5],
];
const art = {
  Battery: "battery",
  Screen: "screen",
  "Charging Port": "port",
  "Thermal Paste/Fan": "fan",
};
const names = {
  Screen: "Display replacement",
  Battery: "Battery replacement",
  "Charging Port": "USB-C port replacement",
  "Thermal Paste/Fan": "Cooling assembly",
};
export const guideName = (g) => names[g.repairType];
export const shortModel = (g) => g.model.split(" (")[0];
const deviceName = (d) => (d === "Handheld Console" ? "Handheld" : d);
export const number = (n) => String(n).padStart(2, "0");
export const fresh = () => ({ saved: false, done: [], step: 0, tools: [] });
export function readBench() {
  try {
    const value = JSON.parse(localStorage.getItem("refix-studio-v1"));
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

export function Panel({ title, variant = "", close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current,
      old = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      className={"panel " + variant}
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = ref.current.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            close();
        }
      }}
    >
      <div className="panel-top">
        <span className="mono">
          <span className="live-dot" /> REFIX / {title.toUpperCase()}
        </span>
        <button className="square" aria-label="Close panel" onClick={close}>
          <X size={19} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function GuideCard({ guide, open, entry, save }) {
  const g = guide;
  return (
    <article className="guide-card">
      <button
        className="guide-hit"
        aria-label={"Open " + g.model + " " + g.repairType + " guide"}
        onClick={() => open(g)}
      >
        <div className="guide-art">
          <span className="card-type mono">{deviceName(g.device)}</span>
          <PartPreview type={art[g.repairType]} />
          <span className="guide-drawing mono">
            FIG. {number(guides.indexOf(g) + 1)}
          </span>
        </div>
        <div className="card-body">
          <small>{shortModel(g)}</small>
          <h3>{guideName(g)}</h3>
          <div className="meta">
            <span>
              <Clock3 size={13} />
              {g.estimatedMinutes.join("–")} min
            </span>
            <span>
              <i className={"difficulty " + g.difficulty} />
              {g.difficulty}
            </span>
            <ArrowUpRight size={17} />
          </div>
        </div>
      </button>
      <button
        className={"save-guide " + (entry?.saved ? "is-saved" : "")}
        aria-label={
          (entry?.saved ? "Unsave " : "Save ") + g.model + " " + g.repairType
        }
        aria-pressed={!!entry?.saved}
        onClick={() => save(g)}
      >
        <Bookmark size={15} fill={entry?.saved ? "currentColor" : "none"} />
      </button>
    </article>
  );
}
export function Library({ open, bench, save }) {
  const [query, setQuery] = useState(""),
    [device, setDevice] = useState("All devices"),
    [filters, setFilters] = useState(false),
    [difficulty, setDifficulty] = useState("Any difficulty"),
    [time, setTime] = useState("Any duration");
  const result = guides.filter(
    (g) =>
      (device === "All devices" || g.device === device) &&
      (difficulty === "Any difficulty" || difficulty === g.difficulty) &&
      (time === "Any duration" || g.estimatedMinutes[1] <= Number(time)) &&
      [g.model, g.device, g.repairType, g.title, guideName(g)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function reset() {
    setQuery("");
    setTime("Any duration");
    setDifficulty("Any difficulty");
    setDevice("All devices");
  }
  return (
    <section className="wrap library" id="library">
      <div className="kicker">
        <span /> REPAIR INDEX
      </div>
      <div className="section-head">
        <h2>
          Guide library<span>.</span>
        </h2>
        <label className="search">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search repair guides"
            aria-label="Search repair guides"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div className="filter-row">
        <div className="tabs">
          {["All devices", ...devices].map((d) => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              aria-pressed={d === device}
            >
              {d}
            </button>
          ))}
        </div>
        <button
          className="filter-btn"
          aria-expanded={filters}
          onClick={() => setFilters(!filters)}
        >
          <SlidersHorizontal size={15} />
          Filters
          {(difficulty !== "Any difficulty" || time !== "Any duration") && " •"}
        </button>
      </div>
      {filters && (
        <div className="extra-filters">
          <label>
            Difficulty
            <select
              aria-label="Difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              {["Any difficulty", "Easy", "Moderate", "Advanced"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Maximum duration
            <select
              aria-label="Maximum duration"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            >
              <option>Any duration</option>
              {[15, 40, 60].map((v) => (
                <option key={v} value={v}>
                  {v} minutes
                </option>
              ))}
            </select>
          </label>
          <button onClick={reset}>Reset filters</button>
        </div>
      )}
      <div className="guide-grid">
        {result.map((g) => (
          <GuideCard
            key={g.id}
            guide={g}
            open={open}
            save={save}
            entry={bench[g.id]}
          />
        ))}
      </div>
      {!result.length && (
        <div className="empty">
          <p>No guides match these filters.</p>
          <button onClick={reset}>Clear filters</button>
        </div>
      )}
      <div className="library-foot">
        <span aria-live="polite">
          {number(result.length)} of {number(guides.length)} visual guides
        </span>
        <a href="/?view=catalog">
          Original model catalog <ArrowUpRight size={14} />
        </a>
      </div>
    </section>
  );
}
export function RepairStudio({ guide: g, entry, update, close }) {
  const { done, step: index, saved, tools } = entry,
    s = g.steps[index],
    complete = done.length === g.steps.length;
  function advance() {
    const nextDone = [...new Set([...done, index])],
      next = g.steps.findIndex((_, i) => !nextDone.includes(i));
    update({ done: nextDone, step: next === -1 ? index : next });
  }
  return (
    <Panel title="Repair studio" variant="studio" close={close}>
      <div className="studio-title">
        <div>
          <small className="kicker">
            {g.device} / {g.model}
          </small>
          <h2>{g.title}</h2>
        </div>
        <button
          className="square"
          aria-label={saved ? "Unsave guide" : "Save guide"}
          aria-pressed={saved}
          onClick={() => update({ saved: !saved })}
        >
          <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="studio-progress">
        <span>{complete ? "Repair complete" : "Repair progress"}</span>
        <b>
          {done.length} / {g.steps.length}
        </b>
        <progress value={done.length} max={g.steps.length} />
      </div>
      <div className="studio-grid">
        <div>
          <Diagram key={g.id + index} guide={g} step={s} index={index} />
          <div className="step-nav">
            {g.steps.map((st, i) => (
              <button
                key={st.title}
                aria-label={"Go to step " + (i + 1)}
                aria-current={i === index ? "step" : undefined}
                className={done.includes(i) ? "done" : ""}
                onClick={() => update({ step: i })}
              >
                {done.includes(i) ? <Check size={13} /> : number(i + 1)}
              </button>
            ))}
          </div>
        </div>
        <div className="step-body">
          <div className="step-kicker">
            <span className="kicker">STEP {number(index + 1)}</span>
            <span>
              <Clock3 size={13} /> ~
              {Math.max(
                1,
                Math.round(
                  (g.estimatedMinutes[0] + g.estimatedMinutes[1]) /
                    2 /
                    g.steps.length,
                ),
              )}{" "}
              min
            </span>
          </div>
          <h3>{s.title}</h3>
          <p>{s.instruction}</p>
          <div className="safety">
            <ShieldAlert size={18} />
            <div>
              <b>ESD / Battery safety</b>
              <p>{index === 0 ? g.warnings.battery : g.warnings.handling}</p>
            </div>
          </div>
          <div className="step-actions">
            <button
              className="square"
              aria-label="Previous step"
              disabled={index === 0}
              onClick={() => update({ step: index - 1 })}
            >
              <ChevronLeft size={17} />
            </button>
            {!done.includes(index) ? (
              <Magnet onClick={advance}>
                Mark step complete <Check size={15} />
              </Magnet>
            ) : (
              <button
                className="btn ghost"
                onClick={() => update({ step: (index + 1) % g.steps.length })}
              >
                {complete ? "Review next step" : "Next step"}{" "}
                <ChevronRight size={15} />
              </button>
            )}
          </div>
          {complete && (
            <div className="completion" role="status">
              <CheckCheck size={18} /> Repair complete · Saved to My Workbench
            </div>
          )}
        </div>
      </div>
      <div className="kit">
        <div>
          <h4>
            <Wrench size={15} /> Required tools
          </h4>
          {g.tools.length ? (
            g.tools.map((t) => (
              <label key={t}>
                <input
                  type="checkbox"
                  checked={tools.includes(t)}
                  onChange={() =>
                    update({
                      tools: tools.includes(t)
                        ? tools.filter((v) => v !== t)
                        : [...tools, t],
                    })
                  }
                />
                {t}
              </label>
            ))
          ) : (
            <p>Tool-free · use the molded finger recess.</p>
          )}
        </div>
        <div>
          <h4>
            <Layers3 size={15} /> Parts and materials
          </h4>
          {g.parts.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <a href={g.referenceUrl} target="_blank" rel="noreferrer">
            Model service reference <ExternalLink size={12} />
          </a>
        </div>
      </div>
      <details className="esd">
        <summary>Grounding and handling precautions</summary>
        <p>
          {g.warnings.esd} {g.warnings.battery} {g.warnings.handling}
        </p>
      </details>
    </Panel>
  );
}
const symptomNames = {
  Screen: ["Flickering screen", "Unresponsive touch"],
  "Charging Port": ["Won’t charge", "USB data failure"],
  "Thermal Paste/Fan": ["Noisy fan", "Overheating"],
  Battery: ["Short runtime", "Unexpected shutdown"],
};
export function Diagnostics({ open }) {
  const [device, setDevice] = useState("Smartphone"),
    [selection, setSelection] = useState(null);
  const choices = guides.filter((g) => g.device === device);
  return (
    <section id="diagnostics" className="diagnostics wrap">
      <div className="kicker">
        <span /> FAULT FINDER
      </div>
      <div className="section-head">
        <h2>
          Symptom check<span>.</span>
        </h2>
      </div>
      <div className="workflow">
        <article className="workflow-card">
          <div className="workflow-label">
            <Activity size={17} /> DEVICE DIAGNOSTICS
          </div>
          <h3>What’s going wrong?</h3>
          <label className="device-select">
            Device
            <select
              aria-label="Diagnostic device"
              value={device}
              onChange={(e) => {
                setDevice(e.target.value);
                setSelection(null);
              }}
            >
              {devices.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <div className="symptoms">
            {choices.flatMap((g) =>
              g.diagnostics.map((d, i) => (
                <button
                  key={d.symptom}
                  aria-pressed={selection?.g === g && selection.i === i}
                  onClick={() => setSelection({ g, i })}
                >
                  {symptomNames[g.repairType][i]} <ChevronRight size={13} />
                </button>
              )),
            )}
          </div>
        </article>
        <article className="workflow-card diagnosis-result" aria-live="polite">
          {selection ? (
            <Diagnosis selection={selection} open={open} />
          ) : (
            <>
              <div className="workflow-label">
                <Activity size={17} /> DIAGNOSTIC READOUT
              </div>
              <h3>Awaiting symptom</h3>
              <p>
                Choose a symptom to see the first check, repair difficulty, and
                estimated costs for your model.
              </p>
            </>
          )}
        </article>
      </div>
    </section>
  );
}

function Diagnosis({ selection: { g, i }, open }) {
  const d = g.diagnostics[i],
    diy = Math.round((g.cost.diy[0] + g.cost.diy[1]) / 2),
    shop = Math.round((g.cost.retailShop[0] + g.cost.retailShop[1]) / 2),
    score = { Easy: 1, Moderate: 3, Advanced: 5 }[g.difficulty];
  return (
    <>
      <div className="workflow-label">
        {shortModel(g)} / {g.difficulty} · {score}/5
      </div>
      <h3>{g.repairType} check</h3>
      <p>
        <strong>Try first.</strong> {d.check}
      </p>
      <p>{d.interpretation}</p>
      <b className="recommend">
        {g.difficulty === "Advanced"
          ? "Shop recommended for first-time repairs"
          : g.difficulty === "Easy"
            ? "DIY friendly"
            : "DIY with precision tools"}
      </b>
      <div className="costs">
        {[
          ["DIY", diy],
          ["Repair shop", shop],
          ["Savings", shop - diy],
        ].map(([label, v]) => (
          <div key={label}>
            <small>{label}</small>
            <b>
              $<Counter value={v} />
            </b>
          </div>
        ))}
      </div>
      <small className="estimate">
        USD planning estimates · midpoint of each range
      </small>
      <button className="textlink" onClick={() => open(g)}>
        Open visual guide <ArrowRight size={15} />
      </button>
    </>
  );
}
export function Workbench({ bench, open, close, browse }) {
  const [tab, setTab] = useState("All"),
    items = guides.filter((g) => {
      const e = bench[g.id];
      if (!e) return false;
      const complete = e.done.length === g.steps.length;
      return tab === "Completed" ? complete : tab === "Saved" ? e.saved : true;
    });
  return (
    <Panel title="My Workbench" variant="drawer" close={close}>
      <h2>
        My Workbench<span>.</span>
      </h2>
      <p>Your saved guides and repair progress on this browser.</p>
      <div className="tabs">
        {["All", "Saved", "Completed"].map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="bench-list">
        {items.map((g) => (
          <button key={g.id} onClick={() => open(g)}>
            <div>
              <small>{shortModel(g)}</small>
              <b>{guideName(g)}</b>
              <span>
                {bench[g.id].done.length} of {g.steps.length} steps complete
              </span>
            </div>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
      {!items.length && (
        <div className="empty">
          <Bookmark size={26} />
          <p>
            {tab === "Completed"
              ? "Completed repairs will appear here."
              : tab === "Saved"
                ? "Bookmark a guide to save it here."
                : "Open a visual guide to start your first repair."}
          </p>
          <Magnet onClick={browse}>
            Browse guides <ArrowRight size={14} />
          </Magnet>
        </div>
      )}
      <a className="archive-link" href="/?view=catalog&panel=saved">
        Saved guides from the original catalog <ArrowUpRight size={14} />
      </a>
    </Panel>
  );
}
