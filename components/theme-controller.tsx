"use client";

import { useEffect, useState } from "react";

const themes = ["corporate", "emerald", "winter", "business", "night", "forest", "light", "dark"];

export function ThemeController() {
  const [theme, setTheme] = useState("corporate");

  useEffect(() => {
    const saved = localStorage.getItem("electodata_theme") || "corporate";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  function changeTheme(value: string) {
    setTheme(value);
    localStorage.setItem("electodata_theme", value);
    document.documentElement.setAttribute("data-theme", value);
  }

  return (
    <select className="select select-bordered select-sm w-36" value={theme} onChange={(event) => changeTheme(event.target.value)} aria-label="Choisir le thème">
      {themes.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}
