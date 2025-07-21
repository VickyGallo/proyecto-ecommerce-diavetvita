import React from "react";
import { AuthNavbar } from "./auth-navbar";
import { routes } from "@/routes";


const NavBar = () => {
    return (

<nav className="bg-primary-300">
  <div className="flex flex-wrap items-center justify-between max-w-screen-xl p-4 mx-auto ">
    <div className="flex items-center justify-between w-full gap-4 md:w-auto">
    <a href={routes.home} className="flex items-center space-x-3 rtl:space-x-reverse">
<span className="text-white text-3xl font-bold cursor-pointer flex items-center">
            <img
              src="https://ik.imagekit.io/adiiqr0k8/Diabetes/Diabetvita.png?updatedAt=1752161868857"
              alt="Diabetvita Logo"
              width={60}
              height={60}
              className="mr-2"
            />
            <img
              src="https://ik.imagekit.io/adiiqr0k8/Diabetes/DiabetVita%20(1).png?updatedAt=1752165160269"
              alt="Diabetvita namelogo"
              width={100}
              height={100}
              className="mr-2"
            />
          </span>
    </a>

    </div>

    <AuthNavbar />
  </div>
</nav>

    );
}

export default NavBar
