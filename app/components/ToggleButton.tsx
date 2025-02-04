"use client";

import { useTheme } from "../context/ThemeProvider";
import { Moon, Sun } from "lucide-react";

const ToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 dark:text-white text-gray-800 transition-all duration-300 hover:bg-gray-300 dark:hover:bg-gray-700"
    >
      {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
    </button>
  );
};

export default ToggleButton;
