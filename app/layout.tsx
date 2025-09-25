import type { Metadata } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";
import Card from "../components/card";
import Navbar from "../components/navbar";

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Next-Rachtipong-App",
  description: "Midterm Examinations 1/2025",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${libreFranklin.className} antialiased h-screen`}>

        <div className="grid grid-cols-12 gap-4 h-full px-40 py-20">
          {/* ซ้าย: การ์ด 4/12 */}
          <aside className="col-span-12 md:col-span-3 space-y-3">
            <Card />
          </aside>

          {/* กลาง: เนื้อหา 7/12 */}
          <main className="col-span-12 md:col-span-8 rounded-2xl shadow p-4">
            {children}
          </main>

          {/* ขวา: Navbar เล็กๆ 1/12 */}
          <aside className="hidden col-span-1 md:flex justify-center items-center ml-auto rounded-2xl">
            <Navbar />
          </aside>
        </div>

      </body>
    </html>
  );
}
