green_iq  ,README file  - 📘 GreenIQ — E-Learning Platform for Rural Areas
> Bridging the educational gap with interactive courses, expert mentorship, and smart assessments — all under one roof.
GreenIQ is a full-stack e-learning platform designed specifically to make quality education accessible in rural and underserved areas. It features role-based dashboards for Students, Mentors/Teachers, and Admins, with tools for courses, tests, attendance tracking, fee management, discussion forums, leaderboards, and an AI-powered virtual mentor ("Sathi").
──────────────────────────────────────────────────────────────────────
🚀 Features
👨‍🎓 For Students
- Interactive Courses — Browse and enroll in subject-based courses
- Smart Assessments — Take adaptive tests with instant scoring and feedback
- Virtual Mentor "Sathi" — AI-powered chatbot (powered by OpenAI) for instant doubt resolution
- 1:1 Mentorship — Book and manage meetings with expert mentors
- Progress Tracking — View detailed analytics, test scores, and attendance records
- Learning Materials — Access curated study materials by subject
- Discussion Forum — Ask questions and collaborate with peers
- Leaderboard — Compete with classmates and track your rank
- Fee Management — View fee status, payment history, and due amounts
- News Feed — Stay updated with institutional announcements
👨‍🏫 For Mentors/Teachers
- Create Tests — Build custom assessments with multiple-choice questions
- Classroom Management — Manage students, view attendance, and track performance
- Meeting Management — Accept/decline student booking requests
- Upload Materials — Share learning resources with students
- View Results & Reports — Analyze student performance across tests
🛡️ For Admins
- Dashboard — Real-time stats on students, mentors, classes, revenue, and activity
- Student Management — CRUD operations, search, and detailed student profiles
- Attendance Management — Mark and view attendance records with filtering
- Results & Exams — Add, update, and view exam results
- Fee Management — Track pending, partial, and paid fees across students
- Notice Management — Create and publish notices with priority levels
- Faculty Management — View and manage faculty/staff profiles
- Analytics — Insights on class distribution, attendance patterns, and test performance
- Activity Logs — Audit trail of all administrative actions
🤖 Sathi AI Chatbot
An AI-powered assistant integrated directly into the platform. Students can ask questions about their courses, get explanations, and receive academic guidance. Uses OpenAI's API with a fallback response system for offline resilience.
──────────────────────────────────────────────────────────────────────
🧰 Tech Stack
Frontend
┌────────────────────────────┬─────────────────────────────────────────┐
│ Technology                 │ Purpose                                 │
├────────────────────────────┼─────────────────────────────────────────┤
│ React 18                   │ UI library                              │
│ Vite 4                     │ Build tool and dev server               │
│ Tailwind CSS               │ Utility-first styling                   │
│ MUI (Material UI)          │ Component library (icons, date pickers) │
│ Framer Motion              │ Page transitions and animations         │
│ React Query (TanStack)     │ Server state management and caching     │
│ React Router 6             │ Client-side routing                     │
│ Axios                      │ HTTP client                             │
│ React Hook Form            │ Form state management                   │
│ Chart.js / react-chartjs-2 │ Data visualization                      │
│ Mapbox GL                  │ Community map visualization             │
│ Headless UI / Radix UI     │ Accessible UI primitives                │
│ Vitest + Playwright        │ Unit & E2E testing                      │
└────────────────────────────┴─────────────────────────────────────────┘
Backend
┌──────────────────┬───────────────────────────────────────────────────┐
│ Technology       │ Purpose                                           │
├──────────────────┼───────────────────────────────────────────────────┤
│ Node.js +        │ REST API framework                                │
│ Express          │                                                   │
│ Prisma           │ ORM and database migrations                       │
│ PostgreSQL /     │ Database (PostgreSQL in production, SQLite for    │
│ SQLite           │ development)                                      │
│ JWT              │ Authentication                                    │
│ (jsonwebtoken)   │                                                   │
│ bcrypt           │ Password hashing                                  │
│ Zod              │ Request validation                                │
│ Helmet           │ Security headers                                  │
│ express-rate-lim │ Rate limiting                                     │
│ it               │                                                   │
│ OpenAI SDK       │ AI chatbot integration                            │
│ PDFKit           │ PDF report generation                             │
│ Jest + Supertest │ API testing                                       │
└──────────────────┴───────────────────────────────────────────────────┘
Infrastructure
┌─────────────────────────┬───────────────────────────────────────┐
│ Technology              │ Purpose                               │
├─────────────────────────┼───────────────────────────────────────┤
│ Docker & Docker Compose │ Containerized deployment              │
│ Nginx                   │ Reverse proxy and static file serving │
│ Render                  │ Cloud deployment (backend + database) │
│ Netlify                 │ Frontend hosting                      │
└─────────────────────────┴───────────────────────────────────────┘
──────────────────────────────────────────────────────────────────────
📁 Project Structure
greeniq/
├── frontend/                    # React SPA (Vite)
│   ├── src/
│   │   ├── Components/
│   │   │   ├── auth/           # Login, Register, AdminLogin
│   │   │   ├── student/        # Student dashboard pages
│   │   │   ├── mentor/         # Mentor dashboard pages
│   │   │   ├── materials/      # Learning materials
│   │   │   ├── virtual-mentor/ # Sathi chatbot
│   │   │   ├── Dashboard.jsx   # Layout with sidebar + navbar
│   │   │   ├── Leftbar.jsx     # Role-based sidebar navigation
│   │   │   ├── Navbar.jsx      # Top navigation bar
│   │   │   └── ...             # Shared components
│   │   ├── pages/
│   │   │   ├── Home/           # Landing page, Mapbox community map
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── FacultyStaff.jsx
│   │   │   ├── AcademicCalendar.jsx
│   │   │   ├── NoticesPage.jsx
│   │   │   ├── ExamsPage.jsx
│   │   │   ├── StudentAttendance.jsx
│   │   │   ├── StudentResults.jsx
│   │   │   ├── StudentFees.jsx
│   │   │   ├── StudentManagement.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── NotFound.jsx
│   │   │   └── ServerError.jsx
│   │   ├── api/                # Axios API client modules
│   │   ├── context/            # ThemeContext (dark mode)
│   │   ├── test/               # Vitest unit tests
│   │   └── e2e/                # Playwright E2E tests
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                     # Express REST API
│   ├── src/
│   │   ├── v1/
│   │   │   ├── controllers/    # Route handlers by domain
│   │   │   ├── routes/         # Express route definitions
│   │   │   ├── middlewares/    # Auth, validation middleware
│   │   │   ├── validators/     # Zod schemas for validation
│   │   │   └── config/         # Environment configuration
│   │   ├── utils/              # Response helper
│   │   ├── prisma/             # Prisma client instance
│   │   └── __tests__/          # Jest API tests
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   ├── migrations/         # Migration history
│   │   ├── seed.js             # Database seed script
│   │   └── dev.db              # SQLite dev database
│   └── scripts/                # Admin setup, PDF generation
│
├── scripts/
│   ├── docker-stack.sh         # Local Docker deployment script
│   └── run-tests.sh            # Test runner with Docker PostgreSQL
│
├── docker-compose.yml          # Full stack (Postgres + Backend + Frontend)
├── Dockerfile.backend
├── Dockerfile.frontend
├── nginx.conf                  # Nginx config for production
├── render.yaml                 # Render deployment blueprint
└── DEPLOYMENT.md               # Detailed deployment guide
──────────────────────────────────────────────────────────────────────
🧑‍💻 Getting Started
Prerequisites
- Node.js 18+
- Docker & Docker Compose (for containerized setup)
- PostgreSQL 15+ (or use the SQLite dev database)
Quick Start (Development)
// bash
# 1. Clone the repository
git clone https://github.com/your-org/greeniq.git
cd greeniq
 
