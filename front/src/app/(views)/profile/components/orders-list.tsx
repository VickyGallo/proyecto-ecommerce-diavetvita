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
          throw Error ('Token dont exist')
        }
        const response = await getUserOrders(token!);
        setOrders(response);
        console.log(response)
      } catch (e) {
        console.warn("error fetching arders", (e as Error)?.message);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    typeof token === 'string' && request();
  }, [token]);

  if (loading) {
    return<Loader />
  }

  return (
    <ul className="space-y-6">
      {orders?.map((order) => (
        <li
          key={order.id}
          className="mb-4 border border-gray-100 rounded-md p-4 bg-gray-50 shadow"
        >
          <div>
            <span className="font-semibold">ID:</span> {order.id}
          </div>
          <div>
            <span className="font-semibold">Estado:</span> {order.status}
          </div>
          <div>
            <span className="font-semibold">Fecha:</span>{" "}
            {new Date(order.date).toLocaleString()}
          </div>
          <div>
            <span className="font-semibold">Productos:</span>
            <ul className="mt-2 space-y-4">
              {order.products.map((product) => (
                <li
                  key={product.id}
                  className="flex items-start gap-4 bg-white shadow rounded-lg p-2 mb-2 border border-gray-200"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-[70px] h-[100px] object-cover rounded-md shadow-sm flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-lg mb-1">
                      {product.name}
                    </div>
                    <div className="text-gray-600 text-sm mb-2">
                      {product.description}
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span>
                        <span className="font-semibold">Precio:</span>
                        {product.price}
                      </span>
                      <span>
                        <span className="font-semibold">Categoria:</span>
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
      {!Boolean(orders?.length) && <span>No hay ordenes para este usuario</span>}
    </ul>
  );
};

export default OrdersList;
