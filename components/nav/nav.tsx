"use client";

import { useState } from "react";
import { DesktopNav } from "./desktopNav";
import { MobileNav } from "./mobileNav";

type NavItemTypes = "overview" | "task" | "habit";

export function Navbar() {
  const [selected, setSelected] = useState<NavItemTypes>("overview");

  function handleNav(name: NavItemTypes) {
    setSelected(name);
  }

  return (
    <>
      <div className="hidden md:block px-2 w-1/5 mr-auto border-r border-gray-300">
        <DesktopNav selected={selected} changeNav={handleNav} />
      </div>

      <MobileNav selected={selected} changeNav={handleNav} />
    </>
  );
}
