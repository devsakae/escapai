# Escapaí — levantamento para vender escape room na TV no Brasil

Data: 31/12/2026. Preços-alvo definidos pelo Rodrigo: R$ 49,90 (simples) a R$ 109,90 (complexo/longo), por equipe.

## 1. O modelo de referência (Couch Clues)

O que a couchclues.com vende, em essência:

- Um **link único** após a compra; sem baixar aplicativo.
- **Vídeos da história na TV** (YouTube/Vimeo ou Smart TV), enquanto **cada jogador recebe mensagens e pistas diferentes no próprio celular**.
- Todos precisam enviar a solução para avançar: a cooperação é forçada pelo desenho do jogo, não só sugerida.
- Sessões de cerca de 90 minutos, 2–5 jogadores, posicionamento de "noite em família/casal", garantia de reembolso e preço ancorado em "menos que uma pizza".
- Na página brasileira observada em 31/12/2026, um jogo aparecia por R$ 64,90 (de R$ 79,00). Ou seja: a faixa R$ 49,90–R$ 109,90 do Rodrigo é competitiva, com o premium acima do concorrente — precisa justificar com duração, produção e papéis secretos.

**Não copiar** nome, textos, vídeos, enigmas ou identidade visual. A ideia geral (TV + celulares com pistas assimétricas) é o formato; a execução, histórias e enigmas precisam ser originais.

## 2. Os 3 temas de lançamento

### 2.1 O Tesouro do Trem da Serra — R$ 49,90
- **Público:** famílias, crianças a partir de 9 anos com adultos; primeiro jogo da marca.
- **Formato:** 2–6 jogadores, ±60 min, dificuldade leve, 10–12 enigmas.
- **História:** nevasca para um trem na Serra Gaúcha; o vagão-cofre guarda uma herança e a chave foi trocada. Final acolhedor, sem violência.
- **Mecânicas:** ordem de estações, mapa dividido entre celulares, bilhetes com metades de informação, código sonoro, foto de objeto que só um jogador vê.
- **Por que primeiro:** tema brasileiro, familiar, reaproveita a experiência real do Rodrigo em Gramado, menor custo de produção e maior público.

### 2.2 A Última Sessão do Cinema Central — R$ 79,90
- **Público:** casais e grupos de amigos, a partir de 12 anos.
- **Formato:** 2–5 jogadores, ±90 min, dificuldade média, 16–20 enigmas.
- **História:** cinema de cidade do interior exibe à meia-noite cenas nunca filmadas; a equipe reconstrói o que aconteceu na última sessão de 1978.
- **Mecânicas:** cartazes com detalhes diferentes por jogador, trilha/sonoridade, linha do tempo contraditória, depoimentos que não batem, escolha moral no final.
- **Produção:** mais vídeo e atuação; pode ser filmado em locação única com elenco pequeno.

### 2.3 Sinal Perdido no Farol de Pedra Alta — R$ 109,90
- **Público:** grupos experientes, a partir de 14 anos.
- **Formato:** 3–6 jogadores, ±120 min, dificuldade alta, 24+ enigmas, finais alternativos.
- **História:** tempestade isola um farol; o rádio recebe mensagens "do futuro" e um jogador tem papel secreto com objetivo próprio.
- **Mecânicas:** papéis assimétricos, informações que mudam conforme decisões, enigmas em paralelo, um jogador como "operador de rádio" recebendo áudios exclusivos.
- **Justificativa do preço:** dobro da duração do jogo de entrada, ramificação e rejogabilidade parcial.

## 3. O que precisa existir (produto)

### 3.1 Experiência do jogador
1. Página de venda com trailer, duração, idade, nº de jogadores, dificuldade e FAQ.
2. Checkout Pix/cartão (boleto é opcional; atrasa o acesso e combina mal com "jogar hoje à noite").
3. Entrega automática do link único por e-mail e WhatsApp.
4. Sala de espera: anfitrião cria a sala, convidados entram por código/QR.
5. Tela da TV: vídeos, cronômetro opcional, estado da equipe. Sem login na TV — código de pareamento.
6. Celular de cada jogador: pistas privadas, inventário, envio de respostas, dicas progressivas.
7. Validação coletiva: o cadeado só abre com a resposta certa (e, nos enigmas-chave, confirmação de todos).
8. Fim de jogo: tempo, dicas usadas, foto/placar compartilhável, convite para o próximo jogo.
9. Recuperação: reconectar sem perder progresso; retomar depois; suporte humano no WhatsApp em horário de pico (noites e fins de semana).

