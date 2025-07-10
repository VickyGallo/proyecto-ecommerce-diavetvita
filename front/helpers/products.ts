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
    "name": "Glucómetro SmartCheck",
    "description": "Controla tu glucosa con precisión y facilidad usando el Glucómetro SmartCheck, con conexión Bluetooth y lecturas rápidas en 5 segundos.",
    "price": 59000,
    "stock": 25,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg",
    "categoryId": 1
  },
  {
    "id": 2,
    "name": "Insulin Pen Cooler",
    "description": "Mantén tu insulina fresca en todo momento con este estuche refrigerante portátil, ideal para viajes y jornadas largas fuera de casa.",
    "price": 34000,
    "stock": 15,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg",
    "categoryId": 1
  },
  {
    "id": 3,
    "name": "Stevia Natural 100 sobres",
    "description": "Endulzante natural sin calorías, ideal para personas con diabetes. Presentación en caja con 100 sobres individuales.",
    "price": 6000,
    "stock": 80,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg",
    "categoryId": 2
  },
  {
    "id": 4,
    "name": "Galletas sin azúcar Vainilla",
    "description": "Crujientes y deliciosas galletas sabor vainilla sin azúcar, con bajo índice glucémico.",
    "price": 4000,
    "stock": 60,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpgs",
    "categoryId": 2
  },
  {
    "id": 5,
    "name":"Pan integral bajo en carbohidratos",
    "description": "Pan artesanal con semillas y fibra, especialmente formulado para mantener estables los niveles de glucosa.",
    "price": 5000,
    "stock": 30,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpgn",
    "categoryId": 2
  },
  {
    "id": 6,
    "name": "Zapatillas Diabéticas Confort",
    "description": "Zapatillas ergonómicas con interior sin costuras, suela antideslizante y materiales respirables, ideales para pies sensibles.",
    "price": 45000,
    "stock": 20,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg",
    "categoryId": 3
  },
  {
    "id": 7,
    "name": "Medias para pies diabéticos",
    "description": "Sin costuras, con tejido suave y sin presión. Mejora la circulación y protege de rozaduras.",
    "price": 12000,
    "stock": 50,
    "image": "https://i.imgur.com/R6C3FAq.png",
    "categoryId": 3
  },
  {
    "id": 8,
    "name": "Balanza digital de cocina",
    "description": "Controlá tus porciones con precisión usando esta balanza digital con pantalla retroiluminada y función de tara.",
    "price": 18000,
    "stock": 40,
    "image": "https://i.imgur.com/N0Aa5MC.png",
    "categoryId": 4
  },
  {
    "id": 9,
    "name": "Pasta de trigo integral sin azúcar",
    "description": "Pasta 100% integral sin aditivos ni azúcar añadida, ideal para mantener el control glucémico.",
    "price": 3500,
    "stock": 75,
    "image": "https://i.imgur.com/8Z7wMka.png",
    "categoryId": 2
  },
  {
    "id": 10,
    "name": "Jugo sin azúcar sabor Naranja",
    "description": "Bebida refrescante con sabor natural a naranja y sin azúcar añadida. Fuente de vitamina C.",
    "price": 250,
    "stock": 90,
    "image": "https://i.imgur.com/3eJsnOb.png",
    "categoryId": 2
  },
  {
    "id": 11,
    "name": "Barritas de cereal sin azúcar",
    "description": "Barritas saludables ricas en fibra, sin azúcar, con semillas y frutos secos. Snack ideal para diabéticos.",
    "price": 450,
    "stock": 55,
    "image": "https://i.imgur.com/h1JSuXx.png",
    "categoryId": 2
  },
  {
    "id": 12,
    "name": "Set de jeringas para insulina",
    "description": "Paquete de 100 jeringas estériles de un solo uso, con aguja fina y segura para uso diario.",
    "price": 150000,
    "stock": 100,
    "image": "https://i.imgur.com/DoUNtLb.png",
    "categoryId": 1
  },
  {
    "id": 13,
    "name": "Chocolate sin azúcar 70% cacao",
    "description": "Chocolate amargo premium sin azúcar añadido, apto para diabéticos y amantes del cacao puro.",
    "price": 8600,
    "stock": 40,
    "image": "https://i.imgur.com/FtZZlwU.png",
    "categoryId": 2
  },
  {
    "id": 14,
    "name": "Toallas húmedas para cuidado del pie",
    "description": "Toallas antibacteriales especiales para la higiene de pies con piel sensible y propensa a lesiones.",
    "price": 7800,
    "stock": 45,
    "image": "https://i.imgur.com/IyJq2Jm.png",
    "categoryId": 3
  },
  {
    "id": 15,
    "name": "Libro: Cocina para Diabéticos",
    "description": "Recetario ilustrado con más de 100 platos saludables, sin azúcar y con control de carbohidratos.",
    "price": 22900,
    "stock": 35,
    "image": "https://i.imgur.com/kfEVoJW.png",
    "categoryId": 4
  },
  {
    "id": 16,
    "name": "Galletas de Arroz Integral Sin Azúcar",
    "description": "Galletas crujientes de arroz integral, sin azúcar añadido, ideales para desayunos o meriendas. Apto para diabéticos.",
    "price": 1200,
    "stock": 50,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", // Reemplazado
    "categoryId": 2
  },
  {
    "id": 17,
    "name": "Stevia Natural en Sobres",
    "description": "Endulzante natural a base de stevia, cero calorías y apto para diabéticos. Paquete con 50 sobres.",
    "price": 1800,
    "stock": 30,
    "image": "https://ik.imagekit.io/adiiqr0k8/Diabetes/Stevia-Natural-Sobres.jpg?updatedAt=1751519351658",
    "categoryId": 2
  },
  {
    "id": 18,
    "name": "Harina de Almendras",
    "description": "Harina baja en carbohidratos, ideal para repostería diabética. Envase de 500g.",
    "price": 3500,
    "stock": 25,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", // Reemplazado
    "categoryId": 2
  },
  {
    "id": 19,
    "name": "Barra de Chocolate Amargo 85% Cacao",
    "description": "Chocolate amargo sin azúcar añadido, con alto contenido de cacao. Tableta de 100g.",
    "price": 2500,
    "stock": 40,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpgo", // Reemplazado
    "categoryId": 2
  },
  {
    "id": 20,
    "name": "Mermelada de Frutos Rojos Sin Azúcar",
    "description": "Mermelada elaborada con edulcorantes naturales, sin azúcar. Frasco de 250g.",
    "price": 2200,
    "stock": 35,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 21,
    "name": "Pan Integral Sin Gluten",
    "description": "Pan especial para diabéticos, bajo índice glucémico y sin gluten. Paquete de 400g.",
    "price": 2800,
    "stock": 20,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 22,
    "name": "Suplemento de Cromo Picolinato",
    "description": "Complemento nutricional que ayuda al metabolismo de la glucosa. Frasco con 60 comprimidos.",
    "price": 4200,
    "stock": 15,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 4
  },
  {
    "id": 23,
    "name": 
    "Leche de Almendras Sin Azúcar",
    "description": "Bebida vegetal de almendras, sin azúcar añadido. Envase de 1 litro.",
    "price": 3200,
    "stock": 30,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 25,
    "name": "Yogur Griego Natural Sin Azúcar",
    "description": "Yogur griego alto en proteínas, sin azúcar. Pote de 200g.",
    "price": 1500,
    "stock": 45,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 26,
    "name": "Mix de Frutos Secos Sin Sal",
    "description": "Mezcla de nueces, almendras y castañas, sin sal añadida. Bolsa de 200g.",
    "price": 3800,
    "stock": 25,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 27,
    "name": "Cereal Integral Sin Azúcar",
    "description": "Cereal de desayuno alto en fibra, sin azúcar añadido. Paquete de 500g.",
    "price": 2900,
    "stock": 30,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 28,
    "name": "Pasta de Maní Sin Azúcar",
    "description": "Crema de maní 100% natural, sin azúcar ni aditivos. Frasco de 250g.",
    "price": 3400,
    "stock": 20,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 29,
    "name": "Suplemento de Canela",
    "description": "Cápsulas de canela que ayudan a regular los niveles de glucosa. Frasco con 60 cápsulas.",
    "price": 4100,
    "stock": 18,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 4
  },
  {
    "id": 30,
    "name": "Agua Saborizada Sin Azúcar",
    "description": "Bebida refrescante con sabores naturales, sin azúcar ni calorías. Pack de 6 botellas de 500ml.",
    "price": 2700,
    "stock": 40,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  },
  {
    "id": 31,
    "name": "Gelatina Light Sin Azúcar",
    "description": "Gelatina con edulcorantes naturales, sabor a frutilla. Caja con 4 sobres.",
    "price": 1900,
    "stock": 50,
    "image": "https://syria.adra.cloud/wp-content/uploads/2021/10/empty.jpg", 
    "categoryId": 2
  }
];