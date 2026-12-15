import type { ProjectShowcase, ShowcaseImage } from "@/types";

/**
 * SEAmon, told as a product launch in the same layout as Seagis, with a browser frame instead of a
 * phone. Screens are captures of https://seamon.seagis.app; photos are from the hackathon.
 * The demo's yearly values and trend are SEAmon's own Tawi-Tawi result (see seamon/trendData.ts).
 */

const dir = "/images/projects/nasa/seamon";

const screen = (file: string, alt: string): ShowcaseImage => ({
  src: `${dir}/web/${file}.webp`,
  alt,
  width: 1600,
  height: 1000,
});

const photo = (file: string, alt: string, position?: string): ShowcaseImage => ({
  src: `${dir}/${file}.webp`,
  alt,
  width: 1600,
  height: 1200,
  position,
});

const certificate: ShowcaseImage = {
  src: `${dir}/certif.webp`,
  alt: "NASA Space Apps Challenge 2026 certificate, Galactic Problem Solver",
  width: 1056,
  height: 816,
};

export const seamonShowcase: ProjectShowcase = {
  device: "browser",
  url: "seamon.seagis.app",

  hero: {
    headline: "SEAmon",
    subheadline: "NASA Space Apps 2026",
    lead:
      "SEAmon is a web atlas of how the sea around Southeast Asia's seaweed farms has changed since 2003. As the team's Data Engineer, I built the data side that turns NASA and Copernicus data into *answers a farmer can read*.",
    media: photo("team", "The SEAmon team posing in front of a screen showing a satellite map"),
    badge: "NASA Space Apps 2026",
  },

  statements: [
    "Seaweed farmers in Southeast Asia have *22 years* of satellite data about their sea, and no simple way to read it.",
    "*SEAmon* turns it into a plain answer: is the water around the farm changing?",
  ],

  meet: {
    title: "Meet SEAmon",
    screens: [
      {
        name: "The atlas",
        text: "Southeast Asia on a globe, with every seaweed farming region marked by how stressed its water is for the species you pick.",
        screen: screen("atlas", "SEAmon globe of Southeast Asia with farming regions marked and a list of regions by stress level"),
        aside: {
          ...photo("hackathonday", "The SEAmon team building on their laptops around a café table at night"),
          caption: "Built in one weekend for NASA Space Apps 2026.",
        },
      },
      {
        name: "Layers",
        text: "Colour the sea by temperature, salinity or rainfall, each straight from a NASA satellite product.",
        screen: screen("layers", "SEAmon layers menu offering sea temperature, salinity and rainfall from NASA satellites"),
        aside: {
          ...photo("ocean", "Open sea spraying past a boat, with an island on the horizon"),
          caption: "Values describe the open sea around a region, not a single farm.",
        },
      },
      {
        name: "One region up close",
        text: "Open a region to see whether its water sits within the provisional ranges for the species, what is causing any stress, and the last 30 days against the safe range.",
        screen: screen("region", "SEAmon panel for North Java Sea showing good conditions and a 30-day sea temperature chart"),
        aside: {
          ...photo("day1", "The team around a meeting table with laptops on the first hackathon day"),
          caption: "An early check of the water, not a diagnosis of the seaweed.",
        },
      },
      {
        name: "Trend Detective",
        text: "Pick a question, such as \"Is the sea getting warmer?\", and a place, and test 22 years of NASA and Copernicus data.",
        screen: screen("detective", "Trend Detective dialog listing questions such as whether the sea is getting warmer"),
        aside: {
          ...photo("team", "The SEAmon team posing in front of a screen showing a satellite map"),
          caption: "The SEAmon team.",
        },
      },
      {
        name: "The answer",
        text: "A plain answer comes first, then the yearly averages, the trend line, how much it changed and how it was tested.",
        screen: screen("answer", "Trend Detective answer for Tawi-Tawi: the sea has warmed, with a yearly chart and trend line"),
        aside: {
          ...certificate,
          caption: "Galactic Problem Solver, NASA Space Apps 2026.",
        },
      },
    ],
  },

  demo: {
    title: ["22 years", "of sea,", "one answer"],
    intro:
      "Every answer in Trend Detective comes from the same test. Here it is on Tawi-Tawi's sea temperature, one step at a time.",
    scatter: [
      photo("ocean", "Open sea spraying past a boat, with an island on the horizon"),
      photo("hackathonday", "The team building at night"),
      photo("team", "The SEAmon team"),
      photo("day1", "The first hackathon day", "50% 40%"),
      certificate,
    ],
    visual: "seamon-trend",
    steps: [
      {
        chip: "Monthly",
        title: "Monthly readings",
        text: "NASA's MUR satellite product gives Tawi-Tawi's sea surface temperature month by month from 2003. The seasons swing it by about a degree and a half every year, far more than any trend.",
      },
      {
        chip: "Yearly",
        title: "One number per year",
        text: "Only complete years count, each averaged into one value, so the seasons cancel out. Missing months stay missing instead of being filled with zeros.",
      },
      {
        chip: "Trend",
        title: "A test, not a guess",
        text: "The Mann-Kendall test asks whether the values move steadily one way, and Sen's slope gives the size of the change with a 95% confidence interval. For Tawi-Tawi: +0.28 °C per decade, p < 0.001.",
      },
      {
        chip: "Answer",
        title: "In plain words",
        text: "The atlas says it in words first: a clear trend, the sea has warmed by about 0.59 °C from 2003 to 2024, and a change this steady would be very unlikely by chance.",
      },
    ],
    note: "Yearly averages and the trend are SEAmon's Tawi-Tawi result; the monthly points in the first step are illustrative.",
    appScreen: screen("answer", "Trend Detective answer for Tawi-Tawi"),
  },

  build: {
    title: "The build",
    cards: [
      {
        kind: "problem",
        title: "Problem",
        text: "Seaweed farmers and researchers in Southeast Asia have no simple way to see how the sea around their farms has changed. The data exists, but in different formats, resolutions and time ranges.",
      },
      {
        kind: "statement",
        title: "Statement",
        text: "How might farmers and researchers see, in plain words, whether the water around their farms is changing, and trust how that answer was reached?",
      },
      {
        kind: "work",
        title: "One extractor",
        text: "I built the extractor that pulls NASA and Copernicus data into Supabase. It plans size and cost before any download, and a daily job keeps the data topped up.",
      },
      {
        kind: "work",
        title: "Trend tests",
        text: "Every trend is tested with Mann-Kendall and Sen's slope with a 95% confidence interval, across 19 farming regions and 22 years.",
      },
      {
        kind: "work",
        title: "Trend Detective",
        text: "I built the guided flow in the dashboard, and added the trend and safe-range tools to the team's Ask SEAmon assistant.",
      },
      {
        kind: "stack",
        title: "Tech stack",
        items: ["Python", "NASA MUR SST", "GPM IMERG", "NASA POWER", "Copernicus Marine", "Supabase", "three.js", "Cloudflare Workers"],
      },
    ],
  },

  closing: {
    statement: "The data was there for 22 years. SEAmon makes it answer a farmer's question in plain words.",
    cta: { label: "Open SEAmon", href: "https://seamon.seagis.app" },
  },
  footnote:
    "Built for NASA Space Apps 2026, answering the challenge \"Be An Earth System Trend Detective!\". Values describe the open sea around a region, not a single farm.",
};
