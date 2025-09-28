import { categories } from "../../helpers/categories";
import { routes } from "../routes";

// const generateLinksCategories = (cates: ICategory[]) => {
//   return cates.map((category) => ({
//     href: `${routes.products}?category=${category.id}`,
//     label: category.name,
//   }));
// }

export const NavLinks = [
  {
    href: routes.profile,
    label: "Perfil",
  },

   {
     label: "Producto",
    href: routes.primer_producto,
  },
  // {
  //   href: routes.login,
  //   label: "Iniciar Sesión",
  // },
  // {
  //   href: routes.register,
  //   label: "Crear Cuenta",
  // },
  // {
  //   href: routes.cart,
  //   label: "Carrito",
  // },
  // {
  //   href: routes.products,
  //   label: "Productos",
  // },
  // {
  //   href: routes.contact,
  //   label: "Contacto",
  // },
  // ...generateLinksCategories(categories).slice(0, 5),
];

