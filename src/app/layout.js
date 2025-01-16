import { Poppins } from "next/font/google";
import AuthProvider from "./components/authProvider";
import "./globals.css";
import Header from "./components/header";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Auth Next App",
  description: "Tela de Autenticação com Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <AuthProvider>
        <body className={`${poppins.className}`}>
          <Header/>
          {children}
        </body>
      </AuthProvider>
    </html>
  );
}
