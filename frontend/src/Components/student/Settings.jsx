import React, { useState } from "react";
import toast from "react-hot-toast";
import { useTheme } from "../../context/ThemeContext";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const { darkMode, toggleDarkMode } = useTheme();

  const handleSave = () => {
    toast.success("Settings saved successfully!");
  };

  return (
    <div className="base-container py-[5vh]">
      <h1 className="text-3xl font-merri mb-8 dark:text-white">Settings</h1>
      <div className="max-w-2xl mx-auto bg-white dark:bg-dark-card shadow-lg rounded-lg p-8 transition-colors duration-200">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-800 dark:text-dark-text">Email Notifications</h3>
              <p className="text-gray-500 dark:text-dark-muted text-sm">Receive email updates about meetings and tests</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-theme"></div>
            </label>
          </div>
          <div className="border-t dark:border-dark-border pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-dark-text">Dark Mode</h3>
                <p className="text-gray-500 dark:text-dark-muted text-sm">Toggle dark mode for the entire application</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={darkMode}
                  onChange={toggleDarkMode}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-theme"></div>
              </label>
            </div>
          </div>
          <div className="border-t dark:border-dark-border pt-6">
            <button onClick={handleSave} className="primary-btn">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
