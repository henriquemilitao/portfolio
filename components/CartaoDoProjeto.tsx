import Link from "next/link";
import type { Projeto } from "@/content/projetos";
import { Cena } from "./Cena";
import estilos from "./CartaoDoProjeto.module.css";

/** Um projeto na página inicial: a foto e, embaixo, o que ele é. A foto e o texto levam à página dele. */
export function CartaoDoProjeto({ projeto, largo = false }: { projeto: Projeto; largo?: boolean }) {
  return (
    <article className={`${estilos.cartao} ${largo ? estilos.largo : ""}`}>
      <Cena
        projeto={projeto}
        deitada={largo}
        sizes={largo ? "(min-width: 1720px) 1720px, 94vw" : "(min-width: 1720px) 842px, (min-width: 760px) 46vw, 92vw"}
      />
      <div className={estilos.texto}>
        <h3 className={estilos.nome}>
          <Link href={`/projetos/${projeto.slug}`}>{projeto.nome}</Link>
        </h3>
        <div className={estilos.sobre}>
          <p className={estilos.resumo}>{projeto.resumo}</p>
          <p className={estilos.situacao}>{projeto.situacao}</p>
        </div>
        <div className={estilos.lado}>
          <p className={estilos.stack}>{projeto.stack.join(", ")}</p>
          <p className={estilos.links}>
            <span className={estilos.ver}>Ver o projeto</span>
            {projeto.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener">
                {link.texto}
              </a>
            ))}
          </p>
        </div>
      </div>
    </article>
  );
}
