"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { criarVibracao, DURACAO, type Toque, type Vibracao } from "@/lib/corda";
import estilos from "./Corda.module.css";

export type ControleDaCorda = { tocar: (toque: Toque) => void };

type Props = {
  espessura: number;
  ciclos: number;
  ref?: Ref<ControleDaCorda>;
};

/** Espaço acima e abaixo da corda para ela vibrar sem ser cortada, em pixels. */
const FOLGA = 30;
/** Distância entre os pontos do desenho, em pixels. */
const PASSO = 14;
/** O rastro mostra a corda onde ela estava há instantes. */
const ATRASO_DO_RASTRO = 0.028;

const prefereMenosMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Uma corda de baixo que ocupa a largura toda e vibra quando é tocada. */
export function Corda({ espessura, ciclos, ref }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const quadro = useRef(0);
  const altura = espessura + FOLGA * 2;
  const meio = altura / 2;
  const reta = `M0 ${meio}H6000`;

  useEffect(() => () => cancelAnimationFrame(quadro.current), []);

  useImperativeHandle(ref, () => {
    let vibracoes: { vibracao: Vibracao; inicio: number }[] = [];

    const pintar = (camada: string, d: string) =>
      svg.current?.querySelectorAll(`[data-camada="${camada}"]`).forEach((linha) => linha.setAttribute("d", d));

    const animar = (largura: number) => {
      cancelAnimationFrame(quadro.current);
      const passos = Math.ceil(largura / PASSO);

      const curva = (agora: number) => {
        let d = "";
        for (let i = 0; i <= passos; i++) {
          const posicao = i / passos;
          const desvio = vibracoes.reduce((soma, v) => soma + v.vibracao(posicao, agora - v.inicio), 0);
          d += `${i ? "L" : "M"}${(posicao * largura).toFixed(1)} ${(meio + desvio).toFixed(2)}`;
        }
        return d;
      };

      const desenhar = (milissegundos: number) => {
        const agora = milissegundos / 1000;
        vibracoes = vibracoes.filter((v) => agora - v.inicio < DURACAO);
        if (vibracoes.length === 0) {
          pintar("corda", reta);
          pintar("rastro", reta);
          return;
        }
        pintar("corda", curva(agora));
        pintar("rastro", curva(agora - ATRASO_DO_RASTRO));
        quadro.current = requestAnimationFrame(desenhar);
      };
      quadro.current = requestAnimationFrame(desenhar);
    };

    return {
      tocar(toque) {
        const largura = svg.current?.clientWidth;
        if (!largura || prefereMenosMovimento()) return;
        // Até três toques somados: mais que isso, a corda sai da tela.
        vibracoes = [...vibracoes.slice(-2), { vibracao: criarVibracao(toque, ciclos), inicio: performance.now() / 1000 }];
        animar(largura);
      },
    };
  }, [ciclos, meio, reta]);

  return (
    <svg ref={svg} className={estilos.corda} height={altura} aria-hidden="true" focusable="false">
      <g transform={`translate(0 ${espessura * 0.55 + 3})`}>
        <path data-camada="corda" d={reta} className={estilos.sombra} strokeWidth={espessura} />
      </g>
      <path data-camada="rastro" d={reta} className={estilos.rastro} strokeWidth={espessura} />
      <path data-camada="corda" d={reta} className={estilos.nucleo} strokeWidth={espessura} />
      {espessura > 4 && <path data-camada="corda" d={reta} className={estilos.enrolamento} strokeWidth={espessura} />}
      <g transform={`translate(0 ${-espessura * 0.2})`}>
        <path data-camada="corda" d={reta} className={estilos.brilho} strokeWidth={Math.max(1, espessura * 0.24)} />
      </g>
    </svg>
  );
}
