import type { Metadata } from "next";
import Link from "next/link";
import { Cabecalho } from "@/components/Cabecalho";
import estilos from "./not-found.module.css";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" className={estilos.texto}>
        <h1>Esta página não existe</h1>
        <p>O endereço pode ter mudado quando o site foi refeito.</p>
        <Link href="/">Ir para o início</Link>
      </main>
    </>
  );
}
