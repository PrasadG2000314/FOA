import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileMenu from "@/components/layout/MobileMenu";
import CartDrawer from "@/components/drawers/CartDrawer";
import SearchDrawer from "@/components/drawers/SearchDrawer";

export const metadata: Metadata = {
  title: "F.O.A Clothing | Premium Streetwear",
  description: "Shop the latest in premium streetwear fashion. Discover our collection of tees, denim, hoodies, accessories, and more. Free shipping on orders above Rs.9999.",
  keywords: "streetwear, clothing, fashion, tees, denim, hoodies, accessories",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <MobileMenu />
          <CartDrawer />
          <SearchDrawer />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