### 3.2 Conteúdo (o verdadeiro custo)
Por jogo: roteiro, desenho de enigmas com testes de mesa, vídeos (roteiro, elenco, locação, filmagem, edição, legenda), trilha e efeitos licenciados, dublagem/narração, arte das pistas, revisão de acessibilidade (legenda, contraste, tamanho de fonte) e classificação indicativa.
- Estimativa enxuta do jogo 1 (equipe pequena, locação única, IA como apoio de arte com revisão humana): R$ 15 mil–R$ 60 mil.
- Jogo premium com ramificação: R$ 60 mil–R$ 180 mil.
- **Validação antes de produzir tudo:** vender a pré-venda/lista de espera e testar um protótipo de 20 minutos com 5 famílias reais (incluindo crianças de 9–12 anos).

### 3.3 Tecnologia (arquitetura proposta no Firebase)
- **Firebase Hosting:** site e app web (TV + celular), CDN e SSL.
- **Cloud Functions (Blaze):** criar sala, validar respostas no servidor (resposta nunca no código do navegador), webhook de pagamento, gerar link único.
- **Firestore:** salas, jogadores, progresso, compras, cupons. Regras de segurança por sala/jogador.
- **Firebase Auth:** anfitrião por e-mail/Google; convidados anônimos com código da sala.
- **Cloud Storage ou vídeo externo:** vídeos protegidos por URL assinada de curta duração; avaliar custo de banda. YouTube não listado é barato, mas vaza com facilidade e quebra a imersão com anúncios/recomendações — preferir player próprio ou Vimeo/Bunny Stream.
- **Tempo real:** Firestore listeners bastam para o MVP; WebSocket só se a latência incomodar.
- **Anti-pirataria proporcional:** link único com validade (ex.: 12 meses), 1 partida ativa por compra, limite de dispositivos, marca d'água discreta no vídeo com o código da compra. Não exagerar: fricção mata conversão e gera suporte.
- **Observabilidade:** Analytics, registro de onde os grupos travam (tempo por enigma, dicas pedidas) para balancear dificuldade.

Custos de infraestrutura no início são baixos: Hosting tem cota gratuita (10 GB de armazenamento e ~360 MB/dia de transferência) e o Blaze cobra só o excedente (transferência US$ 0,15/GB). Functions exigem Blaze. O custo que cresce é **vídeo/banda e aquisição de clientes**, não o servidor do jogo.

## 4. Pagamentos e margem

Taxas públicas consultadas em novembro/dezembro de 2026 (confirmar antes de contratar; mudam com frequência):

| Canal | Taxa | Líquido em R$ 49,90 | Líquido em R$ 109,90 |
|---|---|---:|---:|
| Pix via Mercado Pago | 0,99% | R$ 49,41 | R$ 108,81 |
| Cartão via Mercado Pago (receber na hora) | 4,98% | R$ 47,41 | R$ 104,43 |
| Kiwify | 8,99% + R$ 2,49 | R$ 42,92 | R$ 97,53 |
| Hotmart | 9,9% + R$ 2,49 | R$ 42,47 | R$ 96,53 |

Leitura estratégica:
- **Checkout próprio + Pix** preserva margem e experiência (link imediato). Exige construir webhook, antifraude básico, reembolso e nota.
- **Kiwify/Hotmart** entregam checkout, afiliados e área de membros prontos, mas a entrega do link do jogo continua sendo nossa via webhook; a taxa come 13–15% no ticket de entrada.
- Recomendação: começar com **checkout próprio (Mercado Pago ou Asaas/Stripe)** e testar afiliados depois, com cupom rastreável. Parcelamento no cartão ajuda no premium, mas os juros precisam estar claros.

