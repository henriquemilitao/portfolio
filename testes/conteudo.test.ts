import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { perfil } from "../content/perfil.ts";
import { outrosProjetos, projetos, proximoProjeto } from "../content/projetos.ts";
import { CORDAS } from "../lib/corda.ts";

const publico = (endereco: string) => new URL(`../public${endereco}`, import.meta.url);

/** Largura e altura gravadas no cabeçalho de um WebP sem transparência (formato VP8). */
function medidasDoWebp(endereco: string) {
  const dados = readFileSync(publico(endereco));
  assert.equal(dados.toString("latin1", 12, 16), "VP8 ", `${endereco} não está no formato esperado`);
  return { largura: dados.readUInt16LE(26) & 0x3fff, altura: dados.readUInt16LE(28) & 0x3fff };
}

test("cada projeto principal tem uma corda e um endereço só dele", () => {
  assert.equal(projetos.length, CORDAS.length);
  assert.equal(new Set(projetos.map((p) => p.slug)).size, projetos.length);
});

test("toda tela existe, tem descrição e a medida certa", () => {
  const telas = projetos.flatMap((p) => [...p.destaque, ...p.galeria.flat()]);
  const imagens = [...telas, ...outrosProjetos.map((p) => p.imagem)];
  for (const { arquivo, alt, largura, altura } of imagens) {
    assert.ok(alt.length > 10, `${arquivo} está sem descrição`);
    assert.deepEqual(medidasDoWebp(arquivo), { largura, altura }, `medida de ${arquivo}`);
  }
});

test("currículo e imagens de compartilhamento estão na pasta pública", () => {
  for (const arquivo of [perfil.curriculo, "/og/inicio.jpg", ...projetos.map((p) => `/og/${p.slug}.jpg`)]) {
    assert.ok(existsSync(publico(arquivo)), `falta ${arquivo}`);
  }
});

test("o link de próximo projeto passa por todos e volta ao primeiro", () => {
  const caminho = projetos.reduce((slugs) => [...slugs, proximoProjeto(slugs.at(-1)!).slug], [projetos[0].slug]);
  assert.equal(caminho.at(-1), projetos[0].slug);
  assert.equal(new Set(caminho).size, projetos.length);
});
