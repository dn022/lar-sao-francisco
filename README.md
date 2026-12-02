# Lar São Francisco de Assis

Site institucional em React, TypeScript e Vite. A home apresenta os lares da instituição. A página de cada lar em `/lares/:slug` reúne suas unidades físicas.

## Rodar e verificar

Com Node.js 18 ou superior, execute `npm ci` e `npm run dev`. Use `npm run lint` para verificar os tipos, código não utilizado e usos explícitos de `any`. O comando `npm run build` gera o site em `dist/`. Abra o resultado com `npm run preview`.

## Cadastrar ou atualizar lares e unidades

Edite `src/data/lares.ts`. Para incluir um lar, adicione um objeto ao array `lares` com um slug único. Para incluir uma unidade física, adicione um objeto ao array `unidades` do lar. Cada unidade precisa de um ID estável e único dentro do lar. Use letras minúsculas, números e hífens nos slugs e IDs. A home, as páginas, o modal e os metadados usam esse cadastro.

Use `TODO: preencher` para dados pendentes. A função `unidadePendente` cria uma unidade com todos os campos pendentes. Substitua a chamada pelo objeto da unidade ao preencher seus dados. O site numera as unidades cujo nome oficial ainda está pendente.

Em `fotos`, informe `src` e um texto alternativo que descreva a imagem. A primeira foto do lar aparece no card e no destaque da página. Use caminhos a partir da raiz do site ou URLs HTTPS. Para o WhatsApp, informe o número com DDI e DDD.

A escolha de contato preenche o nome do lar e a identificação da unidade no formulário. O visitante conclui o envio no aplicativo de e-mail. Na página de um lar com uma única unidade, o botão principal abre o formulário preenchido diretamente. O link de WhatsApp aparece no contato da unidade quando há um número cadastrado.

## Publicar na Vercel

O projeto usa `npm run build` e a pasta de saída `dist`. O build gera a home e um HTML por lar com metadados Open Graph. A home publica JSON-LD de `Organization`, e cada lar publica um `LocalBusiness` por unidade física. Os campos ainda pendentes ficam fora do JSON-LD.

Com `cleanUrls`, a Vercel serve cada HTML pelo slug sem extensão. `vercel.json` redireciona `/unidades/:slug` para `/lares/:slug` e usa a home como fallback para as demais rotas. O domínio canônico e a foto institucional de compartilhamento ficam em `src/data/instituicao.ts`.
