"use server";

import { resolveObjectURL } from "buffer";
import { axiosApiBack } from "./utils";

export const postOrders = async (token: string, body: CreateOrderDto) => {
  try {
    const res = await axiosApiBack.post("/orders", body, {
      headers: {
        Authorization: token,
      },
    });

    if (!res.data) {
      console.warn("Order not created", res.data);
      return {
        message: "Order not created",
        error: res?.data || "Ocurrio un error",
      };
    }
    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error creating order products", e?.message);
      return {
        message: "Order not created",
        error: e?.message || "Ocurrio un error",
      };
    }
    return null;
  }
};

export const getUserOrders = async (token: string) => {
  try {
    const res = await axiosApiBack.get("/users/orders", {
      headers: {
        Authorization: token,
      }
    });

    if (!res.data || !Array.isArray(res.data)) {
      console.warn("Invalid orders data format", res.data);
      return [];
    }
    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error fetching orders list", e?.message);
    }
    return [];
  }
};
