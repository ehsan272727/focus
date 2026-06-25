"use client";

import { Apple, ClipboardList, House, LogIn, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NavItemTypes, NavLinkTypes } from "./types";
import { Session } from "next-auth";
import { truncate } from "@/lib/format";
import { clsx } from "clsx";

interface Props {
  selected: NavItemTypes;
  changeNav: (selected: NavItemTypes) => void;
  session: Session | null;
}

export function MobileNav({ session, selected, changeNav }: Props) {
  const router = useRouter();

  function handleSelect(name: NavItemTypes, link: NavLinkTypes) {
    router.push(link);
    changeNav(name);
  }

  return (
    <nav className="md:hidden w-full h-16 fixed bottom-0 left-0 bg-white  px-2.5 py-1  border-t border-gray-300">
      <ul className="flex gap-4 justify-between items-center">
        <li onClick={() => handleSelect("overview", "/")}>
          <Link
            href="/"
            onClick={(e) => e.preventDefault()}
            className="flex flex-col items-center gap-1"
          >
            <House
              className={clsx(
                selected === "overview" && "text-primary fill-primary",
              )}
            />

            <span className={clsx(selected === "overview" && "text-primary")}>
              Overview
            </span>
          </Link>
        </li>
        <li onClick={() => handleSelect("tasks", "/tasks")} className="-ml-3">
          <Link
            href="/tasks"
            onClick={(e) => e.preventDefault()}
            className="flex flex-col items-center gap-1"
          >
            <ClipboardList
              className={clsx(
                selected === "tasks" && "text-primary fill-primary",
              )}
            />
            <span className={clsx(selected === "tasks" && "text-primary")}>
              Tasks
            </span>
          </Link>
        </li>
        <li onClick={() => handleSelect("habits", "/habits")}>
          <Link
            href="/habits"
            onClick={(e) => e.preventDefault()}
            className="flex flex-col items-center gap-1"
          >
            <Apple
              className={clsx(
                selected === "habits" && "text-primary fill-primary",
              )}
            />

            <span className={clsx(selected === "habits" && "text-primary")}>
              Habits
            </span>
          </Link>
        </li>
        {!session && (
          <li onClick={() => handleSelect("sign-in", "/sign-in")}>
            <Link
              href="/sign-in"
              onClick={(e) => e.preventDefault()}
              className="flex flex-col items-center gap-1"
            >
              <LogIn />
              <span>Sign in</span>
            </Link>
          </li>
        )}
        {session && session.user && (
          <li
            className="flex flex-col items-center px-1 py-0.5  rounded-md bg-gray-100"
            onClick={() => handleSelect("profile", "/profile")}
          >
            <User />
            <Link
              href="/"
              onClick={(e) => e.preventDefault()}
              className="truncate"
            >
              {truncate(session.user.name!.toUpperCase(), 6)}
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
