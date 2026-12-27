# Portfólio de Henrique Militão

[![Verificar](https://github.com/henriquemilitao/portfolio/actions/workflows/verificar.yml/badge.svg)](https://github.com/henriquemilitao/portfolio/actions/workflows/verificar.yml)

No ar: https://henrique-militao-dev.vercel.app

![Página inicial do portfólio](public/compartilhar/inicio.jpg)

Next.js 16, React 19, TypeScript e CSS Modules. Sem biblioteca de interface e sem banco de dados.

## Rodar

Precisa do Node 22.18 ou mais novo.

```bash
npm install
npm run dev         # http://localhost:3000
npm run verificar   # lint, tipos e testes
```

## Onde está

| O quê                                     | Onde              |
| ----------------------------------------- | ----------------- |
| Textos, links e projetos                  | `content/`        |
| Página inicial e páginas de projeto       | `app/`            |
| Peças da tela, cada uma com o próprio CSS | `components/`     |
| Fotos dos projetos, em pé e deitadas      | `public/cenas/`   |
| Telas dos sistemas, com gente inventada   | `public/telas/`   |
| Cores, tamanhos de letra e margens        | `app/globals.css` |
| Testes                                    | `testes/`         |

Projeto novo entra em `content/projetos.ts`, com as duas fotos dele em `public/cenas/`. A página, o sitemap e o link de próximo projeto saem dali.

## Como foi feito

- **Cores:** o cinza, o azul e o castanho do site saem do retrato: o fundo do estúdio, a camisa e o cabelo.
- **Abertura:** o tamanho do nome é calculado a partir do espaço que sobra ao lado do rosto, então ele encosta no cabelo em qualquer tela.
- **Fotos dos projetos:** são cenas em 3D feitas no Blender, com as telas de verdade dentro dos aparelhos. Cada uma tem um corte para o celular e outro para o computador.
- **Passagem entre páginas:** a foto do projeto anda da página inicial até a página dele, com o `ViewTransition` do React. Quem prefere menos movimento no sistema vê a troca direta.