# 2. Install dependencies
npm install
 
# 3. Start backend and frontend concurrently
npm run dev
The frontend dev server (Vite) runs at  http://localhost:5173  and proxies API requests to the backend at  http://localhost:5001  (configurable in  vite.config.js ).
Environment Variables
Backend ( backend/.env )
┌─────────────────┬───────────────────────────┬────────────────────────┐
│ Variable        │ Description               │ Required               │
├─────────────────┼───────────────────────────┼────────────────────────┤
│ DATABASE_URL    │ Database connection       │ Yes                    │
│                 │ string                    │                        │
│ USER_ACCESS_SEC │ JWT signing secret        │ Yes                    │
│ RET             │                           │                        │
│ OPENAI_API_KEY  │ OpenAI API key for Sathi  │ No (fallback responses │
│                 │ chatbot                   │ work)                  │
│ PORT            │ Server port (default:     │ No                     │
│                 │ 5000)                     │                        │
│ FRONTEND_URL    │ CORS allowed origin       │ No                     │
└─────────────────┴───────────────────────────┴────────────────────────┘
Frontend ( frontend/.env )
┌────────────────┬────────────────────────────┬────────────────────────┐
│ Variable       │ Description                │ Required               │
├────────────────┼────────────────────────────┼────────────────────────┤
│ VITE_API_URL   │ Backend API base URL (e.g. │ No (uses Vite proxy in │
│                │ /v1/)                      │ dev)                   │
│ VITE_API_BASE_ │ Backend base URL           │ No                     │
│ URL            │                            │                        │
└────────────────┴────────────────────────────┴────────────────────────┘
Docker Deployment
// bash
# Build and start all services
docker-compose up -d --build
 
