import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { GetUserQuery } from "../api/user";

const ProtectedRoute = () => {
  const { data: user, isLoading, isError } = GetUserQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-dark-muted">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return user && !isError ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
