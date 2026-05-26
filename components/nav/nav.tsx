"use client";

import { useState } from "react";
import { DesktopNav } from "./desktopNav";
import { MobileNav } from "./mobileNav";
import { NavItemTypes } from "./types";
import { useSession } from "next-auth/react";

export function Navbar() {
  const [selected, setSelected] = useState<NavItemTypes>("overview");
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
