import React, { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const copper = "#da9d52";
const rows = (count, render) =>
  Array.from({ length: count }, (_, index) => (
    <React.Fragment key={index}>{render(index)}</React.Fragment>
  ));

function Screw({ x, y, r = 2.4 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#273032" stroke="#b3b8ac" />
      <path d="M-1.5 0h3m-1.5-1.5v3" stroke="#d4d7cc" strokeWidth=".6" />
    </g>
  );
}
const Terrain = React.memo(function Terrain() {
  // Concentric contours of two intersecting ridges, clipped to the glass.
  return (
    <>
      {rows(85, (i) => {
        const radius = 4 + i * 2.8;
        const points = Array.from({ length: 145 }, (_, j) => {
          const a = (j * Math.PI) / 72;
          const wave =
            1 +
            0.16 * Math.cos(a * 3 + 0.3) +
            0.075 * Math.sin(a * 5 + radius * 0.013) +
            0.055 * Math.sin(a * 8 - 0.4);
          return [
            68 + Math.cos(a) * radius * wave,
            114 +
              Math.sin(a) * radius * wave * 1.34 +
              Math.cos(a * 2) * radius * 0.24,
          ].join(",");
        });
        return (
          <polygon
            points={points.join(" ")}
            fill="none"
            stroke={i % 5 === 0 ? "#e3ffb6" : "#a0d471"}
            strokeWidth={i % 5 === 0 ? 1.55 : 1}
            opacity={0.4 + (0.55 * (1 + Math.sin(i * 0.18))) / 2}
          />
        );
      })}
    </>
  );
});
function Chip({ x, y, w, h, label }) {
  return (
    <g transform={`translate(${x},${y})`}>
      {rows(Math.floor(w / 4), (i) => (
        <path
          d={`M${i * 4 + 2} -3v4m0 ${h - 1}v4`}
          stroke="#c5b492"
          strokeWidth="1.5"
        />
      ))}
      <rect width={w} height={h} rx="2" fill="#141b1d" stroke="#a4b1a5" />
      <rect x="2" y="2" width={w - 4} height={h - 4} rx="1" fill="#283031" />
      <text
        x={w / 2}
        y={h / 2 + 1.5}
        textAnchor="middle"
        fontSize="4"
        fontFamily="monospace"
        fill="#bec8b8"
      >
        {label}
      </text>
    </g>
  );
}

export function Part({ type, prefix }) {
  const paint = (n) => `url(#${prefix}-${n})`;
  if (type === "screen")
    return (
      <>
        <rect
          y="5"
          width="145"
          height="246"
          rx="13"
          fill={paint("metal")}
          stroke="#bfc2bd"
        />
        <rect
          width="145"
          height="246"
          rx="13"
          fill="#121719"
          stroke="#eff1e7"
          strokeWidth="1.2"
        />
        <rect
          x="4"
          y="4"
          width="137"
          height="238"
          rx="11"
          fill="#192721"
          stroke="#758774"
        />
        <g clipPath={paint("glass")}>
          <Terrain />
        </g>
        <circle cx="72" cy="12" r="3" stroke="#7b8579" fill="#141915" />
      </>
    );
  if (type === "battery")
    return (
      <>
        <path d="M102 19V3h25v9h-13v15" fill={copper} stroke="#514636" />
        <rect
          x="7"
          y="17"
          width="132"
          height="216"
          rx="6"
          fill="#292e30"
          stroke="#c5c5ba"
          strokeWidth="2"
        />
        <rect
          x="11"
          y="20"
          width="124"
          height="207"
          rx="4"
          fill={paint("cell")}
          stroke="#7c817c"
        />
        <g fill="#bec4ba" fontFamily="monospace">
          <text x="24" y="65" fontSize="12" fontWeight="bold">
            Li-ion 00
          </text>
          <text x="24" y="78" fontSize="6">
            RECHARGEABLE CELL
          </text>
          {rows(9, (i) => (
            <rect x="24" y={91 + i * 3.2} width={58 - (i % 4) * 6} height="1" />
          ))}
          <text x="24" y="166" fontSize="13">
            + −
          </text>
          <text x="24" y="191" fontSize="6">
            FP5 / 4200 mAh
          </text>
          {rows(28, (i) => (
            <rect
              x={25 + i * 2.4}
              y="200"
              width={i % 4 === 0 ? 1.8 : 0.7}
              height="9"
            />
          ))}
        </g>
      </>
    );
  if (type === "board")
    return (
      <>
        <path
          d="M5 5h132v92h-14v54H96v63H75v-86H17V99H5Z"
          fill="#263c32"
          stroke="#b7bf96"
          strokeWidth="2"
        />
        {rows(27, (i) => (
          <path
            d={`M9 ${10 + i * 3}h${9 + (i % 5) * 3}l11 7h${24 + (i % 4) * 6}l9 -6h39`}
            fill="none"
            stroke={i % 4 === 0 ? "#ccb87c" : "#7a9d70"}
            strokeWidth=".8"
          />
        ))}
        <Chip x={16} y={18} w={48} h={32} label="CORE" />
        <Chip x={76} y={18} w={45} h={43} label="RF-05" />
        <Chip x={26} y={68} w={54} h={37} label="LPDDR" />
        {rows(24, (i) => (
          <rect
            x={88 + (i % 5) * 6}
            y={74 + Math.floor(i / 5) * 6}
            width="3"
            height="4"
            fill={i % 3 ? "#aaa992" : copper}
          />
        ))}
        {rows(10, (i) => (
          <rect x="81" y={138 + i * 6} width="10" height="3" fill="#c4bb96" />
        ))}
        <Screw x={9} y={10} />
        <Screw x={130} y={90} />
      </>
    );
  if (type === "port")
    return (
      <>
        <path
          d="M8 177h54v-19h30v24h44v39h-29v9H10Z"
          fill="#324438"
          stroke="#c1b689"
        />
        <Chip x={18} y={185} w={27} h={18} label="I/O" />
        <rect
          x="56"
          y="206"
          width="40"
          height="27"
          rx="5"
          fill={paint("metal")}
          stroke="#c2c9bf"
        />
        <rect x="59" y="225" width="34" height="7" rx="3" fill="#101618" />
        {rows(12, (i) => (
          <rect x={62 + i * 2.4} y="199" width="1.2" height="8" fill={copper} />
        ))}
        <Screw x={14} y={214} />
        <Screw x={128} y={209} />
      </>
    );
  if (type === "fan")
    return (
      <>
        <rect
          x="4"
          y="55"
          width="137"
          height="139"
          rx="13"
          fill={paint("metal")}
          stroke="#aab2a6"
        />
        <circle cx="74" cy="124" r="54" fill="#181c1e" />
        {rows(31, (i) => (
          <path
            transform={`rotate(${(i * 360) / 31} 74 124)`}
            d="M80 114q13 -35 39 -16l-29 20Z"
            fill="#768079"
            stroke="#bec4b7"
            strokeWidth=".6"
          />
        ))}
        <circle cx="74" cy="124" r="15" fill="#444c47" stroke="#aabcaa" />
        {[
          [14, 68],
          [129, 70],
          [14, 181],
          [128, 181],
        ].map(([x, y]) => (
          <Screw key={x + "-" + y} x={x} y={y} />
        ))}
      </>
    );
  return (
    <>
      <rect
        width="145"
        y="5"
        height="246"
        rx="14"
        fill={paint("metal")}
        stroke="#bdc2bb"
      />
      <rect width="145" height="246" rx="14" fill="#444c48" stroke="#cdd0c6" />
      <rect
        x="6"
        y="6"
        width="133"
        height="233"
        rx="11"
        fill="#202725"
        stroke="#818980"
      />
      <rect
        x="17"
        y="75"
        width="110"
        height="132"
        rx="5"
        fill="#363e39"
        stroke="#858e82"
      />
      {rows(3, (i) => (
        <g>
          <rect
            x={17 + (i % 2) * 23}
            y={17 + Math.floor(i / 2) * 22}
            width="21"
            height="21"
            rx="6"
            fill="#626d65"
          />
          <circle
            cx={27 + (i % 2) * 23}
            cy={28 + Math.floor(i / 2) * 22}
            r="8"
            fill="#151b1d"
            stroke="#979f94"
          />
        </g>
      ))}
      {[
        [10, 68],
        [135, 68],
        [11, 226],
        [132, 227],
      ].map(([x, y]) => (
        <Screw key={x + "-" + y} x={x} y={y} />
      ))}
    </>
  );
}
function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={id + "-metal"}>
        <stop stopColor="#a7b1a7" />
        <stop offset=".17" stopColor="#44494c" />
        <stop offset=".58" stopColor="#c2c8bf" />
        <stop offset="1" stopColor="#545b56" />
      </linearGradient>
      <linearGradient id={id + "-cell"} x2="1" y2="1">
        <stop stopColor="#646963" />
        <stop offset=".45" stopColor="#313735" />
        <stop offset="1" stopColor="#1b2020" />
      </linearGradient>
      <clipPath id={id + "-glass"}>
        <rect x="6" y="6" width="133" height="234" rx="10" />
      </clipPath>
    </defs>
  );
}
export function PartPreview({ type }) {
  const id = useId();
  const transforms = {
    fan: "translate(136 -38) matrix(.68 .28 -.61 .44 0 0)",
    port: "translate(203 -78) matrix(1.14 .46 -1 .73 0 0)",
    screen: "translate(146 -6) matrix(.63 .23 -.5 .34 0 0)",
    battery: "translate(140 -7) matrix(.67 .23 -.48 .36 0 0)",
  };
  return (
    <svg className="preview-art" viewBox="0 0 250 130" aria-hidden="true">
      <Defs id={id} />
      <g transform={transforms[type]}>
        <Part type={type} prefix={id} />
      </g>
    </svg>
  );
}

