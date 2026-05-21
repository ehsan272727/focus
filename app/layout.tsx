import "./globals.css";
import { Navbar } from "@/components/nav/nav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="h-svh flex">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
