#!/usr/bin/env node

/**
 * GreenIQ Project Overview PDF Generator
 * 
 * Generates a comprehensive, beginner-friendly PDF document that explains
 * the entire GreenIQ project — perfect for preparing for job interviews.
 * 
 * Usage: node scripts/generate-interview-pdf.js
 * Output: GreenIQ_Project_Overview.pdf in the project root
 */

const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// ─── Helper: Color Palette ───────────────────────────────────────────────────
const COLORS = {
  primary: "#059669",      // emerald-600
  primaryDark: "#047857",  // emerald-700
  primaryLight: "#d1fae5", // emerald-100
  dark: "#0f172a",         // slate-900
  darkCard: "#1e293b",     // slate-800
  darkBorder: "#334155",   // slate-700
  darkText: "#e2e8f0",     // slate-200
  darkMuted: "#94a3b8",    // slate-400
  text: "#1e293b",         // slate-800
  textMuted: "#64748b",    // slate-500
  white: "#ffffff",
  offWhite: "#f8fafc",     // slate-50
  accent: "#7c3aed",       // purple-600
  accentLight: "#ede9fe",  // purple-100
  blue: "#2563eb",
  blueLight: "#dbeafe",
  amber: "#d97706",
  amberLight: "#fef3c7",
  red: "#dc2626",
  redLight: "#fee2e2",
  gray50: "#f9fafb",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray300: "#d1d5db",
  gray400: "#9ca3af",
};

// ─── Helper Functions ────────────────────────────────────────────────────────

function addPageHeader(doc, title) {
  doc
    .fontSize(16)
    .fillColor(COLORS.primary)
    .font("Helvetica-Bold")
    .text("GreenIQ", { continued: true })
    .font("Helvetica")
    .fillColor(COLORS.textMuted)
    .text("  |  Project Overview", { continued: false });
  
  doc
    .moveDown(0.3)
    .fontSize(11)
    .fillColor(COLORS.textMuted)
    .text(title, { continued: false });
  
  // Divider
  doc
    .moveDown(0.3)
    .strokeColor(COLORS.primaryLight)
    .lineWidth(2)
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.width - doc.page.margins.right, doc.y)
    .stroke();
  
  doc.moveDown(0.8);
}

function addSectionTitle(doc, number, title) {
  doc
    .moveDown(0.5)
    .fontSize(20)
    .fillColor(COLORS.primary)
    .font("Helvetica-Bold")
    .text(`${number}. ${title}`, { continued: false });
  
  doc
    .strokeColor(COLORS.primary)
    .lineWidth(1.5)
    .moveTo(doc.page.margins.left, doc.y + 2)
    .lineTo(doc.page.margins.left + 80, doc.y + 2)
    .stroke();
  
  doc.moveDown(0.8);
}

function addSubTitle(doc, title) {
  doc
    .moveDown(0.4)
    .fontSize(15)
    .fillColor(COLORS.text)
    .font("Helvetica-Bold")
    .text(title, { continued: false });
  doc.moveDown(0.3);
}

function addSubSubTitle(doc, title) {
  doc
    .moveDown(0.3)
    .fontSize(12)
    .fillColor(COLORS.primaryDark)
    .font("Helvetica-Bold")
    .text(title, { continued: false });
  doc.moveDown(0.2);
}

function addBody(doc, text) {
  doc
    .fontSize(10.5)
    .fillColor(COLORS.text)
    .font("Helvetica")
    .text(text, {
      align: "justify",
      lineGap: 4,
    });
  doc.moveDown(0.3);
}

function addBullet(doc, text, indent = 20, bold = false) {
  doc
    .fontSize(10)
    .fillColor(COLORS.text)
    .font(bold ? "Helvetica-Bold" : "Helvetica");
  
  doc.moveDown(0.15);
  doc.text(`  •  ${text}`, { indent, lineGap: 3 });
}

function addCodeBlock(doc, code, indent = 20) {
  doc
    .moveDown(0.2)
    .fontSize(8.5)
    .fillColor(COLORS.textMuted)
    .font("Courier");
  
  // Background
  const lines = code.split("\n");
  const lineHeight = 12;
  const blockHeight = lines.length * lineHeight + 10;
  const x = doc.page.margins.left + indent - 5;
  const y = doc.y;
  
  // Check if we need a new page
  if (y + blockHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
    addPageHeader(doc, "GreenIQ Project Overview (continued)");
  }
  
  doc
    .rect(x, doc.y, doc.page.width - doc.page.margins.left - doc.page.margins.right - indent + 5, blockHeight)
    .fill(COLORS.gray50);
  
  doc.fillColor(COLORS.textMuted);
  lines.forEach((line) => {
    doc.text(line, x + 5, doc.y, { lineGap: 1 });
  });
  
  doc.moveDown(0.5);
}

function addInfoBox(doc, title, items) {
  const boxY = doc.y;
  const boxX = doc.page.margins.left;
  const boxWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  
  // Estimate height
  let estimatedHeight = 30;
  items.forEach((item) => {
    estimatedHeight += 20;
  });
  
  // Check page break
  if (boxY + estimatedHeight > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
    addPageHeader(doc, "GreenIQ Project Overview (continued)");
  }
  
  doc
    .rect(boxX, doc.y, boxWidth, estimatedHeight)
    .fill(COLORS.primaryLight);
  
  doc
    .fillColor(COLORS.primaryDark)
    .font("Helvetica-Bold")
    .fontSize(10)
    .text(title, boxX + 10, doc.y + 8);
  
  doc
    .fillColor(COLORS.text)
    .font("Helvetica")
    .fontSize(9.5);
  
  const startY = doc.y + 5;
  items.forEach((item, i) => {
    doc.text(`▸ ${item}`, boxX + 10, startY + 22 + i * 20);
  });
  
  doc.y = startY + estimatedHeight - 5;
  doc.moveDown(0.5);
}

function addNote(doc, text) {
  const y = doc.y;
  doc.moveDown(0.2);
  
  doc
    .fontSize(9.5)
    .fillColor(COLORS.blue)
    .font("Helvetica-Oblique")
    .text(`💡 ${text}`, {
      indent: 15,
      lineGap: 3,
    });
  
  doc.moveDown(0.3);
}

function checkPageBreak(doc, neededSpace = 100) {
  if (doc.y + neededSpace > doc.page.height - doc.page.margins.bottom) {
    doc.addPage();
    addPageHeader(doc, "GreenIQ Project Overview (continued)");
    return true;
  }
  return false;
}

// ─── Main PDF Generation ─────────────────────────────────────────────────────

