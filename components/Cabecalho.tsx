import Link from "next/link";
import { perfil } from "@/content/perfil";
import estilos from "./Cabecalho.module.css";

/** Na página inicial o nome já está enorme na abertura, então o lugar dele fica só com o menu. */
export function Cabecalho({ inicio = false }: { inicio?: boolean }) {
  return (
    <header className={`${estilos.cabecalho} ${inicio ? estilos.sobreposto : ""}`}>
      {!inicio && (
        <Link href="/" className={estilos.nome}>
          {perfil.nome}
        </Link>
      )}
      <nav aria-label="Páginas e seções" className={estilos.menu}>
        <Link href="/#projetos">Projetos</Link>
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
