import Link from "next/link";
import type { CSSProperties } from "react";
import type { Projeto } from "@/content/projetos";
import { Vitrine } from "./Vitrine";
import estilos from "./FaixaDoProjeto.module.css";

/** Resumo de um projeto na página inicial, nas cores do próprio produto. A faixa toda leva ao projeto. */
export function FaixaDoProjeto({ projeto, larga = false }: { projeto: Projeto; larga?: boolean }) {
  const cores = {
    "--fundo": projeto.cores.fundo,
    "--texto": projeto.cores.texto,
    "--apoio": projeto.cores.apoio,
  } as CSSProperties;

  return (
    <article className={`${estilos.faixa} ${larga ? estilos.larga : estilos.meia}`} style={cores}>
      <div className={estilos.texto}>
        <h2 className={estilos.nome}>{projeto.nome}</h2>
        <p className={estilos.resumo}>{projeto.resumo}</p>
        <p className={estilos.situacao}>{projeto.situacao}</p>
        <p className={estilos.stack}>{projeto.stack.join(", ")}</p>
        <div className={estilos.links}>
          <Link href={`/projetos/${projeto.slug}`} className={estilos.principal} aria-label={`Ver o projeto ${projeto.nome}`}>
            Ver o projeto
          </Link>
          {projeto.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener" className={estilos.externo}>
              {link.texto}
            </a>
          ))}
        </div>
      </div>
      <Vitrine projeto={projeto} lugar={larga ? "faixa-larga" : "faixa-meia"} className={estilos.vitrine} />
    </article>
  );
}
