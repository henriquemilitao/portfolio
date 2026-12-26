import type { Projeto } from "@/content/projetos";
import { Tela } from "./Tela";
import estilos from "./Vitrine.module.css";

/** Lugar em que a vitrine aparece. Muda o espaço que ela tem e, com ele, o tamanho das telas. */
type Lugar = "faixa-larga" | "faixa-meia" | "capa";

/** Largura de cada tela na página: [no celular e tablet, no computador], em vw. */
const LARGURAS: Record<Projeto["vitrine"], Record<Lugar, [number, number][]>> = {
  "tablet-e-celular": {
    "faixa-larga": [
      [128, 69],
      [37, 17],
    ],
    "faixa-meia": [
      [128, 61],
      [37, 14],
    ],
    capa: [
      [128, 104],
      [37, 25],
    ],
  },
  celulares: {
    "faixa-larga": [
      [43, 19],
      [43, 19],
      [43, 19],
    ],
    "faixa-meia": [
      [43, 21],
      [43, 21],
      [43, 21],
    ],
    capa: [
      [43, 28],
      [43, 28],
      [43, 28],
    ],
  },
  computador: {
    "faixa-larga": [[150, 69]],
    "faixa-meia": [[150, 61]],
    capa: [[150, 92]],
  },
};

type Props = {
  projeto: Projeto;
  lugar: Lugar;
  prioridade?: boolean;
  className?: string;
};

/** As telas de destaque de um projeto. Cada tipo de produto tem o seu arranjo. */
export function Vitrine({ projeto, lugar, prioridade, className = "" }: Props) {
  return (
    <div className={`${estilos.vitrine} ${estilos[projeto.vitrine]} ${estilos[lugar]} ${className}`}>
      {projeto.destaque.map((tela, i) => {
        const [estreita, larga] = LARGURAS[projeto.vitrine][lugar][i];
        return (
          <Tela
            key={tela.arquivo}
            tela={tela}
            sizes={`(min-width: 960px) ${larga}vw, ${estreita}vw`}
            prioridade={prioridade}
            className={estilos.tela}
          />
        );
      })}
    </div>
  );
}
