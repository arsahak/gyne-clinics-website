import Footer from "@/component/layout/Footer";
import MainNavbar from "@/component/layout/MainNavbar";
import { ScrollToTop } from "@/component/shared";
import { CartProvider } from "@/context/CartContext";
import { Toaster } from "react-hot-toast";

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <MainNavbar />
      {children}
      <ScrollToTop />
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#ffffff",
            color: "#111827",
            border: "1px solid #e5e7eb",
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: "#22c55e",
              secondary: "#ffffff",
            },
          },
          error: {
            duration: 4000,
            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </CartProvider>
  );
}
