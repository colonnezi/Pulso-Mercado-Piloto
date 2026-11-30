# Pulso — piloto v0.2

Dashboard de inteligência de mercado desenvolvido com React, TypeScript e Vite.

Todos os produtos, canais, índices, vendas, custos e análises são hipotéticos. Sem backend, scraping, APIs autenticadas ou IA conectada. Fontes externas citadas são referências documentais, não origem das métricas do piloto.

## Abrir pelo VS Code

Abra a pasta do projeto, depois Terminal → Novo Terminal:

```bash
npm run dev
```

Abra a URL indicada, normalmente http://127.0.0.1:5173. Ctrl+C encerra o servidor. As dependências já estão instaladas. Em uma cópia nova, execute `npm ci` antes. Para distribuição estática, use `npm run build` e depois `npm run preview`. Não abra index.html por file://.

Compilação e testes validados em Node 26.7.0. O comando `npm test` usa suporte nativo a TypeScript do Node; execute-o na versão validada. O front-end usa a mesma configuração Vite anterior. Google Fonts é opcional e faz requisição externa; sem rede, usa fontes do sistema.

## O que mudou

- Comparação de até três produtos, com métricas, perfil, cinco componentes do IOC e confiança separada.
- Comparação do mesmo SKU hipotético em Mercado Livre, Amazon e Shopee.
- Simulador editável por produto, canal e região: contribuição/unidade, margem, equilíbrio em unidades, resultado do lote, preço de equilíbrio e estoque + fixos.
- Janelas consistentes de 30, 60 e 90 dias, a partir da mesma série diária sintética, terminando em 16/11/2026.
- Perfil da operação: orçamento, ticket, categoria e logística. Exemplos enxuto e estruturado.
- Indicadores de concorrência: vendedores fictícios, concentração entre anúncios, reputação e dispersão de preços no detalhe.
- Evidências por indicador: base fictícia, natureza da métrica, data, janela, região, método e limitações.
- Testes de produto: hipótese, status, unidades, preço/custos realizados hipotéticos e aprendizado.
- Perfil, salvos e testes persistidos no navegador com localStorage. Sem sincronização. Filtros, seleção do comparador e rascunho do simulador duram só a sessão.
- Exportação CSV do radar, com janela, região, canal e rótulo de simulação.

## Escopos

Radar com “Todos” mostra o canal de maior IOC por produto dentro da região. O comparador com “Todos” usa Mercado Livre como base comum. A tabela de canais sempre mostra os três canais do SKU escolhido. Categoria, busca e compatibilidade filtram o radar, não a seleção própria do comparador. Simulador tem seu próprio canal, separado do filtro de marketplace. Testes mantêm sua região e janela originais, independentemente dos filtros atuais.

Global é um cenário sintético em BRL, sem conversão cambial ou cobertura real de países. Vendas estimadas representam um mercado fictício; observadas são pedidos de uma loja autorizada fictícia. Não somar nem derivar participação entre esses escopos. Indisponível não significa zero.

## Cálculos

- Demanda: média diária do índice fictício na janela.
- Crescimento: média dos 7 dias finais ÷ média dos 7 dias iniciais − 1. Não é comparação entre janelas consecutivas.
- Vendas: soma das quantidades diárias da janela; sem extrapolação proporcional de um total de 30 dias.
- Concorrência, preço e confiança: snapshots fictícios no corte de 16/11/2026, contextualizados na janela.
- IOC: 25% demanda + 25% margem normalizada + 20% competitividade + 15% crescimento normalizado + 15% adequação operacional.
- Margem normalizada: limitar(margem% × 2, 0, 100). Competitividade: 100 − concorrência. Crescimento normalizado: limitar(50 + crescimento%, 0, 100).
- Adequação: logística base −20 pontos por restrição de orçamento, ticket, categoria ou logística; limitada a 0–100. Orçamento dessa regra usa compra de 10 unidades + R$200 de fixos; o simulador usa o lote editado.
- Confiança: classificação fictícia da evidência, fora do IOC; não é probabilidade de lucro.
- Contribuição: preço × (1 − tarifas% − tributos%) − aquisição − frete − anúncios − devoluções.
- Equilíbrio em unidades: teto(fixos ÷ contribuição), somente com contribuição positiva.
- Resultado do lote: lote × contribuição − fixos. Não é EBITDA.
- Preço de equilíbrio do lote: (aquisição + frete + anúncios + devoluções + fixos/lote) ÷ (1 − tarifas% − tributos%).

Cenários editados não alteram os dados DEMO do ranking. O resultado do teste não recalibra o IOC. Estoque + fixos é desembolso parcial, sem todo o capital de giro. Faixa ±30% de estimativas no detalhe é apenas ilustrativa, não intervalo estatístico. Pesos, tarifas, tributos e limiares não foram validados em mercado.

## Arquivos

- `src/model.ts`: fixtures e cálculos determinísticos.
- `src/main.tsx`: telas e interações.
- `src/sources.ts`: referências documentais.
- `src/style.css`: identidade visual e responsividade.
- `tests/model.test.ts`: testes de regras e limites de cálculo.
- `ROTEIRO-DE-TESTE.md`: percurso com exemplos para explorar a plataforma.
- `PESQUISA.md`: pesquisa e contexto do negócio.
- `VALIDACAO.md`: evidências e limites de verificação.
