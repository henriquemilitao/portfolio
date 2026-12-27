import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { perfil } from "../content/perfil.ts";
import { outrosProjetos, projetos, proximoProjeto } from "../content/projetos.ts";

const publico = (endereco: string) => new URL(`../public${endereco}`, import.meta.url);

/** Largura e altura gravadas no cabeçalho de um WebP sem transparência (formato VP8). */
function medidasDoWebp(endereco: string) {
  const dados = readFileSync(publico(endereco));
  assert.equal(dados.toString("latin1", 12, 16), "VP8 ", `${endereco} não está no formato esperado`);
  return { largura: dados.readUInt16LE(26) & 0x3fff, altura: dados.readUInt16LE(28) & 0x3fff };
}

test("cada projeto tem um endereço só dele", () => {
  assert.equal(new Set(projetos.map((p) => p.slug)).size, projetos.length);
});

test("todo projeto tem a foto em pé e a deitada, com descrição", () => {
  for (const { slug, cena } of projetos) {
    assert.ok(cena.alt.length > 30, `a foto de ${slug} está sem descrição`);
    assert.deepEqual(medidasDoWebp(`/cenas/${slug}-em-pe.webp`), { largura: 1600, altura: 2000 });
    assert.deepEqual(medidasDoWebp(`/cenas/${slug}-deitada.webp`), { largura: 2800, altura: 1334 });
  }
});

test("toda tela existe, tem descrição e a medida certa", () => {
  const imagens = [...projetos.flatMap((p) => p.galeria.flat()), ...outrosProjetos.map((p) => p.imagem)];
  for (const { arquivo, alt, largura, altura } of imagens) {
    assert.ok(alt.length > 10, `${arquivo} está sem descrição`);
    assert.deepEqual(medidasDoWebp(arquivo), { largura, altura }, `medida de ${arquivo}`);
  }
});

test("currículo, retrato e imagens de compartilhamento estão na pasta pública", () => {
  for (const arquivo of [
    perfil.curriculo,
    "/retrato.webp",
    "/compartilhar/inicio.jpg",
    ...projetos.map((p) => `/compartilhar/${p.slug}.jpg`),
  ]) {
    assert.ok(existsSync(publico(arquivo)), `falta ${arquivo}`);
  }
});

test("o link de próximo projeto passa por todos e volta ao primeiro", () => {
  const caminho = projetos.reduce((slugs) => [...slugs, proximoProjeto(slugs.at(-1)!).slug], [projetos[0].slug]);
  assert.equal(caminho.at(-1), projetos[0].slug);
  assert.equal(new Set(caminho).size, projetos.length);
});
