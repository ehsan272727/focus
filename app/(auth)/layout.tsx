import "@/app/globals.css";
import { SessionProvider } from "next-auth/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="container mx-auto">
        <SessionProvider>
          <main className="p-2">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
