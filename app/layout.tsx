import { MobileNav } from "@/components";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="h-svh">
        <main>{children}</main>
        <MobileNav />
      </body>
    </html>
  );
}
