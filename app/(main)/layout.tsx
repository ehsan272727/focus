import "@/app/globals.css";
import { Navbar } from "@/components/nav/nav";
import { SessionProvider } from "next-auth/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="container h-svh md:flex">
        <SessionProvider>
          <Navbar />
          <main className="w-full p-2">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
