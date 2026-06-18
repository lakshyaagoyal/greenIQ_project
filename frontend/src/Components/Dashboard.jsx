import React, { useState, useEffect } from "react";
import Leftbar from "./Leftbar";
import Navbar from "./Navbar";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      setIsAuthChecked(true);
    }
  }, [navigate]);

  if (!isAuthChecked) {
    return null;
  }

  const role = location.pathname.startsWith("/admin") ? "admin" : location.pathname.startsWith("/mentor") ? "mentor" : "student";

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-dark-bg transition-colors duration-200">
      {/* Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-[280px] lg:flex-shrink-0 h-full">
        <Leftbar role={role} />
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0 h-full">
        {/* Top Navbar */}
        <div className="flex-shrink-0">
          <Navbar />
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
