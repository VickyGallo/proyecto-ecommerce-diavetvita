"use client";

import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import { useAuthContext } from "@/context/authContext";
import { useCartContext } from "@/context/cartContext";
import { postOrders } from "@/services/orders";
import React, { useState } from "react";
import { toast } from "react-toastify";

const CreatOrder = () => {
  const { token, user } = useAuthContext();
  const { cart } = useCartContext();

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const onClose = () => setIsOpen(false);
  const onOpen = () => setIsOpen(true);

  const handleOrder = async () => {
    try {
      const payload: CreateOrderDto = {
        products: cart?.map((product) => product.id!) || [],
        userId: user?.id!,
      };

      const res = await postOrders(token || "", payload);
      if (!res || res?.error) {
        return toast.error("Ocurrio un error al generar la orden");
      }
      toast.success("Orden #${}")
    } catch (e) {
      console.warn("Error creat order", (e as Error)?.message);
      toast.error("Ocurrio un error al generar la orden");
    }
  };

  return (
    <>
      <Button label="Crear Orden" onClick={onOpen} />
      <Modal isOpen={isOpen} onClose={onClose}>
        <div>
          <div>Estas seguro de que quieres confirmar la orden?</div>
          <div>
            <Button variant="outline" label="Cancelar" onClick={onClose} />
            <Button variant="primary" label="Confirmar" onClick={handleOrder} />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default CreatOrder;
