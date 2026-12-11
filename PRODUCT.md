# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A principal visitante é a namorada do autor. Ela recebe o link da surpresa pelo Discord, geralmente abre no celular e acompanha a espera pelo reencontro em Belém. O portfólio apresenta o projeto como trabalho pessoal.

## Product Purpose

Até o nosso abraço é uma surpresa para um casal que namora à distância. A visita começa com a abertura de um envelope e revela um espaço para acompanhar a contagem, consultar o trajeto e ler uma carta pessoal.

## Positioning

O convite transforma a abertura do envelope na revelação do site. A experiência usa a viagem real, uma carta escrita para a destinatária e fotos do casal.

## Operating Context

- O link compartilhado leva a `/surpresa`. O envelope fechado aparece na prévia do Discord e o site é revelado na mesma aba ao abrir a carta.
- O trajeto começa de ônibus em Candiota até Pelotas, segue de avião até Guarulhos e termina em Belém.

## Capabilities and Constraints

- A contagem regressiva usa a chegada programada em Belém. Os horários são exibidos no fuso `America/Belem`.
- O mapa permite destacar os trechos previstos. O acompanhamento ao vivo abre a página do voo no FlightAware.
- A cartinha tem quatro folhas e três fotos, com navegação por gesto de deslizar no celular e por botões ou teclado.
- O texto da carta, as fotos e os dados do itinerário fazem parte da história do casal e devem ser preservados em refinamentos.

## Brand Commitments

O nome do projeto é **Até o nosso abraço**. A linguagem é afetiva e informal, em português brasileiro. A identidade incorpora o casal ilustrado como bruxinhos, os lugares do reencontro e a cartinha física como símbolo da surpresa.

## Evidence on Hand

- [Itinerário](app/itinerary.ts), [carta](app/letter-scene.tsx) e fotos em `public/imagem1.jpg`, `public/imagem2.jpg` e `public/imagem3.jpg`.
- [Ilustrações do projeto](app/art/) e [capturas reais](docs/screenshots/) usadas no [README](README.md).

## Product Principles

- Preservar o efeito de surpresa desde a prévia do link até a abertura do envelope.
- Tratar o celular como a experiência principal da destinatária.
- Manter os detalhes pessoais e os dados da viagem fiéis ao casal.

## Accessibility & Inclusion

A experiência oferece navegação por teclado e respeita a preferência por movimento reduzido nas interações da carta e da surpresa.
