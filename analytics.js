// Google Analytics (GA4) for radiant-appearance.com.
// Events: call_click (phone number tapped), generate_lead (quote form sent), text_quote_click (quote opened as a text).
// Names, phone numbers and messages are never sent. Visit any page with ?notrack=1 to leave yourself out.
(function () {
  var ID = 'G-QBKZYF9CGR';
  window.raTrack = function () {};
  if (!/(^|\.)radiant-appearance\.com$/.test(location.hostname)) return;
  try { if (localStorage.getItem('ra_notrack') || /[?&]notrack=1/.test(location.search)) return; } catch (e) {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.raTrack = function (name, params) {
    try { window.gtag('event', name, Object.assign({ transport_type: 'beacon' }, params)); } catch (e) {}
  };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
    if (a) window.raTrack('call_click', { page: location.pathname });
  }, true);
})();
