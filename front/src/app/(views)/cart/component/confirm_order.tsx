"use client";

import Button from "@/components/ui/button";

export const ConfirmOrder = () => {
  return (
    <Button
      label="Confirmar Orden"
      className="mb-6 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition duration-200"
      onClick={() => alert("Orden creada (lógica no implementada)")}
    />
  );
};
