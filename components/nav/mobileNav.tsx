"use client";

import { Apple, ClipboardList, House } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type NavItemTypes = "overview" | "task" | "habit";

export function MobileNav() {
  const [selected, setSelected] = useState<NavItemTypes>("overview");
  const ICON_COLOR = "#8a0194";

  function handleSelect(name: NavItemTypes) {
    setSelected(name);
  }

  return (
    <nav className="absolute w-full px-2.5 py-1 bottom-1.5 border-t border-gray-300">
      <ul className="flex gap-4 justify-between">
        <li onClick={() => handleSelect("overview")}>
          <Link href="/" className="flex flex-col items-center gap-1">
            {selected === "overview" ? (
              <House fill={ICON_COLOR} color={ICON_COLOR} />
            ) : (
              <House />
            )}
            <span
              className={`${selected === "overview" ? "text-fuchsia-800" : ""}`}
            >
              Overview
            </span>
          </Link>
        </li>
        <li onClick={() => handleSelect("task")}>
          <Link href="/" className="flex flex-col items-center gap-1">
            {selected === "task" ? (
              <ClipboardList fill={ICON_COLOR} color={ICON_COLOR} />
            ) : (
              <ClipboardList />
            )}
            <span
              className={`${selected === "task" ? "text-fuchsia-800" : ""}`}
            >
              Tasks
            </span>
          </Link>
        </li>
        <li onClick={() => handleSelect("habit")}>
          <Link href="/" className="flex flex-col items-center gap-1">
            {selected === "habit" ? (
              <Apple fill={ICON_COLOR} color={ICON_COLOR} />
            ) : (
              <Apple />
            )}
            <span
              className={`${selected === "habit" ? "text-fuchsia-800" : ""}`}
            >
              Habits
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
