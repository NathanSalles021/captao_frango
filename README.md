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
  InstaDelivery, atualize aqui também.
- `reviews.json`: avaliações reais (a seção só aparece quando houver itens).

A leitura dos dados passa por `src/lib/data.ts`. Para uma futura API autorizada, troque só
esse arquivo.

Regras automáticas:
- Preço "de" só aparece quando é maior que o preço atual (casos inválidos geram aviso no build).
- Horário e o indicador "Aberto agora" só aparecem com `hours.confirmed: true`.
- Avisos **Pendente** aparecem apenas em `npm run dev`, nunca no site publicado.

## Pendências (dependem do restaurante)

- [ ] Confirmar horário (Instagram: 11:00–23:30 todos os dias; InstaDelivery: 12:50–22:50).
- [ ] Fotos oficiais em alta resolução (hoje usamos as do cardápio, até ~1300px).
- [ ] Logo em alta resolução (PNG grande ou SVG).
- [ ] Texto "Sobre" (campo `about`).
- [ ] Avaliações reais com fonte e autorização.
- [ ] Confirmar preços "de/por" de *Combo supreme gg + Guaraná 1,5L* e *Combo Master P*.
- [ ] Revisar descrições do InstaDelivery com inconsistências (ex.: "Frango no Balde G" descreve "Balde M, 600 g";
      "Porção 4" e "Porção 5" citam "R$ 29,99"; "2 stack burguês" cita oferta do "Dia de Hone").
- [ ] Decidir se corrige a grafia dos nomes ("crean chesse", "en dobro"...).
- [ ] Definir domínio e configurar `PUBLIC_SITE_URL` (ativa URLs canônicas).
- [ ] (Opcional) Analytics: os cliques em "Pedir", WhatsApp e "Como chegar" já são enviados para
      `window.dataLayer` quando houver uma ferramenta configurada (ex.: GA4 via GTM, com aviso de cookies/LGPD).

## Hospedagem

Qualquer hospedagem estática: Vercel, Netlify ou Cloudflare Pages. Comando de build
`npm run build`, pasta de saída `dist`, Node 22.12 ou superior.
