'use server'

import { axiosApiBack } from ".";

export const postOrders = async( token: string, body: any ) => {
  try {
    const res = await axiosApiBack.post("/orders", body, {
        headers: {
            Authorization: token,
        }
    } );
   

    if (!res.data) {
      console.warn("Order not created", res.data);
      return {
        message: "Order not created",
        error: res?.data || "Ocurrio un error",
      }
    }
    return res.data;
  } catch (e) {
    if (e instanceof Error) {
      console.warn("Error creating order products", e?.message);
    }
    return {
        message: "Order not created",
        error: e?.message || "Ocurrio un error"
      };
    }
    return null;
  }

const getUserOrders = async( token: string ) => {

};