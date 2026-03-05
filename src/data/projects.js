export const projects = [
  {
    id: "airsense",
    title: "AirSense Platform",
    subtitle: "End-to-End IoT Air Quality Monitoring",
    description:
      "A full end-to-end IoT platform for real-time indoor air quality monitoring. Built the physical sensing device, firmware, middleware pipeline, and entire web platform.",
    category: "iot",
    year: "2025",
    tech: [
      "Next.js 15",
      "Supabase",
      "Node-RED",
      "micro:bit",
      "MakeCode",
      "MQTT",
      "WebSocket",
      "Tailwind CSS",
    ],
    stats: {
      sensors: "3",
      dataPoints: "1000+",
      uptime: "99.9%",
    },
    heroImage: "/images/airsense-hero.png",
    timeline: [
      {
        step: 1,
        title: "Hardware Assembly",
        description:
          "Built the physical sensing device using a micro:bit microcontroller connected to CO2, temperature, and humidity sensors. Designed a compact enclosure for deployment.",
        chips: ["micro:bit", "Sensors", "Hardware"],
      },
      {
        step: 2,
        title: "Firmware Development",
        description:
          "Wrote the firmware in MakeCode to read sensor data at regular intervals and transmit via serial connection. Implemented power optimization for continuous operation.",
        chips: ["MakeCode", "Firmware", "Serial"],
      },
      {
        step: 3,
        title: "Middleware Pipeline",
        description:
          "Set up a Node-RED middleware pipeline for data ingestion via HTTP and WebSocket. Implemented data validation, transformation, and routing to the database.",
        chips: ["Node-RED", "HTTP", "WebSocket"],
      },
      {
        step: 4,
        title: "Database Architecture",
        description:
          "Designed the Supabase PostgreSQL schema with Row Level Security. Created tables for sensor readings, devices, and user preferences with proper indexing.",
        chips: ["Supabase", "PostgreSQL", "RLS"],
      },
      {
        step: 5,
        title: "Web Platform",
        description:
          "Built the entire web platform using Next.js 15 with App Router, Supabase Auth, and Tailwind CSS. Implemented real-time dashboard with live data streaming.",
        chips: ["Next.js 15", "Tailwind", "Real-time"],
      },
      {
        step: 6,
        title: "Air Quality Algorithm",
        description:
          "Developed a weighted air quality score algorithm: CO2 (40%), temperature (30%), humidity (30%). Created color-coded alerts and smart recommendations.",
        chips: ["Algorithm", "Scoring", "Alerts"],
      },
    ],
    contributions: [
      "Solo full-stack development from concept to deployment",
      "Physical hardware assembly and firmware programming",
      "Real-time data pipeline architecture",
      "Air quality scoring algorithm design",
    ],
    outcomes: [
      "Live public dashboard with sub-second latency",
      "Automated alerts for poor air quality conditions",
      "Historical data analysis and trend visualization",
      "Mobile-responsive interface for monitoring on-the-go",
    ],
  },
  {
    id: "research-quiz",
    title: "Research Quiz Platform",
    subtitle: "Academic Data Collection System",
    description:
      "A full-stack MERN application enabling researchers to publish artefact-based quizzes for academic data collection with configurable response types.",
    category: "research",
    year: "2025",
    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST API",
      "Multer",
      "JWT Auth",
    ],
    stats: {
      interfaces: "2",
      inputTypes: "3",
      mediaTypes: "4",
    },
    heroImage: "/images/research-hero.png",
    timeline: [
      {
        step: 1,
        title: "Requirements Analysis",
        description:
          "Collaborated with researchers to understand data collection needs. Identified requirements for multi-media artefacts and flexible response formats.",
        chips: ["Research", "Analysis", "Planning"],
      },
      {
        step: 2,
        title: "Database Schema Design",
        description:
          "Designed MongoDB schema to support quizzes, questions with multiple artefacts, and structured responses. Implemented proper document relationships.",
        chips: ["MongoDB", "Schema", "NoSQL"],
      },
      {
        step: 3,
        title: "REST API Development",
        description:
          "Built the full Express/Node.js REST API including multi-file upload handling with Multer. Implemented authentication and role-based access control.",
        chips: ["Express", "Node.js", "REST"],
      },
      {
        step: 4,
        title: "Researcher Interface",
        description:
          "Developed the researcher-facing React interface for quiz authoring. Built drag-and-drop media upload, question builder, and response type configuration.",
        chips: ["React", "UI/UX", "Forms"],
      },
      {
        step: 5,
        title: "Participant Interface",
        description:
          "Created a separate participant-facing interface optimized for data collection. Implemented progress tracking and response validation.",
        chips: ["React", "Accessibility", "UX"],
      },
      {
        step: 6,
        title: "Data Export System",
        description:
          "Built structured response export functionality for researchers. Implemented CSV and JSON export with proper data formatting for analysis.",
        chips: ["Export", "CSV", "JSON"],
      },
    ],
    contributions: [
      "Full-stack architecture design and implementation",
      "Multi-file upload system with validation",
      "Role-based access control implementation",
      "Dual interface development (researcher + participant)",
    ],
    outcomes: [
      "Supports 4 media types: images, video, audio, documents",
      "3 configurable input types: rating scales, toggles, text",
      "Structured data export for academic analysis",
      "Secure authentication with JWT tokens",
    ],
  },
];

export const personalInfo = {
  name: "Saif Rana",
  title: "Full-Stack Developer",
  tagline: "Building products from idea to production.",
  location: "NTNU Gjovik, Norway",
  email: "contact@saifrana.dev",
  bio: "Web development & computer science student in my final semester at NTNU Gjovik, Norway. Full-stack developer with a strong focus on building products from 0 to 1 - taking ideas from concept to fully deployed, working applications. Experienced across the entire stack with a specialization in full stack development.",
  stats: [
    { value: "5+", label: "Years Experience" },
    { value: "10+", label: "Projects Built" },
    { value: "5+", label: "Technologies" },
  ],
  skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    backend: ["Node.js", "Express", "REST APIs", "WebSocket"],
    database: ["MongoDB", "PostgreSQL", "Supabase"],
    iot: ["Node-RED", "micro:bit", "MakeCode", "MQTT"],
    tools: ["Git", "Vercel", "Supabase Auth", "Figma"],
  },
};
