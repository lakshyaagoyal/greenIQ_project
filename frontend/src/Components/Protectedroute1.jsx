import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { GetUserQuery } from "../api/user";
import { toast } from "react-hot-toast";

const MentorProtectedRoute = () => {
  const navigate = useNavigate();
  const data = GetUserQuery();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (data?.data) {
      setUser(data.data);
      setIsLoading(false);
    } else if (data?.isError || data?.data === undefined) {
      setIsLoading(false);
    }
  }, [data?.data, data?.isError]);

  useEffect(() => {
    if (!isLoading && user && user.role !== "mentor") {
      toast.error("You are not authorized to access this page.");
      navigate("/");
    }
  }, [isLoading, user, navigate]);

  if (isLoading) {
    return null;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "mentor") {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default MentorProtectedRoute;
