import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/fraunces/400.css";
import "@fontsource/fraunces/500.css";
import "@fontsource/fraunces/600.css";
import "@fontsource/fraunces/400-italic.css";
import "./globals.css";
import NavRail from "@/components/NavRail";

export const metadata: Metadata = {
  title: "Regim",
  description: "Program zilnic — școală, ASE, sală, business, C2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className="h-full antialiased">
      <body className="min-h-full flex flex-col md:flex-row bg-paper text-ink">
        <NavRail />
        <main className="flex-1 min-w-0">{children}</main>
      </body>
    </html>
  );
}
