import React, { useId, useState } from "react";
import { Crosshair, Layers3, ZoomIn, ZoomOut } from "lucide-react";

const operations = {
  "Open the rear cover": ["Cover release notch", "pry"],
  "Isolate the battery": ["Battery finger recess", "lift"],
  "Free the display frame": ["Display frame fasteners", "screws"],
  "Exchange the display cable": ["Display press connector", "plug"],
  "Secure the panel": ["Display seating edge", "fit"],
  "Check pixels and touch": ["Touch test path", "test"],
  "Lift out the lower speaker": ["Speaker housing fasteners", "screws"],
  "Release the USB-C module": ["USB-C flex plug", "plug"],
  "Seat and secure the replacement": ["USB-C socket seat", "fit"],
  "Test power, data and sound": ["USB-C test connection", "test"],
  "Inspect the empty bay": ["Battery contact block", "contacts"],
  "Fit the replacement": ["Replacement battery", "fit"],
  "Check charge and runtime": ["Battery charge test", "test"],
  "Release the input cover": ["Captive base fasteners", "screws"],
  "Isolate the board": ["Battery plug housing", "plug"],
  "Remove the cooling module": ["Fan mounting points", "screws"],
  "Prepare the contact area": ["Processor contact face", "contacts"],
  "Install the matched module": ["Cold plate fasteners", "screws"],
  "Verify cooling under load": ["Blower exhaust", "test"],
  "Remove external power and case": ["Protective case edge", "pry"],
  "Unclip the battery cover": ["Cover groove", "pry"],
  "Inspect the bay and pack": ["Removable pack recess", "lift"],
  "Install and close": ["Battery contact alignment", "fit"],
  "Check docked and portable use": ["Battery power test", "test"],
  "Remove the rear shell": ["Rear shell fasteners", "screws"],
  "Expose and isolate the board": ["Shield plate and battery plug", "plug"],
  "Clear the fan housing": ["Game-card board connector", "plug"],
  "Exchange the blower": ["Blower mounting points", "screws"],
  "Restore thermal contact": ["Heat pipe contact face", "contacts"],
  "Close and test disturbed parts": ["Rear shell fit", "test"],
};
const fasteners = {
  "Free the display frame": [
    [8, 11],
    [92, 11],
    [8, 33],
    [92, 33],
    [8, 59],
    [92, 59],
    [8, 87],
    [92, 87],
  ],
  "Lift out the lower speaker": [
    [10, 78],
    [91, 78],
    [15, 90],
    [82, 92],
    [34, 86],
  ],
  "Release the input cover": [
    [7, 8],
    [94, 8],
    [50, 50],
    [7, 90],
    [94, 90],
  ],
  "Remove the cooling module": [
    [65, 16],
    [86, 32],
    [37, 25],
    [48, 17],
    [50, 33],
  ],
  "Install the matched module": [
    [37, 25],
    [48, 17],
    [50, 33],
  ],
  "Remove the rear shell": [
    [8, 10],
    [92, 10],
    [8, 90],
    [92, 90],
  ],
  "Exchange the blower": [
    [48, 20],
    [66, 21],
    [57, 41],
  ],
};
function InspectDetail({ mode }) {
  const c = "#ff934b",
    base = "#38423c",
    silver = "#a6afa5";
  if (mode === "screws")
    return (
      <g>
        <path d="M12 51h77v10H12z" fill={base} stroke={silver} />
        <path d="M46 28h9v22l-4 5-5-5Z" fill={silver} />
        {[33, 38, 43, 48].map((y) => (
          <path key={y} d={`M44 ${y}l13 -4`} stroke="#101415" strokeWidth="2" />
        ))}
        <ellipse cx="50.5" cy="28" rx="12" ry="6" fill="#626c64" stroke={c} />
        <path d="M46 28h9m-4-3v6" stroke={c} />
      </g>
    );
  if (mode === "plug")
    return (
      <g>
        <path d="M8 51h86v10H8Z" fill={base} stroke={silver} />
        <rect x="32" y="43" width="45" height="8" fill="#222" />
        <path d="M12 20h37v8h27v11H40V29H12Z" fill="#b78048" stroke={c} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${45 + i * 5} 39v5`}
            stroke="#dabb79"
            strokeWidth="2"
          />
        ))}
      </g>
    );
  if (mode === "pry" || mode === "lift")
    return (
      <g>
        <path d="M10 49h79v10H10Z" fill={base} stroke={silver} />
        <path d="M12 48L76 21l4 6-64 23Z" fill="#747f73" stroke={c} />
        <path d="M90 46l-28-6 28-6Z" fill="#c6f04a" />
      </g>
    );
  if (mode === "test")
    return (
      <g>
        <rect
          x="17"
          y="15"
          width="65"
          height="49"
          rx="4"
          fill={base}
          stroke={silver}
        />
        <path
          d="M24 42h12l8-13 9 24 8-15h15"
          stroke={c}
          fill="none"
          strokeWidth="2"
        />
      </g>
    );
  return (
    <g>
      <rect
        x="12"
        y="41"
        width="76"
        height="19"
        rx="3"
        fill={base}
        stroke={silver}
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={26 + i * 9}
          y="37"
          width="4"
          height="9"
          fill="#deb87e"
        />
      ))}
      <path d="M20 22h61v10H20Z" fill="#5e6b60" stroke={c} />
      <path d="M45 8l5 6 5-6" fill="none" stroke={c} />
    </g>
  );
}
function Fan({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#171d20" stroke="#97a49a" />
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 22.5})`}
          d={`M2 -2q1 ${-r * 0.7} ${r * 0.78} ${-r * 0.5}l${-r * 0.42} ${r * 0.43}Z`}
          fill="#869289"
        />
      ))}
      <circle r={r * 0.19} fill="#414942" />
    </g>
  );
}
export const layerNames = ["Outer shell", "Battery", "Motherboard"];
export function initialLayer(step) {
  return step.callout.view === "interior"
    ? step.targetId === "battery"
      ? 1
      : 2
    : 0;
}

