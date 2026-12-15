import type { Project } from "@/types";
import { empty } from "./story";
import { seagisShowcase } from "./showcases/seagis";
import { seamonShowcase } from "./showcases/seamon";

/**
 * Portfolio projects, based on the "Projects" section of the CV.
 *
 * To add a project: copy one entry and change the `slug` (it becomes the URL:
 * /projects/<slug>). Images live in /public/images/projects/<folder>/.
 * Add real screenshots to `gallery` (recommended 1600×1000).
 *
 * Each project is told as a `story` in six chapters (see data/story.ts). Every chapter
 * opens with one first-person `statement`, in the voice of the home statement, then
 * backs it up with `body`, `stats` or `quotes`. Use `empty` for a chapter with nothing
 * true to say yet: it shows as "[EMPTY]" on the case study and is skipped on the home page.
 */

const cover = (folder: string) => `/images/projects/${folder}/cover.webp`;

/** Every project, including archived ones. Use `projects` below for anything shown on the site. */
export const allProjects: Project[] = [
  {
    slug: "seagis",
    featured: true,
    title: "Seagis - iOS Seaweed Farming App",
    category: "iOS App",
    year: "2026",
    summary:
      "An environmental data pipeline for an iOS app that integrates IoT temperature readings with regional data, with data contracts and quality checks for traceable, hourly alignment.",
    overview:
      "Seagis is an iOS app backed by an environmental data pipeline. As Data Orchestrator, I built the pipeline that brings IoT temperature readings and regional data together, and used Spec-Driven Development to define the implementation scope and testable requirements.",
    thumbnail: cover("apple/seagis"),
    thumbnailFit: "contain",
    thumbnailBg: "#fefef1",
    thumbnailAlt: "Seagis poster: why ice-ice matters, the team's journey, and the app map",
    gallery: [],
    technologies: ["Swift", "Python", "PostgreSQL", "Supabase", "GitHub", "Spec-Driven Development"],
    role: "Data Orchestrator",
    duration: "Oct 2026 – Present",
    story: {
      created: {
        statement: "I built the data pipeline that tells an iOS app what the sea is doing.",
        image: { src: "/images/projects/apple/seagis/field/field-diver.webp", alt: "A diver in clear shallow water beside a wooden pier on Tidung Island" },
        body: [
          "Seagis is an iOS app about the sea, and it is only as good as the data behind it. As the team's Data Orchestrator, I built the environmental pipeline that brings IoT temperature readings and regional data together into one source the app can trust.",
        ],
      },
      thinking: {
        statement: "I write down what done looks like before I write any code.",
        image: { src: "/images/projects/apple/seagis/field/field-seaweed.webp", alt: "A handful of seaweed held above the farming waters" },
        body: [
          "I used Spec-Driven Development (SDD) to pin down the implementation scope and turn it into testable requirements before building.",
          "Every source is held to a data contract that says what it must provide, and quality checks keep the readings traceable and aligned hour by hour.",
        ],
      },
      impact: empty,
      voices: empty,
      together: empty,
      achievements: empty,
    },
    features: [
      { title: "IoT + regional data", description: "Temperature readings from IoT devices joined with regional data." },
      { title: "Data contracts", description: "Defined contracts describe what each data source must provide." },
      { title: "Quality checks", description: "Checks keep the data traceable and aligned hour by hour." },
    ],
    showcase: seagisShowcase,
  },
  {
    slug: "hiroop",
    featured: true,
    title: "Hiroop - Respiration Audio Classifier",
    category: "Machine Learning",
    year: "2024",
    summary:
      "A Flask API that processes WAV recordings and predicts five respiratory sound classes. Won 1st place at Turnamen Sains Data Nasional (TSDN) 2024.",
    overview:
      "Hiroop classifies respiratory sounds from audio recordings. I built the audio feature extraction pipeline and the Flask API that serves the model's predictions. The project won first place at Turnamen Sains Data Nasional (TSDN) 2024.",
    thumbnail: cover("upi/hiroop"),
    thumbnailFit: "contain",
    thumbnailBg: "#e7e6e9",
    thumbnailAlt: "Hiroop's first-place certificate at TSDN 2024",
    gallery: [],
    technologies: ["Python", "Flask", "TensorFlow", "Keras", "Librosa", "NumPy", "REST API"],
    role: "Machine Learning Engineer",
    duration: "Nov 2024 – Dec 2024",
    story: {
      created: {
        statement: "I taught a model to tell five kinds of breathing apart by sound.",
        body: [
          "Hiroop listens to a WAV recording of someone breathing and predicts which of five respiratory sound classes it belongs to. I built the audio feature extraction pipeline and the Flask API that serves the predictions.",
        ],
      },
      thinking: {
        statement: "I turn raw sound into something a model can actually read.",
        body: [
          "A model can't learn much from a raw waveform, so each recording is first turned into three views of the sound with Librosa: MFCCs, a Mel spectrogram and chroma features.",
          "The classifier is trained on those features with TensorFlow and Keras, and the same pipeline runs inside the API, so a new recording is processed exactly like the training data.",
        ],
      },
      impact: empty,
      voices: empty,
      together: empty,
      achievements: {
        statement: "It took first place at a national data science tournament.",
        body: [
          "Hiroop won 1st place at Turnamen Sains Data Nasional (TSDN) 2024, organised by Data Academy.",
        ],
        stats: [
          { value: "1st", label: "Place at TSDN 2024" },
        ],
      },
    },
    features: [
      { title: "Audio feature extraction", description: "MFCC, Mel spectrogram and chroma features extracted with Librosa." },
      { title: "Five-class prediction", description: "Each recording is classified into one of five respiratory sound classes." },
      { title: "REST API", description: "A Flask endpoint takes a WAV file and returns the prediction." },
    ],
    outcomeSummary: "Hiroop won first place at Turnamen Sains Data Nasional (TSDN) 2024, organized by Data Academy.",
  },
  {
    slug: "emodu",
    featured: true,
    title: "Emodu - LLM Fine-Tuning for Affective Text Generation",
    category: "AI Engineering",
    year: "2025",
    summary:
      "Llama 3.2 1B fine-tuned with LoRA to generate emotion-aware motivational text for students, improving BERTScore F1 from 0.6878 to 0.7238 over the base model.",
    overview:
      "Emodu generates motivational text for students that responds to how they feel. I fine-tuned Llama 3.2 1B with LoRA and evaluated it against the base model.",
    thumbnailAlt: "Emodu LLM fine-tuning project cover",
    gallery: [],
    technologies: [
      "Python",
      "Llama 3.2 1B",
      "Unsloth",
      "PEFT/LoRA",
      "Ollama",
      "FastAPI",
      "Hugging Face",
      "ROUGE",
      "BERTScore",
    ],
    role: "AI Engineer",
    duration: "Dec 2024 – Jan 2025",
    story: {
      created: {
        statement: "I fine-tuned a small language model to motivate students the way they need it.",
        body: [
          "Emodu writes motivational text for students that responds to how they feel. I fine-tuned Llama 3.2 1B with LoRA (PEFT, with Unsloth) to generate it.",
        ],
      },
      thinking: {
        statement: "I don't call a model better until I can measure it against the one before.",
        body: [
          "Instead of judging the output by eye, I compared the fine-tuned model with the base model on 112 test examples, scored with ROUGE and BERTScore.",
        ],
      },
      impact: {
        statement: "Fine-tuning lifted BERTScore F1 from 0.6878 to 0.7238.",
        body: [
          "On the same 112 test examples, the fine-tuned model scored higher than the base model it started from.",
        ],
        stats: [
          { value: "0.7238", label: "BERTScore F1 (base model: 0.6878)" },
          { value: "112", label: "Test examples evaluated" },
        ],
      },
      voices: empty,
      together: empty,
      achievements: empty,
    },
    features: [
      { title: "LoRA fine-tuning", description: "Parameter-efficient fine-tuning of Llama 3.2 1B." },
      { title: "Affective generation", description: "Motivational text that takes the student's emotion into account." },
      { title: "Evaluation", description: "Compared against the base model with ROUGE and BERTScore." },
    ],
    outcomeSummary: "The fine-tuned model improved BERTScore F1 from 0.6878 to 0.7238 compared with the base model.",
  },
  {
    slug: "kumpul",
    title: ".kumpul - Textile Donation App",
    category: "iOS App",
    year: "2026",
    summary:
      "An iOS app and App Clip for textile-waste collection drives: organizers create and track events, and donors check their clothes with the camera and get a QR shipping label without installing the full app.",
    overview:
      ".kumpul helps textile-waste organizers run clothing collection events. Donors open an event through an App Clip, check whether their clothes are eligible using the camera, choose how to send them, and get a parcel label with a QR code. I built the on-device clothing scan and the label export.",
    thumbnail: cover("apple/kumpul"),
    thumbnailFit: "contain",
    thumbnailBg: "#ffffff",
    thumbnailAlt: ".kumpul logo",
    gallery: [],
    technologies: ["Swift", "SwiftUI", "App Clips", "Vision", "XcodeGen", "Fastlane", "SwiftLint"],
    role: "iOS Developer",
    duration: "2026",
    story: {
      created: {
        statement: "I made checking old clothes for donation as easy as pointing a phone at them.",
        body: [
          "Textile-waste organizers need a simple way to run collection drives, and donors often don't know whether their clothes qualify, which parts to remove or how to label the parcel.",
          ".kumpul answers both: an iOS app where organizers set up and track events, and an App Clip where donors join an event without installing anything. I built the on-device clothing scan and the QR parcel label.",
        ],
      },
      thinking: {
        statement: "I prove an idea on its own before I put it in the app.",
        body: [
          "I prototyped the clothing check separately first, with Vision FeaturePrint and a small classifier on top, and tested it by pointing a phone at real clothes.",
          "Once it held up, I ported it into the App Clip, redesigned the scan camera and built the result sheet, so donors always see whether the scan is checking, accepted or rejected.",
        ],
      },
      impact: empty,
      voices: empty,
      together: {
        statement: "I keep a shared codebase tidy for everyone working in it.",
        body: [
          "Besides owning the donor scan and the label export, I added SwiftLint to the build phase, so everyone's code is checked the same way on every build.",
        ],
      },
      achievements: empty,
    },
    features: [
      { title: "Organizer app", description: "Create events with location, accepted categories and capacity, and see a recap." },
      { title: "Donor App Clip", description: "Opens straight into an event, with no full install needed." },
      { title: "On-device clothing scan", description: "The camera checks clothing with Vision, and shows checking, accepted and rejected states." },
      { title: "QR parcel label", description: "A label with a QR code, exported through the share sheet." },
    ],
  },
  {
    slug: "lilo",
    title: "LILO: Lights In Lights Out - iOS Game",
    category: "Game Development",
    year: "2026",
    summary:
      "A mobile survival horror game set in a dark office: find each floor's access key, keep the flashlight charged and reach the exit while a creature hunts by sound.",
    overview:
      "LILO is a mobile survival horror game. The player explores three office floors, searches for the access key and spare batteries, and escapes while avoiding a creature that reacts to noise. I was the game developer on a team of six.",
    thumbnail: cover("apple/LILO"),
    thumbnailFit: "contain",
    thumbnailBg: "#000000",
    thumbnailAlt: "LILO title screen",
    gallery: [],
    technologies: ["Unity 6", "C#", "Universal Render Pipeline", "TestFlight"],
    role: "Game Developer",
    duration: "2026",
    team: "6 people: art and illustration, UI, sound and level design",
    story: {
      created: {
        statement: "I built a horror game where your flashlight is your lifeline.",
        body: [
          "LILO is a mobile survival horror game set in a dark office. The player searches three floors for each access key and spare batteries, and tries to reach the exit while a creature hunts by sound. I built it in Unity as the team's game developer.",
        ],
      },
      thinking: {
        statement: "I design fear out of limits: light, lives and sound.",
        body: [
          "The flashlight shows the way, but its battery runs down, so every trip into the dark is a trade-off.",
          "Noise is a mechanic. Sprinting is louder and the creature can hear it, so hiding becomes part of play, and the on-screen joystick is simply pushed further to sprint.",
        ],
      },
      impact: empty,
      voices: empty,
      together: {
        statement: "I turned the work of a six-person team into one playable game.",
        body: [
          "The team of six covered art and illustration, UI, sound and level design. As the game developer, I brought those pieces together in Unity 6 and shipped builds to testers through TestFlight.",
        ],
      },
      achievements: empty,
    },
    features: [
      { title: "Flashlight and batteries", description: "Light to see by, with a charge that runs low and batteries to find." },
      { title: "Sound-driven creature", description: "The creature hears the player's noise and may investigate or chase." },
      { title: "Hiding spots", description: "A context button to hide when danger is close, and to leave again." },
      { title: "Three floors and branching story", description: "Each floor needs its access key; story scenes have branching outcomes." },
      { title: "Touch controls", description: "An on-screen joystick, pushed further to sprint." },
    ],
  },
  {
    slug: "catch-the-scott",
    title: "Catch The Scott - iPhone Fishing Rod",
    category: "Game Development",
    year: "2026",
    summary:
      "A fishing game where an iPhone becomes the rod: it streams motion over Bluetooth to a RealityKit scene on a Mac, and the fight comes back as haptics.",
    overview:
      "Catch The Scott splits a fishing game across two devices. The iPhone is the rod, a physical controller you cast and reel with. The Mac is the world, where the lake, the fish and the whole game live. I built the motion pipeline, the Bluetooth link between the two and the game on the Mac.",
    thumbnail: cover("apple/catch-the-scott"),
    thumbnailFit: "cover",
    thumbnailAlt: "Catch The Scott title screen",
    gallery: [],
    technologies: [
      "Swift",
      "SwiftUI",
      "RealityKit",
      "Core Motion",
      "Core Bluetooth",
      "Core Haptics",
      "Nearby Interaction",
    ],
    role: "iOS Developer",
    duration: "2026",
    story: {
      created: {
        statement: "I turned an iPhone into a fishing rod.",
        body: [
          "Catch The Scott splits a fishing game across two devices. You cast and reel with the iPhone, it streams its motion over Bluetooth to a RealityKit lake on the Mac, and the fight comes back to your hand as haptics.",
          "I built the motion pipeline, the Bluetooth link between the two and the game on the Mac.",
        ],
      },
      thinking: {
        statement: "One rule shaped the whole design: the rod is input, the world is the game.",
        body: [
          "The iPhone only captures motion, calibration and cast or reel intent, shows its connection and plays haptics. Everything else lives on the Mac.",
          "I tested Core Haptics and rod motion in small prototypes first. Motion is turned into rod states and cast results in a shared Swift package, so both apps agree on the same contracts, and the Mac runs the game as a state machine: connect, calibrate, cast, splash, bite, fight, then catch or escape.",
        ],
      },
      impact: empty,
      voices: empty,
      together: empty,
      achievements: empty,
    },
    features: [
      { title: "Phone as rod", description: "Casting and reeling are read from the iPhone's motion sensors." },
      { title: "Bluetooth link", description: "The rod streams to the Mac over Core Bluetooth." },
      { title: "Haptic fight", description: "Bites and line tension are felt through Core Haptics." },
      { title: "RealityKit world", description: "The lake, fish, cast meter, line tension and results live on the Mac." },
    ],
  },
  {
    slug: "stack-house",
    title: "Stack House - Card Puzzle Game",
    category: "Game Development",
    year: "2026",
    summary:
      "A falling-card puzzle game for iPhone where poker hands clear the board. Won 3rd place at the Academy-level Very Disco Local Game Jam.",
    overview:
      "Stack House is a single-player arcade puzzle for iPhone. Playing cards fall onto a 5×10 board, and lining up poker hands across or down clears them. Gravity pulls the rest down into cascades, Jokers rescue a bad board, and Frenzy changes the pace.",
    thumbnail: cover("apple/stackhouse"),
    thumbnailFit: "contain",
    thumbnailBg: "#a1907c",
    thumbnailAlt: "Stack House key art with the game on iPhone",
    gallery: [],
    technologies: ["Swift", "SwiftUI", "SpriteKit", "XcodeGen", "XCTest"],
    role: "Game Developer",
    duration: "2026",
    story: {
      created: {
        statement: "I made a falling-card puzzle where poker hands clear the board.",
        body: [
          "Stack House is an arcade puzzle for iPhone. Cards fall onto a 5×10 board, and lining up poker hands across or down clears them. Gravity pulls the rest into cascades, Jokers rescue a bad board, and Frenzy raises the tempo.",
        ],
      },
      thinking: {
        statement: "I break a game into small pieces and prove each one works.",
        body: [
          "Every placement is scanned for poker hands, cleared, dropped by gravity and scanned again until the board settles. Edge cases got their own rules: a Joker clear holds new cards and input until its animation ends, and pausing freezes every timer.",
          "I worked through 27 gameplay and quality tickets, each in its own commit, generated the project from a single XcodeGen spec and covered it with automated tests.",
        ],
        stats: [
          { value: "27", label: "Tickets, one commit each" },
          { value: "41", label: "Automated tests (39 unit, 2 UI)" },
        ],
      },
      impact: empty,
      voices: empty,
      together: empty,
      achievements: {
        statement: "It placed third at the Academy's game jam.",
        body: [
          "Stack House won 3rd place at the Academy-level Very Disco Local Game Jam at Apple Developer Academy @ UC Jakarta.",
        ],
        stats: [
          { value: "3rd", label: "Place at the Very Disco Local Game Jam" },
        ],
      },
    },
    features: [
      { title: "Poker-hand matching", description: "Hands clear in both directions; a regular Flush clears only across." },
      { title: "Cascades", description: "Cards fall after a clear and can set off further matches." },
      { title: "Joker", description: "A rescue resource that clears cards when the board gets tight." },
      { title: "Frenzy", description: "A mode that raises the tempo, with a 2× score multiplier." },
      { title: "Accessibility", description: "Supports large text and reduced motion, with saved sound, music and haptics settings." },
    ],
    outcomeSummary: "Stack House won 3rd place at the Academy-level Very Disco Local Game Jam.",
  },
  {
    slug: "ai-automated-articles",
    title: "AI Automated Articles",
    category: "Automation",
    year: "2026",
    summary:
      "An AI-powered financial content platform: 4 production workflows and 20+ AI agents that turn market data and news into published articles, at about half the scraping cost.",
    overview:
      "A content platform that researches, writes and checks financial market articles with AI agents. I architected the workflows, from collecting market data and news to a final verification gate before publishing.",
    thumbnail: cover("senja"),
    thumbnailFit: "contain",
    thumbnailBg: "#171717",
    thumbnailAlt: "AI Automated Articles workflow diagram",
    gallery: [],
    technologies: [
      "n8n",
      "LangChain agents",
      "OpenRouter",
      "Firecrawl",
      "Supabase",
      "Google APIs",
      "JavaScript",
      "Claude Code",
    ],
    role: "AI Automation",
    duration: "Nov 2025 – Aug 2026",
    story: {
      created: {
        statement: "I built a newsroom of AI agents that turns market data into published articles.",
        body: [
          "The platform researches, writes and checks financial market articles. A two-stage pipeline turns market APIs and scraped news into forecast articles, written section by section by 9 agents.",
          "In all I architected 4 production workflows and 20+ AI agents, plus a Claude Code skill that produced technical-analysis guides end to end from a Jira queue.",
        ],
      },
      thinking: {
        statement: "I don't trust an AI writer without an AI editor behind it.",
        body: [
          "Typed JSON data contracts and 18+ reusable prompt modules keep every agent's output consistent, and 10+ QA reviewer agents read it before anyone else does.",
          "At the end sits a fail-closed verifier gate: an article that fails a compliance, sourcing or SEO rule does not go out.",
        ],
      },
      impact: {
        statement: "I cut the cost of feeding it by about half.",
        body: [
          "Relevance filtering and deduplication now run before anything is scraped, which cut web scraping costs by about 50%, and token usage was trimmed across the workflows.",
          "The guide generator produced 53 technical-analysis guides, each fact-checked against a 20+ item compliance checklist.",
        ],
        stats: [
          { value: "~50%", label: "Lower web scraping costs" },
          { value: "20+", label: "AI agents across 4 production workflows" },
          { value: "53", label: "Technical-analysis guides produced" },
        ],
      },
      voices: empty,
      together: empty,
      achievements: empty,
    },
    features: [
      { title: "Forecast pipeline", description: "Market APIs and scraped news become forecast articles through 9 section agents." },
      { title: "QA reviewers", description: "10+ reviewer agents and 18+ reusable prompt modules." },
      { title: "Verifier gate", description: "A fail-closed check for compliance, sourcing and SEO rules." },
      { title: "Guide generator", description: "A Claude Code skill that produced 53 technical-analysis guides from a Jira queue, with fact-checking and a 20+ item compliance checklist." },
    ],
    outcomeSummary:
      "Relevance filtering and deduplication cut web scraping costs by about 50%, across 4 production workflows and 20+ agents.",
  },
  {
    slug: "seki",
    title: "SEKI - Economic & Financial Statistics Dashboard",
    category: "Data Analytics",
    year: "2025",
    summary:
      "A Tableau dashboard of Indonesia's economic and financial statistics (SEKI) across 12 categories, from GDP and inflation to exchange rates and investment.",
    overview:
      "SEKI (Statistik Ekonomi dan Keuangan Indonesia) is Indonesia's official set of economic and financial statistics. I collected and processed 12 of its categories into an analysis-ready dataset and built a Tableau dashboard, so planning teams could read market conditions alongside their own data.",
    thumbnailAlt: "SEKI dashboard project cover",
    gallery: [],
    technologies: ["Python", "Google Sheets", "Tableau", "Tableau Server"],
    role: "Business Insight & Data Science Intern",
    duration: "2025",
    story: {
      created: {
        statement: "I put Indonesia's economy on one screen for the people who plan against it.",
        body: [
          "SEKI (Statistik Ekonomi dan Keuangan Indonesia) is Indonesia's official set of economic and financial statistics. I collected 12 of its categories, turned them into one analysis-ready dataset and built a Tableau dashboard on top.",
        ],
      },
      thinking: {
        statement: "I look for what the sales numbers can't explain.",
        body: [
          "Performance analysis relied mostly on sales data, with no proper picture of the economy to plan against.",
          "So I brought in the context: GDP, interest rates, inflation, consumer prices for 90 cities, exchange rates, savings, exports and imports, foreign reserves, the current account, trade price indices and investment.",
        ],
      },
      impact: {
        statement: "Planning teams can now read market conditions next to their own data.",
        body: [
          "The dashboard is published on Tableau Server and the company's internal portal, where planning teams already work.",
        ],
      },
      voices: empty,
      together: empty,
      achievements: empty,
    },
    features: [
      {
        title: "12 categories",
        description:
          "GDP, interest rates, inflation, the consumer price index for 90 cities, exchange rates, savings, exports and imports, foreign reserves, the current account, trade price indices and investment.",
      },
      { title: "Tableau dashboard", description: "Published to Tableau Server and the internal portal." },
    ],
  },
  {
    slug: "sashimi",
    title: "Sashimi - Market Intelligence Dashboard",
    category: "Data Analytics",
    year: "2025",
    summary:
      "Sales Analytics & Strategic Holistic Integrated Marketing Intelligence: five Tableau dashboards that put national statistics on demography, economy and workforce next to sales, to plan demand creation by region.",
    overview:
      "Demand creation planning ran without analysis because there was no time to gather external data. I wrote the business requirements for Sashimi and built it: a datamart of national statistics from 2015 to 2024 and five linked Tableau dashboards that compare regions alongside sales.",
    thumbnail: cover("kalbe/sashimi"),
    thumbnailFit: "contain",
    thumbnailBg: "#ffffff",
    thumbnailAlt: "Sashimi National Demography dashboard",
    gallery: [],
    technologies: ["Python", "Google Sheets", "Tableau", "Tableau Server", "Mapbox"],
    role: "Business Insight & Data Science Intern",
    duration: "Apr 2025 – Jul 2025",
    story: {
      created: {
        statement: "I built the market map that lets demand creation plan region by region.",
        body: [
          "Sashimi (Sales Analytics & Strategic Holistic Integrated Marketing Intelligence) is a datamart of national statistics from 2015 to 2024 and five linked Tableau dashboards that put demography, economy and workforce next to sales.",
        ],
      },
      thinking: {
        statement: "I start from the question, then find the data that answers it.",
        body: [
          "Monitoring focused on sales, but demand creation needs to understand customers, the economy and how regions differ. Without that data, every region was planned the same way.",
          "I chose the indicators that describe those differences from Badan Pusat Statistik (BPS): birth rate, GINI ratio, inflation, population by age, children under five, exclusive breastfeeding, pregnant women, civil servants, health workers, spending per capita, regional GDP and minimum wage.",
          "The maps colour each province, and each city or district for West and Central Java, with rankings down to subdistrict level. A scatter view lets planners test how any two measures relate.",
        ],
      },
      impact: {
        statement: "I gave demand creation a way to plan each region on its own terms.",
        body: [
          "The five dashboards are linked by shared Year and Select Data filters, and published on Tableau Server and the company's internal portal.",
        ],
      },
      voices: empty,
      together: {
        statement: "I agree on what the business needs before I build anything.",
        body: [
          "I wrote the business requirements document and the dashboard mockups first, then collected the data and built the dashboards to match them.",
        ],
      },
      achievements: empty,
    },
    features: [
      { title: "Demography", description: "Population, age groups, birth rate, children under five and exclusive breastfeeding rates by area." },
      { title: "Social economy", description: "GINI ratio, minimum wage, spending per capita and regional GDP." },
      { title: "Workforce", description: "Civil servants and health workers, and civil servants as a share of the working-age population." },
      { title: "Overview", description: "A scorecard across all three categories next to sales by region." },
      { title: "Scatter relations", description: "Plot any two measures against each other, with averages and trend histograms." },
    ],
  },
  {
    slug: "fluxync",
    title: "Fluxync - NSFW Image Detection",
    category: "Machine Learning",
    year: "2024",
    summary:
      "A binary image classifier that flags NSFW images, using MobileNetV2 transfer learning to reach 95.3% test accuracy, up from 78.2% for the first model.",
    overview:
      "Fluxync classifies images as neutral or NSFW. I trained a first CNN, then moved to transfer learning with MobileNetV2 after testing NASNetMobile and ResNet50V2, and served the model through an API.",
    thumbnail: cover("upi/fluxync"),
    thumbnailFit: "contain",
    thumbnailBg: "#0e1116",
    thumbnailAlt: "Fluxync logo",
    gallery: [],
    technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "FastAPI"],
    role: "Machine Learning Engineer",
    duration: "Jun 2024 – Jul 2024",
    github: "https://github.com/calzkmal/fluxync-model",
    story: {
      created: {
        statement: "I built a model that flags NSFW images automatically.",
        body: [
          "Fluxync classifies an image as neutral or NSFW, and serves the model through an API so other apps can ask it.",
        ],
      },
      thinking: {
        statement: "When my first model stalled at 78%, I compared before I committed.",
        body: [
          "My first CNN reached 78.2% test accuracy. Rather than tuning it blindly, I moved to transfer learning and tested NASNetMobile and ResNet50V2 before choosing MobileNetV2.",
          "The 8,320 images were split into 4,480 for training, 2,560 for validation and 1,280 for testing, so the final number comes from images the model never saw.",
        ],
      },
      impact: {
        statement: "I raised test accuracy from 78.2% to 95.3%.",
        body: [
          "Measured on the 1,280 held-out test images.",
        ],
        stats: [
          { value: "95.3%", label: "Test accuracy (first model: 78.2%)" },
          { value: "8,320", label: "Images in the dataset" },
        ],
      },
      voices: empty,
      together: empty,
      achievements: empty,
    },
    features: [
      { title: "Transfer learning", description: "A MobileNetV2 base with a binary classification head." },
      { title: "Model comparison", description: "NASNetMobile and ResNet50V2 tested before choosing MobileNetV2." },
      { title: "API", description: "The model served for image predictions." },
    ],
    outcomeSummary: "Test accuracy rose from 78.2% to 95.3% on 1,280 held-out images.",
  },
  {
    slug: "seamon",
    title: "SEAmon - Seaweed Farm Trend Atlas",
    category: "Data Engineering",
    year: "2026",
    summary:
      "A web atlas for NASA Space Apps 2026 that shows how the sea around Southeast Asian seaweed farms has changed from 2003 to 2024, using NASA and Copernicus data and a trend test for each variable.",
    overview:
      "SEAmon answers the NASA Space Apps 2026 challenge \"Be An Earth System Trend Detective!\". Users pick a variable and a farming region, see its time series from 2003 to 2024, and get a trend with its rate of change and significance, plus what it means for the seaweed grown there. I built the data side: the extractor that pulls NASA and Copernicus data into Supabase, the long-term trend analysis, and the Trend Detective flow in the dashboard.",
    thumbnail: cover("nasa/seamon"),
    thumbnailFit: "contain",
    thumbnailBg: "#081823",
    thumbnailAlt: "SEAmon globe over Southeast Asia",
    gallery: [],
    technologies: ["Python", "NASA MUR SST", "GPM IMERG", "NASA POWER", "Copernicus Marine", "Supabase", "three.js", "Cloudflare Workers"],
    role: "Data Engineer",
    duration: "Nov 2026",
    github: "https://github.com/De-Voeux/nasa-cctw-web",
    demo: "https://seamon.seagis.app",
    showcase: seamonShowcase,
    story: {
      created: {
        statement: "I turned 22 years of satellite data into answers a seaweed farmer can read.",
        image: { src: "/images/projects/nasa/seamon/hackathonday.webp", alt: "The SEAmon team building on their laptops around a café table at night" },
        body: [
          "Seaweed farmers and researchers in Southeast Asia have no simple way to see how the sea around their farms has changed. The data exists, but in different formats, resolutions and time ranges.",
          "SEAmon is a web atlas: pick a variable and a farming region, see its time series from 2003 to 2024, and get the trend, its rate of change and what it means for the seaweed grown there. I built the data side: the extractor, the trend analysis and the Trend Detective flow.",
        ],
      },
      thinking: {
        statement: "I'd rather say what the data can't show than pretend it can.",
        image: { src: "/images/projects/nasa/seamon/day1.webp", alt: "The team around a meeting table with laptops on the first hackathon day" },
        body: [
          "Values describe the open sea around a region, not a single farm, and the panel says plainly that the data cannot detect disease or pathogens.",
          "Missing months stay missing instead of being filled with zeros, the extractor plans size and cost before any download, and every trend is tested with Mann-Kendall and Sen's slope with a 95% confidence interval.",
        ],
      },
      impact: {
        statement: "The data shows the sea warming and its pH falling around Southeast Asia's seaweed farms.",
        image: { src: "/images/projects/nasa/seamon/ocean.webp", alt: "Open sea spraying past a boat, with an island on the horizon" },
        body: [
          "Sea temperature and air temperature rise clearly in almost every region, and pH falls clearly in all of them. A daily job keeps the data topped up and fills missed days.",
        ],
        stats: [
          { value: "215,424", label: "Monthly rows loaded into Supabase" },
          { value: "22 years", label: "Of data per zone (2003–2024)" },
          { value: "19", label: "Seaweed farming regions" },
        ],
      },
      voices: empty,
      together: {
        statement: "I built the data side so the rest of the team could build on it.",
        image: { src: "/images/projects/nasa/seamon/team.webp", alt: "The SEAmon team posing in front of a screen showing a satellite map" },
        body: [
          "I owned the pipeline from NASA and Copernicus into Supabase and the analysis on top, and added the trend and safe-range tools to the team's Ask SEAmon assistant.",
        ],
      },
      achievements: {
        statement: "I took on NASA's challenge to become an Earth System Trend Detective.",
        image: { src: "/images/projects/nasa/seamon/certif.webp", alt: "NASA Space Apps Challenge 2026 certificate, Galactic Problem Solver" },
        body: [
          "SEAmon was built for NASA Space Apps 2026, answering the challenge \"Be An Earth System Trend Detective!\".",
        ],
      },
    },
    features: [
      { title: "Trend Detective", description: "A guided three-step flow: pick a question such as \"Is the sea getting warmer?\", pick a place, and read the answer with a chart, the trend line and a comparison across all regions." },
      { title: "Long-term change cards", description: "Each region shows Rising, Falling or No clear trend for every variable from 2003 to 2024." },
      { title: "Species safe ranges", description: "Sea temperature and salinity are checked against provisional ranges for each seaweed species reported in the region, with their sources." },
      { title: "What the data cannot show", description: "The panel states plainly that the data cannot detect disease or pathogens." },
    ],
    outcomeSummary:
      "Sea temperature and air temperature rise clearly in almost every region, and pH falls clearly in all of them.",
  },
];
/** Projects shown on the site. Set `archived: true` on an entry to hide it everywhere. */
export const projects: Project[] = allProjects.filter((p) => !p.archived);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
