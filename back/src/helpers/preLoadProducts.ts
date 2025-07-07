import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const productsToPreLoad: IProduct[] = [
  {
    "name": "Glucómetro SmartCheck",
    "description": "Controla tu glucosa con precisión y facilidad usando el Glucómetro SmartCheck, con conexión Bluetooth y lecturas rápidas en 5 segundos.",
    "price": 59000,
    "stock": 25,
    "image": "https://i.imgur.com/b8dK7Dd.png",
    "categoryId": 1
  },
  {
    "name": "Insulin Pen Cooler",
    "description": "Mantén tu insulina fresca en todo momento con este estuche refrigerante portátil, ideal para viajes y jornadas largas fuera de casa.",
    "price": 34000,
    "stock": 15,
    "image": "https://i.imgur.com/Jkfpj0D.png",
    "categoryId": 1
  },
  {
    "name": "Stevia Natural 100 sobres",
    "description": "Endulzante natural sin calorías, ideal para personas con diabetes. Presentación en caja con 100 sobres individuales.",
    "price": 6000,
    "stock": 80,
    "image": "https://i.imgur.com/jwB57ct.png",
    "categoryId": 2
  },
  {
    "name": "Galletas sin azúcar Vainilla",
    "description": "Crujientes y deliciosas galletas sabor vainilla sin azúcar, con bajo índice glucémico.",
    "price": 4000,
    "stock": 60,
    "image": "https://i.imgur.com/RbJW2mK.png",
    "categoryId": 2
  },
  {
    "name": "Pan integral bajo en carbohidratos",
    "description": "Pan artesanal con semillas y fibra, especialmente formulado para mantener estables los niveles de glucosa.",
    "price": 5000,
    "stock": 30,
    "image": "https://i.imgur.com/HYhOGmR.png",
    "categoryId": 2
  },
  {
    "name": "Zapatillas Diabéticas Confort",
    "description": "Zapatillas ergonómicas con interior sin costuras, suela antideslizante y materiales respirables, ideales para pies sensibles.",
    "price": 45000,
    "stock": 20,
    "image": "https://i.imgur.com/xFyDSnJ.png",
    "categoryId": 3
  },
  {
    "name": "Medias para pies diabéticos",
    "description": "Sin costuras, con tejido suave y sin presión. Mejora la circulación y protege de rozaduras.",
    "price": 12000,
    "stock": 50,
    "image": "https://i.imgur.com/R6C3FAq.png",
    "categoryId": 3
  },
  {
    "name": "Balanza digital de cocina",
    "description": "Controlá tus porciones con precisión usando esta balanza digital con pantalla retroiluminada y función de tara.",
    "price": 18000,
    "stock": 40,
    "image": "https://i.imgur.com/N0Aa5MC.png",
    "categoryId": 4
  },
  {
    "name": "Pasta de trigo integral sin azúcar",
    "description": "Pasta 100% integral sin aditivos ni azúcar añadida, ideal para mantener el control glucémico.",
    "price": 3500,
    "stock": 75,
    "image": "https://i.imgur.com/8Z7wMka.png",
    "categoryId": 2
  },
  {
    "name": "Jugo sin azúcar sabor Naranja",
    "description": "Bebida refrescante con sabor natural a naranja y sin azúcar añadida. Fuente de vitamina C.",
    "price": 250,
    "stock": 90,
    "image": "https://i.imgur.com/3eJsnOb.png",
    "categoryId": 2
  },
  {
    "name": "Barritas de cereal sin azúcar",
    "description": "Barritas saludables ricas en fibra, sin azúcar, con semillas y frutos secos. Snack ideal para diabéticos.",
    "price": 450,
    "stock": 55,
    "image": "https://i.imgur.com/h1JSuXx.png",
    "categoryId": 2
  },
  {
    "name": "Set de jeringas para insulina",
    "description": "Paquete de 100 jeringas estériles de un solo uso, con aguja fina y segura para uso diario.",
    "price": 150000,
    "stock": 100,
    "image": "https://i.imgur.com/DoUNtLb.png",
    "categoryId": 1
  },
  {
    "name": "Chocolate sin azúcar 70% cacao",
    "description": "Chocolate amargo premium sin azúcar añadido, apto para diabéticos y amantes del cacao puro.",
    "price": 8600,
    "stock": 40,
    "image": "https://i.imgur.com/FtZZlwU.png",
    "categoryId": 2
  },
  {
    "name": "Toallas húmedas para cuidado del pie",
    "description": "Toallas antibacteriales especiales para la higiene de pies con piel sensible y propensa a lesiones.",
    "price": 7800,
    "stock": 45,
    "image": "https://i.imgur.com/IyJq2Jm.png",
    "categoryId": 3
  },
  {
    "name": "Libro: Cocina para Diabéticos",
    "description": "Recetario ilustrado con más de 100 platos saludables, sin azúcar y con control de carbohidratos.",
    "price": 22900,
    "stock": 35,
    "image": "https://i.imgur.com/kfEVoJW.png",
    "categoryId": 4
  }
]


