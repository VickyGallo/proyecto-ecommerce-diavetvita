"use client";

import React from "react";
import { Formik } from "formik";
import * as yup from "yup";
import Button from "@/components/ui/button";
import { EyeIcon, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import { Input } from "@/components/ui/input";
import { postRegister } from "@/services/auth";
import { useRouter } from "next/navigation";

const registerSchema = yup.object().shape({
  email: yup.string().email("Email inválido").required("Campo requerido"),
  password: yup
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("Campo requerido"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), ""], "Las contraseñas deben coincidir") // Valida que coincida con 'password'
    .required("Campo requerido"),
  phone: yup.string().required("Campo requerido"),
  address: yup.string().required("Campo requerido"),
  name: yup.string().required("Campo requerido"),
});

interface RegisterUserForm extends RegisterUserDto {
  confirmPassword: string; // confirmPassword es solo para el frontend
}

const RegisterForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);

  const initialValues: RegisterUserForm = {
    // email: "",
    // password: "",
    // confirmPassword: "",
    // phone: "",
    // address: "",
    // name: "",

    name: "Maria Lopez",
    email: "MLopez@test.com",
    password: "Maria1234",
    confirmPassword: "Maria1234",
    address: "Calle Aca 1234",
    phone: "+123456789",
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const handleOnSubmit = async (
    values: RegisterUserForm,
    { setSubmitting }: any
  ) => {
    const { confirmPassword, ...data } = values;

    const payload = {
      name: values.name,
      email: values.email,
      password: values.password,
      address: values.address,
      phone: values.phone,
    };

    try {
      const res = await postRegister(payload);

      if (res?.errors) {
        console.log("error", res);

        return toast.error("Ocurrió un error al registrar usuario");
      }
      toast.success("Usuario creado con exito");
router.push("/login")
    } catch (error) {
      console.error("Error al registrar usuario:", error);
      return toast.error("Ocurrió un error al registrar usuario");
    } finally {
        setSubmitting(false); // Establece el estado de carga a falso después de 2 segundos
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={registerSchema}
      onSubmit={handleOnSubmit}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
      }) => (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nombre"
              id="name"
              type="text"
              name="name"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.name}
              error={errors.name && touched.name ? errors.name : ""}
            />
            <Input
              label="Email"
              id="email"
              type="text"
              name="email"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.email}
              error={errors.email && touched.email ? errors.email : ""}
            />
            <Input
              label="Contraseña"
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.password}
              error={errors.password && touched.password ? errors.password : ""}
            >
              <div onClick={togglePasswordVisibility}>
                {showPassword ? <EyeOff size={14} /> : <EyeIcon size={14} />}
              </div>
            </Input>

            <Input
              label="Confirmar contraseña"
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.confirmPassword}
              error={
                errors.confirmPassword && touched.confirmPassword
                  ? errors.confirmPassword
                  : ""
              }
            >
              <div onClick={togglePasswordVisibility}>
                {showPassword ? <EyeOff size={14} /> : <EyeIcon size={14} />}
              </div>
            </Input>
            <Input
              label="Teléfono"
              id="phone"
              type="text"
              name="phone"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.phone}
              error={errors.phone && touched.phone ? errors.phone : ""}
            />
            <Input
              label="Dirección"
              id="address"
              type="text"
              name="address"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.address}
              error={errors.address && touched.address ? errors.address : ""}
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            loading={isSubmitting}
            label="Registrarse"
            className="w-full mt-4"
          />
        </form>
      )}
    </Formik>
  );
};

export default RegisterForm;
