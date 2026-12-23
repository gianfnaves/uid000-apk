/* Ponte de anuncios do APK UID-000 - SO recompensado opcional.
   Regras do Giancarlo: sem banner sobre o jogo, sem intersticial forcado,
   recompensa sempre farmavel gratis (Boost/envelope), nada de Pay to Win.
   IDs abaixo sao os IDs DE TESTE oficiais do Google. Trocar pelos IDs reais
   da conta AdMob do Giancarlo somente apos aprovacao e conta verificada.
   Nunca clicar em anuncio real proprio: risco de suspensao da conta. */
(function () {
  'use strict';
  var TEST_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917'; // rewarded teste Android
  var REAL_REWARDED_ID = ''; // preencher apos conta AdMob aprovada
  var AD_ID = REAL_REWARDED_ID || TEST_REWARDED_ID;
  var ready = false, busy = false;

  function plugin() {
    return (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob) || null;
  }
  function isNative() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  async function initAds() {
    var AdMob = plugin();
    if (!isNative() || !AdMob || ready) return ready;
    try {
      var consent = await AdMob.requestConsentInfo();
      if (consent && consent.isConsentFormAvailable && consent.status === 'REQUIRED') {
        consent = await AdMob.showConsentForm();
      }
      if (consent && consent.canRequestAds === false) return false; // sem consentimento: sem anuncio
      await AdMob.initialize();
      ready = true;
    } catch (e) { ready = false; }
    return ready;
  }

  /* Mostra 1 recompensado por toque explicito do jogador.
     Resolve true somente se a recompensa foi ganha (evento Rewarded). */
  async function showRewarded() {
    var AdMob = plugin();
    if (busy || !isNative() || !AdMob) return false;
    if (!(await initAds())) return false;
    busy = true;
    try {
      await AdMob.prepareRewardVideoAd({ adId: AD_ID, isTesting: !REAL_REWARDED_ID });
      var reward = await AdMob.showRewardVideoAd();
      busy = false;
      return !!reward;
    } catch (e) { busy = false; return false; }
  }

  window.UID000Ads = { init: initAds, showRewarded: showRewarded, isNative: isNative };
})();
