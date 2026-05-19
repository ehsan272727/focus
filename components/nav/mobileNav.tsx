"use client";

import { Apple, ClipboardList, House } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type NavItemTypes = "overview" | "task" | "habit";

export function MobileNav() {
  const [selected, setSelected] = useState<NavItemTypes>("overview");

  function handleSelect(name: NavItemTypes) {
    setSelected(name);
  }

  return (
    <nav className="absolute w-full px-2 py-1 bottom-1.5 border-t border-gray-300">
      <ul className="flex gap-4 justify-between">
        <li onClick={() => handleSelect("overview")}>
          <Link href="/" className="flex flex-col items-center gap-1">
            {selected === "overview" ? <House fill="" /> : <House />}
            <span className={`${selected === "overview" ? "font-bold" : ""}`}>
              Overview
            </span>
          </Link>
        </li>
        <li onClick={() => handleSelect("task")}>
          <Link href="/" className="flex flex-col items-center gap-1">
            {selected === "task" ? (
              <ClipboardList fill="" />
            ) : (
              <ClipboardList />
            )}
            <span className={`${selected === "task" ? "font-bold" : ""}`}>
              Tasks
            </span>
          </Link>
        </li>
        <li onClick={() => handleSelect("habit")}>
          <Link href="/" className="flex flex-col items-center gap-1">
            {selected === "habit" ? <Apple fill="" /> : <Apple />}
            <span className={`${selected === "habit" ? "font-bold" : ""}`}>
              Habits
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
