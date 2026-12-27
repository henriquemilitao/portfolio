import Image from "next/image";
import { perfil } from "@/content/perfil";
import estilos from "./Abertura.module.css";

/** Primeira tela: o nome atravessa a página por trás do retrato. */
export function Abertura() {
  const [nome, sobrenome] = perfil.nome.split(" ");

  return (
    <div className={estilos.abertura}>
      <div className={estilos.palco}>
        <h1 className={estilos.nome}>
          <span>{nome}</span> <span>{sobrenome}</span>
        </h1>
        <Image
          src="/retrato.webp"
          alt="Henrique Militão, sorrindo, de camisa azul-clara"
          width={1512}
          height={1387}
          sizes="(min-width: 1024px) 56vw, 105vw"
          quality={88}
          preload
          className={estilos.retrato}
        />
      </div>
      <div className={estilos.texto}>
        <p className={estilos.cargo}>
          Desenvolvedor <span>back-end</span> e full stack júnior
        </p>
        <p className={estilos.resumo}>
          {perfil.resumo} {perfil.busca}
        </p>
        <p className={estilos.acoes}>
          <a href={perfil.curriculo} target="_blank" className={estilos.principal}>
            Baixar currículo
          </a>
          <a href="#contato" className={estilos.secundario}>
            Falar comigo
          </a>
        </p>
      </div>
    </div>
  );
}
