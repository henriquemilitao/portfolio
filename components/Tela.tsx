import Image from "next/image";
import type { CSSProperties } from "react";
import type { Tela as DadosDaTela } from "@/content/projetos";
import estilos from "./Tela.module.css";

type Props = {
  tela: DadosDaTela;
  /** Largura ocupada na página, para o navegador baixar o tamanho certo. */
  sizes: string;
  className?: string;
  estilo?: CSSProperties;
};

/** Uma tela de sistema dentro do aparelho em que ela é usada. */
export function Tela({ tela, sizes, className = "", estilo }: Props) {
  return (
    <div className={`${estilos.aparelho} ${estilos[tela.tipo]} ${className}`} style={estilo}>
      <Image
        src={tela.arquivo}
        alt={tela.alt}
        width={tela.largura}
        height={tela.altura}
        sizes={sizes}
        quality={88}
        className={estilos.imagem}
      />
    </div>
  );
}
