import Link from "next/link";
import { perfil } from "@/content/perfil";
import estilos from "./Cabecalho.module.css";

/** Fica por cima da abertura de cada página, na cor do texto dela. */
export function Cabecalho({ cor }: { cor?: string }) {
  return (
    <header className={estilos.cabecalho} style={{ color: cor }}>
      <Link href="/" className={estilos.nome}>
        {perfil.nome}
      </Link>
      <nav aria-label="Páginas e seções" className={estilos.menu}>
        <Link href="/#projetos" className={estilos.larga}>
          Projetos
        </Link>
        <Link href="/#experiencia" className={estilos.larga}>
          Experiência
        </Link>
        <Link href="/#contato">Contato</Link>
        <a href={perfil.curriculo} target="_blank">
          Currículo
        </a>
      </nav>
    </header>
  );
}
