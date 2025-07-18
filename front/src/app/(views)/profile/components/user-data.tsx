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
    return <div>No user data avialable</div>;
  }

  return (
    <div className="border-b border-primary-700 pb-4">
      <h2 className="text-3xl font-bold text-#3f1010 mb-2">
        Perfil de Usuario
      </h2>
      <p>
        <span className="font-semibold text-#d88128">Nombre:</span> {user.name}
      </p>
      <p>
        <span className="font-semibold text-#d88128">Email:</span> {user.email}
      </p>
      <p>
        <span className="font-semibold text-#d88128">Dirección:</span>{" "}
        {user.address}
      </p>
      <p>
        <span className="font-semibold text-#d88128">Teléfono:</span>{" "}
        {user.phone}
      </p>
      <p>
        <span className="font-semibold text-#d88128">Rol:</span> {user.role}
      </p>
    </div>
  );
};

export default UserData;
