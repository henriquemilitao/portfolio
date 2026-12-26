import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Contato } from "@/components/Contato";
import { perfil } from "@/content/perfil";
import "./globals.css";

const archivo = localFont({
  src: "./fontes/archivo.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--fonte",
  display: "swap",
});

const titulo = `${perfil.nome}, desenvolvedor back-end e full stack júnior`;

export const metadata: Metadata = {
  metadataBase: new URL(perfil.site),
  title: { default: titulo, template: `%s | ${perfil.nome}` },
  description: perfil.resumo,
  authors: [{ name: perfil.nome, url: perfil.site }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: perfil.nome,
    title: titulo,
    description: perfil.resumo,
    images: [{ url: "/og/inicio.jpg", width: 1200, height: 630, alt: titulo }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#a9cfe2" };

const pessoa = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: perfil.nome,
  jobTitle: perfil.cargo,
  url: perfil.site,
  image: `${perfil.site}/henrique.webp`,
  email: `mailto:${perfil.email}`,
  sameAs: [perfil.linkedin, perfil.github],
  address: { "@type": "PostalAddress", addressLocality: "Campo Grande", addressRegion: "MS", addressCountry: "BR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal de Mato Grosso do Sul" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#conteudo" className="pular">
          Pular para o conteúdo
        </a>
        {children}
        <Contato />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pessoa) }} />
      </body>
    </html>
  );
}
