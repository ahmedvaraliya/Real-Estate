import React, { useState, useEffect } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Page load par theme check
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-full bg-pink-200 dark:bg-[#1e1e1e] text-pink-600 dark:text-pink-300 hover:bg-pink-300 dark:hover:bg-gray-700 transition-colors duration-300"
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>
  );
};

export default ThemeToggle;
