import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [light, setLight] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme-v2");
    const isLight = saved ? saved === "light" : true;
    document.documentElement.classList.toggle("light", isLight);
    setLight(isLight);
  }, []);

  const toggleTheme = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("portfolio-theme-v2", next ? "light" : "dark");
    setLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${light ? "dark" : "light"} mode`}
      className="theme-toggle rounded-full border border-white/15 p-2.5 text-zinc-300 transition hover:border-lime hover:text-lime"
    >
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
};

export default ThemeToggle;
