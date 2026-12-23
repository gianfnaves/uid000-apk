# APK com anúncio fora do Google Play — UID-000 Tap to Married
23/12/2026 — preparado sem gastar nada e sem publicar nada.

## Decisão de rota: Capacitor, não TWA/Bubblewrap
- **TWA/Bubblewrap** abre o site dentro do Chrome em tela cheia. Não tem
  SDK nativo de anúncio: AdMob não entra. Anúncio web (AdSense) dentro de
  TWA viola a política do AdSense para apps e paga mal. TWA serve para o
  Google Play idêntico, não para APK com anúncio.
- **Capacitor** empacota o mesmo jogo web (mesmo `game.html` + assets) numa
  WebView nativa com plugins. O plugin gratuito
  `@capacitor-community/admob` (MIT) traz o SDK oficial do Google Mobile
  Ads + consentimento UMP: recompensado, intersticial e banner.
  Instalado e conferido nesta pasta: Capacitor 9.2.1, plugin AdMob 9.1.2.
- Formato idêntico: mesma tela, mesma mecânica, mesmos assets (35 MB).
  Correção no jogo = copiar `game.html`/assets para `www/`, sincronizar e
  gerar novo APK. Não é automático como o TWA: cada versão do APK é um
  arquivo novo para subir nas lojas grátis.

## O que já está pronto nesta pasta
- Projeto Capacitor criado (`capacitor.config.json`, appId proposto
  `app.copiemeuprompt.uid000`, nome "UID-000 Tap to Married").
- Plataforma Android gerada (`android/`), manifesto com
  `APPLICATION_ID` do AdMob apontando para `@string/admob_app_id`.
- `www/ads-bridge.js`: ponte de anúncio **só recompensado opcional**,
  com consentimento UMP antes de inicializar e IDs **de teste** oficiais
  do Google. Sem banner, sem intersticial forçado, sem anúncio na abertura.
- IDs de teste no lugar dos reais: app `ca-app-pub-3940256099942544~3347511713`,
  recompensado `ca-app-pub-3940256099942544/5224354917`. Trocar só depois
  da conta AdMob do Giancarlo aprovada. Nunca clicar em anúncio real
  próprio: o Google suspende a conta por clique inválido.

## Regra de recompensa (sem Pay to Win)
- Botão explícito no jogo, por exemplo na loja/TAP: "▶ Assistir e ganhar
  +1 Boost" ou "+1 envelope dourado". O jogador escolhe; nada aparece
  sozinho no meio da partida.
- Recompensa é o mesmo item farmável grátis (100 Heart TAP = 1 Boost;
  envelope cai jogando). Anúncio acelera, nunca destrava carta final,
  grade, casamento ou poder exclusivo.
- Teto interno sugerido: 5 recompensados/dia por jogador, com contagem
  no servidor quando a identidade APK existir, para não quebrar a
  economia nem virar fazenda de anúncio (risco de tráfego inválido).
- Intersticial: **não usar no lançamento**. Se um dia usar, só em pausa
  natural (voltar ao menu depois de duelo), no máximo 1 a cada 5 minutos,
  sempre fechável. Recomendação: ficar só no recompensado, que o jogador
  pede e que não irrita.

## Conta AdMob (grátis) — o que o Giancarlo precisa decidir/fazer
- Cadastro grátis em admob.google.com com a conta Google que ele vai
  manter (sugestão: a mesma do canal). Sem taxa, sem cartão para entrar.
- Perfil de pagamento: nome legal, país Brasil, endereço e dados
  bancários para receber. Pagamento só a partir de US$100 acumulados,
  mensal. Sem público, receita é zero: anúncio não cria jogador.
- Criar o app no AdMob (Android, "não listado" enquanto não houver loja)
  e 1 bloco de anúncio **Recompensado**. Guardar App ID e bloco ID.
- Publicar `app-ads.txt` na raiz do site do desenvolvedor declarado
  (modelo em `app-ads.txt.modelo` nesta pasta, com o ID de editor dele).
  Sem isso o Google limita a veiculação e a receita fica em risco.
  Hoje não temos domínio próprio: o arquivo precisa morar na raiz do
  domínio declarado nas lojas (itch.io/Uptodown/Galaxy declaram o site do
  desenvolvedor). Resolver junto da primeira loja grátis.
- Verificação do app pelo AdMob: até aprovar, veiculação limitada
  (poucos anúncios). App fora do Google Play passa por verificação mais
  lenta; declarar as lojas onde o APK está publicado ajuda.
- Risco declarado: catálogo com personagens/atores de terceiros pode
  gerar recusa de veiculação ou reclamação de marca, igual ao risco já
  declarado para o Google Play. Anúncio não aumenta nem diminui esse
  risco de imagem; conta AdMob pode ser limitada se houver reclamação.

## Consentimento LGPD/GDPR
- Europa/Reino Unido/Suíça: mensagem de consentimento UMP criada no
  AdMob (Privacidade e mensagens → Regulamentos europeus) e mostrada
  pelo app antes de pedir anúncio; a ponte já faz esse fluxo e não pede
  anúncio sem `canRequestAds`. Botão de privacidade no jogo para rever
  a escolha.
