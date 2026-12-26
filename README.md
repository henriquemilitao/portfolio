# Portfólio de Henrique Militão

[![Verificar](https://github.com/henriquemilitao/portfolio/actions/workflows/verificar.yml/badge.svg)](https://github.com/henriquemilitao/portfolio/actions/workflows/verificar.yml)

No ar: https://henrique-militao-dev.vercel.app

![Página inicial do portfólio](public/og/inicio.jpg)

Next.js 16, React 19, TypeScript e CSS Modules. Sem biblioteca de interface e sem banco de dados.

## Rodar

Precisa do Node 22.18 ou mais novo.

```bash
npm install
npm run dev         # http://localhost:3000
npm run verificar   # lint, tipos e testes
```

## Onde está

| O quê                                     | Onde                          |
| ----------------------------------------- | ----------------------------- |
| Textos, links e projetos                  | `content/`                    |
| Página inicial e páginas de projeto       | `app/`                        |
| Peças da tela, cada uma com o próprio CSS | `components/`                 |
| Desenho e som das cordas                  | `lib/corda.ts` e `lib/som.ts` |
| Testes                                    | `testes/`                     |

Projeto novo entra em `content/projetos.ts`: a página, o sitemap e o link de próximo projeto saem dali.

## As cordas

Cada corda da página inicial é o link de um projeto. A vibração é calculada como a de uma corda presa nas duas pontas, pela soma dos harmônicos, e muda conforme o ponto em que o mouse ou o dedo passa. O som é gerado no navegador, sem arquivo de áudio, e só toca se a pessoa pedir. Quem prefere menos movimento no sistema vê as cordas paradas.

As telas dos projetos usam pessoas e valores inventados.
