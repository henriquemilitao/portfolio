"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { Corda, type ControleDaCorda } from "./Corda";
import { CORDAS } from "@/lib/corda";
import { dedilhar, som } from "@/lib/som";
import estilos from "./Cordas.module.css";

type Item = { href: string; nome: string; detalhe: string };

const FORCA_MAXIMA = 24;

/** Os projetos principais como as quatro cordas de um baixo: cada corda é o link de um projeto. */
export function Cordas({ itens }: { itens: Item[] }) {
  const cordas = useRef<(ControleDaCorda | null)[]>([]);
  const alturaAnterior = useRef<number | null>(null);
  const somLigado = useSyncExternalStore(som.assinar, som.estaLigado, () => false);

  function tocar(indice: number, ponto: number, forca: number) {
    cordas.current[indice]?.tocar({ ponto, forca });
    dedilhar(CORDAS[indice].hertz, forca / FORCA_MAXIMA);
  }

  function tocarTodas(forca: number) {
    return itens.map((_, i) => setTimeout(() => tocar(i, 0.22, forca), i * 110));
  }

  // Um toque só, ao abrir a página, para mostrar que as cordas são de verdade.
  useEffect(() => {
    const espera = setTimeout(
      () => cordas.current.forEach((corda, i) => setTimeout(() => corda?.tocar({ ponto: 0.22, forca: 15 }), i * 110)),
      500,
    );
    return () => clearTimeout(espera);
  }, []);

  /** Toca a corda que o ponteiro atravessou desde o último movimento. */
  function aoMover(evento: PointerEvent<HTMLUListElement>) {
    const agora = evento.clientY;
    const antes = alturaAnterior.current;
    alturaAnterior.current = agora;
    if (antes === null || antes === agora) return;

    evento.currentTarget.querySelectorAll("svg").forEach((svg, i) => {
      const caixa = svg.getBoundingClientRect();
      const corda = caixa.top + caixa.height / 2;
      if ((antes - corda) * (agora - corda) <= 0) {
        const forca = Math.min(FORCA_MAXIMA, 9 + Math.abs(agora - antes) * 0.8);
        tocar(i, (evento.clientX - caixa.left) / caixa.width, forca);
      }
    });
  }

  return (
    <div className={estilos.braco}>
      <nav aria-label="Projetos principais">
        <ul className={estilos.lista} onPointerMove={aoMover} onPointerLeave={() => (alturaAnterior.current = null)}>
          {itens.map((item, i) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={estilos.linha}
                style={{ "--espessura": `${CORDAS[i].espessura}px` } as CSSProperties}
                onFocus={(evento) => evento.currentTarget.matches(":focus-visible") && tocar(i, 0.3, 14)}
                onPointerDown={(evento) => tocar(i, evento.clientX / window.innerWidth, FORCA_MAXIMA)}
              >
                <span className={estilos.rotulo}>
                  <span className={estilos.nome}>{item.nome}</span>
                  <span className={estilos.detalhe}>{item.detalhe}</span>
                </span>
                <span className={estilos.corda}>
                  <Corda
                    espessura={CORDAS[i].espessura}
                    ciclos={CORDAS[i].ciclos}
                    ref={(controle) => {
                      cordas.current[i] = controle;
                    }}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        className={estilos.som}
        aria-pressed={somLigado}
        onClick={() => {
          som.alternar();
          if (som.estaLigado()) tocarTodas(16);
        }}
      >
        {somLigado ? "Desligar o som" : "Ouvir as cordas"}
      </button>
    </div>
  );
}
