"use client";

import { Apple, ClipboardList, House, LogIn, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavItemTypes, NavLinkTypes } from "./types";
import { Session } from "next-auth";
import { truncate } from "@/lib/format";

interface Props {
  selected: NavItemTypes;
  changeNav: (selected: NavItemTypes) => void;
  session: Session | null;
}

export function DesktopNav({ session, selected, changeNav }: Props) {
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
          onClick={() => handleSelect("tasks", "/tasks")}
          className={`px-2 py-2.5 rounded-lg ${selected === "tasks" ? "bg-purple-100" : ""}`}
        >
          <Link
            href="/tasks"
            onClick={(e) => e.preventDefault()}
            className="flex gap-3"
          >
            {selected === "tasks" ? (
              <ClipboardList fill={ICON_COLOR} color={ICON_COLOR} />
            ) : (
              <ClipboardList />
            )}
            <span
              className={`${selected === "tasks" ? "text-fuchsia-800" : ""}`}
            >
              Tasks
            </span>
          </Link>
        </li>
        <li
          onClick={() => handleSelect("habits", "/habits")}
          className={`px-2 py-2.5 rounded-lg ${selected === "habits" ? "bg-purple-100" : ""}`}
        >
          <Link
            href="/habits"
            onClick={(e) => e.preventDefault()}
            className="flex gap-3"
          >
            {selected === "habits" ? (
              <Apple fill={ICON_COLOR} color={ICON_COLOR} />
            ) : (
              <Apple />
            )}
            <span
              className={`${selected === "habits" ? "text-fuchsia-800" : ""}`}
            >
              Habits
            </span>
          </Link>
        </li>
        {!session && (
          <li
            onClick={() => handleSelect("sign-in", "/sign-in")}
            className="px-2 py-2.5 rounded-lg"
          >
            <Link
              href="/sign-in"
              onClick={(e) => e.preventDefault()}
              className="flex gap-3"
            >
              <LogIn />
              Sign in
            </Link>
          </li>
        )}
        {session && session.user && (
          <li
            onClick={() => handleSelect("profile", "/profile")}
            className="px-2 py-2.5 rounded-lg font-bold bg-gray-100"
          >
            <Link
              href="/profile"
              onClick={(e) => e.preventDefault()}
              className="flex gap-3"
            >
              <div>
                <User />
              </div>
              <span className="truncate">
                {session.user.name?.toUpperCase()}
              </span>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
