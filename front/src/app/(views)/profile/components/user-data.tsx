"use client";

import Loader from "@/components/ui/loader/loader";
import { useAuthContext } from "@/context/authContext";
import React from "react";

const UserData = () => {
  const { user } = useAuthContext();

  if (user === null) {
    return <Loader minHeight="35vh" />;
  }

  if (!user) {
    return (
      <div className="text-center text-gray-600 text-lg mt-10">
        No hay datos de usuario disponibles.
      </div>
    );
  }

  return (
    <div className="border border-gray-300 rounded-xl bg-white shadow-md p-6 w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-center text-[#3f1010] mb-6">
        Perfil de Usuario
      </h2>

      <div className="space-y-4 text-gray-800">
        <p>
          <span className="font-semibold text-[#d88128]">Nombre:</span>{" "}
          {user.name}
        </p>
        <p>
          <span className="font-semibold text-[#d88128]">Email:</span>{" "}
          {user.email}
        </p>
        <p>
          <span className="font-semibold text-[#d88128]">Dirección:</span>{" "}
          {user.address}
        </p>
        <p>
          <span className="font-semibold text-[#d88128]">Teléfono:</span>{" "}
          {user.phone}
        </p>
        <p>
          <span className="font-semibold text-[#d88128]">Rol:</span>{" "}
          {user.role}
        </p>
      </div>
    </div>
  );
};

export default UserData;