export default function Diagram({ guide, step, index }) {
  const [layer, setLayer] = useState(initialLayer(step)),
    [zoom, setZoom] = useState(false),
    [detail, setDetail] = useState(true);
  const id = useId(),
    wide = ["Laptop", "Handheld Console"].includes(guide.device),
    tablet = guide.device === "Tablet";
  const w = wide ? 237 : tablet ? 151 : 111,
    h = wide ? 143 : 202,
    x = wide ? 23 : tablet ? 61 : 81,
    y = (246 - h) / 2;
  const [label, mode] = operations[step.title] ?? [step.targetId, "fit"];
  const source = step.callout,
    px = x + (w * source.x) / 100,
    py = y + (h * source.y) / 100;
  const active = layer === initialLayer(step),
    front = source.view === "front",
    screws = fasteners[step.title] ?? [];
  const action = () => setDetail((v) => !v);
  return (
    <div className="diagram">
      <div className="diagram-bar">
        <span>
          <Crosshair size={14} /> {step.callout.view} view
        </span>
        <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut size={15} /> : <ZoomIn size={15} />}{" "}
          {zoom ? "2×" : "1×"}
        </button>
      </div>
      <svg
        viewBox="0 0 410 246"
        aria-label={guide.model + " schematic, " + label}
      >
        <defs>
          <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
            <path
              d="M0 4h4l3-3"
              fill="none"
              stroke="#708769"
              strokeWidth=".55"
            />
          </pattern>
        </defs>
        <svg
          x="3"
          width="268"
          height="246"
          viewBox={
            zoom
              ? `${Math.max(0, Math.min(140, px - 68))} ${Math.max(0, Math.min(123, py - 61))} 137 123`
              : "0 0 280 246"
          }
        >
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx="9"
            fill="#2b3231"
            stroke="#aeb6ab"
            strokeWidth="1.4"
          />
          <svg
            x={x}
            y={y}
            width={w}
            height={h}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {layer === 0 ? (
              <>
                <rect
                  x="4"
                  y="3"
                  width="92"
                  height="94"
                  rx="4"
                  stroke="#c6f04a"
                  fill={front ? "#192728" : "#363e3b"}
                  strokeWidth=".55"
                />
                {front ? (
                  <>
                    <path
                      d="M12 78q17-9 26-35t24 4 26-20"
                      fill="none"
                      stroke="#95b579"
                      strokeWidth="1"
                    />
                    <rect
                      x="40"
                      y="4"
                      width="20"
                      height="2"
                      rx="1"
                      fill="#0a0d0d"
                    />
                  </>
                ) : wide ? (
                  <>
                    {Array.from({ length: 13 }, (_, i) => (
                      <path
                        key={i}
                        d={`M${23 + i * 4} 15v8`}
                        stroke="#171c1b"
                        strokeWidth="1.6"
                      />
                    ))}
                    <path d="M11 77h78" stroke="#7a837d" strokeWidth=".6" />
                  </>
                ) : (
                  <>
                    <rect
                      x="8"
                      y="7"
                      width="24"
                      height="17"
                      rx="3"
                      fill="#171e1e"
                      stroke="#737d72"
                    />
                    <circle cx="15" cy="13" r="4" fill="#495754" />
                    <circle cx="25" cy="17" r="4" fill="#56615a" />
                  </>
                )}
              </>
            ) : (
              <>
                <rect
                  x="5"
                  y="5"
                  width="90"
                  height={wide ? 45 : 34}
                  fill="#344c3c"
                  stroke={layer === 2 ? "#c6f04a" : "#819382"}
                  strokeWidth=".7"
                />
                <rect
                  x="5"
                  y="5"
                  width="90"
                  height={wide ? 45 : 34}
                  fill={`url(#${id})`}
                />
                {[
                  [10, 10, 20, 12],
                  [37, 15, 19, 15],
                  [70, 10, 14, 9],
                  [15, 27, 12, 8],
                ].map(([a, b, c, d]) => (
                  <rect
                    key={a}
                    x={a}
                    y={b}
                    width={c}
                    height={d}
                    fill="#2b302f"
                    stroke="#acb5a4"
                    strokeWidth=".55"
                  />
                ))}
                {wide && (
                  <>
                    <Fan
                      x={guide.device === "Laptop" ? 76 : 57}
                      y={guide.device === "Laptop" ? 24 : 29}
                      r={13}
                    />
                    <path
                      d="M40 24q10 18 22 4l6-4"
                      fill="none"
                      stroke="#b08a58"
                      strokeWidth="4"
                    />
                  </>
                )}
                <rect
                  x="10"
                  y={wide ? 55 : 42}
                  width="80"
                  height={wide ? 37 : 32}
                  rx="2"
                  fill={layer === 1 ? "#424c3e" : "#343a36"}
                  stroke={layer === 1 ? "#c6f04a" : "#849184"}
                  strokeWidth=".8"
                />
                <text
                  x="18"
                  y="62"
                  fill="#c5cabc"
                  fontSize="4"
                  fontFamily="monospace"
                >
                  Li-ion +
                </text>
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect
                    key={i}
                    x={18 + i * 2}
                    y="65"
                    width="1"
                    height="5"
                    fill="#929c8d"
                  />
                ))}
                {!wide && (
                  <>
                    <rect
                      x="9"
                      y="79"
                      width="82"
                      height="12"
                      rx="2"
                      fill="#49534d"
                      stroke="#919f8c"
                      strokeWidth=".6"
                    />
                    <rect
                      x="41"
                      y="91"
                      width="18"
                      height="6"
                      fill="#b5beb4"
                      stroke="#505c50"
                    />
                    <path
                      d="M45 91V80h9v-5"
                      stroke="#c39b67"
                      fill="none"
                      strokeWidth="2"
                    />
                  </>
                )}
              </>
            )}
            {guide.device === "Handheld Console" && (
              <g stroke="#899487" fill="#444d46" strokeWidth=".5">
                <rect x="1" y="4" width="3" height="92" rx="1" />
                <rect x="96" y="4" width="3" height="92" rx="1" />
                {layer === 0 && <path d="M76 68h13v25H76Z" />}
              </g>
            )}
            {active && step.targetId === "shield" && (
              <path
                d="M9 11h77v8h6v62H56v8H13Z"
                fill="#808a7e"
                stroke="#c6f04a"
                strokeWidth="1"
                opacity=".87"
              />
            )}
            {active && step.targetId === "card-reader" && (
              <g>
                <rect
                  x="65"
                  y="13"
                  width="21"
                  height="22"
                  rx="2"
                  fill="#3d6045"
                  stroke="#c6f04a"
                />
                <rect x="68" y="16" width="14" height="11" fill="#acb8a7" />
              </g>
            )}
            {active && step.targetId === "speaker" && (
              <g fill="#343c38" stroke="#c6f04a" strokeWidth=".8">
                <rect x="8" y="77" width="84" height="16" rx="3" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <path key={i} d={`M${25 + i * 6} 81v8`} stroke="#8e988a" />
                ))}
              </g>
            )}
            {active && step.targetId === "heatsink" && (
              <g>
                <rect
                  x={source.x - 7}
                  y={source.y - 5}
                  width="14"
                  height="10"
                  rx="1"
                  fill="#baab8c"
                  stroke="#c6f04a"
                />
                <path
                  d={`M${source.x + 5} ${source.y}q7 3 13-4l9-3`}
                  fill="none"
                  stroke="#ca9258"
                  strokeWidth="3"
                />
              </g>
            )}
            {active && mode === "plug" && (
              <g transform={`translate(${source.x - 7} ${source.y - 2})`}>
                <path
                  d="M-9 -8h8v6h11v4H-3v-6h-6Z"
                  fill="#b48348"
                  stroke="#d9ac78"
                  strokeWidth=".4"
                />
                <rect
                  width="14"
                  height="4"
                  fill="#282e29"
                  stroke="#c6f04a"
                  strokeWidth=".65"
                />
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    d={`M${2 + i * 2.6} 3v2`}
                    stroke="#ddc88a"
                    strokeWidth=".8"
                  />
                ))}
              </g>
            )}
            {active && mode === "contacts" && step.targetId === "battery" && (
              <g>
                <rect
                  x="12"
                  y="43"
                  width="76"
                  height="30"
                  fill="#202821"
                  stroke="#c6f04a"
                  strokeDasharray="2 1"
                  strokeWidth=".8"
                />
                {[0, 1, 2, 3].map((i) => (
                  <rect
                    key={i}
                    x={43 + i * 4}
                    y="47"
                    width="2"
                    height="5"
                    fill="#dfb666"
                  />
                ))}
              </g>
            )}
            {active && mode === "test" && front && (
              <path
                d="M13 84V16h74v67H13l73-67"
                stroke="#c6f04a"
                strokeDasharray="3 2"
                strokeWidth=".8"
                fill="none"
              />
            )}
          </svg>
          {active &&
            screws.map(([a, b], i) => (
              <g
                key={i}
                transform={`translate(${x + (a * w) / 100} ${y + (b * h) / 100})`}
              >
                <circle r="3.4" fill="#2c211a" stroke="#ff7a2f" />
                <path d="M-2 0h4m-2-2v4" stroke="#ffb480" strokeWidth=".8" />
              </g>
            ))}
          {active && (
            <g
              role="button"
              aria-label={"Inspect " + label}
              tabIndex="0"
              onClick={action}
              onKeyDown={(e) => {
                if ([" ", "Enter"].includes(e.key)) {
                  e.preventDefault();
                  action();
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <circle cx={px} cy={py} r="13" fill="transparent" />
              <circle
                className="pulse"
                cx={px}
                cy={py}
                r="8"
                fill="#ff6b001c"
                stroke="#ff7a2f"
              />
              <circle cx={px} cy={py} r="3.5" fill="#ff7a2f" />
            </g>
          )}
        </svg>
        <g transform="translate(279 69)">
          <text y="-10" fill="#a7b09d" fontSize="8" fontFamily="monospace">
            {active
              ? "DETAIL / " + String(index + 1).padStart(2, "0")
              : "LAYER INSPECTION"}
          </text>
          <rect
            width="104"
            height="80"
            rx="4"
            fill="#171d1c"
            stroke={active ? "#785436" : "#454b43"}
          />
          {active && detail ? (
            <InspectDetail mode={mode} />
          ) : (
            <text
              x="52"
              y="46"
              textAnchor="middle"
              fill="#ced9c0"
              fontFamily="monospace"
              fontSize="9"
            >
              {active ? "PIN HIDDEN" : layerNames[layer].toUpperCase()}
            </text>
          )}
        </g>
      </svg>
      <div className="diagram-caption">
        {active ? (
          <>
            <i className="pin-dot" />
            {label}
          </>
        ) : (
          <button onClick={() => setLayer(initialLayer(step))}>
            Return to active component ↗
          </button>
        )}
      </div>
      <div className="layer-switch">
        <Layers3 size={14} />
        {layerNames.map((name, i) => (
          <button
            key={name}
            aria-pressed={layer === i}
            onClick={() => setLayer(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
