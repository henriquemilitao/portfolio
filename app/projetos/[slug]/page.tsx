import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Cena } from "@/components/Cena";
import { Tela } from "@/components/Tela";
import { acharProjeto, projetos, proximoProjeto } from "@/content/projetos";
import estilos from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projetos.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projeto = acharProjeto((await params).slug);
  if (!projeto) return {};
  const endereco = `/projetos/${projeto.slug}`;
  return {
    title: projeto.nome,
    description: projeto.resumo,
    alternates: { canonical: endereco },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: endereco,
      title: `${projeto.nome}, por Henrique Militão`,
      description: projeto.resumo,
      images: [{ url: `/compartilhar/${projeto.slug}.jpg`, width: 1200, height: 630, alt: projeto.cena.alt }],
    },
  };
}

export default async function PaginaDoProjeto({ params }: Props) {
  const projeto = acharProjeto((await params).slug);
  if (!projeto) notFound();
  const proximo = proximoProjeto(projeto.slug);

  return (
    <>
      <Cabecalho />
      <main id="conteudo">
        <div className={estilos.abertura}>
          <h1 className={estilos.nome}>{projeto.nome}</h1>
          <p className={estilos.resumo}>{projeto.resumo}</p>
        </div>

        <Cena projeto={projeto} deitada prioridade sizes="100vw" />

        <dl className={estilos.ficha}>
          <div>
            <dt>Situação</dt>
            <dd>{projeto.situacao}</dd>
          </div>
          <div>
            <dt>Meu papel</dt>
            <dd>{projeto.papel}</dd>
          </div>
          <div>
            <dt>Período</dt>
            <dd>{projeto.periodo}</dd>
          </div>
          {projeto.links.length > 0 && (
            <div>
              <dt>Onde ver</dt>
              {projeto.links.map((link) => (
                <dd key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener">
                    {link.texto}
                  </a>
                </dd>
              ))}
            </div>
          )}
        </dl>

        <div className={estilos.historia}>
          <section>
            <h2>O problema</h2>
            <p>{projeto.problema}</p>
          </section>
          <section>
            <h2>O que eu fiz</h2>
            <p>{projeto.solucao}</p>
          </section>
          <section>
            <h2>O resultado</h2>
            <p>{projeto.resultado}</p>
          </section>
        </div>

        <section className={estilos.telas} aria-label={`Telas do projeto ${projeto.nome}`}>
          {projeto.galeria.map((painel) => (
            <div
              key={painel[0].arquivo}
              className={`${estilos.painel} ${painel.every((t) => t.tipo === "celular") ? estilos.soCelular : ""}`}
              style={{ background: projeto.cena.fundo }}
            >
              {painel.map((tela) => (
                <Tela
                  key={tela.arquivo}
                  tela={tela}
                  sizes={tela.tipo === "celular" ? "(min-width: 760px) 24vw, 62vw" : "(min-width: 760px) 66vw, 92vw"}
                  className={estilos[tela.tipo]}
                  estilo={{ "--proporcao": tela.largura / tela.altura } as CSSProperties}
                />
              ))}
            </div>
          ))}
          <p className={estilos.aviso}>As pessoas e os valores das telas são inventados.</p>
        </section>

        <section className={estilos.decisoes} aria-labelledby="decisoes">
          <div className={estilos.lateral}>
            <h2 id="decisoes" className="titulo">
              Decisões técnicas
            </h2>
            <p className={estilos.stack}>{projeto.stack.join(", ")}</p>
          </div>
          <ul>
            {projeto.decisoes.map((decisao) => (
              <li key={decisao.titulo}>
                <h3>{decisao.titulo}</h3>
                <p>{decisao.texto}</p>
              </li>
            ))}
          </ul>
        </section>

        <Link href={`/projetos/${proximo.slug}`} className={estilos.proximo}>
          <p>
            <span>Próximo projeto</span>
            <strong>{proximo.nome}</strong>
          </p>
          <Cena projeto={proximo} deitada sizes="(min-width: 760px) 60vw, 100vw" />
        </Link>
      </main>
    </>
  );
}
