import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NextAuthProvider from "@/components/auth/next-auth-provider";

export const metadata = {
  title: "Git View - GitHub Stats & Profile Analytics",
  description: "Visualize repositories, contribution graphs, language breakdowns, and GitHub stats for any developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-black text-white min-h-screen flex flex-col font-sans">
        <NextAuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextAuthProvider>
      </body>
    </html>
  );
}
