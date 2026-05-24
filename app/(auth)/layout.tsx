import "@/app/globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="container h-svh flex">
        <main className="p-2">{children}</main>
      </body>
    </html>
  );
}
