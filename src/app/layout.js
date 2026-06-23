import "./globals.css";
import Navbar from "../app/components/navbar";
import Footer from "../app/components/footer";

export const metadata = {
  title: "Tezeract ─ AI Developement",
  description: "AI solutions for modern businesses",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}