import type { Metadata } from "next";
import { LangProvider } from "@/lang";
import "./globals.css";

export const metadata: Metadata = {
    title: "MinecraftIconsAPI",
    description: "Free API for Minecraft item and block textures as PNG icons",
    icons: { icon: "/item_frame.png" },
    authors: [{ name: "S0yora", url: "https://github.com/S0yora" }],
    openGraph: {
        title: "MinecraftIconsAPI",
        description: "Free API for Minecraft item and block textures as PNG icons",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <LangProvider>{children}</LangProvider>
            </body>
        </html>
    );
}
