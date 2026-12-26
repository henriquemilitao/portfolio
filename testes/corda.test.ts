import assert from "node:assert/strict";
import { test } from "node:test";
import { criarVibracao, DURACAO } from "../lib/corda.ts";

const FORCA = 20;
const vibracao = criarVibracao({ ponto: 0.3, forca: FORCA }, 3);
const posicoes = Array.from({ length: 101 }, (_, i) => i / 100);
const maiorDesvio = (segundos: number) => Math.max(...posicoes.map((p) => Math.abs(vibracao(p, segundos))));

test("as pontas da corda ficam presas", () => {
  for (const segundos of [0.05, 0.4, 1.2]) {
    assert.ok(Math.abs(vibracao(0, segundos)) < 1e-9);
    assert.ok(Math.abs(vibracao(1, segundos)) < 1e-9);
  }
});

test("a corda nunca passa da força do toque", () => {
  for (let segundos = 0; segundos < DURACAO; segundos += 0.02) {
    assert.ok(maiorDesvio(segundos) <= FORCA * 1.05, `passou em ${segundos.toFixed(2)} s`);
  }
});

test("a vibração perde força e para", () => {
  const pico = (de: number) => Math.max(...Array.from({ length: 30 }, (_, i) => maiorDesvio(de + i * 0.012)));
  assert.ok(pico(0.1) > pico(1) && pico(1) > pico(2));
  assert.equal(maiorDesvio(DURACAO), 0);
});

test("toque na ponta da tela também funciona", () => {
  const naBorda = criarVibracao({ ponto: 0, forca: FORCA }, 3);
  assert.ok(posicoes.every((p) => Number.isFinite(naBorda(p, 0.1))));
});
