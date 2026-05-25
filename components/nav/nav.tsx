"use client";

import { useState } from "react";
import { DesktopNav } from "./desktopNav";
import { MobileNav } from "./mobileNav";
import { NavItemTypes } from "./types";
import { auth } from "@/lib/auth";

export function Navbar() {
  const [selected, setSelected] = useState<NavItemTypes>("overview");
  const session = await auth();

  function handleNav(name: NavItemTypes) {
    setSelected(name);
  }

  return (
    <>
      <div className="hidden md:block px-2 w-1/5 border-r border-gray-300">
        <DesktopNav selected={selected} changeNav={handleNav} />
      </div>

      <MobileNav selected={selected} changeNav={handleNav} />
    </>
  );
}
