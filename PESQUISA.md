# Pesquisa e proposta — 16/11/2026

## Proposta do piloto

O piloto explora descoberta de produtos, inteligência competitiva, viabilidade econômica e IA explicativa para vendedores estabelecidos. A proposta inicial é uma assinatura B2B no Brasil, com comparações em janelas de 30, 60 e 90 dias.

O índice inclui demanda, margem, competitividade, crescimento e adequação operacional. Os pesos da v0.2 são experimentais, e a confiança é apresentada separadamente. A conexão com fornecedores e distribuidores é uma proposta futura. Preços de planos, cronogramas e projeções financeiras ainda precisam de validação.

A pesquisa documental abaixo foi realizada na primeira versão em 16/11/2026. Não houve nova validação de contratos ou APIs na atualização de interface. Nenhuma métrica do painel veio dessas fontes.

## Fatos verificados e limites

Pesquisa documental pública; não foram executadas chamadas autenticadas nem aprovadas aplicações. Documentação não é garantia de elegibilidade, cobertura, estabilidade ou licença de revenda.

| Fonte | O que a documentação sustenta | Limites e ação necessária |
|---|---|---|
| [Mercado Livre — Tendências](https://developers.mercadolivre.com.br/devcenter/tendencias) | `/trends/{SITE_ID}` com Bearer token; 50 termos, atualização semanal e filtro por categoria. Brasil usa MLB. | Sinal de busca, sem contagem de pedidos no exemplo. Não prometer vendas de concorrentes. Há redação ambígua sobre “receita” na descrição de um grupo; validar semântica com a plataforma. Conferir permissões, quotas e uso comercial antes de ingestão. |
| [Amazon SP-API](https://developer-docs.amazon/sp-api/lang-en_US/docs/what-is-the-selling-partner-api) e [onboarding](https://developer-docs.amazon.com/sp-api/docs/onboarding-overview) | APIs para dados de sellers/vendors e fluxo de autorização; registro de desenvolvedor/aplicação. | Dados de uma conta autorizada não constituem mercado inteiro. Identificar papéis e operações específicos por região; quotas e custos não foram verificados para cada endpoint. |
| [Google Trends API Alpha](https://developers.google.com/search/apis/trends/help/cant-access-docs?hl=en) | Documentação de suporte ainda condiciona acesso à aceitação no Alpha. | Não assumir API disponível a todos; solicitar acesso. Interesse relativo não é vendas. O anúncio de 2025 teve timeout nesta consulta; detalhes de histórico e quotas não foram confirmados. |
| [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter/quicktok/online/tiktok_creative_accelerator/pc/en) e [Top Ads](https://ads.tiktok.com/resources/help/article/how-to-use-the-top-ads-dashboard?lang=et-EE-0) | Ferramentas de descoberta de anúncios, produtos e tendências; filtros de região, setor e janela. | Atenção/engajamento de anúncios não são demanda orgânica nem vendas auditadas. A existência de uma API licenciável para automatizar esses painéis não foi confirmada. Começar com pesquisa manual permitida. |
| [Shopee Open Platform](https://open.shopee.com/) | Portal oficial identificado. | Consulta retornou HTTP 403. Documentação detalhada, elegibilidade no Brasil, autorização, quotas e acesso a métricas de concorrentes NÃO confirmados. Não incluir no compromisso de um MVP integrado antes dessa validação. |
| [Exploding Topics API](https://api.explodingtopics.com/docs/) | Referência pública de API REST para relatórios e tendências; alternativa de fornecedor. | Página dinâmica sem corpo textual na abertura; busca indexada descreve endpoints. Validar contrato, cobertura Brasil, custos e redistribuição; não inferir licença de revenda. |

Fonte adicional viável por desenho: CSV de vendas/custos fornecido pelo próprio cliente com autorização, começando sem dados pessoais de compradores. Isso pode sustentar vendas observadas e calibrar estimativas. Não resolve visibilidade de concorrentes.

## Concorrência — afirmações dos próprios fornecedores

- [Nubimetrics](https://www.nubimetrics.com/br/): descoberta de produtos, concorrência e análise do negócio no Mercado Livre. Concorre diretamente com a proposta brasileira; apenas agregar dados não é diferenciação suficiente.
- [Helium 10 Black Box](https://www.helium10.com/tools/product-research/black-box/): pesquisa de produtos e palavras-chave para vendedores Amazon. Referência de filtros e descoberta; não foram auditadas suas estimativas.
- [Exploding Topics](https://explodingtopics.com/methodology): descoberta e classificação de tendências, com crescimento e sazonalidade. Referência para antecedência de sinais; não equivale a inteligência de margem local.

Não foi feito levantamento exaustivo nem comparação de preços. Nenhum preço comercial foi adotado como fato.

## Recomendação de modelo de negócio — hipótese a validar

Cliente inicial: pequeno/médio lojista brasileiro com operação existente e decisão recorrente de compra de estoque. Escolher uma categoria com SKUs comparáveis; não iniciar com todos os países e plataformas.

Proposta: “Decida quais produtos investigar e testar, com sinais rastreáveis e economia local”. Diferencial pretendido: cruzamento de fontes, transparência entre observação e estimativa, custos brasileiros e evidências acessíveis. Isso é posicionamento proposto, não vantagem competitiva comprovada.

Receita: assinatura por workspace com limites de produtos, histórico e alertas; nível assistido para análises humanas. Evitar preço fixo antes de medir custo por conta, licenças e disposição a pagar. Pesquisa global entra como sinal complementar, não garantia de venda no Brasil.

Validar com um piloto concierge: recrutar lojistas de um nicho, registrar decisão anterior, entregar relatório com fontes permitidas e acompanhar se houve decisão útil e recompra. Medir uso recorrente, conversão para pago, custo por conta e erro de estimativa contra dados autorizados. Entrevistas validam dor; uso e pagamento validam melhor o negócio.

Papel da IA: gerar hipóteses e sínteses sobre métricas calculadas, citar origem e data, sinalizar lacunas, abster-se quando faltar evidência. Extração deve usar esquema validado; cálculo e score ficam em código determinístico. No front-end atual, a IA é apenas uma narrativa predefinida.

## Barreiras e condições para avançar

1. **Acesso e licença:** autorização OAuth, revisão de aplicações, quotas e direitos de armazenamento/exibição/derivação/redistribuição por fonte. Um endpoint acessível não comprova autorização comercial. Condição: mapa de permissões e teste de acesso por conector.
2. **Qualidade:** buscas não são pedidos; vendas próprias não são mercado. Variantes, kits, moedas e regiões prejudicam comparação. Condição: catálogo normalizado, escopo de cada medida e snapshots com origem e horário.
3. **Estimativas:** picos, promoções, ruptura de estoque e sazonalidade enviesam sinais. Condição: backtesting temporal sem vazamento, comparação com baseline e erros por categoria; nenhum score como promessa de lucro.
4. **Infraestrutura e custo:** ingestão, limites, retentativas, histórico, observabilidade e isolamento multiempresa. Condição: orçamento real de dados + IA + suporte por conta antes de definir preço.
5. **Scraping e contratos:** não há conclusão genérica de legalidade. Avaliar termos por domínio, direitos sobre conteúdo, restrições de automação e dados coletados. Não contornar login, bloqueios ou CAPTCHA. Priorizar APIs autorizadas, dados próprios e fornecedores licenciados.
6. **Proteção de dados — Brasil:** [LGPD, Lei 13.709/2018, texto atualizado na Câmara](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html), vigente, consultada em 16/11/2026. Se houver tratamento de dados pessoais, definir finalidade, hipótese legal, minimização, retenção, segurança e responsabilidades. Dados públicos não dispensam análise. Revisão contratual e jurídica específica antes de operação real.
7. **Comercial:** concorrentes estabelecidos, confiança, aquisição de clientes e retenção. Condição: provar valor numa decisão concreta de estoque e vontade de pagar, sem vender “IA prevê campeões”.
8. **Margem:** tarifas, tributos, logística, câmbio, devoluções e capital podem consumir o ganho. Condição: cenários e custos do cliente; receita e margem não são equivalentes.

## Ordem de implementação sugerida

Pesquisa de acesso → teste concierge → um conector autorizado + importação de custos → histórico e avaliação → alertas rastreáveis → expansão de fontes. Backend e credenciais devem ficar fora do navegador. Cobertura global só após validar países, moeda, classificação e contratos por região.
