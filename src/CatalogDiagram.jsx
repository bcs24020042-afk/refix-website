import React, { useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";

// Catalog records describe a component family. The inset identifies the operation
// without presenting an estimated fastener position as a model-specific location.
export default function CatalogDiagram({ part, model, step, title }) {
  const [zoom, setZoom] = useState(false);
  const lowerScrews = model === "iPhone 16" && part === "screen" && step === 1;
  const kind = lowerScrews
    ? "screws"
    : step === 1
      ? "power"
      : step === 3
        ? "test"
        : part;
  const pins = {
    screws: [
      [73, 118],
      [107, 118],
    ],
    power: [[103, 57]],
    test: [[89, 70]],
    screen: [[112, 53]],
    battery: [[89, 76]],
    board: [[88, 46]],
    fan: [[91, 62]],
    camera: [[73, 39]],
    chassis: [[61, 92]],
    microphone: [[76, 107]],
    speaker: [[94, 96]],
    memory: [[90, 65]],
    drive: [[84, 80]],
    keyboard: [[91, 67]],
  };
  const points = pins[kind] ?? pins.board;
  const [px, py] = points[0];
  return (
    <figure className="catalog-diagram">
      <svg
        viewBox={zoom ? `${px - 53} ${py - 39} 106 78` : "0 0 180 140"}
        aria-label={title + " component detail"}
      >
        <rect
          x="57"
          y="20"
          width="67"
          height="99"
          rx="7"
          fill="#242b28"
          stroke="#bdd38b"
        />
        <rect
          x="63"
          y="28"
          width="55"
          height="82"
          rx="3"
          fill="#333d36"
          stroke="#707d70"
        />
        {kind === "screen" || kind === "test" ? (
          <path
            d="M68 97V36h45v61H68l44-59"
            fill="none"
            stroke="#c6f04a"
            strokeDasharray="3 2"
          />
        ) : (
          <>
            <rect
              x="68"
              y="34"
              width="44"
              height="21"
              fill="#4d664d"
              stroke="#a2b090"
            />
            <rect
              x="69"
              y="61"
              width="41"
              height="31"
              fill="#465044"
              stroke="#9eac97"
            />
            <rect x="77" y="96" width="32" height="6" fill="#202720" />
            <path
              d="M103 61v-8h-9v-9"
              fill="none"
              stroke="#d7a66c"
              strokeWidth="3"
            />
            <circle cx="73" cy="39" r="4" fill="#141718" stroke="#949d91" />
          </>
        )}
        {kind === "fan" && (
          <g>
            <circle cx="91" cy="62" r="17" fill="#212826" stroke="#c6f04a" />
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 30} 91 62)`}
                d="M92 59q2-12 12-8l-8 9Z"
                fill="#849589"
              />
            ))}
          </g>
        )}
        {kind === "memory" && (
          <rect
            x="70"
            y="61"
            width="42"
            height="10"
            fill="#486044"
            stroke="#c6f04a"
          />
        )}
        {points.map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="5" fill="#ff6b0025" stroke="#ff7a2f" />
            <circle cx={x} cy={y} r="1.8" fill="#ff7a2f" />
          </g>
        ))}
      </svg>
      <figcaption>
        {lowerScrews ? "Lower display screws" : part + " · component schematic"}{" "}
        <button
          aria-label="Zoom catalog diagram"
          aria-pressed={zoom}
          onClick={() => setZoom(!zoom)}
        >
          {zoom ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
        </button>
      </figcaption>
    </figure>
  );
}
