import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import { ToastContainer, Zoom } from "react-toastify";
import { AuthProvider } from "@/context/authContext";
import { CartProvider } from "@/context/cartContext";
import GlobalHook from "@/components/layout/global-hook";
import RoutesPrivacy from "../../hook/useRoutesPrivacy/routes-privacy";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mi Tienda Online",
  description: "Tienda de productos y artículos esenciales para diabéticos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className}`}>
        <AuthProvider>
          <CartProvider>
            <RoutesPrivacy>
            {children}
            </RoutesPrivacy>
            </CartProvider>
          </AuthProvider>
        <ToastContainer
          position="top-center"
          autoClose={1800}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss={false}
          draggable={false}
          pauseOnHover={false}
          theme="light"
          transition={Zoom}
        />
      </body>
    </html>
  );
}
