"use client";

import PrimerProducto from "@/app/(views)/prueba/page";
import Link from "next/link";
import React from "react";

interface NavItemProps {
  href: string;
  label: string | React.ReactNode;
}

const NavItem: React.FC<NavItemProps> = ({ href, label }) => {
  return (
    <Link
      href={href}
      className="text-primary-white hover:text-[#DAA03D] transition-colors duration-200 font-['Lato']"
    >
      {label}

    </Link>
  );
};

export default NavItem;
