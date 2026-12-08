import type { ProjectShowcase, ShowcaseImage } from "@/types";

/**
 * Seagis, told as a product launch (the pilot for the showcase layout).
 * Screens and photos come from the Seagis landing page; originals live in that repo.
 * Numbers in the demo are sample data and the page labels them so.
 */

const dir = "/images/projects/apple/seagis";

const screen = (file: string, alt: string, height: number): ShowcaseImage => ({
  src: `${dir}/app/${file}.webp`,
  alt,
  width: 640,
  height,
});

const photo = (file: string, alt: string, width: number, height: number, position?: string): ShowcaseImage => ({
  src: `${dir}/field/${file}.webp`,
  alt,
  width,
  height,
  position,
});

export const seagisShowcase: ProjectShowcase = {
  hero: {
    headline: "Seagis",
    subheadline: "Apple Developer Academy",
    lead:
      "Seagis is an iOS app that watches the sea temperature at seaweed farms on Tidung Island. As the team's Data Orchestrator, I built the pipeline that turns readings from sensors in the water into *hours a farmer can trust*.",
    media: photo("field-diver", "A diver in clear shallow water beside a wooden pier on Tidung Island", 1280, 720),
    icon: { src: `${dir}/icon.webp`, alt: "Seagis app icon", width: 256, height: 256 },
    badge: "Field prototype, Kepulauan Seribu",
    film: {
      youtubeId: "Tr0WG2wFm1Y",
      title: "Seagis film",
      label: "See it work",
    },
  },

  statements: [
    "Seaweed farmers on Tidung Island watch their plots every day, but not the water temperature that brings on *ice-ice*.",
    "*Seagis* puts sensors in the water and the reading on their phone, hour by hour.",
  ],

  meet: {
    title: "Meet Seagis",
    screens: [
      {
        name: "My plots",
        kicker: "The farm on one map",
        text: "Every plot around the island on one map. Plots whose readings turned abnormal rise to the top, ready for an ice-ice check.",
        screen: screen("my-plots", "Seagis map of plots around Tidung Island with a list of plots to confirm for ice-ice", 1377),
        aside: {
          ...photo("field-seaweed", "A handful of seaweed held above the farming waters", 900, 900),
          caption: "A field prototype, built for Pulau Tidung in Kepulauan Seribu.",
        },
      },
      {
        name: "Sensors at the farm",
        kicker: "Five nodes per plot",
        text: "Sensor nodes measure water temperature and report their battery and signal strength along with it.",
        screen: screen("sensors-at-the-farm", "Seagis screen showing temperature per sensor, A to E, on a satellite map of the plot", 1391),
        aside: {
          ...photo("field-diver-2", "A diver installing a sensor node underwater", 900, 1200, "50% 40%"),
          caption: "The team installs sensor nodes right in the water where the seaweed grows.",
        },
      },
      {
        name: "Daily temperature",
        kicker: "One day, hour by hour",
        text: "Pick a day to see the plot's average temperature, the day's high and low, and whether it is safe, with an hourly chart.",
        screen: screen("daily-temperature-data", "Seagis daily temperature screen with the day's average, high, low and an hourly chart", 1386),
        aside: {
          ...photo("iot-deployment", "The team deploying IoT sensors at the farm", 900, 506),
          caption: "IoT deployment, November 2026.",
        },
      },
      {
        name: "Confirm while away",
        kicker: "No need to be on the island",
        text: "Confirm ice-ice plot by plot from your phone, with the readings behind each alert in front of you.",
        screen: screen("confirm-while-away", "Seagis screen for confirming ice-ice on a plot remotely", 1386),
        aside: {
          ...photo("island-visit", "The team on a visit to Tidung Island", 900, 1600, "50% 45%"),
          caption: "Island visit, October 2026.",
        },
      },
      {
        name: "Past trends",
        kicker: "Spot the pattern",
        text: "Earlier data sits next to the latest: ice-ice cases week by week, and which conditions were present most often.",
        screen: screen("past-trends", "Seagis trends screen comparing ice-ice cases week by week", 1385),
        aside: {
          ...photo("iot-crafting", "Assembling the IoT sensor nodes", 900, 1600, "50% 65%"),
          caption: "Building the sensor nodes, October 2026.",
        },
      },
      {
        name: "Daily report",
        kicker: "What went wrong, and how long",
        text: "Pick a day on the calendar to see which plots were affected and how many hours each reading stayed above its safe limit.",
        screen: screen("daily-data-reporting", "Seagis daily report of abnormal readings and ice-ice cases", 1383),
        aside: {
          ...photo("seaweed-planting", "Planting seaweed on the farm lines", 900, 506),
          caption: "Seaweed planting, October 2026.",
        },
      },
    ],
  },

  demo: {
    title: ["The sea", "no one", "could read"],
    intro:
      "Every reading travels from a sensor in the water to a number on a phone. This is the pipeline I built in between, one step at a time.",
    scatter: [
      photo("coast-surf", "Waves along the Tidung Island coast", 1400, 787),
      photo("iot-crafting", "Assembling the sensor nodes", 900, 1600, "50% 65%"),
      photo("field-team", "The Seagis team in the field", 1400, 601),
      photo("nasa-hackathon", "The team at the NASA hackathon", 900, 1600, "50% 75%"),
      photo("seaweed-planting", "Planting seaweed on the farm lines", 900, 506),
      photo("booth-prep", "Preparing the Seagis booth", 900, 506),
    ],
    visual: "seagis-pipeline",
    steps: [
      {
        chip: "Raw",
        title: "Raw readings",
        text: "Five sensor nodes in one plot report water temperature on their own clocks. Some readings arrive late, some arrive twice, and a loose probe can report a value no sea could reach.",
      },
      {
        chip: "Contract",
        title: "Data contract",
        text: "Each reading is checked against a contract: which node sent it, when, and whether the temperature is physically possible. Anything that breaks it is set aside, not quietly fixed.",
      },
      {
        chip: "Hourly",
        title: "Hourly alignment",
        text: "Readings that pass are grouped by hour and averaged across the plot's sensors, then lined up with regional data on the same clock. Every hour traces back to the readings inside it.",
      },
      {
        chip: "App",
        title: "On the farmer's phone",
        text: "The aligned hours become the daily view in the app: the average, the high and the low, and how long the water stayed above the safe limit.",
      },
    ],
    note: "Sample data for illustration. The pipeline is real; these readings are not.",
    appScreen: screen("daily-temperature-data", "Seagis daily temperature screen built from the hourly data", 1386),
  },

  build: {
    title: "The build",
    cards: [
      {
        kind: "problem",
        title: "Problem",
        text: "Ice-ice can hit a seaweed plot when the water runs warm, but farmers on Tidung Island had no temperature data they could watch. They could only read it in the seaweed itself.",
        footer: "Field research",
      },
      {
        kind: "statement",
        title: "Statement",
        text: "How might farmers and researchers see the water temperature of each plot, hour by hour, and trust where every number came from?",
        footer: "Problem statement",
      },
      {
        kind: "work",
        title: "Spec before code",
        text: "I used Spec-Driven Development to pin down the implementation scope and turn it into testable requirements before building anything.",
        footer: "What I did · 01",
      },
      {
        kind: "work",
        title: "Data contracts",
        text: "I defined a contract for every source, IoT nodes and regional data alike, that says what it must provide before it enters the pipeline.",
        footer: "What I did · 02",
      },
      {
        kind: "work",
        title: "Hourly quality checks",
        text: "Quality checks keep each reading traceable to the node it came from and aligned hour by hour with the regional data.",
        footer: "What I did · 03",
      },
      {
        kind: "stack",
        title: "Tech stack",
        items: ["Swift", "Python", "PostgreSQL", "Supabase", "GitHub", "Spec-Driven Development"],
        footer: "Data Orchestrator · Oct 2026 – Present",
      },
    ],
  },

  closing: {
    statement: "If it can read the water off Tidung Island hour by hour, it can work for farms almost anywhere.",
    cta: { label: "Get in touch", href: "mailto:calzkmal@gmail.com" },
  },
  footnote:
    "Developed focusing on a case study in Kepulauan Seribu, Indonesia.",
};