const productsToPreLoad1: IProduct[] = [
  {
    name: "iPhone 11",
    price: 699,
    description:
      "Experience power and elegance with the iPhone 11: capture stunning moments with its dual-camera system, enjoy exceptional performance, and immerse yourself in a brilliant Liquid Retina display. Discover a world of possibilities in the palm of your hand!",
    image:
      "https://www.apple.com/v/iphone-11/a/images/meta/og__f2j3dwkzna2u.png",
    categoryId: 1,
    stock: 10,
  },
  {
    name: "MacBook Air",
    price: 999,
    description:
      "Embrace efficiency and sophistication with the MacBook Air: lightweight design meets powerful performance, stunning Retina display brings your work to life, and all-day battery life keeps you productive wherever you go. Elevate your computing experience with the MacBook Air.",
    image:
      "https://www.apple.com/v/macbook-air/a/images/meta/og__d5k62k8b4qka.png",
    categoryId: 2,
    stock: 10,
  },
  {
    name: "iPad Pro",
    price: 799,
    description:
      "Unleash your creativity and productivity with the iPad Pro: powerful performance, stunning Liquid Retina display, and all-day battery life make the iPad Pro the perfect tool for work and play. Transform your ideas into reality with the iPad Pro.",
    image:
      "https://www.apple.com/v/ipad-pro/a/images/meta/og__d8m6x7smkntm.png",
    categoryId: 3,
    stock: 10,
  },
  {
    name: "Apple Watch Series 6",
    price: 399,
    description:
      "Stay connected and healthy with the Apple Watch Series 6: track your workouts, monitor your health, and stay in touch with the people and information you care about most. Experience the future of health and wellness with the Apple Watch Series 6.",
    image:
      "https://www.apple.com/v/apple-watch-series-6/a/images/meta/og__c1zv8c8n7q06.png",
    categoryId: 4,
    stock: 10,
  },
  {
    name: "AirPods Pro",
    price: 249,
    description:
      "Immerse yourself in sound with the AirPods Pro: active noise cancellation, transparency mode, and customizable fit make the AirPods Pro the perfect companion for music, calls, and everything in between. Elevate your audio experience with the AirPods Pro.",
    image:
      "https://www.apple.com/v/airpods-pro/a/images/meta/og__c1zv8c8n7q06.png",
    categoryId: 5,
    stock: 10,
  },
  {
    name: "HomePod mini",
    price: 99,
    description:
      "Elevate your home audio experience with the HomePod mini: immersive sound, intelligent assistant, and smart home hub make the HomePod mini the perfect addition to your home. Enjoy a world of music, news, and more with the HomePod mini.",
    image:
      "https://www.apple.com/v/homepod-mini/a/images/meta/og__d5k62k8b4qka.png",
    categoryId: 6,
    stock: 10,
  },
];

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(productsToPreLoad)
      .execute();
  console.log("Products preloaded");
};
