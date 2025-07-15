"use client";

import Button from "@/components/ui/button";
import React from "react";
import { EyeIcon, EyeOff } from "lucide-react";
import * as yup from "yup";
import { Input } from "@/components/ui/input";
import { postLogin } from "@/services/auth";
import { useAuthContext } from "@/context/authContext";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { routes } from "@/routes";

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email("El correo electrónico debe ser válido")
    .required("El correo electrónico es obligatorio"),

  password: yup
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
});

const LoginForm = () => {
  const { saveUserData } = useAuthContext();
  const router = useRouter();
  const [formData, setFormData] = React.useState<LoginUserDto>({
    // email: "",
    // password: "",

    password: "Maria1234",
    email: "MLopez@test.com",

  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const [loading, setLoading] = React.useState(false);

  const [showPassword, setShowPassword] = React.useState(false);

  const handleValidation = async () => {
    try {
      await loginSchema.validate(formData, { abortEarly: false });
      console.log("Validación exitosa");
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const newErrors: Record<string, string> = {};
        error.inner.forEach((curr) => {
          if (curr.path) {
            newErrors[curr.path] = curr.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  const handleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    handleValidation();

    e.preventDefault();

    try {
      setLoading(true);
      const res = await postLogin(formData);

      if (res?.errors) {
        console.log("error", res);
        return toast.error("Ocurrio un error al iniciar sesion");
      }

      console.log("respuesta", res.data);
      toast.success("Inicio de sesion exitoso");
      //guardar los datos del usuario
      // saveUserData(res.data);
      //guarda el token en el localstorage o cookies
      // localStorage.setItem("token", res.data?.token);

      //redireccionar a la pag inicio o dashboard
      // setTimeout(() => {
      //   router.push(routes.home);
      // }, 2000);
    } catch (error: unknown) {
      alert("Ocurrio un error al iniciar sesion");
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <form className="flex flex-col" onSubmit={onSubmit}>
      <Input
        label="Correo electrónico"
        id="email"
        type="text"
        placeholder="Ingresa tu correo electrónico"
        className="mb-4"
        value={formData.email}
        error={errors?.email}
        onChange={handleOnChange}
      >
      </Input>
      <Input
        label="Contraseña"
        id="password"
        type="text"
        placeholder="***"
        className="mb-4"
        value={formData.password}
        error={errors?.password}
        onChange={handleOnChange}
      >
        <div onClick={handleShowPassword}>
          {showPassword ? <EyeOff size={14} /> : <EyeIcon size={14} />}
        </div>
      </Input>
      <Button
        label="Iniciar sesión"
        type="submit"
        className="w-full"
        disabled={loading}
      />
    </form>
  );
};

export default LoginForm;
