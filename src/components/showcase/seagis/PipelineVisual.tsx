"use client";

import Image from "next/image";
import type { ShowcaseImage } from "@/types";
import { Phone } from "../Phone";
import { CONTRACT, sample } from "./sampleData";

const W = 1000;
const H = 460;
const plot = { left: 24, right: 930, top: 64, bottom: 412 };
const tMin = 26;
const tMax = 34;

const x = (hour: number) => plot.left + (hour / 24) * (plot.right - plot.left);
const y = (temp: number) => {
  const t = Math.min(tMax + 0.25, Math.max(tMin - 0.25, temp));
  return plot.bottom - ((t - tMin) / (tMax - tMin)) * (plot.bottom - plot.top);
};

const nodeColor: Record<string, string> = {
  A: "#7cd3f2",
  B: "#4fb3de",
  C: "#9be7d8",
  D: "#c3b8ff",
  E: "#ffd28a",
};

const { readings, hours, stats } = sample;
const meanOf = new Map(hours.map((h) => [h.hour, h.mean]));

function linePath(points: [number, number][]) {
  return points.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
}

const hourlyPath = linePath(
  hours.filter((h) => h.mean !== null).map((h) => [x(h.hour + 0.5), y(h.mean as number)]),
);
const regionalPath = linePath(hours.map((h) => [x(h.hour + 0.5), y(h.regional)]));

const fmt = (n: number) => n.toFixed(1);

/**
 * Where each rejected reading's label goes: clipped ones at the top stack downward and alternate
 * sides so neighbours do not collide; the rest sit just below or above their mark.
 */
const rejectLabels = (() => {
  let top = 0;
  return readings
    .filter((r) => r.reject)
    .map((r) => {
      const py = y(r.temp);
      if (r.temp > tMax) {
        const placed = { r, dy: 22 + top * 24, anchor: top % 2 ? ("end" as const) : ("start" as const) };
        top++;
        return placed;
      }
      return { r, dy: py > plot.bottom - 40 ? -12 : 22, anchor: "start" as const };
    });
})();

/**
 * The Seagis pipeline as one chart that changes state with the step:
 * 0 raw readings, 1 the data contract, 2 hourly alignment, 3 the same hours in the app.
 * `step` is -1 before the first step, which shows the raw readings quietly.
 */
