import React from "react";
import UserData from "./components/user-data";
import Button from "@/components/ui/button";

const PageProfile = () => {
  // const user = { datos harckodeados
  //   id: 1,
  //   name: "Maria Lopez",
  //   email: "MLopez@test.com",
  //   address: "Calle Aca 1234",
  //   phone: "+123456789",
  //   role: "user",
  // };

  const orders = [
    {
      status: "approved",
      date: "2025-07-09T22:14:37.122Z",
      user: {
        id: 1,
        name: "Maria Lopez",
        email: "MLopez@test.com",
        address: "Calle Aca 1234",
        phone: "+123456789",
        role: "user",
      },
      products: [
        {
          id: 2,
          name: "Insulin Pen Cooler",
          description:
            "Mantén tu insulina fresca en todo momento con este estuche refrigerante portátil, ideal para viajes y jornadas largas fuera de casa.",
          price: 34000,
          stock: 15,
          image: "https://i.imgur.com/Jkfpj0D.png",
          categoryId: 1,
        },
        {
          id: 3,
          name: "Stevia Natural 100 sobres",
          description:
            "Endulzante natural sin calorías, ideal para personas con diabetes. Presentación en caja con 100 sobres individuales.",
          price: 6000,
          stock: 80,
          image: "https://i.imgur.com/jwB57ct.png",
          categoryId: 2,
        },
        {
          id: 4,
          name: "Galletas sin azúcar Vainilla",
          description:
            "Crujientes y deliciosas galletas sabor vainilla sin azúcar, con bajo índice glucémico.",
          price: 4000,
          stock: 60,
          image: "https://i.imgur.com/RbJW2mK.png",
          categoryId: 2,
        },
      ],
      id: 2,
    },
  ];

  return (
    <div className="p-6 bg-primary-950 text-white rounded-2xl shadow-lg space-y-8">
      {/* Info Usuario */}

      <UserData />

      {/* <div className="border-b border-primary-700 pb-4">
    <h2 className="text-3xl font-bold text-#3f1010 mb-2">Perfil de Usuario</h2>
    <p><span className="font-semibold text-#d88128">Nombre:</span> {user.name}</p>
    <p><span className="font-semibold text-#d88128">Email:</span> {user.email}</p>
    <p><span className="font-semibold text-#d88128">Dirección:</span> {user.address}</p>
    <p><span className="font-semibold text-#d88128">Teléfono:</span> {user.phone}</p>
    <p><span className="font-semibold text-#d88128">Rol:</span> {user.role}</p>
  </div> */}

      {/* Pedidos */}
      <div>
        <h2 className="text-3xl font-bold text-#3f1010 mb-4">Pedidos</h2>
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-primary-900 p-4 rounded-xl mb-6 border border-primary-700"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-#d88128 font-semibold">Estado:</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-bold 
            ${
              order.status === "approved"
                ? "bg-secondary-600"
                : "bg-#c9393a-600"
            }`}
              >
                {order.status}
              </span>
            </div>
            <p className="text-sm text-primary-400 mb-4">
              Fecha: {new Date(order.date).toLocaleDateString()}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {order.products.map((product) => (
                <div
                  key={product.id}
                  className="bg-primary-800 rounded-lg p-3 shadow-md"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded-md mb-2"
                  />
                  <h3 className="text-lg font-bold text-white">
                    {product.name}
                  </h3>
                  <p className="text-sm text-primary-300 mb-1">
                    {product.description}
                  </p>
                  <p className="text-#d88128 font-semibold">
                    Precio: ${product.price.toLocaleString()}
                  </p>
                  <p className="text-sm text-primary-400">
                    Stock disponible: {product.stock}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-primary-100 dark:bg-primary-900 p-8 flex items-center justify-center">
      <div className="container mx-auto bg-white dark:bg-primary-800 rounded-lg shadow-lg p-8 md:p-12 text-center">
        <h1 className="text-4xl font-bold text-primary-900 dark:text-white mb-6">
          Perfil de Usuario
        </h1>
        <p className="text-lg text-primary-700 dark:text-primary-300 mb-8">
          Bienvenido a tu panel de control. Aquí podrás gestionar tu
          información, pedidos y preferencias.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-#4f503b-50 dark:bg-#4f503b-900 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-#4f503b-700 dark:text-#4f503b-300 mb-3">
              Mis Datos
            </h3>
            <p className="text-primary-600 dark:text-primary-400">
              Edita tu información personal y de contacto.
            </p>
            <Button 
              label="Editar Perfil"
            className="mt-4 bg-#4f503b-500 hover:bg-#4f503b-600 text-white font-bold py-2 px-6 rounded-full transition duration-300" 
            />
          </div>
          <div className="bg-secondary-50 dark:bg-secondary-900 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-secondary-700 dark:text-secondary-300 mb-3">
              Mis Pedidos
            </h3>
            <ul>
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="mb-8 last:mb-0 p-6 bg-gradient-to-br from-#4f503b-100 via-secondary-50 to-white dark:from-#4f503b-950 dark:via-secondary-950 dark:to-primary-900 rounded-3xl shadow-xl border-2 border-#4f503b-300 dark:border-#4f503b-800 transition-transform hover:scale-105 hover:shadow-2xl duration-300 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-#4f503b-800 dark:text-#4f503b-200 text-xl tracking-wide">
                      Pedido #{order.id}
                    </span>
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-semibold shadow-sm border ${
                        order.status === "approved"
                          ? "bg-secondary-200 text-secondary-900 border-secondary-400 dark:bg-secondary-800 dark:text-secondary-100 dark:border-secondary-700"
                          : "bg-primary-200 text-primary-900 border-primary-400 dark:bg-primary-800 dark:text-yellow-100 dark:border-yellow-700"
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-sm text-primary-700 dark:text-primary-300">
                    <div>
                      <span className="font-medium">Fecha:</span>{" "}
                      {new Date(order.date).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="font-medium">Usuario:</span>{" "}
                      {order.user.name} ({order.user.email})
                    </div>
                  </div>
                  <div className="text-sm text-primary-600 dark:text-primary-400">
                    <span className="font-medium">Dirección:</span>{" "}
                    {order.user.address} <br />
                    <span className="font-medium">Teléfono:</span>{" "}
                    {order.user.phone}
                  </div>
                  <div>
                    <span className="font-semibold text-secondary-800 dark:text-secondary-200">
                      Productos:
                    </span>
                    <ul className="ml-2 mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {order.products.map((product) => (
                        <li
                          key={product.id}
                          className="flex items-center bg-white/80 dark:bg-primary-800/80 rounded-2xl shadow border border-secondary-200 dark:border-secondary-800 p-3 gap-3 hover:bg-secondary-50 dark:hover:bg-secondary-900/60 transition"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-14 h-14 rounded-lg mr-3 border-2 border-#4f503b-200 dark:border-#4f503b-700 object-cover shadow"
                          />
                          <div>
                            <div className="font-semibold text-primary-900 dark:text-primary-100">
                              {product.name}
                            </div>
                            <div className="text-xs text-primary-500 dark:text-primary-400">
                              {product.description}
                            </div>
                            <div className="text-xs text-secondary-700 dark:text-secondary-300 font-bold mt-1">
                              Precio: ${product.price}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-primary-600 dark:text-primary-400">
            Revisa el historial y estado de tus compras.
          </p>
          <Button 
            label="Ver Pedidos"
           className="mt-4 bg-secondary-500 hover:bg-secondary-600 text-white font-bold py-2 px-6 rounded-full transition duration-300" />
        </div>
      </div>
    </div>
  );
};

export default PageProfile;
