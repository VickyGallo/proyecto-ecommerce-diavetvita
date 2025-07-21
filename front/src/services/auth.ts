"use server";

import axios from "axios";
import { LoginServiceResponse } from "./utils/types";

const axiosApiBack = axios.create({
  baseURL: process.env.API_URL, //http://localhost:3002/
});

export const postRegister = async (data: RegisterUserDto) => {
  try {
    const res = await axiosApiBack.post("/users/register", data);
    if (!res.data) {
      console.warn("Invalid post register data format", res.data);

      return {
        message: "Error al registrar el usuario",
        errors: res.data,
      };
    }
    return {
      message: "Usuario registradro correctamente",
    };
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.warn("Error fetching post register", e?.message);
    }
    return {
      message: "Error al registrar el usuario",
      erros: (e as Error).message || "Error desconocido",
    };
  }
};

export const postLogin = async (
  data: LoginUserDto
): Promise<LoginServiceResponse> => {
  try {
    const res = await axiosApiBack.post("users/login", data);
    if (!res.data) {
      console.warn("Invalid post login data format", res.data);

      return {
        message: "Error al iniciar sesion",
        errors: res.data,
      };
    }
    return {
      message: "Usuario registradro correctamente",
      data: res.data,
    };
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.warn("Error fetching post login", e?.message);
    }
    return {
      message: "Error al iniciar sesion ",
      erros: (e as Error).message || "Error desconocido",
    };
  }
};
