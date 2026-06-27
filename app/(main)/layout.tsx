import "@/app/globals.css";
import { Navbar } from "@/components/nav/nav";
import { SessionProvider } from "next-auth/react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Roboto } from "next/font/google";
import { ThemeProvider } from "@mui/material/styles";
import theme from "@/app/theme";
import { Toaster } from "react-hot-toast";
import { auth } from "@/lib/auth";
import { SignOptions } from "@/components";
import Providers from "./providers";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  return (
    <html lang="en" className={roboto.variable}>
      <body className="h-svh md:flex md:flex-row-reverse">
        <SessionProvider>
          <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <ThemeProvider theme={theme}>
              <Toaster
                toastOptions={{
                  position: "top-center",
                }}
              />
              <Providers>
                <main className="w-full p-2 pb-20">
                  {session ? children : <SignOptions />}
                </main>
              </Providers>
              <Navbar />
            </ThemeProvider>
          </AppRouterCacheProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
