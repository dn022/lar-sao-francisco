# Lar São Francisco de Assis — site institucional

Site em React + TypeScript + Vite, reconstruindo o conteúdo do site atual
(larsaofranciscodeassis.com.br) num visual atual, em página única.

## Rodar localmente

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior instalado.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Gerar build de produção

```bash
npm run build
```

Isso gera a pasta `dist/` com os arquivos estáticos prontos para publicar.

## Publicar

A forma mais simples é usar a [Vercel](https://vercel.com) ou a
[Netlify](https://netlify.com):

1. Suba esta pasta para um repositório no GitHub.
2. Na Vercel/Netlify, clique em "New Project" e importe o repositório.
3. Build command: `npm run build` — Output directory: `dist`.
4. Pronto, o site fica no ar com um link (e dá pra ligar seu domínio próprio
   depois, em "Domains").

## Onde editar o conteúdo

Todo o site está em `src/App.tsx`:

- `NAV` — itens do menu
- `SERVICE_GROUPS` — os serviços oferecidos, agrupados por categoria
- `UNITS` — as 3 unidades residenciais
- `STRUCTURE` — itens da estrutura física
- `ACTIVITIES` — atividades realizadas com os residentes
- `PHOTOS` — URLs das fotos usadas (troque pelas suas, se tiver fotos novas)

Cores e fontes ficam nas variáveis CSS no topo do `<style>` dentro do
`App.tsx` (`--forest`, `--sand`, `--gold`, etc.).
