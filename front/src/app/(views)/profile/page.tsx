import React from "react";
import UserData from "./components/user-data";
import OrdersList from "./components/orders-list";


const PageProfile = () => {
  return (
    <div className="mx-auto my-8 p-8 border border-gray-200 rounded-lg bg-white shadow-sm">
      <h2 className="text-2xl font-bold mb-6">Perfil de Usuario</h2>
      <UserData />
      <h3 className="text-xl font-semibold mb-4">Órdenes</h3>
      <OrdersList />
        </div>
  );
}

export default PageProfile
                        