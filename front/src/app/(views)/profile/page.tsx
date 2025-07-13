import React from "react";

const PageProfile = () => {
  const user = {
    id: 1,
    name: "Maria Lopez",
    email: "MLopez@test.com",
    address: "Calle Aca 1234",
    phone: "+123456789",
    role: "user",
  };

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
    <div className="p-6 bg-gray-950 text-white rounded-2xl shadow-lg space-y-8">
  {/* Info Usuario */}
  <div className="border-b border-gray-700 pb-4">
    <h2 className="text-3xl font-bold text-magenta mb-2">Perfil de Usuario</h2>
    <p><span className="font-semibold text-fluor-yellow">Nombre:</span> {user.name}</p>
    <p><span className="font-semibold text-fluor-yellow">Email:</span> {user.email}</p>
    <p><span className="font-semibold text-fluor-yellow">Dirección:</span> {user.address}</p>
    <p><span className="font-semibold text-fluor-yellow">Teléfono:</span> {user.phone}</p>
    <p><span className="font-semibold text-fluor-yellow">Rol:</span> {user.role}</p>
  </div>

  {/* Pedidos */}
  <div>
    <h2 className="text-3xl font-bold text-magenta mb-4">Pedidos</h2>
    {orders.map((order) => (
      <div key={order.id} className="bg-gray-900 p-4 rounded-xl mb-6 border border-gray-700">
        <div className="flex justify-between items-center mb-3">
          <span className="text-fluor-yellow font-semibold">Estado:</span>
          <span className={`px-3 py-1 rounded-full text-sm font-bold 
            ${order.status === 'approved' ? 'bg-green-600' : 'bg-red-600'}`}>
            {order.status}
          </span>
        </div>
        <p className="text-sm text-gray-400 mb-4">Fecha: {new Date(order.date).toLocaleDateString()}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {order.products.map((product) => (
            <div key={product.id} className="bg-gray-800 rounded-lg p-3 shadow-md">
              <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-md mb-2" />
              <h3 className="text-lg font-bold text-white">{product.name}</h3>
              <p className="text-sm text-gray-300 mb-1">{product.description}</p>
              <p className="text-fluor-yellow font-semibold">Precio: ${product.price.toLocaleString()}</p>
              <p className="text-sm text-gray-400">Stock disponible: {product.stock}</p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8 flex items-center justify-center">
      <div className="container mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 md:p-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          Perfil de Usuario
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          Bienvenido a tu panel de control. Aquí podrás gestionar tu
          información, pedidos y preferencias.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-blue-700 dark:text-blue-300 mb-3">
              Mis Datos
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Edita tu información personal y de contacto.
            </p>
            <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full transition duration-300">
              Editar Perfil
            </button>
          </div>
          <div className="bg-green-50 dark:bg-green-900 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-green-700 dark:text-green-300 mb-3">
              Mis Pedidos
            </h3>
            <ul>
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="mb-8 last:mb-0 p-6 bg-gradient-to-br from-blue-100 via-green-50 to-white dark:from-blue-950 dark:via-green-950 dark:to-gray-900 rounded-3xl shadow-xl border-2 border-blue-300 dark:border-blue-800 transition-transform hover:scale-105 hover:shadow-2xl duration-300 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-blue-800 dark:text-blue-200 text-xl tracking-wide">
                      Pedido #{order.id}
                    </span>
                    <span
                      className={`px-4 py-1 rounded-full text-xs font-semibold shadow-sm border ${
                        order.status === "approved"
                          ? "bg-green-200 text-green-900 border-green-400 dark:bg-green-800 dark:text-green-100 dark:border-green-700"
                          : "bg-yellow-200 text-yellow-900 border-yellow-400 dark:bg-yellow-800 dark:text-yellow-100 dark:border-yellow-700"
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <div>
                      <span className="font-medium">Fecha:</span>{" "}
                      {new Date(order.date).toLocaleDateString()}
                    </div>
                    <div>
                      <span className="font-medium">Usuario:</span>{" "}
                      {order.user.name} ({order.user.email})
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Dirección:</span>{" "}
                    {order.user.address} <br />
                    <span className="font-medium">Teléfono:</span>{" "}
                    {order.user.phone}
                  </div>
                  <div>
                    <span className="font-semibold text-green-800 dark:text-green-200">
                      Productos:
                    </span>
                    <ul className="ml-2 mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {order.products.map((product) => (
                        <li
                          key={product.id}
                          className="flex items-center bg-white/80 dark:bg-gray-800/80 rounded-2xl shadow border border-green-200 dark:border-green-800 p-3 gap-3 hover:bg-green-50 dark:hover:bg-green-900/60 transition"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-14 h-14 rounded-lg mr-3 border-2 border-blue-200 dark:border-blue-700 object-cover shadow"
                          />
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-gray-100">
                              {product.name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {product.description}
                            </div>
                            <div className="text-xs text-green-700 dark:text-green-300 font-bold mt-1">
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

          <p className="text-gray-600 dark:text-gray-400">
            Revisa el historial y estado de tus compras.
          </p>
          <button className="mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full transition duration-300">
            Ver Pedidos
          </button>
        </div>
      </div>
    </div>
  );
};

export default PageProfile;
