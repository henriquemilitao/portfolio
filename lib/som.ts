/** Som das cordas, desligado até a pessoa pedir. */
const SEGUNDOS = 2.4;

let contexto: AudioContext | undefined;
let ligado = false;
const ouvintes = new Set<() => void>();
const notas = new Map<number, AudioBuffer>();

/** Karplus-Strong: um ruído curto que se repete e perde brilho a cada volta soa como corda dedilhada. */
function sintetizar(audio: AudioContext, hertz: number): AudioBuffer {
  const guardada = notas.get(hertz);
  if (guardada) return guardada;

  const taxa = audio.sampleRate;
  const buffer = audio.createBuffer(1, Math.floor(taxa * SEGUNDOS), taxa);
  const saida = buffer.getChannelData(0);
  const volta = Float32Array.from({ length: Math.round(taxa / hertz) }, () => Math.random() * 2 - 1);

  for (let i = 0; i < saida.length; i++) {
    const atual = i % volta.length;
    const seguinte = (atual + 1) % volta.length;
    saida[i] = volta[atual];
    volta[atual] = 0.498 * (volta[atual] + volta[seguinte]);
  }

  notas.set(hertz, buffer);
  return buffer;
}

/** `forca` vai de 0 a 1. */
export function dedilhar(hertz: number, forca: number) {
  if (!ligado || !contexto) return;
  const fonte = contexto.createBufferSource();
  const filtro = contexto.createBiquadFilter();
  const volume = contexto.createGain();
  const agora = contexto.currentTime;

  fonte.buffer = sintetizar(contexto, hertz);
  filtro.type = "lowpass";
  filtro.frequency.value = 900 + 1400 * forca;
  volume.gain.setValueAtTime(0.25 + 0.35 * forca, agora);
  volume.gain.exponentialRampToValueAtTime(0.001, agora + SEGUNDOS);

  fonte.connect(filtro).connect(volume).connect(contexto.destination);
  fonte.start();
}

export const som = {
  estaLigado: () => ligado,
  assinar(ouvinte: () => void) {
    ouvintes.add(ouvinte);
    return () => {
      ouvintes.delete(ouvinte);
    };
  },
  alternar() {
    ligado = !ligado;
    if (ligado) {
      contexto ??= new AudioContext();
      void contexto.resume();
    }
    ouvintes.forEach((avisar) => avisar());
  },
};
