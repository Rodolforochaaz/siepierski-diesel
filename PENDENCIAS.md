# Pendências de Confirmação por Página — Siepierski Derivados de Petróleo®

Em cumprimento estrito à regra de **zero dados inventados**, apenas informações auditadas nos dados oficiais, no registro público do CNPJ `01.273.673/0001-88` e no acervo real da pasta `/IMG` foram publicadas. Abaixo está o levantamento organizado página por página do que depende de validação final do cliente.

---

## 1. Global / Componentes Compartilhados (`/js/config.js` e `/js/layout.js`)

- [ ] **Número de WhatsApp Comercial (Beacons):** A página `https://beacons.ai/siepierskierocha` está protegida por desafio antibot Cloudflare. Provisoriamente, `whatsapp` em `/js/config.js` utiliza `557332925022`. Substituir pelo celular comercial oficial assim que confirmado (a alteração em `/js/config.js` atualiza automaticamente todas as 11 páginas e o assistente de IA).
- [ ] **Arquivo Vetorial Mestre da Marca (`.AI` / `.SVG`):** O símbolo original sem gorro de Natal (duas meias-luas em `#1E569C`, faixa central em `"S"` e gota interna em `#F8CA1B`) foi redesenhado fielmente em `/assets/logo/symbol.svg` a partir das peças limpas de `/IMG`. Substituir apenas caso o cliente disponibilize o arquivo vetorial de gráfica.

---

## 2. Página `/empresa/` (A Empresa)

- [ ] **Missão, Visão e Valores Oficiais:** Não constam formalizados em documento/quadro nas imagens de `/IMG` (apenas a citação narrativa do documentário de 25/30 anos sobre transportar e revender combustível para Teixeira de Freitas e região). Por isso, não foi criado quadro fictício de "Missão, Visão e Valores". Incluir somente se a diretoria enviar o texto institucional homologado.
- [ ] **Número Oficial do Registro/Autorização ANP:** A empresa é confirmada como TRR autorizado pela ANP; caso deseje exibir o número do ato/registro ANP na tabela societária, solicitar o número exato ao departamento regulatório.
- [ ] **Capacidade Total de Tancagem (em m³ ou litros) e Quantidade Total da Frota:** Nos vídeos aparecem seis tanques verticais (com leitura parcial de placas de 30 m³ nos tanques frontais de S-10) e conjuntos rodotrem Scania Highline de 26,19 m, porém o número total de veículos e a volumetria global da base não foram divulgados oficialmente e ficaram fora do texto.

---

## 3. Páginas `/produtos/`, `/produtos/diesel-s10/` e `/produtos/diesel-s500/`

- [ ] **Boletim de Conformidade / Laudo Técnico:** Confirmar se a empresa fornece certificado de análise/qualidade junto a cada nota fiscal de entrega para menção explícita nas fichas do S10 e do S500.
- [ ] **Outros Itens (Arla 32 ou Lubrificantes):** Não constam como oferta comercial nas fontes analisadas (o único rótulo `ARLA 32` visível em `/IMG` é o tanque do próprio cavalo-mecânico Scania da frota). Mantido portfólio estritamente restrito a Diesel S10 e Diesel S500.

---

## 4. Página `/como-funciona/` (Como Funciona)

- [ ] **Relação Nominal de Municípios Atendidos no Extremo Sul da Bahia:** O site e o mapa técnico confirmam apenas **Teixeira de Freitas — BA** (sede e base no Km 888 da BR-101) e a cobertura regional **Extremo Sul da Bahia**. Solicitar a lista oficial de cidades atendidas em rota regular para listagem nominal.
- [ ] **Volume Mínimo Numérico por Entrega (em litros):** Não publicado nas fontes; atualmente tratado sob consulta conforme município/rota na cotação do dia.
- [ ] **Prazo Padrão de Entrega (ex.: 24h / 48h) e Modalidades de Pagamento Aceitas (Boleto faturado, PIX, transferência, prazos cadastrais):** Não publicados nas fontes; apresentados pela mesa comercial na cotação do dia.
- [ ] **Regra para Pessoa Física / Produtor Rural com Inscrição Estadual:** Confirmar política fiscal vigente para venda a produtor rural PF.

---

## 5. Página `/segmentos/` (Segmentos Atendidos)

- [ ] **Depoimentos Reais ou Clientes-Referência Autorizados:** Não há depoimentos de clientes nas fontes coletadas; nenhum depoimento foi inventado. Caso o cliente colha autorizações formais de fazendas, transportadoras ou indústrias atendidas, poderão ser adicionados.
- [ ] **Comodato ou Orientação de Tanque Estacionário:** Confirmar se a Siepierski trabalha apenas com abastecimento em tanque próprio do cliente ou se oferece projetos/comodato de reservatórios.

---

## 6. Página `/contato/` (Contato e Cotação)

- [ ] **Confirmação do Telefone Fixo `(73) 3292-5022`:** Validar se permanece como linha principal do comercial ou se há número adicional.
- [ ] **E-mail Comercial de Vendas:** Atualmente exibe `contabilidade@siepierski.com.br` (registro público do CNPJ). Confirmar se existe caixa dedicada ao setor de vendas/cotações.
- [ ] **Horário Exato de Expediente:** Confirmar dias e horários exatos de abertura e fechamento do atendimento comercial e da expedição na base (ex.: segunda a sexta, das Xh às Yh).
- [ ] **Coordenada GPS Exata do Portão da Base (Lotes 100 a 102, Via D-6, BR-101 Km 888):** Confirmar pino exato no Google Maps para link de rota direta de motoristas e visitantes.

---

## 7. Assistente de IA em Produção (`/api/chat.js` na Vercel)

Configurar em *Vercel → Project Settings → Environment Variables* do projeto `siepierski-diesel`:

- `AI_PROVIDER`: `openai` *(ou `gemini`, `anthropic`, `groq`, `openrouter`)*
- `AI_API_KEY`: chave secreta da API escolhida
- `AI_MODEL`: opcional *(ex.: `gpt-4o-mini`, `gemini-2.5-flash`, `claude-3-5-haiku-latest`)*
