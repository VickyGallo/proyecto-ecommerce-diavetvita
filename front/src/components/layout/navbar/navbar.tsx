"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaSearch,
  FaShoppingCart,
  FaFacebookF,
  FaInstagram,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { TbPencilHeart } from "react-icons/tb";
import NavItem from "./nav-item";
import { NavLinks } from "@/components/layout/navbar/constants/navLinks";
import { routes } from "@/routes";
import { AuthNavbar } from "./auth-navbar";

interface NavbarProps {
  hideAuthAndSearch?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ hideAuthAndSearch = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const filteredNavLinks = hideAuthAndSearch
    ? NavLinks.filter(
        (link) =>
          link.href !== routes.profile &&
          link.href !== routes.login &&
          link.href !== routes.register &&
          link.href !== routes.cart
      )
    : NavLinks;

  return (
    <nav className="bg-primary-800 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="bg-primary-900 py-2 text-sm border-b border-primary-700 hidden md:flex justify-end pr-4">
        <div className="flex items-center space-x-4">
          {!hideAuthAndSearch && (
            <>
              <Link href={routes.register} passHref>
                <span className="text-secondary-200 hover:text-white transition duration-200 cursor-pointer">
                  Crear cuenta
                </span>
              </Link>
              <Link href={routes.login} passHref>
                <span className="text-secondary-200 hover:text-white transition duration-200 cursor-pointer">
                  Iniciar sesión
                </span>
              </Link>
            </>
          )}

          <div className="flex items-center space-x-4 ml-6">
            {!hideAuthAndSearch && (
              <>
                <FaSearch className="text-primary-200 text-lg cursor-pointer hover:text-white" />
                <Link href={routes.cart} passHref>
                  <FaShoppingCart className="text-primary-200 text-lg cursor-pointer hover:text-white" />
                </Link>
              </>
            )}
            <FaFacebookF className="text-primary-200 text-lg cursor-pointer hover:text-white" />
            <FaInstagram className="text-primary-200 text-lg cursor-pointer hover:text-white" />
          </div>
        </div>
      </div>

      <div className="container mx-auto flex justify-between items-center py-2">
        {/* Logo */}
        <Link href={routes.home} passHref>
          <span className="text-white text-3xl font-bold cursor-pointer flex items-center">
            <img
              src="https://ik.imagekit.io/adiiqr0k8/Diabetes/Diabetvita.png?updatedAt=1752161868857"
              alt="Diabetvita Logo"
              width={80}
              height={80}
              className="mr-2"
            />
            <img
              src="https://ik.imagekit.io/adiiqr0k8/Diabetes/DiabetVita%20(1).png?updatedAt=1752165160269"
              alt="Diabetvita namelogo"
              width={150}
              height={150}
              className="mr-2"
            />
          </span>
        </Link>

        <div className="hidden md:flex space-x-6 text-lg">
          {filteredNavLinks.map((link) => (
            <NavItem
              key={link.href + "movile"}
              href={link.href || ""}
              label={link.label}
            />
          ))}
        </div>

        <div className="flex items-center">
          <button
            onClick={toggleMobileMenu}
            className="text-white text-2xl focus:outline-none"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-secondary-700 py-4 px-4 mt-2 rounded-lg shadow-lg">
          <div className="flex flex-col space-y-3">
            {filteredNavLinks.map((link) => (
              <div
                key={link.href}
                className="bg-primary-900 rounded-md px-4 py-2 mb-1 hover:bg-primary-700 transition-colors border border-primary-400"
              >
                <NavItem
                  href={link.href || ""}
                  label={link.label}
                  onClick={toggleMobileMenu}
                />
              </div>
            ))}
            {hideAuthAndSearch && (
              <>
                <Link href={routes.register} passHref>
                  <span className="text-white hover:text-primary-200 text-lg transition duration-200 cursor-pointer block py-2">
                    Crear cuenta
                  </span>
                </Link>
                <Link href={routes.login} passHref>
                  <span className="text-white hover:text-primary-200 text-lg transition duration-200 cursor-pointer block py-2">
                    Iniciar sesión
                  </span>
                </Link>
                <Link href={routes.cart} passHref>
                  <span className="text-white hover:text-primary-200 text-lg transition duration-200 cursor-pointer block py-2">
                    Carrito
                  </span>
                </Link>
              </>
            )}
          </div>
          <AuthNavbar />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