export default function Hardware({ split, onOpen, onInspect }) {
  const id = useId(),
    reduced = useReducedMotion(),
    [tilt, setTilt] = useState([0, 0]),
    [hover, setHover] = useState("");
  const parts = ["shell", "port", "board", "battery", "screen"];
  const labels = {
    screen: "OLED DISPLAY",
    battery: "LI-ION CELL",
    port: "USB-C PORT",
    board: "DISPLAY CONNECTOR",
    shell: "REAR COVER",
  };
  const offsets = { shell: 178, port: 140, board: 98, battery: 51, screen: 0 };
  function activate(type) {
    onOpen(type);
  }
  return (
    <svg
      className="hardware"
      viewBox="0 0 580 410"
      aria-label="Interactive exploded Fairphone 5 assembly"
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        setTilt([
          (e.clientX - r.left) / r.width - 0.5,
          (e.clientY - r.top) / r.height - 0.5,
        ]);
      }}
      onPointerLeave={() => {
        setTilt([0, 0]);
        setHover("");
      }}
    >
      <Defs id={id} />
      <g
        style={{
          transform: `perspective(900px) rotateY(${tilt[0] * 9}deg) rotateX(${-tilt[1] * 7}deg)`,
          transformOrigin: "center",
          transition: "transform .15s",
        }}
      >
        <g opacity=".4" stroke="#96a396" strokeDasharray="3 5">
          {[
            [99, 130],
            [306, 31],
            [456, 86],
            [248, 184],
          ].map(([x, y]) => (
            <path key={x} d={`M${x} ${y}v195`} />
          ))}
        </g>
        {parts.map((p, i) => (
          <motion.g
            key={p}
            initial={false}
            animate={{ y: split ? offsets[p] : 100 + (4 - i) * 3 }}
            transition={{ type: "spring", stiffness: 125, damping: 23 }}
          >
            <g
              transform="matrix(1.04 .4 -.86 .44 309 25)"
              role="button"
              tabIndex="0"
              aria-label={"Inspect " + labels[p]}
              onClick={() => activate(p)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  activate(p);
                }
              }}
              onFocus={() => {
                setHover(p);
                onInspect?.(p);
              }}
              onBlur={() => setHover("")}
              onPointerEnter={() => {
                setHover(p);
                onInspect?.(p);
              }}
              onPointerLeave={() => setHover("")}
              style={{
                cursor: "pointer",
                filter: hover === p ? "drop-shadow(0 0 4px #c6f04a)" : "",
              }}
            >
              <Part type={p} prefix={id} />
            </g>
          </motion.g>
        ))}
        {split &&
          [
            ["screen", 396, 94, 470, 57],
            ["battery", 191, 168, 79, 184],
            ["port", 227, 295, 408, 316],
          ].map(([type, x, y, end, ey], i) => (
            <g
              key={type}
              role="button"
              tabIndex="0"
              aria-label={"Open " + labels[type] + " guide"}
              onClick={() => activate(type)}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  activate(type);
                }
              }}
              className="hardware-pin"
            >
              <path
                d={`M${x} ${y}L${end + (end > x ? -14 : 14)} ${ey}H${end}`}
                fill="none"
                stroke="#ff7a2f"
              />
              <circle cx={x} cy={y} r="6" fill="#ff6b0028" stroke="#ff7a2f" />
              <circle cx={x} cy={y} r="2.2" fill="#ff7a2f" />
              <rect
                x={end - 32}
                y={ey - 22}
                width={i === 0 ? 87 : 78}
                height="20"
                rx="2"
                fill="#201b16"
                stroke="#785237"
              />
              <text
                x={end - 25}
                y={ey - 9}
                fill="#ffac72"
                fontSize="9"
                fontFamily="monospace"
              >
                {labels[type]}
              </text>
            </g>
          ))}
      </g>
    </svg>
  );
}
