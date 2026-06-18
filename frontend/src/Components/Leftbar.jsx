import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GetUserQuery } from "../api/user";
import { useTheme } from "../context/ThemeContext";
import {
  RiDiscussFill, RiDashboardFill, RiCalendarCheckFill, RiUserFollowFill
} from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { MdLeaderboard, MdAssignmentAdd, MdAttachMoney, MdNotificationsActive, MdPeople } from "react-icons/md";
import { SiBookstack } from "react-icons/si";
import { PiExamFill, PiStudentFill } from "react-icons/pi";
import { BiSolidReport, BiSolidLogOut, BiSolidUserDetail } from "react-icons/bi";
import { FaNewspaper, FaChalkboardTeacher, FaUserTie, FaCalendarAlt, FaSun, FaMoon } from "react-icons/fa";
import { AiFillSetting } from "react-icons/ai";
import { IoMdSchool, IoMdMenu, IoMdClose } from "react-icons/io";
import AssistantIcon from "@mui/icons-material/Assistant";
import HomeIcon from "@mui/icons-material/Home";

const Leftbar = ({ role = "student" }) => {
  const data = GetUserQuery();
  const { darkMode, toggleDarkMode } = useTheme();
  const [user, setuser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (data?.data) {
      setuser(data.data);
    }
  }, [data?.data]);

  useEffect(() => {
    setSelected(location.pathname);
  }, [location.pathname]);

  const isActive = (path) => selected === path || selected.startsWith(path + "/");

  const linkClass = (path) => {
    const active = isActive(path);
    return `relative flex items-center h-10 px-4 mx-2 rounded-xl text-sm font-medium transition-all duration-150 ${
      active
        ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400"
        : "text-gray-600 dark:text-dark-muted hover:bg-gray-50 dark:hover:bg-dark-border hover:text-gray-800 dark:hover:text-dark-text"
    }`;
  };

  const iconClass = (path) =>
    isActive(path)
      ? "text-emerald-600 dark:text-emerald-400"
      : "text-gray-400 dark:text-dark-muted group-hover:text-gray-600 dark:group-hover:text-dark-text";

  const userLinks = role === "student" ? "/user" : role === "mentor" ? "/mentor" : "/admin";

  const sections = [
    {
      label: "Main Menu",
      links: [
        { icon: <HomeIcon />, label: "Home", path: "/" },
        ...(role === "admin" ? [
          { icon: <RiDashboardFill />, label: "Dashboard", path: "/admin/dashboard" },
          { icon: <PiStudentFill />, label: "Students", path: "/admin/students" },
          { icon: <FaChalkboardTeacher />, label: "Faculty", path: "/admin/faculty" },
        ] : []),
      ],
    },
    {
      label: "Academic",
      links: [
        { icon: <RiCalendarCheckFill />, label: "Attendance", path: `${userLinks}/attendance` },
        { icon: <BiSolidReport />, label: "Results", path: `${userLinks}/results` },
        ...(role === "student" ? [{ icon: <MdAttachMoney />, label: "Fee Details", path: `${userLinks}/fees` }] : []),
        ...(role === "admin" ? [{ icon: <MdAttachMoney />, label: "Fee Management", path: "/admin/fees" }] : []),
        { icon: <MdNotificationsActive />, label: "Notices", path: `${userLinks}/notices` },
        ...(role !== "admin" ? [{ icon: <SiBookstack />, label: "Courses", path: `${userLinks}/courses` }] : []),
      ],
    },
    ...(role === "student" ? [{
      label: "Learning",
      links: [
        { icon: <AssistantIcon />, label: "Virtual Mentor", path: "/user/sathi" },
        { icon: <PiExamFill />, label: "Tests", path: "/user/test", badge: "New" },
        { icon: <RiDiscussFill />, label: "Book Meeting", path: "/user/book-meeting" },
      ],
    }] : []),
    ...(role === "mentor" ? [{
      label: "Teaching",
      links: [
        { icon: <PiExamFill />, label: "My Tests", path: "/mentor/my-Test", badge: "New" },
        { icon: <MdAssignmentAdd />, label: "Create Test", path: "/mentor/createtest" },
        { icon: <RiDiscussFill />, label: "Meetings", path: "/mentor/Meetings" },
        { icon: <IoMdSchool />, label: "Classroom", path: "/mentor/classroom" },
      ],
    }] : []),
    {
      label: "Resources",
      links: [
        { icon: <SiBookstack />, label: "Materials", path: `${userLinks}/material` },
        { icon: <RiDiscussFill />, label: "Discuss", path: `${userLinks}/discuss` },
        { icon: <MdLeaderboard />, label: "Leaderboard", path: `${userLinks}/leaderboard` },
        { icon: <FaNewspaper />, label: "News Feed", path: `${userLinks}/newsfeed` },
        { icon: <FaCalendarAlt />, label: "Academic Calendar", path: "/calendar" },
      ],
    },
    {
      label: "Settings",
      links: [
        { icon: <CgProfile />, label: "Profile", path: `${userLinks}/profile` },
        { icon: <AiFillSetting />, label: "Settings", path: `${userLinks}/settings` },
        ...(role === "mentor" ? [{ icon: <MdAssignmentAdd />, label: "Create Material", path: "/mentor/createMaterial" }] : []),
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 h-16 px-5 flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-emerald-500">
        <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
          <IoMdSchool className="text-white text-lg" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm text-white">GreenIQ</div>
          <div className="text-xs text-white/70 truncate">
            {user ? (
              <span className="capitalize">{user.role}</span>
            ) : (
              <span>Not logged in</span>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable Links */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-6">
        {sections.map((section) => (
          <div key={section.label}>
            <div className="px-6 mb-1.5">
              <div className="text-[11px] font-semibold tracking-widest text-gray-400 dark:text-dark-muted uppercase">
                {section.label}
              </div>
            </div>
            <ul className="space-y-0.5">
              {section.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`group ${linkClass(link.path)}`}
                  >
                    <span className={`inline-flex items-center justify-center w-5 h-5 mr-3 transition-colors ${iconClass(link.path)}`}>
                      {React.cloneElement(link.icon, { style: { fontSize: '1.125rem' } })}
                    </span>
                    <span className="truncate">{link.label}</span>
                    {link.badge && (
                      <span className="ml-auto px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 border-t border-gray-100 dark:border-dark-border p-3 space-y-1">
        <button
          type="button"
          onClick={toggleDarkMode}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-gray-50 dark:hover:bg-dark-border text-gray-600 dark:text-dark-muted"
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? (
            <FaSun className="text-lg text-yellow-500" />
          ) : (
            <FaMoon className="text-lg text-indigo-500" />
          )}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 hover:text-red-600"
        >
          <BiSolidLogOut className="text-lg" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col h-full bg-white dark:bg-dark-card border-r border-gray-100 dark:border-dark-border fixed w-[280px] z-30 transition-colors duration-200">
        {sidebarContent}
      </aside>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 w-12 h-12 bg-emerald-600 text-white rounded-2xl shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center"
        aria-label={mobileOpen ? "Close sidebar" : "Open sidebar"}
      >
        {mobileOpen ? <IoMdClose className="text-xl" /> : <IoMdMenu className="text-xl" />}
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-[280px] bg-white dark:bg-dark-card shadow-2xl animate-slide-up">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default Leftbar;
