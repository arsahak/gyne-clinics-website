import Footer from "@/component/gyne-app/Footer";
import Navbar from "@/component/gyne-app/Navbar";
import { ScrollToTop } from "@/component/shared";

export default function GyneAppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
      <ScrollToTop />
      <Footer />
    </>
  );
}
