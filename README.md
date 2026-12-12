# Capitão Frango Terê — site

Site estático em **Astro 7 + Tailwind CSS 4 + TypeScript**. Os pedidos continuam no
[InstaDelivery](https://instadelivery.com.br/capitaofrangotere); não há checkout próprio.

## Comandos

| Comando           | O que faz                                    |
| ----------------- | -------------------------------------------- |
| `npm install`     | Instala as dependências                      |
| `npm run dev`     | Servidor local em http://localhost:4321      |
| `npm run build`   | Verifica tipos e gera o site em `dist/`      |
| `npm run preview` | Serve o `dist/` gerado                       |

## Onde ficam os dados

Todo conteúdo comercial está em `src/data/` e é validado (Zod) no build. Se algo estiver
faltando ou com formato errado, o build falha em vez de publicar informação incorreta.

- `store.json`: nome, endereço, WhatsApp, entrega, pagamento, horário, texto "Sobre".
- `menu.json`: cardápio copiado do InstaDelivery (com `updatedAt`). Ao mudar preços no
  InstaDelivery, atualize aqui também. Campos por produto:
  - `summary`: resumo revisado, fiel à descrição oficial; é o texto exibido no site.
  - `description`: descrição original do InstaDelivery, mantida como referência.
  - `hidden: true`: tira o item do site sem apagar o dado.
  - `review`: nota interna de revisão (nunca exibida).
- `reviews.json`: avaliações reais (a seção só aparece quando houver itens).

A leitura dos dados passa por `src/lib/data.ts`. Para uma futura API autorizada, troque só
esse arquivo.

Regras automáticas:
- Preço "de" e % de desconto só aparecem com `pricing.showCompareAtPrices: true` em `menu.json`
  (desligado até o restaurante confirmar) e quando o preço "de" é maior que o atual.
- Horário e o indicador "Aberto agora" só aparecem com `hours.confirmed: true`.
- Avisos **Pendente** aparecem apenas em `npm run dev`, nunca no site publicado.

## Pendências (dependem do restaurante)

- [ ] Confirmar horário (Instagram: 11:00–23:30 todos os dias; InstaDelivery: 12:50–22:50).
- [ ] Fotos oficiais em alta resolução (hoje usamos as do cardápio, até ~1300px).
- [ ] Logo em alta resolução (PNG grande ou SVG).
- [ ] Texto "Sobre" (campo `about`).
- [ ] Avaliações reais com fonte e autorização.
- [ ] Validar os resumos (`summary`) escritos a partir das descrições oficiais.
- [ ] Confirmar se os preços "de" são preços anteriores reais (para religar `showCompareAtPrices`).
      Dois deles estão invertidos: *Combo supreme gg + Guaraná 1,5L* e *Combo Master P*.
- [ ] Resolver os itens com nota `review` em `menu.json` (duplicados, bebida diferente entre nome e
      descrição, "R$ 29,99" nas descrições). "Frango no Balde G + 2 Molhos da Casa Grátis" está oculto.
- [ ] Decidir se corrige a grafia dos nomes ("crean chesse", "en dobro"...).
- [ ] Definir domínio e configurar `PUBLIC_SITE_URL` (ativa URLs canônicas, sitemap e a linha
      `Sitemap:` do robots.txt).
- [ ] (Opcional) Analytics: os cliques em "Pedir", WhatsApp e "Como chegar" já são enviados para
      `window.dataLayer` quando houver uma ferramenta configurada (ex.: GA4 via GTM, com aviso de cookies/LGPD).

## Hospedagem

Qualquer hospedagem estática: Vercel, Netlify ou Cloudflare Pages. Comando de build
`npm run build`, pasta de saída `dist`, Node 22.12 ou superior (`.nvmrc`).

- Cabeçalhos de segurança e cache: `public/_headers` (Netlify e Cloudflare Pages) e `vercel.json` (Vercel).
- CSP: gerada pelo Astro em `<meta>` com hashes dos scripts (`security.csp` em `astro.config.mjs`).
  Ao incluir um novo domínio de imagens ou iframe, adicione-o lá. A CSP não funciona em `npm run dev`;
  teste com `npm run build` e `npm run preview`.

### Dependências

O projeto usa Astro 7.3.8, a última versão que roda no Node 22.17. As versões 7.4.7+ corrigem dois
alertas moderados do `npm audit` (tags com nome dinâmico e o adaptador `@astrojs/node`, que este
projeto não usa), mas exigem Node 22.23.4 ou superior. Com Node atualizado, rode `npm i astro@latest`.
