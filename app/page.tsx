import { Abertura } from "@/components/Abertura";
import { Cabecalho } from "@/components/Cabecalho";
import { CartaoDoProjeto } from "@/components/CartaoDoProjeto";
import { OutrosProjetos } from "@/components/OutrosProjetos";
import { Sobre } from "@/components/Sobre";
import { Experiencia, Tecnologias } from "@/components/Trajetoria";
import { projetos } from "@/content/projetos";
import estilos from "./page.module.css";

export default function Inicio() {
  return (
    <>
      <Cabecalho inicio />
      <main id="conteudo">
        <Abertura />
        <section id="projetos" className={estilos.projetos} aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos" className={estilos.chamada}>
            Quatro sistemas que fiz sozinho, do banco de dados à tela
          </h2>
          <div className={estilos.grade}>
            {projetos.map((projeto, i) => {
              // O primeiro e o último ocupam a linha toda; os do meio dividem uma.
              const largo = i === 0 || i === projetos.length - 1;
              return <CartaoDoProjeto key={projeto.slug} projeto={projeto} largo={largo} />;
            })}
          </div>
        </section>
        <OutrosProjetos />
        <Experiencia />
        <Tecnologias />
        <Sobre />
      </main>
    </>
  );
}
