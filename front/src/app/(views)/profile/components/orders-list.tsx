"use client";

import { useAuthContext } from "@/context/authContext";
import { getUserOrders } from "@/services/orders";
import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";

export const OrdersList = () => {
  const [orders, setOrders] = useState<IOrder[] | null>();
  const [loading, setLoading] = useState<boolean | null>(true);

  const { token } = useAuthContext();

  useEffect(() => {
    const request = async () => {
      try {
        setLoading(true);
        if (token === null) {
          throw Error("Token don't exist");
        }
        const response = await getUserOrders(token!);
        setOrders(response);
        console.log(response);
      } catch (e) {
        console.warn("error fetching orders", (e as Error)?.message);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    typeof token === "string" && request();
  }, [token]);

  if (loading) {
    return <Loader className="animate-spin mx-auto mt-10 text-primary-600" />;
  }

  return (
    <ul className="space-y-6 bg-gray-100 p-4 rounded-xl shadow-inner">
      {orders?.map((order) => (
        <li
          key={order.id}
          className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm"
        >
          <div className="mb-2">
            <span className="font-semibold text-gray-800">ID:</span>{" "}
            {order.id}
          </div>
          <div className="mb-2">
            <span className="font-semibold text-gray-800">Estado:</span>{" "}
            {order.status}
          </div>
          <div className="mb-4">
            <span className="font-semibold text-gray-800">Fecha:</span>{" "}
            {new Date(order.date).toLocaleString()}
          </div>
          <div>
            <span className="font-semibold text-gray-800">Productos:</span>
            <ul className="mt-3 space-y-3">
              {order.products.map((product) => (
                <li
                  key={product.id}
                  className="flex items-start gap-4 bg-gray-50 border border-gray-200 rounded-lg p-3 shadow-sm"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-[70px] h-[100px] object-cover rounded-md shadow"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-base mb-1 text-gray-900">
                      {product.name}
                    </div>
                    <div className="text-gray-600 text-sm mb-2">
                      {product.description}
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm text-gray-700">
                      <span>
                        <span className="font-semibold">Precio:</span>{" "}
                        {product.price}
                      </span>
                      <span>
                        <span className="font-semibold">Categoría:</span>{" "}
                        {product.categoryId}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
      {!Boolean(orders?.length) && (
        <span className="text-center text-gray-500 block mt-6">
          No hay órdenes para este usuario.
        </span>
      )}
    </ul>
  );
};

export default OrdersList;
