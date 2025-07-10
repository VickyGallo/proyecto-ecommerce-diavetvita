import { routes } from "../routes";

export const NavLinks = [ { 
    hrer: routes.profile,
    label: "Perfil",
},
{
    href: routes.login,
    label: "Iniciar Sesión",
},
{ 
    href: routes.register,
    label: "Crear Cuenta",       
}, 
{ 
    href: routes.cart  ,
    label: "Carrito",
}, 
{ 
    href: routes.products,
    label: "Productos",
}, 
{ 
    href: routes.recipes,   
    label: "Recetas",
}, 
{ 
    href: routes.contact,
    label: "Contacto",
}
]