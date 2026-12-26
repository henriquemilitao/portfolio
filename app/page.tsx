import { Cabecalho } from "@/components/Cabecalho";
import { Cordas } from "@/components/Cordas";
import { FaixaDoProjeto } from "@/components/FaixaDoProjeto";
import { OutrosProjetos } from "@/components/OutrosProjetos";
import { Sobre } from "@/components/Sobre";
import { Experiencia, Tecnologias } from "@/components/Trajetoria";
import { perfil } from "@/content/perfil";
import { projetos } from "@/content/projetos";
import estilos from "./page.module.css";

export default function Inicio() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo">
        <div className={estilos.abertura}>
          <div className={estilos.apresentacao}>
            <h1 className={estilos.cargo}>
              Desenvolvedor <span>back-end</span> e full stack júnior
            </h1>
            <div>
              <p className={estilos.resumo}>{perfil.resumo}</p>
              <p className={estilos.acoes}>
                <a href={perfil.curriculo} target="_blank" className={estilos.botao}>
                  Baixar currículo
                </a>
                <a href="#contato" className={estilos.botaoClaro}>
                  Falar comigo
                </a>
              </p>
            </div>
          </div>
          <Cordas itens={projetos.map((p) => ({ href: `/projetos/${p.slug}`, nome: p.nome, detalhe: p.corda }))} />
        </div>

        <section id="projetos" className={estilos.projetos} aria-label="Projetos principais">
          {projetos.map((projeto, i) => (
            <FaixaDoProjeto key={projeto.slug} projeto={projeto} larga={i < 2} />
          ))}
        </section>
        <OutrosProjetos />
        <Experiencia />
        <Tecnologias />
        <Sobre />
      </main>
    </>
  );
}
