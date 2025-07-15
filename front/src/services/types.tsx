export interface LoginServiceResponse {
    message: string;
    data?: LoginResponse;
    errors?: any;
}

export interface LoginResponse {
  login: boolean;
  user: IUser;
  token: string;
}

// interface User {
//   id: number;
//   name: string;
//   email: string;
//   address: string;
//   phone: string;
//   role: 'user' | "admin" | string;
//   credential: Credential;
//   orders: Order[];
// }

// interface Credential {
//   id: number;
//   password: string;
// }

// interface Order {
//     id: number;
//     status: 'approved' | 'pending' | 'cancelled' | string;
//     date: string;
// }

