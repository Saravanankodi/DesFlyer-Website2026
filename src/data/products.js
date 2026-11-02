// ============================================================
// DESFLYER PRODUCTS
// ============================================================
// Each product has its own:
// - name
// - description
// - technologies
// - image
// - website
//
// "website" is used by Products.jsx when the user clicks
// "View Details".
// ============================================================

export const products = [
  // ==========================================================
  // 01 — TAMIL PRINTER
  // ==========================================================
 {
    slug: "chatbot",
    name: "AI Chatbot",
    category: "AI & Automation",
    description:
      "An intelligent conversational assistant that answers questions, guides users, and automates customer support around the clock.",
    technologies: ["React", "Node.js", "AI"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "screenshot-application",
    name: "Screenshot Application",
    category: "Productivity",
    description:
      "A lightweight desktop application for capturing screenshots, organizing visual references, and sharing screen content efficiently.",
    technologies: ["React", "Electron", "Desktop"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "study-valet",
    name: "Study Valet",
    category: "Education",
    description:
      "A student productivity platform for organizing study schedules, tracking learning goals, managing notes, and staying on top of assignments.",
    technologies: ["React", "Firebase", "Education"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "freelancing-platform",
    name: "Freelancing Platform",
    category: "Freelancing",
    description:
      "A platform connecting clients with freelancers to discover projects, showcase skills, manage proposals, and coordinate work.",
    technologies: ["React", "Node.js", "MongoDB"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "finding-blood",
    name: "Finding Blood",
    category: "Healthcare",
    description:
      "A blood donor discovery system that helps people find compatible donor listings, locate nearby donation resources, and connect during urgent needs.",
    technologies: ["React", "Firebase", "Maps"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "attendance-system",
    name: "Attendance Management System",
    category: "Management",
    description:
      "A centralized attendance solution for recording attendance, monitoring participation, managing records, and generating attendance summaries.",
    technologies: ["React", "Node.js", "Database"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "report-system",
    name: "Report Management System",
    category: "Management",
    description:
      "A reporting platform for collecting records, organizing operational data, generating structured reports, and tracking important metrics.",
    technologies: ["React", "Analytics", "Database"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "invoice-management-system",
    name: "Invoice Management System",
    category: "Billing",
    description:
      "A business billing solution for creating invoices, managing customers, tracking payments, and maintaining organized financial records.",
    technologies: ["React", "Node.js", "MySQL"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "printer-invoice",
    name: "Printer Invoice",
    category: "Billing",
    description:
      "A dedicated invoicing solution for printing businesses to prepare customer bills, manage print orders, calculate charges, and maintain transaction history.",
    technologies: ["React", "Electron", "MySQL"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  {
    slug: "email-automations",
    name: "Email Automations",
    category: "Email Automation",
    description:
      "An email workflow platform for automating scheduled messages, customer follow-ups, notifications, and personalized communication sequences.",
    technologies: ["React", "Node.js", "Email API"],
    image: "/images/portfolio/products.webp",
    website: "#",
    comingSoon: false,
  },
  // ==========================================================
  // 05 — COMING SOON
  // ==========================================================

  {
    slug: "product-slot-1",
    name: "Product Slot 01",
    category: "Coming Soon",

    description:
      "A new DesFlyer product is in the works — check back soon.",

    technologies: [],

    // YOUR IMAGE
    image: "/images/portfolio/bg.png",

    website: null,

    isPlaceholder: true,
    comingSoon: true,
  },

  // ==========================================================
  // 06 — COMING SOON
  // ==========================================================

  {
    slug: "product-slot-2",
    name: "Product Slot 02",
    category: "Coming Soon",

    description:
      "A new DesFlyer product is in the works — check back soon.",

    technologies: [],

    // YOUR IMAGE
    image: "/images/portfolio/logo.png",

    website: null,

    isPlaceholder: true,
    comingSoon: true,
  },

  // ==========================================================
  // 07 — COMING SOON
  // ==========================================================

  {
    slug: "product-slot-3",
    name: "Product Slot 03",
    category: "Coming Soon",

    description:
      "A new DesFlyer product is in the works — check back soon.",

    technologies: [],

    // YOUR IMAGE
    image: "/images/portfolio/job.png",

    website: null,

    isPlaceholder: true,
    comingSoon: true,
  },
];

// ============================================================
// PRODUCT CATEGORIES
// ============================================================

export const productCategories = [
  "All",
  ...new Set(
    products
      .filter((product) => !product.comingSoon)
      .map((product) => product.category)
  ),
];