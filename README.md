# Até o nosso abraço

Uma experiência web sobre a espera pelo reencontro de um casal que namora à distância, de Candiota, no Rio Grande do Sul, até Belém, no Pará.

[A experiência](#a-experiência) · [Direção de arte](#direção-de-arte) · [Implementação](#implementação) · [Como rodar](#como-rodar)

![Página inicial com a contagem regressiva e o casal de bruxinhos abraçado no aeroporto à noite](docs/screenshots/inicio.webp)

## O projeto

O site nasceu para acompanhar uma visita e criar uma surpresa para quem está a caminho. A contagem regressiva marca a espera até o horário previsto de chegada em Belém. A viagem ganha forma no mapa, e o envelope guarda uma carta manuscrita e três fotos em um leque de papel.

## A experiência

### A viagem

O percurso começa de ônibus entre **Candiota e Pelotas** e continua em dois voos, com conexão em **Guarulhos** antes da chegada a **Belém**. Cada trecho pode ser destacado no mapa. O cartão de embarque reúne horários, aeroportos e duração do percurso aéreo.

O botão **Ver voo ao vivo** abre a página do trecho no FlightAware. O destino do link muda no horário programado de chegada do primeiro voo.

![Mapa ilustrado com os trechos Candiota, Pelotas, Guarulhos e Belém ao lado do cartão de embarque](docs/screenshots/viagem.webp)

### A cartinha

O lacre reage à aproximação do mouse. Ao abrir o envelope, a folha sai pela dobra em V e se desdobra em um diálogo com quatro páginas e três polaroides. No celular, um deslize horizontal vira as folhas. No desktop, a troca também pode ser feita pelos botões ou pelas setas do teclado.

![Envelope com lacre de cera, tinteiro, livros e uma xícara de café sobre a mesa, com a orla de Belém à janela](docs/screenshots/cartinha.webp)

### A surpresa

A rota [`/surpresa`](app/surpresa/page.tsx) começa com um único envelope à espera de ser aberto. Ao tocar no lacre, o papel sai do bolso e se expande até revelar a página inicial na mesma aba.

![Quadro da animação em que a página inicial começa a se expandir a partir do papel da surpresa](docs/screenshots/revelacao.webp)

### No celular

O reencontro ganha um enquadramento próprio em retrato. Na surpresa, a paisagem tem uma versão vertical que mantém a lua, a orla e a mesa à vista.

<p align="center">
  <img src="docs/screenshots/inicio-mobile.webp" width="265" alt="Página inicial no celular, com a contagem acima do casal ilustrado">
  <img src="docs/screenshots/surpresa-mobile.webp" width="265" alt="Tela de surpresa no celular, com o envelope à janela e Belém iluminada ao fundo">
</p>

*Capturas da versão local de produção, feitas no Chrome DevTools MCP. A imagem da revelação registra um quadro da própria animação.*

## Direção de arte

O aeroporto usa a luz azul da madrugada e reflexos dourados para enquadrar o reencontro. Na carta, a janela para Belém aproxima a viagem da cena íntima da mesa. O coração pixelado remete aos jogos, e os livros, a pena e o café fazem parte da composição.

![Ilustração do fundo da carta com janela aberta para Belém, livros, coração pixelado e lanterna](app/art/janela-de-belem-mesa.webp)

| Elemento | Escolha visual |
| --- | --- |
| Tipografia | **Playfair Display** nos títulos, **DM Sans** nos dados e controles, **Kalam** nas folhas manuscritas. |
| Papel e cera | Textura de papel artesanal, dobras em camadas e lacre em relevo sob uma luz quente. |
| Objetos da mesa | Tinteiro de vidro com pena, livros de capa dourada e café com um coração na espuma. |

<p align="center">
  <img src="app/art/tinteiro-da-mesa.webp" width="108" alt="Tinteiro de vidro bordô com pena e fita">
  <img src="app/art/cafe-e-livros.webp" width="258" alt="Xícara de café com um coração na espuma ao lado de dois livros">
</p>

## Implementação

**Next.js 16** com App Router, **React 19**, **TypeScript**, **Tailwind CSS 4** e CSS do projeto.

- A contagem é calculada no navegador a partir da chegada programada em Val de Cans. Datas e horários exibidos usam o fuso `America/Belem`.
- O mapa é um SVG interativo projetado a partir de contornos do **Natural Earth**. A escolha visual de um trecho e o horário que determina o link do FlightAware são controles independentes.
- O envelope usa CSS para as dobras e a **Web Animations API** para a trajetória da folha e a abertura da surpresa. A carta usa o elemento nativo `<dialog>`, com fechamento por `Esc`, retorno de foco e suporte à preferência por movimento reduzido.

| Arquivo | Responsabilidade |
| --- | --- |
| [`app/home.tsx`](app/home.tsx) | Página principal, composição da viagem e seção da carta. |
| [`app/itinerary.ts`](app/itinerary.ts) | Origem terrestre, aeroportos, voos e horários. |
| [`app/route-map.tsx`](app/route-map.tsx) e [`app/flight-aware-link.tsx`](app/flight-aware-link.tsx) | Seleção de trechos no mapa e link para o voo ao vivo. |
| [`app/letter-scene.tsx`](app/letter-scene.tsx) e [`app/letter-envelope.tsx`](app/letter-envelope.tsx) | Arte da mesa, texto, paginação, fotos e gestos. |
| [`app/surpresa/`](app/surpresa/) | Entrada pela cartinha e transição para o site. |
| [`app/art/`](app/art/) e [`app/fonts/`](app/fonts/) | Ilustrações, texturas, GIFs e fontes locais com suas licenças. |

## Como rodar

Na raiz do repositório, use **Node.js 24** e **pnpm 11** para instalar as dependências e iniciar o servidor.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

| Endereço local | O que abre |
| --- | --- |
| [`localhost:3000`](http://localhost:3000) | Página principal com contagem, viagem e carta. |
| [`localhost:3000/surpresa`](http://localhost:3000/surpresa) | Entrada com o envelope e a revelação do site. |

Gere o build para abrir a versão de produção.

```bash
pnpm build
pnpm start
```

Os horários e o voo de chegada são configurados em [`app/itinerary.ts`](app/itinerary.ts). As páginas de texto ficam em [`app/letter-scene.tsx`](app/letter-scene.tsx).

### Prévia do link no Discord

Envie o endereço público de `/surpresa` para compartilhar o convite com a imagem da cartinha fechada. Em hospedagem própria, defina `SITE_URL` com a origem pública da aplicação antes de `pnpm build`, incluindo `https://`. Na Vercel, o projeto também pode usar o domínio fornecido pelas variáveis do deploy.

## Créditos

Ilustrações de cena e acessórios criados para o projeto, incluindo artes geradas com ImageGen. Base cartográfica do [Natural Earth](https://www.naturalearthdata.com/) e consulta externa dos voos pelo [FlightAware](https://pt.flightaware.com/). As licenças das fontes acompanham os arquivos em [`app/fonts/`](app/fonts/).