export function PipelineVisual({ step, appScreen }: { step: number; appScreen?: ShowcaseImage }) {
  const contract = step >= 1;
  const hourly = step >= 2;
  const app = step >= 3;

  const metrics = hourly
    ? [
        { label: "Daily avg", value: `${fmt(stats.avg)}°` },
        { label: "High", value: `${fmt(stats.high)}°` },
        { label: "Low", value: `${fmt(stats.low)}°` },
        { label: `Hours > ${CONTRACT.safeLimit}°`, value: String(stats.hoursOver), warn: true },
      ]
    : contract
      ? [
          { label: "Kept", value: String(stats.kept) },
          { label: "Set aside", value: String(stats.rejected), warn: true },
        ]
      : [
          { label: "Readings", value: String(stats.total) },
          { label: "Sensors", value: "5 of 5" },
        ];

  return (
    <div className="pv" data-contract={contract || undefined} data-hourly={hourly || undefined} data-app={app || undefined}>
      <div className="pv-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sample water temperature readings for one plot over a day">
          {/* Grid and axis labels, like the app's chart. */}
          {[26, 28, 30, 32, 34].map((t) => (
            <g key={t} className="pv-grid">
              <line x1={plot.left} x2={plot.right} y1={y(t)} y2={y(t)} />
              <text x={plot.right + 12} y={y(t) + 5}>
                {t}°
              </text>
            </g>
          ))}
          {[0, 6, 12, 18].map((h) => (
            <text key={h} className="pv-hour" x={x(h)} y={H - 18}>
              {String(h).padStart(2, "0")}
            </text>
          ))}

          {/* Hours over the safe limit. */}
          <g className="pv-over">
            {hours.map((h) =>
              h.mean !== null && h.mean > CONTRACT.safeLimit ? (
                <rect key={h.hour} x={x(h.hour) + 1} width={x(1) - x(0) - 2} y={plot.top} height={plot.bottom - plot.top} />
              ) : null,
            )}
          </g>

          <g className="pv-limit">
            <line x1={plot.left} x2={plot.right} y1={y(CONTRACT.safeLimit)} y2={y(CONTRACT.safeLimit)} />
            <text x={plot.left + 8} y={y(CONTRACT.safeLimit) - 8}>
              {CONTRACT.safeLimit} °C safe limit
            </text>
          </g>

          {/* Every reading. In the hourly step, the ones that passed slide into their hour. */}
          <g className="pv-dots">
            {readings.map((r) => {
              const mean = meanOf.get(Math.floor(r.hour));
              const tx = hourly && !r.reject ? x(Math.floor(r.hour) + 0.5) : x(r.hour);
              const ty = hourly && !r.reject && mean != null ? y(mean) : y(r.temp);
              return (
                <circle
                  key={r.id}
                  r={r.reject ? 6 : 4}
                  className={r.reject ? "pv-dot is-bad" : "pv-dot"}
                  style={{
                    transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`,
                    fill: r.reject ? undefined : nodeColor[r.node ?? "A"],
                    transitionDelay: hourly ? `${(r.hour / 24) * 0.5}s` : "0s",
                  }}
                />
              );
            })}
          </g>

          {/* What the contract caught. */}
          <g className="pv-rejects">
            {rejectLabels.map(({ r, dy, anchor }) => (
              <g key={r.id} transform={`translate(${x(r.hour).toFixed(1)}, ${y(r.temp).toFixed(1)})`}>
                <line x1={-5} y1={-5} x2={5} y2={5} />
                <line x1={5} y1={-5} x2={-5} y2={5} />
                <text x={anchor === "end" ? -12 : 12} y={dy} textAnchor={anchor}>
                  {r.node ?? "?"} · {fmt(r.temp)}° · {r.reject}
                </text>
              </g>
            ))}
          </g>

          <path className="pv-regional" d={regionalPath} pathLength={1} />
          <path className="pv-line" d={hourlyPath} pathLength={1} />
          <g className="pv-points">
            {hours.map((h) =>
              h.mean !== null ? (
                <circle
                  key={h.hour}
                  cx={x(h.hour + 0.5)}
                  cy={y(h.mean)}
                  r={4.5}
                  className={h.mean > CONTRACT.safeLimit ? "is-over" : undefined}
                  style={{ transitionDelay: `${0.4 + (h.hour / 24) * 0.9}s` }}
                />
              ) : null,
            )}
          </g>
        </svg>

        <div className="pv-legend" aria-hidden="true">
          {hourly ? (
            <>
              <span className="pv-key is-line">Plot, hourly mean</span>
              <span className="pv-key is-regional">Regional data</span>
            </>
          ) : (
            ["A", "B", "C", "D", "E"].map((n) => (
              <span key={n} className="pv-key" style={{ "--key": nodeColor[n] } as React.CSSProperties}>
                Sensor {n}
              </span>
            ))
          )}
        </div>

        <dl className="pv-metrics" key={metrics.map((m) => m.label).join()}>
          {metrics.map((m) => (
            <div key={m.label} data-warn={m.warn || undefined}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="pv-contract" aria-hidden={!contract || hourly}>
          <p className="pv-contract-head">reading.contract</p>
          <ul>
            <li>
              <code>node_id</code> is one of A–E
            </li>
            <li>
              <code>ts</code> is unique per node
            </li>
            <li>
              <code>temp_c</code> between {CONTRACT.minTemp} and {CONTRACT.maxTemp}
            </li>
          </ul>
          <p className="pv-contract-foot">
            {stats.kept} pass · <span>{stats.rejected} set aside</span>
          </p>
        </div>

        {appScreen && (
          <div className="pv-app" aria-hidden={!app}>
            <Phone>
              <Image src={appScreen.src} alt={appScreen.alt} fill sizes="240px" style={{ objectFit: "cover" }} />
            </Phone>
          </div>
        )}
      </div>
    </div>
  );
}

/** The strip under the frame: one bar per hour, like a scrubber, with the playhead moving through the day. */
export function HourScrubber() {
  return (
    <div className="pv-scrub" aria-hidden="true">
      <div className="pv-scrub-bars">
        {hours.map((h) => (
          <span
            key={h.hour}
            data-over={h.mean !== null && h.mean > CONTRACT.safeLimit ? "" : undefined}
            style={{ "--h": h.mean === null ? 0.1 : (h.mean - 28.5) / 4.5 } as React.CSSProperties}
          />
        ))}
      </div>
      <span className="pv-scrub-head" />
    </div>
  );
}
