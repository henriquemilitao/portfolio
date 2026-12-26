import Image from "next/image";
import type { Tela as DadosDaTela } from "@/content/projetos";
import estilos from "./Tela.module.css";

type Props = {
  tela: DadosDaTela;
  /** Largura ocupada na página, para o navegador baixar o tamanho certo. */
  sizes: string;
  prioridade?: boolean;
  className?: string;
};

/** Uma tela de sistema dentro do aparelho em que ela é usada. */
export function Tela({ tela, sizes, prioridade = false, className = "" }: Props) {
  return (
    <div className={`${estilos.aparelho} ${estilos[tela.tipo]} ${className}`}>
      <Image
        src={tela.arquivo}
        alt={tela.alt}
        width={tela.largura}
        height={tela.altura}
        sizes={sizes}
        quality={88}
        preload={prioridade}
        className={estilos.imagem}
      />
    </div>
  );
}
