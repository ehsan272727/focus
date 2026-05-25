import "@/app/globals.css";
import { Navbar } from "@/components/nav/nav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="container h-svh flex">
        <Navbar />
        <main className="p-2">{children}</main>
      </body>
    </html>
  );
}
