export interface ICategory {
  id: number;
  name: string;
  products: IProduct[];
}

export interface IOrder {
  id: number;
  status: string;
  date: Date;
  user: IUser;
  products: IProduct[];
}

export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string;
  categoryId: number;
  // category: ICategory;
}

export enum eRole {
  ADMIN = "admin",
  USER = "user",
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: string;
  role: eRole;
  orders: IOrder[];
}

export type Params<T> = Promise<T>;
export type searchParams = Promise<{ [key: string]: string | string[] | undefined }>;

// TODO: LLEVAR AL SERV FETCH AL MOMENTO D IMPLEMENTAR

export interface CreateOrderDto {
  //POST
  userId: number;
  products: number[];
}

export interface LoginUserDto {
  //POST
  email: string;
  password: string;
}

export interface RegisterUserDto {
  //POST
  name: string;
  email: string;
  password: string;
  address: string;
  phone: string;
}
