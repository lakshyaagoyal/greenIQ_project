import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { GetUserQuery } from "../api/user";
import { toast } from "react-hot-toast";

const MentorProtectedRoute = () => {
  const { data: user, isLoading, isError } = GetUserQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-dark-muted">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (isError || !user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "mentor") {
    setTimeout(() => toast.error("You are not authorized to access this page."), 0);
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default MentorProtectedRoute;