# Access
# Frontend:  http://localhost
# Backend:   http://localhost:5000
 
# Stop
docker-compose down
See  DEPLOYMENT.md  for detailed deployment instructions on Render, Netlify, Vercel, etc.
──────────────────────────────────────────────────────────────────────
🗄️ Database Schema
The data model includes the following core entities (via Prisma ORM):
- User — Students, mentors, and admins (role-based)
- Class — Academic classes/grades
- Subject — Subjects within each class
- Course — Extra/enrichment courses
- Test & TestQuestion & TestAttempt — Assessments with MCQs and student attempts
- Material — Learning materials uploaded by mentors
- Meeting — 1:1 mentor-student booking system
- Attendance — Daily attendance records
- Result — Exam results and grades
- Fee — Fee management with payment tracking
- Notice — Institutional announcements
- Faculty — Faculty/staff directory
- Discussion — Q&A forum (Question & Answer models)
- ActivityLog — Audit trail for admin actions
──────────────────────────────────────────────────────────────────────
🧪 Running Tests
// bash
# Run all tests (backend + frontend)
npm test
 
# Backend tests only
cd backend && npm test
 
# Frontend unit tests
cd frontend && npm test
 
# Frontend E2E tests (Playwright)
cd frontend && npm run test:e2e
 
# Tests with Docker PostgreSQL (backend)
bash scripts/run-tests.sh
──────────────────────────────────────────────────────────────────────
🎨 Design System
- Primary Color: Emerald Green ( #059669 ) — conveys growth, education, and eco-friendliness
- Dark Mode: Full support with system preference detection and manual toggle
- Typography: Inter (sans-serif), Merriweather (serif headings), Comfortaa, Righteous
- Animations: Framer Motion for page transitions, Tailwind CSS animations for micro-interactions
- Icons: MUI Icons + React Icons (Font Awesome, Bootstrap, etc.)
──────────────────────────────────────────────────────────────────────
🙏 Acknowledgments
Built as part of Smart India Hackathon by Team Cyber Elites. GreenIQ aims to democratize education and make quality learning resources accessible to students in rural and remote areas across India.
──────────────────────────────────────────────────────────────────────
📄 License: MIT
──────────────────────────────────────────────────────────────────────
Would you like me to suggest any modifications to this README before you use it?
Suggested followups:
DeepSeek V4 Flash · 59m left
