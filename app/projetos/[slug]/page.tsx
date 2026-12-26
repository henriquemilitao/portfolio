import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Cabecalho } from "@/components/Cabecalho";
import { Tela } from "@/components/Tela";
import { Vitrine } from "@/components/Vitrine";
import { acharProjeto, projetos, proximoProjeto, type Projeto } from "@/content/projetos";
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
      images: [{ url: `/og/${projeto.slug}.jpg`, width: 1200, height: 630, alt: `Telas do projeto ${projeto.nome}` }],
    },
  };
}

const coresDo = (projeto: Projeto) =>
  ({ "--fundo": projeto.cores.fundo, "--texto": projeto.cores.texto, "--apoio": projeto.cores.apoio }) as CSSProperties;

export default async function PaginaDoProjeto({ params }: Props) {
  const projeto = acharProjeto((await params).slug);
  if (!projeto) notFound();
  const proximo = proximoProjeto(projeto.slug);

  return (
    <>
      <Cabecalho cor={projeto.cores.texto} />
      <main id="conteudo">
        <div className={estilos.capa} style={coresDo(projeto)}>
          <div className={estilos.apresentacao}>
            <h1 className={estilos.nome}>{projeto.nome}</h1>
            <p className={estilos.resumo}>{projeto.resumo}</p>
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
          </div>
          <Vitrine projeto={projeto} lugar="capa" prioridade className={estilos.vitrine} />
        </div>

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

        {projeto.galeria.length > 0 && (
          <section className={estilos.telas} aria-labelledby="telas">
            <h2 id="telas" className="titulo">
              Mais telas
            </h2>
            {projeto.galeria.map((linha) => (
              <div key={linha[0].arquivo} className={estilos.linha}>
                {linha.map((tela) => (
                  <figure
                    key={tela.arquivo}
                    className={estilos[tela.tipo]}
                    style={{ "--proporcao": tela.largura / tela.altura } as CSSProperties}
                  >
                    <Tela tela={tela} sizes={tela.tipo === "celular" ? "(min-width: 760px) 26vw, 66vw" : "(min-width: 760px) 70vw, 92vw"} />
                    <figcaption>{tela.alt}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </section>
        )}
        <p className={estilos.aviso}>As pessoas e os valores das telas são inventados.</p>

        <Link href={`/projetos/${proximo.slug}`} className={estilos.proximo} style={coresDo(proximo)}>
          <span>Próximo projeto</span>
          <strong>{proximo.nome}</strong>
        </Link>
      </main>
    </>
  );
}
