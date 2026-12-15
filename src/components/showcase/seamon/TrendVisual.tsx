"use client";

import Image from "next/image";
import type { ShowcaseImage } from "@/types";
import { Browser } from "../Browser";
import { FIRST_YEAR, LAST_YEAR, monthly, trend, yearly } from "./trendData";

const W = 1000;
const H = 460;
const plot = { left: 24, right: 920, top: 70, bottom: 412 };

const x = (year: number) => plot.left + ((year - FIRST_YEAR) / (LAST_YEAR + 1 - FIRST_YEAR)) * (plot.right - plot.left);

/** Two vertical scales: wide enough for the seasons first, then zoomed in on the yearly averages. */
const scales = {
  monthly: { min: 27.5, max: 30.5, ticks: [28, 29, 30] },
  yearly: { min: 28.5, max: 29.6, ticks: [28.5, 28.75, 29, 29.25, 29.5] },
};
type Scale = keyof typeof scales;
const y = (t: number, scale: Scale) => {
  const { min, max } = scales[scale];
  return plot.bottom - ((t - min) / (max - min)) * (plot.bottom - plot.top);
};

const yearlyPath = yearly
  .map(({ year, t }, i) => `${i ? "L" : "M"}${x(year + 0.5).toFixed(1)},${y(t, "yearly").toFixed(1)}`)
  .join(" ");

/** The trend line and the 95% interval fanned around its middle. */
const trendStart = FIRST_YEAR + 0.5;
const trendEnd = LAST_YEAR + 0.5;
const span = trendEnd - trendStart;
const mid = { year: (trendStart + trendEnd) / 2, t: (trend.from + trend.to) / 2 };
const at = (year: number, perDecade: number) => mid.t + ((year - mid.year) / 10) * perDecade;
const fan = [
  [trendStart, at(trendStart, trend.ciHigh)],
  [trendEnd, at(trendEnd, trend.ciHigh)],
  [trendEnd, at(trendEnd, trend.ciLow)],
  [trendStart, at(trendStart, trend.ciLow)],
]
  .map(([yr, t]) => `${x(yr).toFixed(1)},${y(t, "yearly").toFixed(1)}`)
  .join(" ");

const yearOf = new Map(yearly.map((p) => [p.year, p.t]));
const signed = (n: number) => `+${n.toFixed(2)}`;

/**
 * SEAmon's trend analysis as one chart that changes with the step:
 * 0 the monthly series, 1 one average per year, 2 the trend test, 3 the answer in the atlas.
 * `step` is -1 before the first step, which shows the monthly series quietly.
 */
export function TrendVisual({ step, appScreen, url }: { step: number; appScreen?: ShowcaseImage; url?: string }) {
  const yearlyOn = step >= 1;
  const trendOn = step >= 2;
  const app = step >= 3;
  const scale: Scale = yearlyOn ? "yearly" : "monthly";

  const metrics = trendOn
    ? [
        { label: "Per decade", value: `${signed(trend.perDecade)}°`, warn: true },
        { label: "p", value: trend.p },
        { label: "95% CI", value: `${signed(trend.ciLow)} – ${signed(trend.ciHigh)}` },
      ]
    : yearlyOn
      ? [
          { label: "Yearly averages", value: String(yearly.length) },
          { label: "Seasons", value: "Cancelled out" },
        ]
      : [
          { label: "Monthly values", value: String(monthly.length) },
          { label: "Source", value: "NASA MUR SST" },
        ];

  return (
    <div className="pv tv" data-yearly={yearlyOn || undefined} data-trend={trendOn || undefined} data-app={app || undefined}>
      <div className="pv-chart">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sea surface temperature in Tawi-Tawi, 2003 to 2024, and its trend">
          {(Object.keys(scales) as Scale[]).map((s) => (
            <g key={s} className="pv-grid tv-grid" data-on={s === scale || undefined}>
              {scales[s].ticks.map((t) => (
                <g key={t}>
                  <line x1={plot.left} x2={plot.right} y1={y(t, s)} y2={y(t, s)} />
                  <text x={plot.right + 12} y={y(t, s) + 5}>
                    {t.toFixed(s === "yearly" ? 2 : 0)}°
                  </text>
                </g>
              ))}
            </g>
          ))}
          {[2003, 2010, 2017, 2024].map((yr) => (
            <text key={yr} className="pv-hour" x={x(yr)} y={H - 18}>
              {yr}
            </text>
          ))}

          <polygon className="tv-fan" points={fan} />

          {/* Every month; in the yearly step they slide into their year's average and fade. */}
          <g className="tv-months">
            {monthly.map((m) => {
              const tx = yearlyOn ? x(m.year + 0.5) : x(m.year + m.month / 12);
              const ty = yearlyOn ? y(yearOf.get(m.year) ?? m.t, "yearly") : y(m.t, "monthly");
              return (
                <circle
                  key={`${m.year}-${m.month}`}
                  r={3}
                  style={{
                    transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`,
                    transitionDelay: yearlyOn ? `${((m.year - FIRST_YEAR) / yearly.length) * 0.5}s` : "0s",
                  }}
                />
              );
            })}
          </g>

          <path className="pv-line tv-line" d={yearlyPath} pathLength={1} />
          <g className="tv-points">
            {yearly.map(({ year, t }) => (
              <circle
                key={year}
                cx={x(year + 0.5)}
                cy={y(t, "yearly")}
                r={4.5}
                style={{ transitionDelay: `${0.5 + ((year - FIRST_YEAR) / yearly.length) * 0.8}s` }}
              />
            ))}
          </g>

          <line
            className="tv-trend"
            x1={x(trendStart)}
            y1={y(trend.from, "yearly")}
            x2={x(trendStart + span)}
            y2={y(trend.to, "yearly")}
          />
        </svg>

        <div className="pv-legend" aria-hidden="true">
          {trendOn ? (
            <>
              <span className="pv-key is-line">Yearly average</span>
              <span className="pv-key tv-key-trend">Trend (Sen&apos;s slope)</span>
              <span className="pv-key tv-key-fan">95% interval</span>
            </>
          ) : yearlyOn ? (
            <span className="pv-key is-line">Yearly average</span>
          ) : (
            <span className="pv-key" style={{ "--key": "var(--sc-sea-light)" } as React.CSSProperties}>
              Monthly value
            </span>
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

        {appScreen && (
          <div className="pv-app tv-app" aria-hidden={!app}>
            <Browser url={url}>
              <Image src={appScreen.src} alt={appScreen.alt} fill sizes="520px" style={{ objectFit: "cover" }} />
            </Browser>
          </div>
        )}
      </div>
    </div>
  );
}

/** The strip under the frame: one bar per year, warmest years tallest, with a playhead. */
export function YearScrubber() {
  const lo = Math.min(...yearly.map((p) => p.t));
  const hi = Math.max(...yearly.map((p) => p.t));
  return (
    <div className="pv-scrub" aria-hidden="true">
      <div className="pv-scrub-bars" style={{ gridTemplateColumns: `repeat(${yearly.length}, 1fr)` }}>
        {yearly.map(({ year, t }) => (
          <span
            key={year}
            data-over={t > trend.from + ((year + 0.5 - trendStart) / 10) * trend.perDecade ? "" : undefined}
            style={{ "--h": 0.2 + ((t - lo) / (hi - lo)) * 0.8 } as React.CSSProperties}
          />
        ))}
      </div>
      <span className="pv-scrub-head" />
    </div>
  );
}