async function generatePDF() {
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 50, bottom: 50, left: 55, right: 55 },
    info: {
      Title: "GreenIQ - Complete Project Overview for Job Interviews",
      Author: "GreenIQ Team",
      Subject: "GreenIQ E-Learning Platform Project Documentation",
      Keywords: "GreenIQ, e-learning, project, interview, React, Node.js, Prisma",
    },
  });

  const outputPath = path.resolve(__dirname, "..", "GreenIQ_Project_Overview.pdf");
  const stream = fs.createWriteStream(outputPath);
  doc.pipe(stream);

  // ═══════════════════════════════════════════════════════════════════════════
  // COVER PAGE
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc
    .rect(0, 0, doc.page.width, doc.page.height)
    .fill(COLORS.dark);
  
  // Decorative gradient bar at top
  doc
    .rect(0, 0, doc.page.width, 6)
    .fill(COLORS.primary);
  
  // Big title area
  doc
    .fillColor(COLORS.white)
    .fontSize(42)
    .font("Helvetica-Bold");
  
  doc.moveDown(5);
  doc.text("GreenIQ", { align: "center" });
  
  doc
    .fillColor(COLORS.primary)
    .fontSize(24)
    .font("Helvetica");
  doc.text("E-Learning Platform", { align: "center" });
  
  doc.moveDown(1.5);
  
  // Light divider
  doc
    .strokeColor(COLORS.darkBorder)
    .lineWidth(1)
    .moveTo(150, doc.y)
    .lineTo(doc.page.width - 150, doc.y)
    .stroke();
  
  doc.moveDown(1.5);
  
  doc
    .fillColor(COLORS.darkMuted)
    .fontSize(16)
    .font("Helvetica")
    .text("Complete Project Overview", { align: "center" });
  
  doc.moveDown(0.5);
  
  doc
    .fontSize(13)
    .fillColor(COLORS.darkMuted)
    .text("A Beginner-Friendly Guide for Job Interviews", { align: "center" });
  
  doc.moveDown(4);
  
  // Features list on cover
  const features = [
    "React + Vite Frontend",
    "Node.js + Express Backend",
    "Prisma ORM + SQLite/PostgreSQL",
    "JWT Authentication",
    "AI-Powered Chatbot (Sathi)",
    "1:1 Mentorship System",
    "Online Tests & Assessments",
    "Attendance & Fee Management",
    "Docker Deployment",
    "CI/CD Pipeline",
  ];
  
  doc.fontSize(10).fillColor(COLORS.darkMuted).font("Helvetica");
  const col1 = features.slice(0, 5);
  const col2 = features.slice(5);
  
  col1.forEach((f, i) => {
    doc.text(`  ✓  ${f}`, 100, doc.y);
  });
  
  const rightX = doc.page.width / 2 + 50;
  col2.forEach((f, i) => {
    doc.text(`  ✓  ${f}`, rightX, 460 + i * 18);
  });
  
  // Footer on cover
  doc
    .fillColor(COLORS.darkMuted)
    .fontSize(10)
    .text("Prepared for Job Interview Preparation", doc.page.margins.left, doc.page.height - 60, { align: "center" });
  
  doc
    .fontSize(9)
    .text(`Generated: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`, { align: "center" });

  // ═══════════════════════════════════════════════════════════════════════════
  // TABLE OF CONTENTS
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  
  doc
    .rect(0, 0, doc.page.width, doc.page.height)
    .fill(COLORS.white);
  
  doc
    .fillColor(COLORS.primary)
    .fontSize(26)
    .font("Helvetica-Bold")
    .text("Table of Contents", doc.page.margins.left, 60);
  
  doc
    .strokeColor(COLORS.primaryLight)
    .lineWidth(2)
    .moveTo(doc.page.margins.left, doc.y + 5)
    .lineTo(doc.page.margins.left + 120, doc.y + 5)
    .stroke();
  
  doc.moveDown(2);
  
  const tocItems = [
    { num: "1", title: "What is GreenIQ?", page: "3" },
    { num: "2", title: "Tech Stack Overview", page: "4" },
    { num: "3", title: "System Architecture", page: "6" },
    { num: "4", title: "Frontend Deep Dive", page: "8" },
    { num: "5", title: "Backend Deep Dive", page: "11" },
    { num: "6", title: "Database Design (Prisma Schema)", page: "14" },
    { num: "7", title: "Authentication & Authorization", page: "16" },
    { num: "8", title: "Key Features Explained", page: "18" },
    { num: "9", title: "Deployment & DevOps", page: "23" },
    { num: "10", title: "Interview Preparation Guide", page: "25" },
  ];
  
  tocItems.forEach((item, i) => {
    const y = doc.y;
    
    doc
      .fillColor(COLORS.primary)
      .fontSize(12)
      .font("Helvetica-Bold")
      .text(item.num.padStart(2, "0"), doc.page.margins.left, y);
    
    doc
      .fillColor(COLORS.text)
      .fontSize(12)
      .font("Helvetica")
      .text(item.title, doc.page.margins.left + 30, y);
    
    // Dotted leader
    const dots = ".".repeat(60);
    doc
      .fillColor(COLORS.gray300)
      .fontSize(10)
      .text(dots, doc.page.margins.left + 180, y + 2);
    
    doc
      .fillColor(COLORS.textMuted)
      .fontSize(11)
      .text(item.page, doc.page.width - doc.page.margins.right - 30, y);
    
    doc.moveDown(0.8);
  });
  
  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 1: What is GreenIQ?
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 1");
  addSectionTitle(doc, "1", "What is GreenIQ?");
  
  addBody(doc, `GreenIQ is a full-stack e-learning platform designed specifically to bridge the educational gap in rural areas. It provides a comprehensive digital ecosystem where students can access interactive courses, take assessments, connect with expert mentors, track their academic progress, and manage administrative tasks — all from a single, unified platform.`);
  
  addBody(doc, `Imagine a complete school management system combined with a modern online learning platform. That's GreenIQ. Whether you're a student trying to learn a new subject, a teacher creating tests and monitoring classroom progress, or an administrator managing fees and attendance — GreenIQ has you covered.`);
  
  addSubTitle(doc, "Why Was GreenIQ Built?");
  
  addBody(doc, `The platform was created to address the educational challenges faced by students in rural and underserved areas. Many rural schools lack access to quality educational technology, personalized mentorship, and modern assessment tools. GreenIQ brings all of this together with a simple, accessible web interface that works even on low-bandwidth connections.`);
  
  addSubTitle(doc, "Who Uses GreenIQ?");
  
  addBullet(doc, "Students — Take courses, give tests, track results & attendance, book 1:1 mentorship sessions, chat with an AI assistant, and collaborate with peers.");
  addBullet(doc, "Teachers/Mentors — Create tests, manage classroom activities, upload study materials, conduct meetings with students, and track class performance.");
  addBullet(doc, "Administrators — Manage students, faculty, classes, fees, attendance, notices, and view system-wide analytics from a central dashboard.");
  
  addSubTitle(doc, "Key Highlights");
  
  addBullet(doc, "Built with modern technologies: React, Node.js, Express, Prisma, Tailwind CSS");
  addBullet(doc, "AI-powered virtual mentor called 'Sathi' that answers student queries");
  addBullet(doc, "Role-based access control with JWT authentication");
  addBullet(doc, "Dark mode support for comfortable night-time studying");
  addBullet(doc, "PDF report generation for results, attendance, and fees");
  addBullet(doc, "Docker-based deployment with CI/CD pipeline");
  addBullet(doc, "Responsive design that works on mobile, tablet, and desktop");

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 2: Tech Stack Overview
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 2");
  addSectionTitle(doc, "2", "Tech Stack Overview");
  
  addBody(doc, `GreenIQ uses a modern JavaScript-based tech stack. The frontend and backend are completely separate (decoupled), communicating via REST APIs. This is a very common and interview-friendly architecture to discuss.`);
  
  addSubTitle(doc, "Frontend Technologies");
  
  addSubSubTitle(doc, "React 18 + Vite");
  addBody(doc, `The frontend is built with React 18, one of the most popular JavaScript libraries for building user interfaces. Instead of Create React App (CRA), we use Vite as the build tool — Vite is significantly faster because it uses native ES modules during development and Rollup for production builds.`);
  
  addSubSubTitle(doc, "Tailwind CSS");
  addBody(doc, `Styling is done with Tailwind CSS, a utility-first CSS framework. Instead of writing custom CSS for every component, we use pre-built utility classes directly in JSX (like className="text-lg font-bold text-emerald-600"). This makes styling faster and more consistent. The design system includes custom colors, font families (Inter, Merriweather), animations (shimmer, fade-in, slide-up), and dark mode support.`);
  
  addSubSubTitle(doc, "Key Frontend Libraries");
  
  addBullet(doc, "React Router DOM v6 — For client-side routing between pages (public, student, mentor, admin routes)");
  addBullet(doc, "TanStack React Query — For fetching, caching, and synchronizing server data. Provides automatic loading/error states and cache invalidation");
  addBullet(doc, "Axios — HTTP client for making API requests to the backend");
  addBullet(doc, "Framer Motion — For page transitions and animations (route transitions use AnimatePresence)");
  addBullet(doc, "MUI (Material-UI) v5 — For complex UI components like date pickers, icons, and dialogs");
  addBullet(doc, "React Hook Form — For building forms with validation");
  addBullet(doc, "React Hot Toast — For user notifications and error messages");
  addBullet(doc, "React Simple Typewriter — For the animated typing effect on the landing page");
  addBullet(doc, "Chart.js + React Chart.js 2 — For data visualization (charts on dashboard, leaderboards)");
  addBullet(doc, "jsPDF + html2canvas — For generating PDF reports (results, fees, attendance)");
  addBullet(doc, "React Icons — Icon library (Font Awesome, Material Icons, etc.)");
  addBullet(doc, "Headless UI + Radix UI — Accessible, unstyled UI primitives");
  
  doc.addPage();
  addPageHeader(doc, "Chapter 2 (continued)");
  
  addSubTitle(doc, "Backend Technologies");
  
  addSubSubTitle(doc, "Node.js + Express");
  addBody(doc, `The backend is built with Node.js using the Express framework. Express is the most popular Node.js web framework, known for its simplicity and flexibility. It handles routing, middleware, request/response processing, and error handling.`);
  
  addSubSubTitle(doc, "Prisma ORM");
  addBody(doc, `Prisma is a modern ORM (Object-Relational Mapping) tool that makes database interactions type-safe and intuitive. Instead of writing raw SQL queries, we use Prisma's auto-generated client to interact with the database. It handles migrations, schema management, and provides excellent developer tooling.`);
  
  addSubSubTitle(doc, "SQLite (Development) / PostgreSQL (Production)");
  addBody(doc, `For local development, the app uses SQLite — a file-based database that requires no setup. In production or Docker, it switches to PostgreSQL for better performance, concurrency, and reliability. Prisma makes this switch seamless by just changing the DATABASE_URL environment variable.`);
  
  addSubSubTitle(doc, "Key Backend Libraries");
  
  addBullet(doc, "bcrypt — For hashing user passwords before storing them in the database");
  addBullet(doc, "jsonwebtoken (JWT) — For generating and verifying authentication tokens");
  addBullet(doc, "Zod — For request data validation (ensures API inputs match expected schemas)");
  addBullet(doc, "Helmet — Security middleware that sets various HTTP headers to protect against common attacks");
  addBullet(doc, "Express Rate Limit — Prevents brute-force attacks by limiting requests per IP");
  addBullet(doc, "Morgan — HTTP request logger for debugging");
  addBullet(doc, "CORS — Enables cross-origin requests between frontend and backend");
  addBullet(doc, "OpenAI SDK — Integration with GPT-3.5 for the Sathi AI chatbot");
  addBullet(doc, "http-errors — For creating proper HTTP error responses");
  
  addSubTitle(doc, "Testing & Quality");
  
  addBullet(doc, "Jest — JavaScript testing framework for unit and integration tests");
  addBullet(doc, "Supertest — For testing Express HTTP endpoints");
  addBullet(doc, "Vitest — Fast Vite-native test runner for frontend unit tests");
  addBullet(doc, "React Testing Library — For testing React components");
  addBullet(doc, "Playwright — For end-to-end (E2E) browser tests");
  addBullet(doc, "ESLint — For code linting and consistency");
  
  addSubTitle(doc, "DevOps & Deployment");
  
  addBullet(doc, "Docker & Docker Compose — Containerization for consistent environments");
  addBullet(doc, "GitHub Actions — CI/CD pipeline for automated testing and linting");
  addBullet(doc, "Nginx — Reverse proxy and static file serving in production");
  addBullet(doc, "Render / Railway — Cloud platform deployment (backend)");
  addBullet(doc, "Vercel / Netlify — Frontend hosting options");

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 3: System Architecture
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 3");
  addSectionTitle(doc, "3", "System Architecture");
  
  addBody(doc, `GreenIQ follows a classic client-server architecture with a clear separation between the frontend and backend. This is a key architectural pattern to understand for interviews.`);
  
  addSubTitle(doc, "High-Level Architecture");
  
  addBody(doc, `The application has three main layers:`);
  
  addBullet(doc, "Presentation Layer (Frontend) — React app served to the user's browser. Handles UI rendering, user interactions, and state management.");
  addBullet(doc, "Application Layer (Backend API) — Express server that processes requests, runs business logic, and returns JSON responses.");
  addBullet(doc, "Data Layer (Database) — Prisma ORM talking to SQLite (dev) or PostgreSQL (prod).");
  
  addCodeBlock(doc, `┌─────────────────────────────────────────────────────────┐
│                    USER'S BROWSER                      │
│  ┌─────────────────────────────────────────────────┐  │
│  │           React Frontend (Vite)                  │  │
│  │  Pages → Components → API Calls (Axios)         │  │
│  └──────────────────────┬──────────────────────────┘  │
└─────────────────────────┼────────────────────────────┘
                          │  HTTP / REST API
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Express Backend (Node.js)                   │
│  Routes → Middlewares → Controllers → Prisma Client     │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│                   Database (SQLite/PostgreSQL)           │
│  Tables: User, Class, Subject, Test, Result, Fee, etc.  │
└─────────────────────────────────────────────────────────┘`);
  
  addSubTitle(doc, "Routing Structure");
  
  addBody(doc, `The app has three distinct user portals, each with its own routing and sidebar navigation:`);
  
  addBullet(doc, "/ (Public Routes) — Landing page, About, Contact, Login, Register, Notices");
  addBullet(doc, "/user/* (Student Routes) — Protected, requires student role. Includes courses, tests, results, attendance, fees, mentorship, chatbot, discussions, leaderboard, profile, settings");
  addBullet(doc, "/mentor/* (Mentor Routes) — Protected, requires mentor role. Includes test creation, classroom management, meetings, materials");
  addBullet(doc, "/admin/* (Admin Routes) — Protected, requires admin role. Includes dashboard, student/faculty management, attendance, fees, notices");
  
  addNote(doc, "Route protection is implemented using ProtectedRoute components that check for JWT tokens and user roles before rendering child routes.");
  
  doc.addPage();
  addPageHeader(doc, "Chapter 3 (continued)");
  
  addSubTitle(doc, "Component Architecture (Frontend)");
  
  addBody(doc, `The frontend follows a component-based architecture where pages are composed of smaller, reusable components:`);
  
  addBullet(doc, "Pages — Top-level route components (Landing, StudentResults, AdminDashboard, etc.)");
  addBullet(doc, "Components — Reusable UI pieces (Navbar, Leftbar/Sidebar, PrintTable, DownloadReport, FormInput, SkeletonLoader)");
  addBullet(doc, "Context — Global state providers (ThemeContext for dark/light mode, MUIThemeProvider for Material-UI theming)");
  addBullet(doc, "API — Service layer for all API calls, organized by domain (test/, user/, fees/, admin/, etc.)");
  addBullet(doc, "Pages/Home — Landing page components (Landing.jsx, Links.jsx, Container.jsx, Mapbox/)");
  
  addSubTitle(doc, "API Architecture (Backend)");
  
  addBody(doc, `The backend follows a layered architecture pattern:`);
  
  addBullet(doc, "Routes (v1/routes/) — Define URL endpoints and attach middleware + controllers");
  addBullet(doc, "Middlewares (v1/middlewares/) — Auth middleware (JWT verification), Validate middleware (Zod schema validation)");
  addBullet(doc, "Controllers (v1/controllers/) — Business logic organized by domain (auth/, user/, admin/, test/, meeting/, etc.)");
  addBullet(doc, "Config (v1/config/) — Environment variable loading");
  addBullet(doc, "Utils — Helper functions (customResponse for consistent API responses)");
  addBullet(doc, "Prisma — Database client initialization");
  
  addBody(doc, `The main entry point is app.js which sets up Express middleware (CORS, Helmet, Rate Limiting, Morgan logging), connects routes, and starts the server. It also handles 404 errors and global error handling.`);

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 4: Frontend Deep Dive
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 4");
  addSectionTitle(doc, "4", "Frontend Deep Dive");
  
  addBody(doc, `Let's explore the frontend in detail, understanding the key pages, components, and how they work together.`);
  
  addSubTitle(doc, "Main Entry Point (main.jsx)");
  
  addBody(doc, `The app starts at main.jsx which sets up all the global providers:`);
  
  addCodeBlock(doc, `// main.jsx — App bootstrap
<React.StrictMode>
  <ThemeProvider>          ← Dark/light mode context
    <MUIThemeWrapper>     ← MUI theme customization
      <QueryClientProvider>  ← TanStack React Query
        <LocalizationProvider> ← Date picker localization
          <App />
        </LocalizationProvider>
        <ReactQueryDevtools />  ← Debug tool for queries
      </QueryClientProvider>
    </MUIThemeWrapper>
  </ThemeProvider>
</React.StrictMode>`);
  
  addSubTitle(doc, "App.jsx — The Main Router");
  
  addBody(doc, `App.jsx is the main routing file. It defines ALL routes in one place using React Router v6. Key patterns:`);
  
  addBullet(doc, "Eager-loaded components — Landing, Login, Register, Dashboard, Navbar (small, always visible)");
  addBullet(doc, "Lazy-loaded components — All other pages are loaded on demand using React.lazy() + Suspense. This improves initial page load time by splitting the JavaScript bundle into chunks");
  addBullet(doc, "Route protection — Three ProtectedRoute components check user roles before granting access");
  addBullet(doc, "AnimatePresence — Wraps routes with Framer Motion for smooth page transitions");
  addBullet(doc, "ErrorBoundary — Catches runtime errors and shows a fallback UI");
  addBullet(doc, "Toast notifications — react-hot-toast is configured globally with custom styling");
  
  addSubTitle(doc, "Landing Page (/)");
  
  addBody(doc, `The landing page is the public face of the application. It includes:`);
  
  addBullet(doc, "Hero section with animated Typewriter effect (cycles through: 'Learn Concepts', 'Find Resources', 'Appear For Tests', etc.)");
  addBullet(doc, "Features grid showcasing 6 key features with gradient icons and hover effects");
  addBullet(doc, "Stats section showing platform metrics (10,000+ students, 500+ mentors, etc.)");
  addBullet(doc, "CTA section with demo image and feature checklist");
  addBullet(doc, "Partners section with sponsor logos");
  addBullet(doc, "Footer with quick links and social media");
  addBullet(doc, "A floating 'Sathi' AI chatbot button that opens a chat popup");
  
  doc.addPage();
  addPageHeader(doc, "Chapter 4 (continued)");
  
  addSubTitle(doc, "Dashboard Layout (Dashboard.jsx)");
  
  addBody(doc, `After login, users see a dashboard layout with:`);
  
  addBullet(doc, "Leftbar (Sidebar) — Navigation menu organized by sections (Main Menu, Academic, Learning/Teaching, Resources, Settings). Shows active route highlight, dark mode toggle, and logout button. On mobile, collapses into a hamburger menu with overlay.");
  addBullet(doc, "Navbar — Top bar with user info, role badge, and quick actions");
  addBullet(doc, "Outlet — React Router's Outlet renders the current child route's content");
  
  addSubTitle(doc, "Key Student Features");
  
  addSubSubTitle(doc, "Courses Page");
  addBody(doc, `Shows available courses based on the student's class. Uses the user API to fetch course data and displays them in a card layout.`);
  
  addSubSubTitle(doc, "Tests & Test Viewer");
  addBody(doc, `Students can view available tests for their class, take tests with multiple-choice questions, see their score immediately after submission, and view their test history. The TestViewer component handles the timed test-taking experience with questions fetched from the backend.`);
  
  addSubSubTitle(doc, "Results Page (with PDF Download)");
  addBody(doc, `Displays exam results in a formatted table with a summary (total exams, marks obtained, percentage). The DownloadReport component wraps the content and uses jsPDF + html2canvas to generate a PDF. Key design: PDF libraries are dynamically imported only when the user clicks download (code-splitting optimization).`);
  
  addSubSubTitle(doc, "Attendance Page");
  addBody(doc, `Shows attendance records with a summary (present, absent, late days, attendance percentage). Also supports PDF download.`);
  
  addSubSubTitle(doc, "Fees Page");
  addBody(doc, `Displays fee records with payment status (PENDING, PAID, PARTIAL, OVERDUE), amounts, and due dates. Supports PDF download.`);
  
  addSubSubTitle(doc, "Sathi — Virtual Mentor (AI Chatbot)");
  addBody(doc, `An AI-powered chatbot that students can ask questions to. It uses OpenAI's GPT-3.5 API in the backend. On the landing page, there's a simplified version with fallback answers if the API isn't configured. The Sathi page has a full chat interface with message history.`);
  
  addSubSubTitle(doc, "Book Meeting with Mentor");
  addBody(doc, `Students can browse available mentors and book 1:1 sessions. They can select preferred dates/times and add notes. Mentors can then confirm or cancel these meetings.`);
  
  addSubSubTitle(doc, "Discussion Forum");
  addBody(doc, `Students can post questions and answers, creating a collaborative learning environment. Discussions are stored as Question and Answer models in the database.`);
  
  addSubSubTitle(doc, "Leaderboard");
  addBody(doc, `Shows class rankings with performance data. Uses Chart.js to visualize class performance with pie charts and bar charts.`);
  
  addSubSubTitle(doc, "Profile & Settings");
  addBody(doc, `Profile page shows user details (name, email, phone, class, role) with a letter avatar. Settings page allows customization.`);
  
  doc.addPage();
  addPageHeader(doc, "Chapter 4 (continued)");
  
  addSubTitle(doc, "Key Mentor Features");
  
  addBullet(doc, "My Tests — Lists all tests created by the mentor with options to view, edit or delete");
  addBullet(doc, "Create Test — Form to create a new test with title, description, class, subject, and questions. Questions include question text, options (JSON array), and correct answer");
  addBullet(doc, "Classroom — Dashboard showing class performance with Chart.js visualizations");
  addBullet(doc, "Meetings — View and confirm meetings requested by students");
  addBullet(doc, "Create Material — Upload study materials for students");
  
  addSubTitle(doc, "Key Admin Features");
  
  addBullet(doc, "Dashboard — Overview with stats: total students, mentors, classes, tests, pending fees, revenue. Shows recent activity log and allows quick actions");
  addBullet(doc, "Student Management — CRUD operations for students with search, filter by class, and pagination");
  addBullet(doc, "Faculty Management — Manage faculty/staff profiles");
  addBullet(doc, "Attendance — Mark and view attendance for all students");
  addBullet(doc, "Results — Add and manage exam results for students");
  addBullet(doc, "Fees — Add fee records and update payment status");
  addBullet(doc, "Notices — Create and manage notices with types (GENERAL, EXAM, FEE, EVENT, etc.) and priorities (LOW, NORMAL, HIGH, URGENT)");
  addBullet(doc, "Activity Logs — View all system activities with user details");
  addBullet(doc, "Analytics — View aggregated data about students per class, attendance patterns, and test performance");
  
  addSubTitle(doc, "Design System");
  
  addBody(doc, `The frontend has a well-defined design system in index.css:`);
  
  addBullet(doc, "Typography scale: display, heading, title, body-lg, body, body-sm, caption");
  addBullet(doc, "Button variants: btn-primary (emerald), btn-secondary (outline), btn-ghost (text), btn-danger (red)");
  addBullet(doc, "Card styles: card, card-hover, card-interactive");
  addBullet(doc, "Form styles: input-field, input-error, label");
  addBullet(doc, "Table styles: table-container, table-base");
  addBullet(doc, "Badge colors: green, red, yellow, blue, purple");
  addBullet(doc, "Animations: shimmer (loading), fade-in, slide-up, scale-in");
  addBullet(doc, "Dark mode: All components support dark mode via Tailwind's 'dark:' prefix - stores preference in ThemeContext");

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 5: Backend Deep Dive
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 5");
  addSectionTitle(doc, "5", "Backend Deep Dive");
  
  addBody(doc, `The backend is built with Express and organized by domain. Let's explore how it's structured and the key API endpoints.`);
  
  addSubTitle(doc, "Server Setup (app.js)");
  
  addBody(doc, `The main server file configures all middleware in the correct order and mounts the routes:`);
  
  addCodeBlock(doc, `// app.js — Server Configuration
const app = express();

// Middleware (in order)
app.use(cors(corsOptions));    ← Allow cross-origin requests
app.use(helmet());             ← Security headers
app.use(limiter);              ← Rate limiting (1000 req / 15 min)
app.use(express.json());       ← Parse JSON request bodies
app.use(morgan("dev"));         ← Request logging

// Routes (versioned under /v1)
app.use("/v1/auth", authRoutes);
app.use("/v1/user", userRoute);
app.use("/v1/user/test-taking", testTakingRoutes);
app.use("/v1/admin", adminRoutes);
app.use("/v1/attendance", attendanceRoutes);
app.use("/v1/results", resultsRoutes);
app.use("/v1/fees", feesRoutes);
app.use("/v1/notices", noticesRoutes);
app.use("/v1/faculty", facultyRoutes);

// Error handling
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.send({ status: err.status, message: err.message });
});`);
  
  addSubTitle(doc, "API Endpoints Overview");
  
  addSubSubTitle(doc, "Authentication (/v1/auth)");
  addBullet(doc, "POST /login — Login with email + password, returns JWT token");
  addBullet(doc, "POST /register — Register a new user (student, mentor)");
  addBullet(doc, "POST /logout — Clear auth cookie");
  addBullet(doc, "POST /send-verification-code — Send 6-digit email verification code");
  addBullet(doc, "POST /verify-email — Verify email with the code");
  
  addSubSubTitle(doc, "User (/v1/user)");
  addBullet(doc, "GET /user-details — Get current authenticated user's details");
  addBullet(doc, "POST /create-questions — Ask a question in the discussion forum");
  addBullet(doc, "GET /get-questions — Get all questions");
  addBullet(doc, "POST /create-answer — Answer a question");
  addBullet(doc, "POST /virtual-mentor — Ask Sathi AI chatbot a question");
  addBullet(doc, "POST /book-meeting — Book a 1:1 meeting with a mentor");
  addBullet(doc, "POST /booked-meetings — Get student's booked meetings");
  addBullet(doc, "POST /get-mentors — Get list of all mentors");
  
  doc.addPage();
  addPageHeader(doc, "Chapter 5 (continued)");
  
  addSubSubTitle(doc, "Admin (/v1/admin)");
  addBullet(doc, "GET /dashboard — Get dashboard stats (counts, revenue, activities)");
  addBullet(doc, "GET /students — List all students (with search, filter, pagination)");
  addBullet(doc, "POST /students — Create a new student");
  addBullet(doc, "PUT /students/:id — Update student details");
  addBullet(doc, "DELETE /students/:id — Delete a student");
  addBullet(doc, "POST /attendance — Mark attendance for multiple students");
  addBullet(doc, "GET /attendance — Get attendance records (with filters)");
  addBullet(doc, "POST /results — Add exam result");
  addBullet(doc, "GET /results — Get results (with filters)");
  addBullet(doc, "POST /fees — Add fee record");
  addBullet(doc, "GET /fees — Get fee records");
  addBullet(doc, "PUT /fees/:id — Update fee payment");
  addBullet(doc, "POST /notices — Create a notice");
  addBullet(doc, "GET /notices — Get notices");
  addBullet(doc, "DELETE /notices/:id — Delete a notice");
  addBullet(doc, "GET /analytics — Get analytics data");
  addBullet(doc, "GET /classes — List all classes");
  addBullet(doc, "POST /classes — Create a class");
  addBullet(doc, "GET /activity-logs — View system activity logs");
  
  addSubSubTitle(doc, "Tests (/v1/test)");
  addBullet(doc, "POST /create-test — Mentor creates a test with questions");
  addBullet(doc, "POST /add-questions — Add questions to an existing test");
  addBullet(doc, "GET /get-tests — Get tests created by the current mentor");
  addBullet(doc, "GET /user-tests — Get tests available for a student (based on class)");
  addBullet(doc, "DELETE /delete-test — Delete a test");
  
  addSubSubTitle(doc, "Test Taking (/v1/user/test-taking)");
  addBullet(doc, "POST /:testId/start — Start a test attempt");
  addBullet(doc, "POST /:attemptId/submit — Submit test answers and get score");
  addBullet(doc, "GET /attempts — Get user's test attempt history");
  
  addSubTitle(doc, "Middleware Pipeline");
  
  addBody(doc, `The backend uses two custom middlewares:`);
  
  addSubSubTitle(doc, "Auth Middleware");
  addBody(doc, `Verifies the JWT token from the Authorization header (Bearer token), decodes it to get the user's ID & role, fetches the user from the database, and attaches the user object to req.user for downstream controllers. If the token is invalid/missing, returns 401 Unauthorized.`);
  
  addSubSubTitle(doc, "Validate Middleware");
  addBody(doc, `Takes a Zod schema and validates the request body, query, or params. If validation fails, returns a 400 error with detailed field-level error messages. This ensures all API inputs meet expected formats before reaching business logic.`);

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 6: Database Design
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 6");
  addSectionTitle(doc, "6", "Database Design (Prisma Schema)");
  
  addBody(doc, `GreenIQ uses Prisma ORM to manage the database. The schema defines all the models (tables) and their relationships. The database can be SQLite (for development) or PostgreSQL (for production).`);
  
  addSubTitle(doc, "Key Models and Relationships");
  
  addSubSubTitle(doc, "User (Users Table)");
  addBody(doc, `The central model representing all users. Has fields: id, name, email (unique), classname, password (hashed), phonenumber (unique), role (student/mentor/admin), emailVerified, verificationCode, createdAt, updatedAt.`);
  addBody(doc, `Relationships: A User belongs to Classes, has Subjects, takes Courses, creates Tests, hosts/booked Meetings, asks Questions, gives Answers, creates Materials, has TestAttempts, has Attendance records, and has ActivityLogs.`);
  
  addSubSubTitle(doc, "Class");
  addBody(doc, `Represents a classroom/grade (e.g., "Class 10-A"). Has Subjects, extra Courses, Tests, Users, Materials, Attendance, and Notices.`);
  
  addSubSubTitle(doc, "Subject");
  addBody(doc, `Subjects within a class (e.g., Mathematics, Physics). Belongs to a Class and has Tests, Users, and Materials.`);
  
  addSubSubTitle(doc, "Test & TestQuestion");
  addBody(doc, `Tests have a title, description, class, subject, and owner (mentor). Each test has multiple TestQuestions with question text, options (stored as JSON), correct answer, and order.`);
  
  addSubSubTitle(doc, "TestAttempt");
  addBody(doc, `Records a student's test attempt. Stores the score, total questions, and answers (as JSON). Connected to both the Test and the User (student).`);
  
  addSubSubTitle(doc, "Attendance");
  addBody(doc, `Tracks student attendance with fields: studentId, classId, date, status (PRESENT/ABSENT/LATE/EXCUSED), and markedBy (who marked it).`);
  
  addSubSubTitle(doc, "Result");
  addBody(doc, `Stores exam results: studentId, examName, subject, marksObtained, totalMarks, grade, examDate, semester.`);
  
  addSubSubTitle(doc, "Fee");
  addBody(doc, `Manages fee records: studentId, feeType (TUITION/EXAM/LAB/LIBRARY/etc.), amount, paidAmount, dueDate, status (PENDING/PAID/PARTIAL/OVERDUE), transactionId, semester, academicYear.`);
  
  addSubSubTitle(doc, "Meeting & Date");
  addBody(doc, `Manages mentor-student meetings. A Meeting has a host (student), guest (mentor), status (requested/confirmed/cancelled/completed), notes, and multiple Date records for scheduling.`);
  
  addSubSubTitle(doc, "Material");
  addBody(doc, `Study materials with title, content, owner (creator), subject, and class.`);
  
  addSubSubTitle(doc, "Notice");
  addBody(doc, `Announcements with title, content, type (GENERAL/EXAM/FEE/EVENT/HOLIDAY/IMPORTANT), priority (LOW/NORMAL/HIGH/URGENT), and targeting by class and role.`);
  
  addSubSubTitle(doc, "Question & Answer (Discussion Forum)");
  addBody(doc, `Students can ask questions and provide answers in a forum-style discussion system. Questions can have multiple answers from different users.`);
  
  addSubSubTitle(doc, "Faculty");
  addBody(doc, `Separate model for faculty/staff profiles with fields for education, designation, expertise, and department.`);
  
  addSubSubTitle(doc, "ActivityLog");
  addBody(doc, `Audit trail for admin actions. Logs who did what, when, and on which resource.`);

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 7: Authentication & Authorization
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 7");
  addSectionTitle(doc, "7", "Authentication & Authorization");
  
  addBody(doc, `GreenIQ uses JWT (JSON Web Token) based authentication with role-based access control. This is a very common pattern in modern web applications and a great topic for interviews.`);
  
  addSubTitle(doc, "How Authentication Works");
  
  addBody(doc, `1. User logs in with email and password on the login page`);
  addBody(doc, `2. Backend verifies credentials against the database (password is hashed with bcrypt)`);
  addBody(doc, `3. If valid, backend generates a JWT token containing { id, role } and signs it with USER_ACCESS_SECRET`);
  addBody(doc, `4. Token expires in 7 days (configurable)`);
  addBody(doc, `5. Frontend stores the token in localStorage and sends it as "Bearer <token>" in the Authorization header for all subsequent API requests`);
  addBody(doc, `6. Auth middleware on the backend verifies the token on every protected request`);
  addBody(doc, `7. If the token is expired or invalid, the server returns 401 Unauthorized`);
  
  addSubTitle(doc, "Role-Based Access Control");
  
  addBody(doc, `The application has three roles, each with different access levels:`);
  
  addBullet(doc, "Student — Default role. Can access courses, tests, results, attendance, fees, mentorship, discussions, leaderboard, profile/settings, and the AI chatbot.");
  addBullet(doc, "Mentor/Teacher — Can create tests, manage classroom, view student results, confirm meetings, and upload study materials.");
  addBullet(doc, "Admin — Full access. Can manage students, faculty, classes, fees, attendance, notices, and view system analytics.");
  
  addSubTitle(doc, "Frontend Route Protection");
  
  addBody(doc, `Three components handle route protection:`);
  
  addBullet(doc, "PrivateRoute — Checks for valid JWT token. If no token, redirects to /login");
  addBullet(doc, "MentorProtectedRoute — Checks for mentor role. Redirects unauthorized users");
  addBullet(doc, "AdminProtectedRoute — Checks for admin role. Redirects unauthorized users");
  
  addBody(doc, `These use GetUserQuery from TanStack Query to fetch the current user's details. If the query fails (no token), the component redirects.`);
  
  addSubTitle(doc, "Backend Authorization");
  
  addBody(doc, `The Auth middleware runs before protected routes. It:`);
  addBullet(doc, "Extracts the JWT from the Authorization header");
  addBullet(doc, "Verifies the token using the secret key");
  addBullet(doc, "Fetches the user from the database to ensure they still exist");
  addBullet(doc, "Attaches the full user object to req.user");
  addBullet(doc, "Controllers then check req.user.role to enforce role-specific permissions");
  
  addNote(doc, "Key security features: passwords are hashed with bcrypt (10 salt rounds), rate limiting prevents brute-force attacks, Helmet adds security headers, and CORS restricts API access to known origins.");

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 8: Key Features Explained
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 8");
  addSectionTitle(doc, "8", "Key Features Explained");
  
  addBody(doc, `This section explains the most important features you should highlight in an interview. Understand the "why" behind each feature, not just the "what".`);
  
  addSubTitle(doc, "1. AI-Powered Virtual Mentor (Sathi)");
  
  addBody(doc, `Sathi (meaning "companion" in several Indian languages) is an AI chatbot that helps students with their queries. It integrates with OpenAI's GPT-3.5 API to provide intelligent responses.`);
  addBody(doc, `Why it matters: In rural areas, students often lack access to teachers for doubt resolution. Sathi provides 24/7 AI-powered assistance, making learning accessible anytime.`);
  addBody(doc, `Implementation: The frontend sends the user's question via Axios to the backend endpoint. The backend calls OpenAI's chat completion API with the prompt and returns the response. If the API key isn't configured, the frontend falls back to pre-written answers about the platform.`);
  
  addSubTitle(doc, "2. Online Test System");
  
  addBody(doc, `Mentors can create tests with multiple-choice questions, assign them to specific classes and subjects, and students can take them online with instant grading.`);
  addBody(doc, `Why it matters: Traditional paper-based testing is slow to grade and doesn't provide instant feedback. GreenIQ's test system automates grading, provides immediate results, and tracks performance over time.`);
  addBody(doc, `Implementation: Tests are stored with related TestQuestions (question text, options as JSON, correct answer). When a student submits, the backend compares answers and calculates the score. TestAttempt records store the full attempt history.`);
  
  addSubTitle(doc, "3. One-on-One Mentorship");
  
  addBody(doc, `Students can browse available mentors, book 1:1 sessions by selecting preferred dates, and mentors can confirm or cancel these meetings.`);
  addBody(doc, `Why it matters: Personalized mentorship is crucial for student success but is rare in rural educational settings. This feature connects students directly with expert educators.`);
  addBody(doc, `Implementation: Meetings have a host (student), guest (mentor), and status workflow (requested → confirmed → completed/cancelled). Multiple date options can be proposed.`);
  
  addSubTitle(doc, "4. Interactive Dashboard for Each Role");
  
  addBody(doc, `Each user role sees a customized dashboard with relevant information and actions.`);
  addBody(doc, `Why it matters: Different users have different needs. Students need course access and progress tracking. Mentors need test creation tools. Admins need system oversight. A role-based interface ensures everyone sees what's relevant to them.`);
  addBody(doc, `Implementation: The Leftbar component dynamically renders links based on the user's role. Routes are organized under /user, /mentor, and /admin prefixes with role-specific guards.`);
  
  doc.addPage();
  addPageHeader(doc, "Chapter 8 (continued)");
  
  addSubTitle(doc, "5. PDF Report Generation");
  
  addBody(doc, `Users can download exam results, attendance records, and fee details as PDF documents.`);
  addBody(doc, `Why it matters: Students and parents often need printed documents for school records, applications, or personal tracking.`);
  addBody(doc, `Implementation: The DownloadReport component wraps any content and provides a "Download PDF" button. When clicked, it dynamically imports jsPDF and html2canvas (code-splitting), captures the content as a canvas image, and generates a multi-page PDF with proper margins, titles, and subtitles.`);
  
  addSubTitle(doc, "6. Discussion Forum");
  
  addBody(doc, `Students can post questions and answer each other's questions, creating a collaborative learning environment.`);
  addBody(doc, `Why it matters: Peer learning is one of the most effective educational methods. Students learn by both asking questions and explaining concepts to others.`);
  addBody(doc, `Implementation: Question and Answer models with a one-to-many relationship. Users can create questions, and any user can provide answers.`);
  
  addSubTitle(doc, "7. Dark Mode");
  
  addBody(doc, `The entire platform supports dark mode with automatic theme switching.`);
  addBody(doc, `Why it matters: Reduces eye strain during night-time studying and provides a modern, user-friendly experience. It's also an accessibility feature.`);
  addBody(doc, `Implementation: The ThemeContext provides darkMode state and toggleDarkMode function. Tailwind's "dark:" variant applies different styles in dark mode. The preference is persisted (likely in localStorage). All components transition smoothly between modes.`);
  
  addSubTitle(doc, "8. Student Management System (Admin)");
  
  addBody(doc, `Admins can perform CRUD operations on student records with search, filter by class, and pagination.`);
  addBody(doc, `Why it matters: Schools need to manage large numbers of students efficiently. This replaces manual record-keeping with a digital system.`);
  addBody(doc, `Implementation: Admin controller has getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent endpoints. All with proper validation, authorization checks, and activity logging.`);

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 9: Deployment & DevOps
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 9");
  addSectionTitle(doc, "9", "Deployment & DevOps");
  
  addBody(doc, `GreenIQ is designed for easy deployment using Docker and has CI/CD configured with GitHub Actions.`);
  
  addSubTitle(doc, "Docker Setup");
  
  addBody(doc, `The project uses Docker Compose to orchestrate three services:`);
  
  addBullet(doc, "PostgreSQL database (15-alpine) — Lightweight, production-ready database");
  addBullet(doc, "Backend (Node.js) — Express API server on port 5000");
  addBullet(doc, "Frontend (Nginx) — React static files served by Nginx on port 80");
  
  addCodeBlock(doc, `# docker-compose.yml — simplified
services:
  postgres:    ← Database service
    image: postgres:15-alpine
    ports: [5432:5432]
    healthcheck: pg_isready
  
  backend:     ← API server
    build: Dockerfile.backend
    ports: [5000:5000]
    depends_on: [postgres]
  
  frontend:    ← Web server
    build: Dockerfile.frontend
    ports: [80:80]
    depends_on: [backend]`);
  
  addSubTitle(doc, "Dockerfile Structure");
  
  addBody(doc, `Both services use multi-stage builds for smaller images:`);
  
  addBullet(doc, "Backend: Stage 1 (builder) installs deps and compiles Babel. Stage 2 (runner) copies only the built files, node_modules, and Prisma schema. Alpine Linux + openssl for Prisma.");
  addBullet(doc, "Frontend: Stage 1 (builder) builds the Vite React app. Stage 2 (runner) uses Nginx with a custom config that proxies /v1/ requests to the backend and handles SPA routing.");
  
  addSubTitle(doc, "CI/CD Pipeline (GitHub Actions)");
  
  addBody(doc, `The CI workflow runs on push/PR to main/develop branches with concurrency control (cancels in-progress runs for the same branch):`);
  
  addBullet(doc, "Lint — Runs ESLint on both backend and frontend in parallel (fail-fast: false so one failure doesn't cancel the other)");
  addBullet(doc, "Frontend Build — Ensures the Vite build succeeds");
  addBullet(doc, "Frontend Tests — Runs Vitest unit tests + Playwright E2E tests. Installs chromium browser with dependencies");
  addBullet(doc, "Backend Tests — Spins up a PostgreSQL service container, runs Prisma migrations, then executes Jest tests");
  
  addSubTitle(doc, "Deployment Options");
  
  addBody(doc, `The project supports multiple deployment strategies:`);
  
  addBullet(doc, "Docker (Recommended) — docker-compose up -d --build starts everything");
  addBullet(doc, "Manual — Build backend with Babel, build frontend with Vite, serve with Nginx or any static server");
  addBullet(doc, "Cloud — Backend on Render/Railway, Frontend on Vercel/Netlify");
  
  addSubTitle(doc, "Environment Variables");
  
  addBullet(doc, "PORT — Server port (default: 5000)");
  addBullet(doc, "DATABASE_URL — PostgreSQL connection string or SQLite file path");
  addBullet(doc, "USER_ACCESS_SECRET — JWT signing secret (required)");
  addBullet(doc, "OPENAI_API_KEY — OpenAI API key for Sathi chatbot (optional)");
  addBullet(doc, "FRONTEND_URL — Allowed CORS origin for production");
  addBullet(doc, "VITE_API_URL — Backend API base URL (frontend)");

  // ═══════════════════════════════════════════════════════════════════════════
  // CHAPTER 10: Interview Preparation Guide
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  addPageHeader(doc, "Chapter 10");
  addSectionTitle(doc, "10", "Interview Preparation Guide");
  
  addBody(doc, `This section helps you confidently talk about GreenIQ in a job interview. Focus on understanding the concepts, not memorizing code.`);
  
  addSubTitle(doc, "Your 30-Second Pitch");
  
  addBody(doc, `"GreenIQ is a full-stack e-learning platform I built for bridging the educational gap in rural areas. It serves three types of users: students who can take courses and tests, mentors who create assessments and provide 1:1 guidance, and administrators who manage the entire system. The frontend uses React with Tailwind CSS, the backend runs on Node.js with Express and Prisma ORM, and everything is containerized with Docker."`);
  
  addSubTitle(doc, "Common Interview Questions & Answers");
  
  addSubSubTitle(doc, "Q: What was the biggest technical challenge you faced?");
  addBody(doc, `A: "One challenge was implementing role-based access control across both frontend and backend. We have three user roles — student, mentor, and admin — each seeing different views and having different permissions. On the backend, we solved this with a JWT auth middleware that attaches the user object to the request, and controllers check the role before processing. On the frontend, we use three separate ProtectedRoute components and a dynamic sidebar that renders links based on the user's role."`);
  
  addSubSubTitle(doc, "Q: Why did you choose React over other frameworks?");
  addBody(doc, `A: "React's component model makes it easy to build reusable UI pieces. For example, our DownloadReport wrapper component can be used for results, attendance, and fees — we just pass different children. React's ecosystem also has excellent tools like TanStack Query for data fetching, which handles caching and loading states automatically. We chose Vite over CRA because it's significantly faster — it uses native ES modules for instant dev server startup."`);
  
  addSubSubTitle(doc, "Q: How does the AI chatbot (Sathi) work?");
  addBody(doc, `A: "Sathi is our AI virtual mentor. On the frontend, it's a chat interface. When a user sends a question, we make an API call to our backend, which forwards it to OpenAI's GPT-3.5 API. The response comes back and is displayed in the chat. We also have a simplified version on the landing page with fallback answers in case the API isn't configured. The key design decision was keeping the API key server-side for security."`);
  
  doc.addPage();
  addPageHeader(doc, "Chapter 10 (continued)");
  
  addSubSubTitle(doc, "Q: How did you handle data fetching and state management?");
  addBody(doc, `A: "We used TanStack React Query for server state management. It's a huge improvement over useEffect + useState for API calls because it automatically handles caching, loading states, error states, and background refetching. For example, the user's profile data is fetched once via GetUserQuery and then reused across all components without additional API calls. For global UI state, we used React Context (e.g., ThemeContext for dark mode)."`);
  
  addSubSubTitle(doc, "Q: Explain the authentication flow.");
  addBody(doc, `A: "We use JWT tokens. When a user logs in, the backend verifies their email and hashed password (using bcrypt), then generates a JWT containing the user's ID and role, signed with a secret key. The frontend stores this token in localStorage and sends it as a Bearer token in all API requests. The auth middleware on the backend verifies the token on every protected endpoint. We also have route-level protection on the frontend — three different ProtectedRoute components check for the token and the user's role before rendering protected pages."`);
  
  addSubSubTitle(doc, "Q: Tell me about the database design.");
  addBody(doc, `A: "We use Prisma ORM with SQLite for development and PostgreSQL for production. The database has around 15 models. The central model is User, which is connected to almost everything — tests they've taken, attendance records, fee payments, meetings they've booked, and questions they've asked. One interesting design choice is that we store test question options and answers as JSON strings rather than relational tables, which simplifies the schema for a feature that didn't need complex querying."`);
  
  addSubSubTitle(doc, "Q: How did you optimize performance?");
  addBody(doc, `A: "We used several strategies. First, code-splitting — we lazy-load all pages except the critical login/landing path. This means the initial JavaScript bundle is small, and additional code is loaded on demand. Second, for PDF generation, we dynamically import jspdf and html2canvas only when the user clicks download. Third, we configured Vite's manualChunks to split dependencies into separate vendor bundles (React, MUI, charting, date utilities) for better caching. Fourth, we used TanStack Query's caching to avoid redundant API calls."`);
  
  addSubTitle(doc, "Architecture Decisions You Should Know");
  
  addBullet(doc, "Why separate frontend and backend? — Allows independent scaling, development, and deployment. Frontend can be hosted on Vercel/Netlify while backend runs on Render/Railway.");
  addBullet(doc, "Why Prisma? — Type-safe database queries, auto-generated client, easy migrations, and the ability to switch between SQLite and PostgreSQL with just a config change.");
  addBullet(doc, "Why Tailwind CSS? — Faster development with utility classes, consistent design system, easy dark mode support, and small production bundle (purges unused CSS).");
  addBullet(doc, "Why JWT? — Stateless authentication — the server doesn't need to store session data, which makes horizontal scaling easier.");
  addBullet(doc, "Why Docker? — Ensures consistent environments across development, testing, and production. New team members can start the entire app with one command: docker-compose up.");
  
  addSubTitle(doc, "Key Talking Points Summary");
  
  addBullet(doc, "Full-stack development (React + Node.js + Express + Prisma)");
  addBullet(doc, "Role-based access control with JWT authentication");
  addBullet(doc, "AI integration with OpenAI GPT-3.5");
  addBullet(doc, "PDF report generation with jsPDF/html2canvas");
  addBullet(doc, "Responsive design with dark mode");
  addBullet(doc, "Docker containerization and CI/CD with GitHub Actions");
  addBullet(doc, "REST API design with versioning (/v1/)");
  addBullet(doc, "Code-splitting and lazy loading for performance");
  addBullet(doc, "Database design with Prisma ORM");
  addBullet(doc, "Comprehensive testing (unit, integration, E2E)");
  
  // ═══════════════════════════════════════════════════════════════════════════
  // FINAL PAGE
  // ═══════════════════════════════════════════════════════════════════════════
  
  doc.addPage();
  
  doc
    .rect(0, 0, doc.page.width, doc.page.height)
    .fill(COLORS.dark);
  
  doc
    .rect(0, 0, doc.page.width, 6)
    .fill(COLORS.primary);
  
  doc.moveDown(5);
  
  doc
    .fillColor(COLORS.white)
    .fontSize(36)
    .font("Helvetica-Bold")
    .text("Good Luck with Your Interview!", { align: "center" });
  
  doc.moveDown(1);
  
  doc
    .strokeColor(COLORS.darkBorder)
    .lineWidth(1)
    .moveTo(150, doc.y)
    .lineTo(doc.page.width - 150, doc.y)
    .stroke();
  
  doc.moveDown(1.5);
  
  doc
    .fillColor(COLORS.darkMuted)
    .fontSize(14)
    .font("Helvetica")
    .text("Remember: Confidence comes from understanding.", { align: "center" });
  
  doc.moveDown(0.5);
  
  doc
    .fontSize(12)
    .text("You've built something meaningful. Own it.", { align: "center" });
  
  doc.moveDown(3);
  
  doc
    .fontSize(11)
    .fillColor(COLORS.primary)
    .text("Key Takeaways", { align: "center" });
  
  doc.moveDown(0.5);
  
  const takeaways = [
    "✓ GreenIQ solves a real problem — educational access in rural areas",
    "✓ It's a full-stack app with modern tools (React, Node.js, Prisma, Docker)",
    "✓ It has three user roles with proper access control",
    "✓ It integrates AI via OpenAI's API",
    "✓ It's containerized and has CI/CD for reliable deployments",
    "✓ It's tested at multiple levels (unit, integration, E2E)",
  ];
  
  doc.fillColor(COLORS.darkMuted).fontSize(10).font("Helvetica");
  takeaways.forEach((t) => {
    doc.text(t, 80, doc.y, { lineGap: 8 });
  });
  
  doc.moveDown(3);
  
  doc
    .fillColor(COLORS.darkMuted)
    .fontSize(9)
    .text("GreenIQ — Empowering Education Through Technology", { align: "center" });

  // ─── Finalize ──────────────────────────────────────────────────────────────
  doc.end();
  
  stream.on("finish", () => {
    console.log(`\n✅ PDF generated successfully!`);
    console.log(`   📄 ${outputPath}`);
    console.log(`   📏 ${Math.round(doc.page.height)} pages approx.`);
    console.log(`\n   ✨ Good luck with your interview!\n`);
  });
}

generatePDF().catch((err) => {
  console.error("❌ Failed to generate PDF:", err);
  process.exit(1);
});
