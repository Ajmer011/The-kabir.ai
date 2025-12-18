import Header from "@/Global/Header";
import Footer from "@/Global/Footer";
import "./globals.css";

export const metadata = {
  title: "Project Kabir",
  description: "Explore the rich cultural heritage of Agra with Project Kabir",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon-32x32.png" />
      </head>

      <body className="font-poppins text-textDark overflow-x-hidden">
        <Header />

        <main className="min-h-[calc(100vh-160px)] w-full">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
