import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Next 14 Route Shell",
    description: "Next.js 14 App Router Project",
};

export default function RootLayout({
    children,
    modal,
}: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                {children}
                {modal}
            </body>
        </html>
    );
}