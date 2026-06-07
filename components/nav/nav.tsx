"use client";

import { useState } from "react";
import { DesktopNav } from "./desktopNav";
import { MobileNav } from "./mobileNav";
import { NavItemTypes } from "./types";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";

const navItemLinks = ["/overview", "/tasks", "/habits", "/sign-in", "/profile"];

export function Navbar() {
  const pathname = usePathname();
  const [selected, setSelected] = useState<NavItemTypes>(() => {
    if (navItemLinks.includes(pathname)) {
      return pathname.substring(1) as NavItemTypes;
    }
    return "overview";
  });
  const { data: session, status } = useSession();

  function handleNav(name: NavItemTypes) {
    setSelected(name);
  }

  return (
    <>
      <div className="hidden md:block px-2 w-1/5 border-r border-gray-300">
        <DesktopNav
          session={session}
          selected={selected}
          changeNav={handleNav}
        />
      </div>

      <MobileNav session={session} selected={selected} changeNav={handleNav} />
    </>
  );
}
