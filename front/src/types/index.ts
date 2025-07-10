import { promises } from "dns";

interface ICategory {
    id: number;
    name: string;
    products: IProduct[];
}

interface IOrder {
  id: number;
  status: string;
  date: Date;
  user: IUser;
  products: IProduct[];
}

interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
  // category: ICategory;
}

enum eRole {
    ADMIN = "admin",
    USER = "user"
}

interface IUser {
    id: number;
    name: string;
    email: string;
    address: string;
    phone: string;
    role: eRole;
    orders: IOrder[];
}

type Params<T> = Promise<T>;
type searchParams = Promise<{ [key: string]: string | string[] | undefined }>;

// TODO: LLEVAR AL SERV FETCH AL MOMENTO D IMPLEMENTAR

interface CreateOrderDto { //POST
  userId: number;
  products: number[];
}

interface LoginUserDto { //POST
    email: string
    password: string
}

interface RegisterUserDto { //POST
    name: string
    email: string
    password: string
    address: string
    phone: string
}