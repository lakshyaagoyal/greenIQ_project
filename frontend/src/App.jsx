import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster, toast, useToasterStore } from "react-hot-toast";
import { useEffect, lazy, Suspense } from "react";
import ErrorBoundary from "./Components/ErrorBoundary";
import AnimatedPage from "./Components/AnimatedPage";

// Eager-loaded: critical path components (small, always visible)
import Landing from "./pages/Home/Landing";
import Login from "./Components/auth/Login";
import AdminLogin from "./Components/auth/AdminLogin";
import Register from "./Components/auth/Register";
import ProtectedRoute from "./Components/PrivateRoute";
import MentorProtectedRoute from "./Components/Protectedroute1";
import AdminProtectedRoute from "./Components/AdminProtectedRoute";
import Dashboard from "./Components/Dashboard";
import SkeletonLoader from "./Components/SkeletonLoader";
import OnboardingWizard from "./Components/OnboardingWizard";

// Lazy-loaded: auth-gated pages with heavy dependencies (MUI, framer-motion, etc.)
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const FacultyStaff = lazy(() => import("./pages/FacultyStaff"));
const AcademicCalendar = lazy(() => import("./pages/AcademicCalendar"));
const NoticesPage = lazy(() => import("./pages/NoticesPage"));
const StudentAttendance = lazy(() => import("./pages/StudentAttendance"));
const StudentResults = lazy(() => import("./pages/StudentResults"));
const StudentFees = lazy(() => import("./pages/StudentFees"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const StudentManagement = lazy(() => import("./pages/StudentManagement"));
const ExamsPage = lazy(() => import("./pages/ExamsPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Student Pages (lazy)
const Test = lazy(() => import("./Components/student/Test"));
const TestViewer = lazy(() => import("./Components/student/TestViewer"));
const Meeting = lazy(() => import("./Components/student/Meeting"));
const ConfirmBooking = lazy(() => import("./Components/mentor/ConfirmBooking"));
const Courses = lazy(() => import("./Components/student/Course"));
const Profile = lazy(() => import("./Components/student/Profile"));
const Settings = lazy(() => import("./Components/student/Settings"));
const Discuss = lazy(() => import("./Components/student/Discuss"));
const Leaderboard = lazy(() => import("./Components/student/Leaderboard"));
const Report = lazy(() => import("./Components/student/Report"));
const BookedMeeting = lazy(() => import("./Components/student/BookedMeeting"));

// Mentor Pages (lazy)
const CreateTest = lazy(() => import("./Components/mentor/Createtest"));
const Meetings = lazy(() => import("./Components/mentor/Meetings"));
const Mentortest = lazy(() => import("./Components/mentor/mentor-test"));
const Classroom = lazy(() => import("./Components/mentor/Classroom"));
const CreateMaterial = lazy(() => import("./Components/mentor/CreateMaterial"));

// Shared Pages (lazy)
const Material = lazy(() => import("./Components/materials/materials"));
const MaterialSubject = lazy(() => import("./Components/materials/MaterialSubject"));
const Sathi = lazy(() => import("./Components/virtual-mentor/Sathi"));
const Newsfeed = lazy(() => import("./Components/Newsfeed"));
const Chatbot = lazy(() => import("./Components/virtual-mentor/chatbot"));

const PageLoader = ({ children }) => <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg p-8">{children || <SkeletonLoader type="dashboard" />}</div>;

// Per-type loaders for better user experience
const PageLoaderCard = () => <PageLoader><SkeletonLoader type="card" count={2} /></PageLoader>;
const PageLoaderList = () => <PageLoader><SkeletonLoader type="list" count={4} /></PageLoader>;
const PageLoaderTable = () => <PageLoader><SkeletonLoader type="table" count={5} /></PageLoader>;
const PageLoaderProfile = () => <PageLoader><SkeletonLoader type="profile" /></PageLoader>;

/**
 * Wraps Routes inside AnimatePresence with location key,
 * enabling exit animations on route change.
 */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public Routes */}
        <Route path="/" element={<AnimatedPage><Landing /></AnimatedPage>} />
        <Route path="/about" element={<AnimatedPage><Suspense fallback={<PageLoaderProfile />}><About /></Suspense></AnimatedPage>} />
        <Route path="/contact" element={<AnimatedPage><Suspense fallback={<PageLoader />}><Contact /></Suspense></AnimatedPage>} />
        <Route path="/faculty" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><FacultyStaff /></Suspense></AnimatedPage>} />
        <Route path="/calendar" element={<AnimatedPage><Suspense fallback={<PageLoader />}><AcademicCalendar /></Suspense></AnimatedPage>} />
        <Route path="/notices" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><NoticesPage /></Suspense></AnimatedPage>} />
        <Route path="/exams" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><ExamsPage /></Suspense></AnimatedPage>} />
        <Route path="/register" element={<AnimatedPage><Register /></AnimatedPage>} />
        <Route path="/onboarding" element={<AnimatedPage><OnboardingWizard /></AnimatedPage>} />
        <Route path="/login" element={<AnimatedPage><Login /></AnimatedPage>} />
        <Route path="/admin/login" element={<AnimatedPage><AdminLogin /></AnimatedPage>} />

        {/* Student Routes (requires authentication) */}
        <Route path="/user" element={<ProtectedRoute />}>
          <Route path="" element={<Dashboard />}>
            <Route index element={<Navigate to="courses" replace />} />
            <Route path="chatbot" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Chatbot /></Suspense></AnimatedPage>} />
            <Route path="courses" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Courses /></Suspense></AnimatedPage>} />
            <Route path="sathi" element={<AnimatedPage><Suspense fallback={<PageLoader />}><Sathi /></Suspense></AnimatedPage>} />
            <Route path="material/:id" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><MaterialSubject /></Suspense></AnimatedPage>} />
            <Route path="test" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Test /></Suspense></AnimatedPage>} />
            <Route path="test-viewer/:testId" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><TestViewer /></Suspense></AnimatedPage>} />
            <Route path="material" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Material /></Suspense></AnimatedPage>} />
            <Route path="book-meeting" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Meeting /></Suspense></AnimatedPage>} />
            <Route path="booked-meetings" element={<AnimatedPage><Suspense fallback={<PageLoaderList />}><BookedMeeting /></Suspense></AnimatedPage>} />
            <Route path="discuss" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Discuss /></Suspense></AnimatedPage>} />
            <Route path="report" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><Report /></Suspense></AnimatedPage>} />
            <Route path="leaderboard" element={<AnimatedPage><Suspense fallback={<PageLoaderList />}><Leaderboard /></Suspense></AnimatedPage>} />
            <Route path="newsfeed" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Newsfeed /></Suspense></AnimatedPage>} />
            <Route path="profile" element={<AnimatedPage><Suspense fallback={<PageLoaderProfile />}><Profile /></Suspense></AnimatedPage>} />
            <Route path="settings" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Settings /></Suspense></AnimatedPage>} />
            <Route path="confirm-booking/:id" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><ConfirmBooking /></Suspense></AnimatedPage>} />
            <Route path="attendance" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentAttendance /></Suspense></AnimatedPage>} />
            <Route path="results" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentResults /></Suspense></AnimatedPage>} />
            <Route path="fees" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentFees /></Suspense></AnimatedPage>} />
            <Route path="notices" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><NoticesPage /></Suspense></AnimatedPage>} />
          </Route>
        </Route>

        {/* Mentor Routes (requires mentor role) */}
        <Route path="/mentor" element={<MentorProtectedRoute />}>
          <Route path="" element={<Dashboard />}>
            <Route index element={<Navigate to="my-Test" replace />} />
            <Route path="my-Test" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Mentortest /></Suspense></AnimatedPage>} />
            <Route path="createtest" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><CreateTest /></Suspense></AnimatedPage>} />
            <Route path="Meetings" element={<AnimatedPage><Suspense fallback={<PageLoaderList />}><Meetings /></Suspense></AnimatedPage>} />
            <Route path="createMaterial" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><CreateMaterial /></Suspense></AnimatedPage>} />
            <Route path="material" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Material /></Suspense></AnimatedPage>} />
            <Route path="material/:id" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><MaterialSubject /></Suspense></AnimatedPage>} />
            <Route path="classroom" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Classroom /></Suspense></AnimatedPage>} />
            <Route path="attendance" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentAttendance /></Suspense></AnimatedPage>} />
            <Route path="results" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentResults /></Suspense></AnimatedPage>} />
            <Route path="notices" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><NoticesPage /></Suspense></AnimatedPage>} />
          </Route>
        </Route>

        {/* Admin Routes (requires admin role) */}
        <Route path="/admin" element={<AdminProtectedRoute />}>
          <Route path="" element={<Dashboard />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AnimatedPage><Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense></AnimatedPage>} />
            <Route path="students" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentManagement /></Suspense></AnimatedPage>} />
            <Route path="attendance" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentAttendance /></Suspense></AnimatedPage>} />
            <Route path="results" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentResults /></Suspense></AnimatedPage>} />
            <Route path="fees" element={<AnimatedPage><Suspense fallback={<PageLoaderTable />}><StudentFees /></Suspense></AnimatedPage>} />
            <Route path="notices" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><NoticesPage /></Suspense></AnimatedPage>} />
            <Route path="calendar" element={<AnimatedPage><Suspense fallback={<PageLoader />}><AcademicCalendar /></Suspense></AnimatedPage>} />
            <Route path="faculty" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><FacultyStaff /></Suspense></AnimatedPage>} />
            <Route path="profile" element={<AnimatedPage><Suspense fallback={<PageLoaderProfile />}><Profile /></Suspense></AnimatedPage>} />
            <Route path="settings" element={<AnimatedPage><Suspense fallback={<PageLoaderCard />}><Settings /></Suspense></AnimatedPage>} />
          </Route>
        </Route>
        {/* Catch-all 404 */}
        <Route path="*" element={<AnimatedPage><Suspense fallback={<PageLoader />}><NotFound /></Suspense></AnimatedPage>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      // Optionally verify token expiration here
    } else {
      const val = localStorage.getItem("token");
      if (val !== null) {
        toast.error("Session expired! Please Login");
      }
    }
  }, []);

  const MAX_TOAST_LIMIT = 1;
  const { toasts } = useToasterStore();
  useEffect(() => {
    toasts
      .filter((t) => t.visible)
      .filter((_, i) => i >= MAX_TOAST_LIMIT)
      .forEach((t) => toast.dismiss(t.id));
  }, [toasts]);

  return (
    <div className="App">
      <ErrorBoundary>
        <Toaster
          position="bottom-right"
          reverseOrder={false}
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '12px',
              padding: '14px 18px',
              fontSize: '14px',
              fontWeight: '500',
              boxShadow: '0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.05)',
            },
            success: {
              iconTheme: {
                primary: '#059669',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#fff',
              },
            },
          }}
        />
        <BrowserRouter>
          <AnimatedRoutes />
        </BrowserRouter>
      </ErrorBoundary>
    </div>
  );
}

export default App;
