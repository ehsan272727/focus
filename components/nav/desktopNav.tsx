"use client";

import { Apple, ClipboardList, House, LogIn } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavItemTypes, NavLinkTypes } from "./types";

interface Props {
  selected: NavItemTypes;
  changeNav: (selected: NavItemTypes) => void;
}

export function DesktopNav({ selected, changeNav }: Props) {
  const router = useRouter();
  const ICON_COLOR = "#8a0194";

  function handleSelect(name: NavItemTypes, link: NavLinkTypes) {
    router.push(link);
    changeNav(name);
  }

  return (
    <nav className="px-2.5 py-1 bottom-1.5 border-gray-300">
      <ul className="flex flex-col gap-4">
        <li
          onClick={() => handleSelect("overview", "/")}
          className={`px-2 py-2.5 rounded-lg ${selected === "overview" ? "bg-purple-100" : ""}`}
        >
          <Link
            href="/"
            onClick={(e) => e.preventDefault()}
            className="flex gap-3"
          >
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
        <li
          onClick={() => handleSelect("task", "/tasks")}
          className={`px-2 py-2.5 rounded-lg ${selected === "task" ? "bg-purple-100" : ""}`}
        >
          <Link
            href="/tasks"
            onClick={(e) => e.preventDefault()}
            className="flex gap-3"
          >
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
        <li
          onClick={() => handleSelect("habit", "/habits")}
          className={`px-2 py-2.5 rounded-lg ${selected === "habit" ? "bg-purple-100" : ""}`}
        >
          <Link
            href="/habits"
            onClick={(e) => e.preventDefault()}
            className="flex gap-3"
          >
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
        <li
          onClick={() => handleSelect("sign-in", "/sign-in")}
          className={`px-2 py-2.5 rounded-lg ${selected === "habit" ? "bg-purple-100" : ""}`}
        >
          <Link
            href="/sign-in"
            onClick={(e) => e.preventDefault()}
            className="flex gap-3"
          >
            {selected === "sign-in" ? (
              <LogIn fill={ICON_COLOR} color={ICON_COLOR} />
            ) : (
              <LogIn />
            )}
            <span
              className={`${selected === "sign-in" ? "text-fuchsia-800" : ""}`}
            >
              Sign in
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
