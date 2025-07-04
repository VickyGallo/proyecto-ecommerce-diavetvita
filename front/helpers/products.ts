export interface IProduct {
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
}


export const products: IProduct[] = [
  {
    "name": "Galletas de Arroz Integral Sin Azúcar",
    "description": "Galletas crujientes de arroz integral, sin azúcar añadido, ideales para desayunos o meriendas. Apto para diabéticos.",
    "price": 1200,
    "stock": 50,
    "image": "https://example.com/galletas-arroz.jpg",
    "categoryId": 1
  },
  {
    "name": "Stevia Natural en Sobres",
    "description": "Endulzante natural a base de stevia, cero calorías y apto para diabéticos. Paquete con 50 sobres.",
    "price": 1800,
    "stock": 30,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/Stevia-Natural-Sobres.jpg?updatedAt=1751519351658",
    "categoryId": 2
  },
  {
    "name": "Harina de Almendras",
    "description": "Harina baja en carbohidratos, ideal para repostería diabética. Envase de 500g.",
    "price": 3500,
    "stock": 25,
    "image": "https://example.com/harina-almendras.jpg",
    "categoryId": 3
  },
  {
    "name": "Barra de Chocolate Amargo 85% Cacao",
    "description": "Chocolate amargo sin azúcar añadido, con alto contenido de cacao. Tableta de 100g.",
    "price": 2500,
    "stock": 40,
    "image": "https://example.com/chocolate-amargo.jpg",
    "categoryId": 4
  },
  {
    "name": "Mermelada de Frutos Rojos Sin Azúcar",
    "description": "Mermelada elaborada con edulcorantes naturales, sin azúcar. Frasco de 250g.",
    "price": 2200,
    "stock": 35,
    "image": "https://example.com/mermelada-frutos-rojos.jpg",
    "categoryId": 5
  },
  {
    "name": "Pan Integral Sin Gluten",
    "description": "Pan especial para diabéticos, bajo índice glucémico y sin gluten. Paquete de 400g.",
    "price": 2800,
    "stock": 20,
    "image": "https://example.com/pan-integral.jpg",
    "categoryId": 6
  },
  {
    "name": "Suplemento de Cromo Picolinato",
    "description": "Complemento nutricional que ayuda al metabolismo de la glucosa. Frasco con 60 comprimidos.",
    "price": 4200,
    "stock": 15,
    "image": "https://example.com/cromo-picolinato.jpg",
    "categoryId": 7
  },
  {
    "name": "Leche de Almendras Sin Azúcar",
    "description": "Bebida vegetal de almendras, sin azúcar añadido. Envase de 1 litro.",
    "price": 3200,
    "stock": 30,
    "image": "https://example.com/leche-almendras.jpg",
    "categoryId": 8
  },
  {
    "name": "Yogur Griego Natural Sin Azúcar",
    "description": "Yogur griego alto en proteínas, sin azúcar. Pote de 200g.",
    "price": 1500,
    "stock": 45,
    "image": "https://example.com/yogur-griego.jpg",
    "categoryId": 9
  },
  {
    "name": "Mix de Frutos Secos Sin Sal",
    "description": "Mezcla de nueces, almendras y castañas, sin sal añadida. Bolsa de 200g.",
    "price": 3800,
    "stock": 25,
    "image": "https://example.com/frutos-secos.jpg",
    "categoryId": 10
  },
  {
    "name": "Cereal Integral Sin Azúcar",
    "description": "Cereal de desayuno alto en fibra, sin azúcar añadido. Paquete de 500g.",
    "price": 2900,
    "stock": 30,
    "image": "https://example.com/cereal-integral.jpg",
    "categoryId": 11
  },
  {
    "name": "Pasta de Maní Sin Azúcar",
    "description": "Crema de maní 100% natural, sin azúcar ni aditivos. Frasco de 250g.",
    "price": 3400,
    "stock": 20,
    "image": "https://example.com/pasta-mani.jpg",
    "categoryId": 12
  },
  {
    "name": "Suplemento de Canela",
    "description": "Cápsulas de canela que ayudan a regular los niveles de glucosa. Frasco con 60 cápsulas.",
    "price": 4100,
    "stock": 18,
    "image": "https://example.com/canela-capsulas.jpg",
    "categoryId": 13
  },
  {
    "name": "Agua Saborizada Sin Azúcar",
    "description": "Bebida refrescante con sabores naturales, sin azúcar ni calorías. Pack de 6 botellas de 500ml.",
    "price": 2700,
    "stock": 40,
    "image": "https://example.com/agua-saborizada.jpg",
    "categoryId": 14
  },
  {
    "name": "Gelatina Light Sin Azúcar",
    "description": "Gelatina con edulcorantes naturales, sabor a frutilla. Caja con 4 sobres.",
    "price": 1900,
    "stock": 50,
    "image": "https://example.com/gelatina-light.jpg",
    "categoryId": 15
  }
];