- Brasil/LGPD: política de privacidade bilíngue (já preparada na pasta
  google-play-23dez) declarando SDK de anúncio, identificador de
  publicidade, finalidade e canal de contato; link dentro do jogo e na
  ficha das lojas. Anúncio personalizado só com base legal/consentimento;
  sem consentimento, anúncio limitado/não personalizado.
- Jogo não é dirigido a crianças: declarar público adulto/geral nas
  lojas e no AdMob, sem programa Famílias.

## Identidade do jogador no APK (ponto que precisa de aprovação)
Hoje o jogo fora do Telegram mostra o portão "OPEN IN TELEGRAM" e o
salvamento no servidor exige a identidade do Telegram. No APK idêntico
esse portão não pode existir. Opções, em ordem de recomendação:
1. **Identidade de aparelho + conta opcional**: jogador entra como
   visitante com ID guardado no aparelho, progresso salvo no servidor
   com esse ID; depois pode vincular ao Telegram para unificar. Exige
   ajuste no servidor (aceitar visitante) e no jogo (detectar plataforma).
2. **Só local**: progresso no aparelho, sem servidor. Simples, mas perde
   multiplayer, leilão e troca de aparelho apaga tudo. Não recomendado.
3. **Login Google**: mais atrito e mais revisão de privacidade.
Sem a opção 1 aprovada e provada, o APK abre no portão e não joga.
Esse ajuste mexe no código do jogo e no servidor: só com o sim do
Giancarlo, com backup e prova nos dois formatos.

## Distribuição grátis do APK (sem Google Play)
- **itch.io**: sobe APK + versão web, sem taxa, sem exclusividade.
  Monetização da página é venda/doação; o anúncio dentro do APK continua
  valendo. Melhor primeira porta.
- **GitHub Releases**: APK assinado para download direto, grátis,
  atualização manual. Bom como espelho oficial e link do canal.
- **Uptodown**: console grátis, sem divisão de receita, forte na América
  Latina; revisão própria e ficha com site do desenvolvedor (app-ads.txt).
- **Samsung Galaxy Store**: sem taxa, divisão 80/20 nas vendas, pede
  vendedor comercial com identidade e banco. Anúncio AdMob permitido.
- **Huawei AppGallery**: grátis, mas aparelho Huawei sem serviços Google
  pode não veicular AdMob; deixar para depois.
- Atualização: cada correção gera APK novo com versão maior e sobe em
  todas as portas. Chave de assinatura guardada com backup: perder a
  chave = não conseguir atualizar o app instalado.

## Build
- Ferramentas: Java e SDK Android não estavam na máquina; instalei
  grátis nesta sessão em `~/workspace/.toolchains/` (Temurin JDK 21,
  plataforma Android 37, build-tools 37, Gradle 9.8.2) e o
  `cap sync android` passou, reconhecendo o plugin AdMob 9.1.2 com o
  jogo idêntico copiado para `www/` (36 MB, produção intacta).
- **APK ainda não gerado**: o processo do Gradle não sobe nesta máquina
  ("Could not dispatch a message to the daemon", memória apertada com
  outros agentes rodando). Não fingir prova: falta compilar e testar em
  aparelho. Rota gratuita preparada em `.github/workflows/build-apk.yml`
  (GitHub Actions gera o APK de teste sem gastar nada) ou repetir o
  build local com a máquina livre.
- APK de verdade para publicar exige chave de lançamento própria,
  gerada uma vez, com senha guardada pelo Giancarlo no cofre e backup.
  Nunca publicar APK de depuração.
- Tamanho estimado: jogo 0,5 MB + assets 35 MB + SDK de anúncio =
  APK na casa de 40 MB. Aceitável nas lojas grátis.

## Ordem executável
1. Giancarlo aprova: rota Capacitor + só recompensado opcional +
   identidade visitante vinculada depois + criar conta AdMob grátis.
2. Criar conta AdMob, perfil de pagamento, app e bloco recompensado;
   publicar app-ads.txt; criar mensagem de consentimento europeia.
3. Ajuste de plataforma no jogo/servidor com backup e prova; botão de
   recompensa na loja/TAP com teto diário; IDs reais no lugar dos de teste.
4. Gerar APK de lançamento assinado, testar em aparelho real com anúncio
   de teste, depois com anúncio real sem clicar.
5. Publicar itch.io + GitHub Releases; depois Uptodown e Galaxy Store.
6. Medir: instalações, jogadores/dia, recompensados assistidos,
   receita por mil impressões. Sem jogador, anúncio rende zero e a
   alavanca continua sendo conversão do canal, não formato novo.

## Decisão única do Giancarlo
Aprovar a rota APK Capacitor com anúncio só recompensado opcional e a
criação da conta AdMob grátis (com perfil de pagamento em nome dele),
ou segurar. Sem o sim: nada é gasto, nenhuma conta é criada e nenhum
APK é publicado.