Ponto de equilíbrio ilustrativo do jogo 1: se produzir custar R$ 30 mil e o líquido médio for ~R$ 47 (mix Pix/cartão, antes de impostos e marketing), são ~640 vendas para pagar a produção. Com CAC de R$ 20 por venda, sobem para ~1.100 vendas. **Marketing é a variável decisiva**, não a hospedagem.

## 5. Jurídico, fiscal e confiança (Brasil)

- **Empresa e impostos:** definir pessoa jurídica e regime com contador antes da primeira venda; emitir nota; precificar já considerando imposto sobre a receita. (MEI tem limites de faturamento e de atividades — verificar enquadramento; não presumir.)
- **Direito do consumidor:** compras online têm direito de arrependimento em 7 dias (CDC, art. 49). Para conteúdo digital acessado de imediato, a política precisa ser desenhada com cuidado jurídico: por exemplo, reembolso integral antes de iniciar a partida e garantia de satisfação com regras claras depois. O Rodrigo é advogado — revisar termos, privacidade e reembolso com esse olhar.
- **LGPD:** coletar o mínimo (e-mail/WhatsApp do comprador, apelidos dos jogadores), base legal, política de privacidade, retenção e exclusão. Crianças jogam com adultos; não criar conta para menores nem coletar dados deles.
- **Direitos autorais:** roteiro, enigmas, vídeos, trilha, fontes e imagens originais ou licenciados; contratos com elenco/equipe cedendo uso; cuidado com material gerado por IA (revisar termos e semelhança com obras existentes).
- **Marca e domínio:** pesquisar disponibilidade da marca (INPI) e registrar domínio .com.br antes de investir em mídia. "Escapaí" é nome de trabalho deste MVP, ainda não verificado.
- **Classificação indicativa e acessibilidade:** indicar idade por jogo, legendar vídeos, evitar só-cor como única pista (daltonismo), fonte legível no celular.

## 6. Aquisição de clientes

- **Conteúdo orgânico:** vídeos curtos da reação da família travando/destravando ("a pista estava no celular da minha filha de 9 anos"), bastidores de produção.
- **Parcerias:** escape rooms físicos (vender a versão de casa para quem já jogou), pousadas/hotéis na Serra Gaúcha, papelarias e lojas de jogos de tabuleiro.
- **Afiliados/criadores de família:** comissão por cupom, só depois de validar conversão da página.
- **Sazonalidade:** Dia dos Namorados (jogo 2), férias escolares (jogo 1), Halloween (jogo 3), Natal/Ano Novo em família.
- **Métricas que importam:** conversão da página, CAC por canal, % que conclui o jogo, dicas por enigma, reembolso, recompra do segundo jogo.

## 7. Roteiro de execução

1. **Semana 1–2:** validar nome/domínio/marca; página com lista de espera (este MVP); protótipo jogável de 20 min do Trem da Serra; testar com 5 grupos.
2. **Semana 3–6:** produzir o jogo 1 completo (vídeo enxuto); motor do jogo (sala, pistas, validação no servidor); checkout Pix/cartão com webhook e entrega do link.
3. **Semana 7–8:** beta pago com desconto para 30–50 grupos; medir conclusão e travamentos; ajustar dificuldade e dicas.
4. **Lançamento:** abrir vendas, parcerias locais, conteúdo orgânico; só então produzir o jogo 2 com a receita e os aprendizados.

## 8. Riscos principais

- Produzir vídeo caro antes de validar demanda → mitigar com protótipo e pré-venda.
- Enigmas difíceis demais para família (ou fáceis demais para adultos) → playtest com o público real e dicas progressivas.
- Pirataria do link → validade, 1 partida ativa e marca d'água, sem fricção excessiva.
- Suporte no sábado à noite → FAQ dentro do jogo, reconexão automática e WhatsApp em horário nobre.
- Dependência de mídia paga cara → parcerias e conteúdo desde o dia 1.

## Fontes consultadas em 31/12/2026
- couchclues.com (página do jogo A Toxic Case, versão brasileira): formato, duração, jogadores e preço observado.
- Comparativos de taxas Hotmart/Kiwify/Mercado Pago/Stripe/Asaas com valores conferidos em novembro de 2026 nas páginas oficiais.
- Preços e cotas do Firebase Hosting/Blaze (cota gratuita e excedentes) em páginas de preços de dezembro de 2026.
