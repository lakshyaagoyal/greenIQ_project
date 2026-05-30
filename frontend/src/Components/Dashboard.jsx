import React, { useState, useEffect } from "react";
import Leftbar from "./Leftbar";
import { Outlet, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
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

  return (
    <div className="w-full flex flex-row justify-start h-full">
      <div className="hidden lg:block w-[300px] flex-shrink-0">
        <Leftbar />
      </div>
      <div className="flex-1 min-h-screen bg-gray-50">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
