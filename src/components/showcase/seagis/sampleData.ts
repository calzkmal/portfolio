/**
 * Sample readings for the Seagis pipeline demo. Generated from a fixed seed so the server and the
 * browser draw the same picture. Shaped like a warm day at a tropical seaweed farm (about 29–33 °C),
 * with a handful of readings that a data contract should reject. Not real data; the page says so.
 */

export const SENSORS = ["A", "B", "C", "D", "E"] as const;
export type SensorId = (typeof SENSORS)[number];

export const CONTRACT = {
  minTemp: 20,
  maxTemp: 40,
  safeLimit: 30,
} as const;

export interface Reading {
  id: number;
  node: SensorId | null;
  /** Hours since midnight. */
  hour: number;
  temp: number;
  /** Why the contract rejects it; undefined when it passes. */
  reject?: string;
}

export interface HourPoint {
  hour: number;
  /** Plot mean of the readings that passed, or null when the hour has none. */
  mean: number | null;
  regional: number;
  count: number;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A warm afternoon: cool before dawn, peaking a little after midday. */
const day = (h: number) => 29.7 + 2.8 * Math.exp(-((h - 13.5) ** 2) / (2 * 3.3 ** 2));
const offsets: Record<SensorId, number> = { A: 0.35, B: 0.4, C: 0.3, D: -0.55, E: -0.7 };

function build() {
  const rand = mulberry32(20261008);
  const readings: Reading[] = [];
  let id = 0;

  for (const node of SENSORS) {
    let h = rand() * 0.4;
    while (h < 24) {
      // Node D drops out for a while before dawn; the other nodes still cover those hours.
      if (!(node === "D" && h > 2.6 && h < 4.9)) {
        const temp = day(h) + offsets[node] + (rand() - 0.5) * 0.5;
        readings.push({ id: id++, node, hour: h, temp: Math.round(temp * 10) / 10 });
      }
      h += 0.42 + rand() * 0.3;
    }
  }

  // Readings that break the contract.
  const bad: Omit<Reading, "id">[] = [
    { node: "C", hour: 9.2, temp: 85.0, reject: "Above 40 °C" },
    { node: "E", hour: 15.7, temp: -127.0, reject: "Probe unplugged" },
    { node: "A", hour: 11.1, temp: 44.1, reject: "Above 40 °C" },
    { node: null, hour: 19.4, temp: 30.9, reject: "No node_id" },
  ];
  for (const r of bad) readings.push({ ...r, id: id++ });

  // A reading sent twice: same node, same time.
  const original = readings.find((r) => r.node === "B" && r.hour > 6 && r.hour < 7 && !r.reject);
  if (original) readings.push({ ...original, id: id++, reject: "Sent twice" });

  readings.sort((a, b) => a.hour - b.hour);

  const kept = readings.filter((r) => !r.reject);
  const hours: HourPoint[] = Array.from({ length: 24 }, (_, hour) => {
    const inHour = kept.filter((r) => r.hour >= hour && r.hour < hour + 1);
    const mean = inHour.length ? inHour.reduce((s, r) => s + r.temp, 0) / inHour.length : null;
    // Regional data runs a little cooler and smoother than the shallow farm water.
    const regional = 29.5 + 1.9 * Math.exp(-((hour + 0.5 - 14.5) ** 2) / (2 * 4 ** 2));
    return { hour, mean: mean === null ? null : Math.round(mean * 100) / 100, regional, count: inHour.length };
  });

  const means = hours.map((h) => h.mean).filter((m): m is number => m !== null);
  const stats = {
    total: readings.length,
    kept: kept.length,
    rejected: readings.length - kept.length,
    avg: means.reduce((s, m) => s + m, 0) / means.length,
    high: Math.max(...means),
    low: Math.min(...means),
    hoursOver: means.filter((m) => m > CONTRACT.safeLimit).length,
  };

  return { readings, hours, stats };
}

export const sample = build();
