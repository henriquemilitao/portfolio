import { getImageProps } from "next/image";
import { ViewTransition } from "react";
import type { Projeto } from "@/content/projetos";
import estilos from "./Cena.module.css";

type Props = {
  projeto: Projeto;
  /** Largura ocupada na página, para o navegador baixar o tamanho certo. */
  sizes: string;
  /** Deitada a partir do iPad em pé. No celular a foto é sempre em pé, para as telas continuarem legíveis. */
  deitada?: boolean;
  prioridade?: boolean;
};

/** A foto do projeto. Tem o mesmo nome nas duas páginas, e por isso anda de uma para a outra. */
export function Cena({ projeto, sizes, deitada = false, prioridade = false }: Props) {
  const comum = {
    alt: projeto.cena.alt,
    sizes,
    quality: 88,
    loading: prioridade ? "eager" : "lazy",
    fetchPriority: prioridade ? "high" : "auto",
  } as const;
  const emPe = getImageProps({ ...comum, src: `/cenas/${projeto.slug}-em-pe.webp`, width: 1600, height: 2000 }).props;
  const larga = getImageProps({ ...comum, src: `/cenas/${projeto.slug}-deitada.webp`, width: 2800, height: 1334 }).props;

  return (
    <ViewTransition name={`cena-${projeto.slug}`} share="foto" default="none">
      <picture className={`${estilos.cena} ${deitada ? estilos.deitada : ""}`} style={{ background: projeto.cena.fundo }}>
        {deitada && <source media="(min-width: 760px)" srcSet={larga.srcSet} sizes={sizes} />}
        <img {...emPe} alt={projeto.cena.alt} />
      </picture>
    </ViewTransition>
  );
}
