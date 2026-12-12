import React, { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Bookmark,
  Box,
  ChevronRight,
  Expand,
  Layers3,
  Menu,
  MousePointer2,
  SquareStack,
} from "lucide-react";
import { MotionConfig } from "framer-motion";
import "@fontsource-variable/big-shoulders-display";
import "@fontsource-variable/funnel-sans";
import "@fontsource/ibm-plex-mono/latin-500.css";
import Hardware from "./Hardware";
import { Brand, Footer, Magnet, Ticker, Toolbench } from "./Interactions";
import {
  Diagnostics,
  Library,
  Panel,
  RepairStudio,
  Workbench,
  fresh,
  guides,
  number,
  readBench,
} from "./Studio";
import "./style.css";

function Explorer({ large = false, split, setSplit, openPart, expand }) {
  const [scanPart, setScanPart] = useState("screen");
  const scanNames = {
    screen: "Display signal",
    battery: "Battery capacity",
    port: "USB-C connection",
    board: "Display connector",
    shell: "Cover clips",
  };
  return (
    <div className={"explorer " + (large ? "large" : "")}>
      <div className="explorer-head">
        <span>
          <Box size={14} /> DEVICE EXPLORER
        </span>
        <span className="live">
          <i /> LIVE VIEW
        </span>
      </div>
      <div className="model-field">
        <div className="corner tl" />
        <div className="corner tr" />
        <div className="corner bl" />
        <div className="corner br" />
        <span className="axis axis-top">Y +</span>
        <span className="axis axis-bottom">X +</span>
        <Hardware split={split} onOpen={openPart} onInspect={setScanPart} />
        <button className="scan-chip" onClick={() => openPart(scanPart)}>
          <Activity size={13} /> Inspect: {scanNames[scanPart]}{" "}
          <ArrowUpRight size={11} />
        </button>
      </div>
      <div className="explorer-foot">
        <div className="model-name">
          <span className="mono">MODEL / 01</span>
          <b>Fairphone 5</b>
        </div>
        <button
          className="split-toggle"
          onClick={() => setSplit(!split)}
          aria-pressed={split}
        >
          <Layers3 size={13} />
          {split ? "Exploded" : "Assembled"}
          <i />
        </button>
        {!large && (
          <button
            className="square expand"
            aria-label="Expand device explorer"
            onClick={expand}
          >
            <Expand size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
export default function App() {
  const [bench, setBench] = useState(readBench),
    [storageError, setStorageError] = useState(false),
    [panel, setPanel] = useState(""),
    [guide, setGuide] = useState(null),
    [split, setSplit] = useState(true),
    [scrolled, setScrolled] = useState(scrollY > 24);
  useEffect(() => {
    const fn = () => setScrolled(scrollY > 24);
    addEventListener("scroll", fn, { passive: true });
    const sync = (e) => {
      if (e.key === "refix-studio-v1") setBench(readBench());
    };
    addEventListener("storage", sync);
    return () => {
      removeEventListener("scroll", fn);
      removeEventListener("storage", sync);
    };
  }, []);
  function update(g, changes) {
    const record = { ...bench, ...readBench() },
      entry = { ...fresh(), ...record[g.id] };
    const next = { ...record, [g.id]: { ...entry, ...changes } };
    setBench(next);
    try {
      localStorage.setItem("refix-studio-v1", JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  function open(g, at) {
    update(g, at === undefined ? {} : { step: at });
    setGuide(g);
    setPanel("guide");
  }
  function openPart(part) {
    const g = guides.find(
      (g) =>
        g.device === "Smartphone" &&
        g.repairType ===
          {
            screen: "Screen",
            board: "Screen",
            battery: "Battery",
            port: "Charging Port",
            shell: "Battery",
          }[part],
    );
    open(g, { shell: 0, battery: 1, board: 3, port: 3, screen: 2 }[part]);
  }
  function go(id) {
    setPanel("");
    requestAnimationFrame(() =>
      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        }),
    );
  }
  const count = Object.values(bench).filter((e) => e.saved).length;
  return (
    <MotionConfig reducedMotion="user">
      <a href="#library" className="skip">
        Skip to guide library
      </a>
      <div id="top" />
      <header className={scrolled ? "site-header floating" : "site-header"}>
        <div className="nav-inner">
          <a href="#top" aria-label="ReFix home">
            <Brand />
          </a>
          <nav aria-label="Primary">
            <button onClick={() => go("library")}>Guide library</button>
            <button onClick={() => go("diagnostics")}>Diagnostics</button>
            <button onClick={() => go("tools")}>Tool bench</button>
          </nav>
          <div className="nav-end">
            <button className="workbench-btn" onClick={() => setPanel("bench")}>
              <Bookmark size={15} />
              <span>My Workbench</span>
              <b>{number(count)}</b>
            </button>
            <button
              className="menu-btn"
              aria-label="Open navigation menu"
              onClick={() => setPanel("menu")}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-in wrap">
            <div className="hero-copy">
              <div className="kicker hero-kicker">
                <span /> INTERACTIVE REPAIR STUDIO
              </div>
              <h1>
                KNOW YOUR
                <br />
                DEVICE,
                <br />
                <em>OWN THE FIX.</em>
              </h1>
              <p>
                Explore your device layer by layer. Diagnose a fault and follow
                a visual guide to bring it back to life.
              </p>
              <div className="hero-actions">
                <Magnet onClick={() => go("library")}>
                  Explore guides <ArrowUpRight size={18} />
                </Magnet>
                <Magnet className="ghost" onClick={() => go("diagnostics")}>
                  <Activity size={17} /> Run diagnostics
                </Magnet>
              </div>
              <div className="hero-spec">
                <span>
                  <SquareStack size={13} /> 04 device types
                </span>
                <i />
                <span>
                  <Layers3 size={13} /> 34 illustrated steps
                </span>
              </div>
            </div>
            <div className="hero-figure">
              <Explorer
                split={split}
                setSplit={setSplit}
                openPart={openPart}
                expand={() => setPanel("explorer")}
              />
              <div className="figure-caption">
                <span>
                  <MousePointer2 size={12} /> Select a component to open its
                  guide
                </span>
                <span>FIG. 01 / 3D</span>
              </div>
            </div>
          </div>
        </section>
        <Ticker />
        <Library
          open={open}
          bench={bench}
          save={(g) => update(g, { saved: !bench[g.id]?.saved })}
        />
        <Diagnostics open={open} />
        <Toolbench />
        <Ticker reverse />
      </main>
      <Footer />
      {panel === "guide" && guide && (
        <RepairStudio
          guide={guide}
          entry={bench[guide.id] ?? fresh()}
          update={(p) => update(guide, p)}
          close={() => setPanel("")}
        />
      )}
      {panel === "bench" && (
        <Workbench
          bench={bench}
          open={open}
          close={() => setPanel("")}
          browse={() => go("library")}
        />
      )}
      {panel === "explorer" && (
        <Panel
          title="Exploded device"
          variant="studio"
          close={() => setPanel("")}
        >
          <Explorer
            large
            split={split}
            setSplit={setSplit}
            openPart={openPart}
          />
        </Panel>
      )}
      {panel === "menu" && (
        <Panel
          title="Navigation"
          variant="menu-panel"
          close={() => setPanel("")}
        >
          <div className="menu-list">
            {[
              ["Guide library", "library"],
              ["Diagnostics", "diagnostics"],
              ["Tool bench", "tools"],
            ].map(([name, id]) => (
              <button key={id} onClick={() => go(id)}>
                {name}
                <ArrowUpRight />
              </button>
            ))}
            <button onClick={() => setPanel("bench")}>
              My Workbench
              <ChevronRight />
            </button>
          </div>
        </Panel>
      )}
      {storageError && (
        <div className="storage-msg" role="status">
          Browser storage is unavailable. Progress is kept for this visit.
        </div>
      )}
    </MotionConfig>
  );
}
