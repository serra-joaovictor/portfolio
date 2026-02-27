import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "João Victor Serra Silva — Portfolio",
    description: "Engenheiro Eletricista & Desenvolvedor de Software especializado em IA e Sistemas Embarcados. Portfólio profissional.",
    keywords: ["Engenharia Elétrica", "IA", "Sistemas Embarcados", "Desenvolvedor", "Portfolio", "UFMA"],
    authors: [{ name: "João Victor Serra Silva" }],
    openGraph: {
        title: "João Victor Serra Silva — Portfolio",
        description: "Engenheiro Eletricista & Desenvolvedor de Software especializado em IA e Sistemas Embarcados.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" data-scroll-behavior="smooth">
            <body className="antialiased">{children}</body>
        </html>
    );
}
