import React from "react";
import { GetUserQuery } from "../../api/user";
import SkeletonLoader from "../SkeletonLoader";

const Profile = () => {
  const data = GetUserQuery();
  const user = data?.data;

  if (data?.isLoading) {
    return <div className="base-container py-[5vh]"><SkeletonLoader type="profile" /></div>;
  }

  if (!user) {
    return <div className="base-container py-[5vh]"><h1 className="text-2xl font-merri">Please log in to view your profile.</h1></div>;
  }

  return (
    <div className="base-container py-[5vh]">
      <h1 className="text-3xl font-merri mb-8 dark:text-dark-text">My Profile</h1>
      <div className="max-w-2xl mx-auto bg-white dark:bg-dark-card shadow-lg dark:shadow-gray-900/30 rounded-lg p-8 transition-colors duration-200">
        <div className="flex items-center space-x-6 mb-6">
          <div className="w-24 h-24 bg-theme rounded-full flex items-center justify-center text-white text-4xl font-bold">
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-dark-text">{user.name}</h2>
            <p className="text-gray-500 dark:text-dark-muted capitalize">{user.role}</p>
          </div>
        </div>
        <div className="border-t pt-6 space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-500 dark:text-dark-muted font-medium">Email</span>
            <span className="text-gray-800 dark:text-dark-text">{user.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Phone</span>
            <span className="text-gray-800">{user.phonenumber || "Not provided"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Class</span>
            <span className="text-gray-800">{user.classname || "Not provided"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Role</span>
            <span className="text-gray-800 capitalize">{user.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
