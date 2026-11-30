# Verificação — Pulso v0.2 — 16/11/2026

## Compilação e testes

- TypeScript e compilação Vite concluídos sem erro após os ajustes finais.
- Oito testes automatizados passaram em Node 26.7.0: janelas inclusivas e agregação diária; observações indisponíveis; confiança fora do IOC; impacto do perfil sem alterar demanda/vendas; contribuição/equilíbrio/preço; margem nula ou negativa; entradas inválidas; matriz inteira de produtos/canais/regiões/janelas com índices finitos e limitados.
- CSV exportado no navegador e lido novamente: duas linhas de produto, 14 colunas, Global/Shopee/Eletrônicos/90 dias, início19/08 e fim16/11 corretos e rótulo de simulação presente.

## Navegador

- Comparador de três produtos exibiu métricas em 60 dias; tentativa de quarto produto mostrou limite.
- Comparação do mesmo SKU em três canais exibiu custos e sinais próprios. Simular Amazon carregou o canal correto.
- Cenário negativo exibiu contribuição −R$58,20/un. no exemplo Amazon e equilíbrio inviável.
- Preço zero exibiu erro e ocultou os resultados e o botão de registrar hipótese.
- Restauração de custos seguida de criação de hipótese abriu a lista de testes.
- Teste criado foi marcado como concluído e editado para 12 unidades: resultado hipotético R$360,16. Após recarregar, status, unidades e aprendizado permaneceram.
- Perfil de operação enxuta mostrou restrições esperadas de orçamento, ticket, categoria e logística. Perfil padrão restaurado após o teste.
- Detalhe exibiu componentes, confiança separada, concorrência, canais e origem/método/limites por indicador; Escape fechou o painel.
- Interface inspecionada em 1440×1000 e 390×844. No celular, simulador e resultado ficam em sequência vertical; menu e tabelas permitem rolagem horizontal.
- Console consultado sem erros registrados naquela sessão.
- Capturas desktop do comparador e simulador, além do simulador em celular, salvas nas entregas.

## Limites

Teste manual de fluxos principais, sem suíte automatizada de interface ou auditoria completa de acessibilidade. Não foram exercitadas todas as combinações, navegadores ou falhas de armazenamento. Os cálculos foram testados; a capacidade de prever vendas ou gerar lucro não foi avaliada. Sem backend ou chamadas autenticadas. Dados comerciais, preços e classificações são sintéticos.

O servidor usado na verificação foi encerrado. Execute `npm run dev` para abrir novamente.
