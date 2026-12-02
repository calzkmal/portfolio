import type { Project } from "@/types";

/**
 * Portfolio projects, based on the "Projects" section of the CV.
 *
 * To add a project: copy one entry and change the `slug` (it becomes the URL:
 * /projects/<slug>). Images live in /public/images/projects/<folder>/.
 * Add real screenshots to `gallery` (recommended 1600×1000). Sections whose
 * list is empty (problem, features, outcomes…) are hidden on the detail page.
 */

const cover = (folder: string) => `/images/projects/${folder}/cover.webp`;

/** Every project, including archived ones. Use `projects` below for anything shown on the site. */
export const allProjects: Project[] = [
  {
    slug: "seagis",
    featured: true,
    title: "Seagis iOS App",
    category: "Data Engineering",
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
    problem: [],
    objectives: [
      "Integrate IoT temperature readings with regional data.",
      "Keep data traceable and aligned on an hourly basis.",
      "Define a clear implementation scope with testable requirements.",
    ],
    solution: [
      "I built an environmental data pipeline that integrates IoT temperature readings and regional data, and designed data contracts and quality checks so the data stays traceable and aligned hour by hour.",
      "I applied Spec-Driven Development (SDD) to define the implementation scope and testable requirements.",
    ],
    features: [
      { title: "IoT + regional data", description: "Temperature readings from IoT devices joined with regional data." },
      { title: "Data contracts", description: "Defined contracts describe what each data source must provide." },
      { title: "Quality checks", description: "Checks keep the data traceable and aligned hour by hour." },
    ],
    contributions: [
      "Built the environmental data pipeline.",
      "Designed the data contracts and quality checks.",
      "Applied Spec-Driven Development to scope the implementation and its requirements.",
    ],
    outcomes: [],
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
    problem: [],
    objectives: [
      "Classify WAV recordings into five respiratory sound classes.",
      "Serve predictions through a REST API.",
    ],
    solution: [
      "I developed an audio feature extraction pipeline using MFCC, Mel spectrograms and chroma features, and trained the classifier with TensorFlow and Keras.",
      "A Flask API accepts WAV recordings, runs them through the pipeline and returns a prediction across the five classes.",
    ],
    features: [
      { title: "Audio feature extraction", description: "MFCC, Mel spectrogram and chroma features extracted with Librosa." },
      { title: "Five-class prediction", description: "Each recording is classified into one of five respiratory sound classes." },
      { title: "REST API", description: "A Flask endpoint takes a WAV file and returns the prediction." },
    ],
    contributions: [
      "Built the audio feature extraction pipeline.",
      "Built the Flask API that processes recordings and returns predictions.",
    ],
    outcomes: [
      { value: "1st", label: "Place at TSDN 2024" },
      { value: "5", label: "Respiratory sound classes" },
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
    problem: [],
    objectives: [
      "Generate emotion-aware motivational text for students.",
      "Measure the improvement over the base model.",
    ],
    solution: [
      "I fine-tuned Llama 3.2 1B with LoRA (PEFT, Unsloth) and evaluated it with ROUGE and BERTScore on 112 test examples.",
    ],
    features: [
      { title: "LoRA fine-tuning", description: "Parameter-efficient fine-tuning of Llama 3.2 1B." },
      { title: "Affective generation", description: "Motivational text that takes the student's emotion into account." },
      { title: "Evaluation", description: "Compared against the base model with ROUGE and BERTScore." },
    ],
    contributions: [
      "Fine-tuned Llama 3.2 1B using LoRA.",
      "Evaluated the model against the base model on 112 test examples.",
    ],
    outcomes: [
      { value: "0.7238", label: "BERTScore F1 (base model: 0.6878)" },
      { value: "112", label: "Test examples evaluated" },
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
    problem: [
      "Organizers need a simple way to create collection events, say which clothes they accept and track capacity and donors.",
      "Donors often don't know whether their clothes qualify, which parts must be removed, or how to label the parcel.",
    ],
    objectives: [
      "Let donors join an event without installing the full app.",
      "Check clothing eligibility on the device before it is sent.",
      "Give every parcel a label the organizer can match to a booking.",
    ],
    solution: [
      "The main app is for organizers: a dashboard, a three-step event setup with a map location picker, donation categories and capacity.",
      "The App Clip is for donors: event details, a donor form, an on-device clothing scan, a shipping method and a QR label to share.",
      "I prototyped the clothing check separately first (Vision FeaturePrint with a small classifier on top), tested it by pointing a phone at clothes, then ported it into the app.",
    ],
    features: [
      { title: "Organizer app", description: "Create events with location, accepted categories and capacity, and see a recap." },
      { title: "Donor App Clip", description: "Opens straight into an event, with no full install needed." },
      { title: "On-device clothing scan", description: "The camera checks clothing with Vision, and shows checking, accepted and rejected states." },
      { title: "QR parcel label", description: "A label with a QR code, exported through the share sheet." },
    ],
    contributions: [
      "Built the clothing scan: the Vision FeaturePrint prototype and its port into the App Clip.",
      "Redesigned the scan camera and built the scan result sheet.",
      "Built the label export through the share sheet.",
      "Added SwiftLint to the build phase.",
    ],
    outcomes: [],
  },
  {
    slug: "lilo",
    title: "LILO - Lights In Lights Out",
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
    problem: [],
    objectives: [
      "Build tension from limited light, limited lives and sound.",
      "Make it playable with touch controls on a phone.",
    ],
    solution: [
      "The flashlight is the main resource: it shows the way but its battery runs down, so spare batteries have to be found.",
      "Noise is a mechanic. Sprinting is louder, and the creature can hear the player and investigate or give chase, so hiding is part of play.",
      "Three office floors, each locked behind an access key, are tied together with story scenes that branch.",
    ],
    features: [
      { title: "Flashlight and batteries", description: "Light to see by, with a charge that runs low and batteries to find." },
      { title: "Sound-driven creature", description: "The creature hears the player's noise and may investigate or chase." },
      { title: "Hiding spots", description: "A context button to hide when danger is close, and to leave again." },
      { title: "Three floors and branching story", description: "Each floor needs its access key; story scenes have branching outcomes." },
      { title: "Touch controls", description: "An on-screen joystick, pushed further to sprint." },
    ],
    contributions: [
      "Developed the game in Unity as the team's game developer.",
      "Shipped builds to testers through TestFlight.",
    ],
    outcomes: [],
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
    problem: [],
    objectives: [
      "Make a real casting and reeling motion the input.",
      "Keep the phone a pure controller and put the whole game on the Mac.",
    ],
    solution: [
      "One rule shaped the design: the rod is an input device and the world is the game. The iPhone only captures motion, calibration and cast or reel intent, shows its connection and plays haptics.",
      "Motion from Core Motion is read into rod states and cast results in a shared Swift package, so both apps agree on the same contracts.",
      "The iPhone connects to the Mac over Core Bluetooth. The Mac runs the game as a state machine: connect, calibrate, cast, splash, bite, fight, then catch or escape.",
    ],
    features: [
      { title: "Phone as rod", description: "Casting and reeling are read from the iPhone's motion sensors." },
      { title: "Bluetooth link", description: "The rod streams to the Mac over Core Bluetooth." },
      { title: "Haptic fight", description: "Bites and line tension are felt through Core Haptics." },
      { title: "RealityKit world", description: "The lake, fish, cast meter, line tension and results live on the Mac." },
    ],
    contributions: [
      "Built the motion pipeline from tested prototypes of Core Haptics and rod motion.",
      "Built the Bluetooth link between rod and world.",
      "Built the fishing game on the Mac, from calibration to catch.",
    ],
    outcomes: [],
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
    problem: [],
    objectives: [
      "Turn poker hands into a fast falling-block puzzle.",
      "Reward planning, variety and cascades, and chase a personal best.",
    ],
    solution: [
      "SwiftUI draws the screens and HUD and SpriteKit runs the board. Each placement is scanned for poker hands, cleared, dropped by gravity and scanned again until the board settles.",
      "A Joker clear holds new cards and input until its animation ends. Pausing freezes timers and resuming keeps the time left.",
      "The project is generated from a single XcodeGen spec and covered by unit and UI tests.",
    ],
    features: [
      { title: "Poker-hand matching", description: "Hands clear in both directions; a regular Flush clears only across." },
      { title: "Cascades", description: "Cards fall after a clear and can set off further matches." },
      { title: "Joker", description: "A rescue resource that clears cards when the board gets tight." },
      { title: "Frenzy", description: "A mode that raises the tempo, with a 2× score multiplier." },
      { title: "Accessibility", description: "Supports large text and reduced motion, with saved sound, music and haptics settings." },
    ],
    contributions: [
      "Built the game in Swift with SwiftUI and SpriteKit.",
      "Implemented all 27 gameplay and quality tickets, each in its own commit.",
      "Covered the game with 39 unit tests and 2 UI smoke tests.",
    ],
    outcomes: [
      { value: "3rd", label: "Place at the Very Disco Local Game Jam" },
      { value: "41", label: "Automated tests (39 unit, 2 UI)" },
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
    problem: [],
    objectives: [
      "Produce forecast articles from live market data and news.",
      "Keep every article compliant, sourced and SEO-ready.",
      "Keep scraping and LLM costs down.",
    ],
    solution: [
      "A two-stage pipeline turns market APIs and scraped news into forecast articles, written by 9 section agents.",
      "Typed JSON data contracts, 18+ reusable prompt modules and 10+ QA reviewers keep the output consistent, and a fail-closed verifier gate checks compliance, sourcing and SEO rules before anything goes out.",
      "Relevance filtering and deduplication run before scraping, and token usage was trimmed across the workflows.",
    ],
    features: [
      { title: "Forecast pipeline", description: "Market APIs and scraped news become forecast articles through 9 section agents." },
      { title: "QA reviewers", description: "10+ reviewer agents and 18+ reusable prompt modules." },
      { title: "Verifier gate", description: "A fail-closed check for compliance, sourcing and SEO rules." },
      { title: "Guide generator", description: "A Claude Code skill that produced 53 technical-analysis guides from a Jira queue, with fact-checking and a 20+ item compliance checklist." },
    ],
    contributions: [
      "Architected 4 production workflows and 20+ AI agents.",
      "Designed the data contracts, prompt modules, QA reviewers and verifier gate.",
      "Cut web scraping costs by about 50% and trimmed LLM token usage.",
      "Built the Claude Code skill that produced 53 technical-analysis guides end to end.",
    ],
    outcomes: [
      { value: "~50%", label: "Lower web scraping costs" },
      { value: "20+", label: "AI agents across 4 production workflows" },
      { value: "53", label: "Technical-analysis guides produced" },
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
    problem: [
      "Performance analysis relied mostly on sales data, with no proper external data on the economy to plan against.",
    ],
    objectives: [
      "Bring Indonesia's economic and financial statistics into one analysis-ready dataset.",
      "Make them readable in a dashboard published to the company's internal portal.",
    ],
    solution: [
      "I collected 12 SEKI categories, transformed them into a consistent dataset and visualized them in Tableau.",
      "The dashboard was published to Tableau Server and the company's internal portal.",
    ],
    features: [
      {
        title: "12 categories",
        description:
          "GDP, interest rates, inflation, the consumer price index for 90 cities, exchange rates, savings, exports and imports, foreign reserves, the current account, trade price indices and investment.",
      },
      { title: "Tableau dashboard", description: "Published to Tableau Server and the internal portal." },
    ],
    contributions: [
      "Collected and transformed the SEKI data.",
      "Built and published the Tableau dashboard.",
    ],
    outcomes: [],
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
    problem: [
      "Monitoring and analysis focused on sales data, while demand creation needs to understand customers, the economy and regional differences.",
      "Without that data, demand creation was planned the same way everywhere, with no prior analysis.",
    ],
    objectives: [
      "Collect external data from many sources into one datamart.",
      "Build reports and analysis to plan demand creation activities.",
      "Let activities be tailored to each region's characteristics.",
    ],
    solution: [
      "Statistics from Badan Pusat Statistik (BPS), 2015 to 2024, were collected and processed: birth rate, GINI ratio, inflation, population by age, children under five, exclusive breastfeeding, pregnant women, civil servants, health workers, spending per capita, regional GDP and minimum wage.",
      "These sit in a datamart next to existing sales data, and feed five Tableau dashboards linked by navigation and shared Year and Select Data filters.",
      "Maps colour each province, and city or district for West and Central Java, by the selected measure, with rankings down to subdistrict level.",
    ],
    features: [
      { title: "Demography", description: "Population, age groups, birth rate, children under five and exclusive breastfeeding rates by area." },
      { title: "Social economy", description: "GINI ratio, minimum wage, spending per capita and regional GDP." },
      { title: "Workforce", description: "Civil servants and health workers, and civil servants as a share of the working-age population." },
      { title: "Overview", description: "A scorecard across all three categories next to sales by region." },
      { title: "Scatter relations", description: "Plot any two measures against each other, with averages and trend histograms." },
    ],
    contributions: [
      "Wrote the business requirements document and dashboard mockups.",
      "Collected and transformed the external data for the datamart.",
      "Built the five Tableau dashboards and published them to Tableau Server and the internal portal.",
    ],
    outcomes: [],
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
    problem: [],
    objectives: ["Classify images as neutral or NSFW.", "Improve on the first model's accuracy."],
    solution: [
      "The dataset of 8,320 images was split into 4,480 for training, 2,560 for validation and 1,280 for testing.",
      "The first model reached 78.2% test accuracy. After comparing NASNetMobile and ResNet50V2, MobileNetV2 transfer learning raised it to 95.3%.",
    ],
    features: [
      { title: "Transfer learning", description: "A MobileNetV2 base with a binary classification head." },
      { title: "Model comparison", description: "NASNetMobile and ResNet50V2 tested before choosing MobileNetV2." },
      { title: "API", description: "The model served for image predictions." },
    ],
    contributions: [
      "Trained and evaluated the classifier.",
      "Compared base models and chose MobileNetV2.",
    ],
    outcomes: [
      { value: "95.3%", label: "Test accuracy (first model: 78.2%)" },
      { value: "8,320", label: "Images in the dataset" },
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
    problem: [
      "Seaweed farmers and researchers in Southeast Asia have no simple way to see how sea temperature, rainfall, salinity or pH have changed around their farms over the long term.",
      "Satellite and ocean model data exist, but they come in different formats, resolutions and time ranges.",
    ],
    objectives: [
      "Meet the challenge brief: choose a variable, get data for a region, show a long time series, and report the rate of change and whether it is significant.",
      "Stay honest about the data: values describe the open sea around a region, not a farm, and say nothing about disease.",
    ],
    solution: [
      "A Python CLI extracts monthly data for 48 coastal zones in 19 regions: MUR sea surface temperature, GPM IMERG rainfall, NASA POWER weather, and Copernicus Marine salinity, currents, nitrate, phosphate and pH.",
      "The data is loaded into Supabase: 215,424 rows, 264 months per zone per dataset. Missing months stay missing instead of being filled with zeros.",
      "Each region gets yearly averages tested with Mann-Kendall and Sen's slope, with a 95% confidence interval and a monthly climatology.",
      "The dashboard is a three.js globe with a side panel, deployed on Cloudflare Workers.",
    ],
    features: [
      { title: "Trend Detective", description: "A guided three-step flow: pick a question such as \"Is the sea getting warmer?\", pick a place, and read the answer with a chart, the trend line and a comparison across all regions." },
      { title: "Long-term change cards", description: "Each region shows Rising, Falling or No clear trend for every variable from 2003 to 2024." },
      { title: "Species safe ranges", description: "Sea temperature and salinity are checked against provisional ranges for each seaweed species reported in the region, with their sources." },
      { title: "What the data cannot show", description: "The panel states plainly that the data cannot detect disease or pathogens." },
    ],
    contributions: [
      "Built the extractor: catalog checks, region boundaries, a size and cost plan before any download, fetch, validation and export to Supabase.",
      "Loaded and verified 22 years of monthly data for every zone.",
      "Wrote the trend analysis and the Trend Detective flow, and added the trend and safe-range tools to the Ask SEAmon assistant.",
      "Set up a daily job that tops up the newest data and fills missed days.",
    ],
    outcomes: [
      { value: "215,424", label: "Monthly rows loaded into Supabase" },
      { value: "22 years", label: "Of data per zone (2003–2024)" },
      { value: "19", label: "Seaweed farming regions" },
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
