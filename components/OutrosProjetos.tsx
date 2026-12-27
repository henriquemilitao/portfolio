import Image from "next/image";
import { landingPages, outrosProjetos } from "@/content/projetos";
import estilos from "./OutrosProjetos.module.css";

export function OutrosProjetos() {
  return (
    <section className={estilos.secao} aria-labelledby="outros">
      <h2 id="outros" className="titulo">
        Outros projetos
      </h2>
      <ul className={estilos.lista}>
        {outrosProjetos.map((projeto) => (
          <li key={projeto.nome} className={estilos.item}>
            <Image
              src={projeto.imagem.arquivo}
              alt={projeto.imagem.alt}
              width={projeto.imagem.largura}
              height={projeto.imagem.altura}
              sizes="(min-width: 1100px) 23vw, (min-width: 620px) 46vw, 92vw"
              className={estilos.imagem}
            />
            <h3 className={estilos.nome}>{projeto.nome}</h3>
            <p className={estilos.texto}>{projeto.texto}</p>
            <p className={estilos.stack}>
              {projeto.stack}, {projeto.ano}
            </p>
            <a
              href={projeto.link.url}
              target="_blank"
              rel="noopener"
              className={estilos.link}
              aria-label={`${projeto.link.texto}: ${projeto.nome}`}
            >
              {projeto.link.texto}
            </a>
          </li>
        ))}
      </ul>
      <p className={estilos.extra}>
        Também fiz landing pages para{" "}
        {landingPages.map((pagina, i) => (
          <span key={pagina.url}>
            {i > 0 && " e "}
            <a href={pagina.url} target="_blank" rel="noopener">
              {pagina.texto}
            </a>
          </span>
        ))}
        .
      </p>
    </section>
  );
}
