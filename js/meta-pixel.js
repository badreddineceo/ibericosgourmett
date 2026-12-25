// Meta Pixel - Ibéricos Gourmet (dataset 1192213566833526)
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1192213566833526');
fbq('track', 'PageView');

(function () {
  var PACKS = {
    'pack-5': { value: 30, num_items: 5 },
    'pack-10': { value: 58, num_items: 10 }
  };
  function trackPack(eventName, packId) {
    var pack = PACKS[packId] || PACKS['pack-10'];
    fbq('track', eventName, {
      value: pack.value,
      currency: 'EUR',
      content_ids: [packId || 'pack-10'],
      content_type: 'product',
      num_items: pack.num_items
    });
  }
  if (location.pathname === '/' || location.pathname === '/index.html') {
    fbq('track', 'ViewContent', {
      value: 58,
      currency: 'EUR',
      content_ids: ['pack-5', 'pack-10'],
      content_type: 'product',
      content_name: 'Sobres de jamón ibérico de cebo de campo 75% de Guijuelo, 100 g'
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-pack]').forEach(function (btn) {
      btn.addEventListener('click', function () { trackPack('AddToCart', btn.dataset.pack); });
    });
    [['pack-card-5', 'pack-5'], ['pack-card-10', 'pack-10']].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.addEventListener('click', function () { trackPack('AddToCart', pair[1]); });
    });
    var form = document.getElementById('order-form');
    if (form) {
      var started = false;
      form.addEventListener('focusin', function () {
        if (started) return;
        started = true;
        var selected = document.querySelector('.pack-card.selected');
        trackPack('InitiateCheckout', selected && selected.id === 'pack-card-5' ? 'pack-5' : 'pack-10');
      });
    }
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (link) {
      link.addEventListener('click', function () {
        fbq('track', 'Lead', { content_name: 'Clic en WhatsApp' });
      });
    });
  });
})();
