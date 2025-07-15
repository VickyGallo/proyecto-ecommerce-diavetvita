export interface IProduct {
  id: number,
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
}

export const products: IProduct[] = [
  {
    "id": 1,
    "name": "Glucómetro Accu-Chek SmartCheck",
    "description": "Controla tu glucosa con precisión y facilidad usando el Glucómetro SmartCheck, con conexión Bluetooth y lecturas rápidas en 5 segundos.",
    "price": 59000,
    "stock": 25,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/glucometro-accu.jpg?updatedAt=1752156505695",
    "categoryId": 1
  },
  {
    "id": 2,
    "name": "Insulin Pen Cooler",
    "description": "Mantén tu insulina fresca en todo momento con este estuche refrigerante portátil, ideal para viajes y jornadas largas fuera de casa.",
    "price": 34000,
    "stock": 15,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/pencooler.jpg?updatedAt=1752156508492",
    "categoryId": 1
  },
   {
    "id": 3,
    "name": "Zapatillas Diabéticas Confort",
    "description": "Zapatillas ergonómicas con interior sin costuras, suela antideslizante y materiales respirables, ideales para pies sensibles.",
    "price": 45000,
    "stock": 20,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/zapatillas.jpg?updatedAt=1752156504683",
    "categoryId": 3
  },
  {
    "id": 4,
    "name": "Libro: Cocina para Diabéticos",
    "description": "Recetario ilustrado con más de 100 platos saludables, sin azúcar y con control de carbohidratos.",
    "price": 22900,
    "stock": 35,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/libro-diabetes.jpg?updatedAt=1752156508040",
    "categoryId": 4
  },
   {
    "id": 5,
    "name": "Suplemento de Cromo Picolinato",
    "description": "Complemento nutricional que ayuda al metabolismo de la glucosa. Frasco con 60 comprimidos.",
    "price": 4200,
    "stock": 15,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/suplemento-cromo.PNG?updatedAt=1752156504383", 
    "categoryId": 5
  },
  {
    "id": 6,
    "name": "Suplemento de Canela",
    "description": "Cápsulas de canela que ayudan a regular los niveles de glucosa. Frasco con 60 cápsulas.",
    "price": 4100,
    "stock": 18,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/suplemento-canela.png?updatedAt=1752156509163", 
    "categoryId": 5
  },
  {
    "id": 7,
    "name": "Stevia Natural 100 sobres",
    "description": "Endulzante natural sin calorías, ideal para personas con diabetes. Presentación en caja con 100 sobres individuales.",
    "price": 6000,
    "stock": 80,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/Stevia-Natural-Sobres.jpg?updatedAt=1752156508362",
    "categoryId": 2
  },
  {
    "id": 8,
    "name": "Galletas sin azúcar Vainilla",
    "description": "Crujientes y deliciosas galletas sabor vainilla sin azúcar, con bajo índice glucémico.",
    "price": 4000,
    "stock": 60,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/galletas.jpg",
    "categoryId": 2
  },
  {
    "id": 9,
    "name":"Pan integral bajo en carbohidratos",
    "description": "Pan artesanal con semillas y fibra, especialmente formulado para mantener estables los niveles de glucosa.",
    "price": 5000,
    "stock": 30,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/galletas.jpg?updatedAt=1752156504679",
    "categoryId": 2
  },
 
  {
    "id": 10,
    "name": "Jugo sin azúcar sabor Naranja",
    "description": "Bebida refrescante con sabor natural a naranja y sin azúcar añadida. Fuente de vitamina C.",
    "price": 2500,
    "stock": 90,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/jugonaranja.jpg?updatedAt=1752156507640",
    "categoryId": 2
  },
  {
    "id": 11,
    "name": "Barritas de cereal sin azúcar",
    "description": "Barritas saludables ricas en fibra, sin azúcar, con semillas y frutos secos. Snack ideal para diabéticos.",
    "price": 1450,
    "stock": 55,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/barras-cereal.jpg?updatedAt=1752156504966",
    "categoryId": 2
  },
  {
    "id": 12,
    "name": "Chocolate sin azúcar 70% cacao",
    "description": "Chocolate amargo premium sin azúcar añadido, apto para diabéticos y amantes del cacao puro.",
    "price": 8600,
    "stock": 40,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/chocolate.jpg?updatedAt=1752156504529",
    "categoryId": 2
  },
  
  {
    "id": 13,
    "name": "Harina de Almendras",
    "description": "Harina baja en carbohidratos, ideal para repostería diabética. Envase de 500g.",
    "price": 3500,
    "stock": 25,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/harina-almendras.jpg?updatedAt=1752156506481", 
    "categoryId": 2
  },
  {
    "id": 14,
    "name": "Mermelada de Frutos Rojos Sin Azúcar",
    "description": "Mermelada elaborada con edulcorantes naturales, sin azúcar. Frasco de 250g.",
    "price": 2800,
    "stock": 35,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/mermelada.jpg?updatedAt=1752156508854", 
    "categoryId": 2
  },
 
  {
    "id": 15,
    "name": 
    "Leche de Almendras Sin Azúcar",
    "description": "Bebida vegetal de almendras, sin azúcar añadido. Envase de 1 litro.",
    "price": 3200,
    "stock": 30,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/leche-almendras.jpg?updatedAt=1752156508544", 
    "categoryId": 2
  },
  {
    "id": 16,
    "name": "Yogur Griego Natural Sin Azúcar",
    "description": "Yogur griego alto en proteínas, sin azúcar. Pote de 200g.",
    "price": 1500,
    "stock": 45,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/yogurt.jpg?updatedAt=1752156504760", 
    "categoryId": 2
  },
  {
    "id": 17,
    "name": "Mix de Frutos Secos Sin Sal",
    "description": "Mezcla de nueces, almendras y castañas, sin sal añadida. Bolsa de 200g.",
    "price": 7800,
    "stock": 25,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/mix-frutos.jpg?updatedAt=1752156508285", 
    "categoryId": 2
  },
  {
    "id": 18,
    "name": "Pasta de Maní Sin Azúcar",
    "description": "Crema de maní 100% natural, sin azúcar ni aditivos. Frasco de 250g.",
    "price": 3400,
    "stock": 20,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/pasta-mani.jpg?updatedAt=1752156508838", 
    "categoryId": 2
  },
  
  {
    "id": 19,
    "name": "Gelatina Light Sin Azúcar",
    "description": "Gelatina con edulcorantes naturales, sabor a frutilla. Caja con 4 sobres.",
    "price": 1900,
    "stock": 50,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/gelatina.jpg?updatedAt=1752156505009", 
    "categoryId": 2
  },
   {
    "id": 20,
    "name": "Alfajor sin Azúcar",
    "description": "Dulce de leche sin azucar, cacao 80%. Harina sin gluten. Caja con 6 unidades.",
    "price": 19800,
    "stock": 20,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/alfajor%20chocolate.jpg?updatedAt=1752156504800", 
    "categoryId": 2
  }
];