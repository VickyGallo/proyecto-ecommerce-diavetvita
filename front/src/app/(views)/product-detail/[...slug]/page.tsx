import React from "react";
import { products } from "../../../../../helpers/products";
import { redirect } from "next/navigation";
import { routes } from "@/routes";

export default async function Page({
  params,
  searchParams
}: {
  params: Params<{ slug: string[] }>;
  searchParams: SearchParams
}) {

  const { slug } = await params;
//   const { id, _} = slug; o...
  const id = slug[0]; // Asignamos el primer elemento de slug a id
  
  console.log('slug', slug);

//aca es donde simula la llamada al back y consigue el producto, para sumular se hizo un find en el array harckodeando 
    // que tenemos de productos
  const product = products.find((p) => p.id === Number(id));

  // Si no se encuentra el producto, redirige a la página de no encontrado
  if (!product) {
    return redirect(routes.notFound);
  }

  //si esta todo bien, renderiza el producto  
return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: 24, border: "1px solid #eee", borderRadius: 8 }}>
        <h1>{product.name}</h1>
        {product.image && (
            <img src={product.image} alt={product.name} style={{ width: "100%", maxHeight: 300, objectFit: "cover", marginBottom: 16 }} />
        )}
        <p style={{ fontSize: 18, color: "#555" }}>{product.description}</p>
        <div style={{ fontWeight: "bold", fontSize: 22, margin: "16px 0" }}>
            ${product.price}
        </div>
        <button
            style={{
                padding: "12px 24px",
                background: "#0070f3",
                color: "#fff",
                border: "none",
                borderRadius: 4,
                fontSize: 16,
                cursor: "pointer"
            }}
            // onClick={() => {
            //     // Aquí deberías implementar la lógica para agregar al carrito
            //     alert("Producto agregado al carrito");
            // }}va dellado del cliente
        >
            Agregar al carrito
        </button>
    </div>
);
}