"use client";
import { routes } from "@/routes";
import React from "react";
import Button from "@/components/ui/button";
import Link from "next/link";
import { IoCartOutline, IoLogOutOutline } from "react-icons/io5";
import { PiUserCircleDuotone } from "react-icons/pi";
import { useAuthContext } from "@/context/authContext";
import { usePathname } from "next/navigation";
import Loader from "@/components/ui/loader/loader";
import { useCartContext } from "@/context/cartContext";

export const AuthNavbar = () => {
  const { isAuth, resetUserData, user } = useAuthContext();
  const pathname = usePathname();
  const {total} = useCartContext();

  // console.log("Cart items:", cart);

 const logout = () => {
    resetUserData();

    if (pathname === routes.home) {
      location.href = routes.login;
      return;
    }
    location.href = routes.home;

    // console.log("Logout function not implemented yet");
  };

  if (isAuth === null) {
    return <Loader />;
  }

  if (!isAuth) {
    return (
      <div>
        <Link href={routes.login}>
          <Button
            label="Iniciar Sesión"
            className="bg-primary-500 text-white hover:bg-primary-700"
          />
        </Link>
        <Link href={routes.register}>
          <Button label="Registrarse" variant="outline" />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4 rtl:space-x-reverse">
      <Link href={routes.cart} className="relative flex items-center">
        <IoCartOutline className="h-8 w-8 text-bold text-primary-900" />
        {Boolean(total) && (
          <span className="absolute -top-2 -right-2 bg-primary-900 text-white text.xs rounded-full px-1 py-0.25">
            {total}
          </span>
        )}
      </Link>
      <Link
        href={routes.profile}
        className="flex items-center space-x-2 rtl:space-x-reverse"
      >
        <PiUserCircleDuotone className="h-8 w-8 text-primary-900" />
        <span className="cursor-pointer font-medium">{user.name}</span>
      </Link>
      <div onClick={logout} className="cursor-pointer">
        <IoLogOutOutline className="h-6 w-6 text-primary-900" />
      </div>
    </div>
  );
};
