# Lar São Francisco de Assis

Site institucional em React, TypeScript e Vite. A home reúne a história, os serviços e as unidades da instituição. Cada unidade tem uma página em `/unidades/:slug`.

## Rodar e verificar

Com Node.js 18 ou superior, execute `npm ci` e `npm run dev`. Use `npm run lint` para verificar os tipos, código não utilizado e usos explícitos de `any`. O comando `npm run build` gera o site em `dist/`. Abra o resultado com `npm run preview`.

## Cadastrar ou atualizar uma unidade

Edite `src/data/unidades.ts`. Para adicionar uma unidade, basta incluir um objeto no array `unidades` com um slug único em letras minúsculas, separado por hífens. Os cards, o menu de escolha, a rota e os metadados usam esse cadastro.

Mantenha `TODO: preencher` nos campos sem informação confirmada. Em `fotos`, informe `src` e um texto alternativo que descreva a imagem. A primeira foto cadastrada aparece no card e no destaque da página. Use caminhos a partir da raiz do site ou URLs HTTPS. Para o WhatsApp, inclua o DDI e o DDD do número.

A escolha da unidade preenche o formulário institucional e inclui o nome da unidade no e-mail. O visitante conclui o envio em seu aplicativo de e-mail. O botão de WhatsApp também permite consultar a disponibilidade desse canal para a unidade selecionada.

## Publicar na Vercel

O projeto usa o comando de build `npm run build` e a pasta de saída `dist`. O build gera a home e um HTML por unidade com metadados Open Graph e dados estruturados. Com `cleanUrls`, a Vercel serve cada HTML pelo slug sem extensão. O rewrite para `/` entrega o `index.html` da home nas demais rotas. O domínio canônico e a foto institucional de compartilhamento ficam em `src/data/instituicao.ts`.
