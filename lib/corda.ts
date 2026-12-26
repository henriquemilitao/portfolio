/**
 * Corda dedilhada. Presa nas duas pontas, ela vibra como a soma dos seus harmônicos,
 * e o ponto em que é tocada decide quanto entra de cada um.
 */
const HARMONICOS = 8;

/** Tempo que o dedo leva para puxar a corda, em segundos. Sem ele, o desenho dá um salto. */
const PUXADA = 0.05;

/** Depois disso, em segundos, a corda já parou. */
export const DURACAO = 3.4;

export type Toque = {
  /** Lugar do toque, de 0 (esquerda) a 1 (direita). */
  ponto: number;
  /** Maior desvio, em pixels. */
  forca: number;
};

/** Desvio da corda, em pixels, em uma posição (0 a 1) e um instante (segundos). */
export type Vibracao = (posicao: number, segundos: number) => number;

export function criarVibracao({ ponto, forca }: Toque, ciclosPorSegundo: number): Vibracao {
  const p = Math.min(0.96, Math.max(0.04, ponto));
  const pesos = Array.from(
    { length: HARMONICOS },
    (_, i) => (2 * Math.sin((i + 1) * Math.PI * p)) / (((i + 1) * Math.PI) ** 2 * p * (1 - p)),
  );

  return (posicao, segundos) => {
    if (segundos <= 0 || segundos >= DURACAO) return 0;
    const desvio = pesos.reduce((soma, peso, i) => {
      const n = i + 1;
      const forma = Math.sin(n * Math.PI * posicao);
      const balanco = Math.cos(2 * Math.PI * ciclosPorSegundo * n * segundos);
      // Os harmônicos agudos somem antes, como em uma corda de verdade.
      return soma + peso * forma * balanco * Math.exp(-segundos * (1.3 + 0.45 * i));
    }, 0);
    return desvio * forca * Math.min(1, segundos / PUXADA);
  };
}

export type CordaDoBaixo = {
  /** Uma oitava acima do baixo, para o alto-falante do celular dar conta. */
  hertz: number;
  /** Grossura na tela, em pixels. */
  espessura: number;
  /** Velocidade do desenho, em câmera lenta. */
  ciclos: number;
};

/** Sol, ré, lá e mi: da mais fina para a mais grossa. */
export const CORDAS: CordaDoBaixo[] = [
  { hertz: 196.0, espessura: 4, ciclos: 4.2 },
  { hertz: 146.83, espessura: 6, ciclos: 3.6 },
  { hertz: 110.0, espessura: 9, ciclos: 3.1 },
  { hertz: 82.41, espessura: 13, ciclos: 2.6 },
];
