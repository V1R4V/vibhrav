// Visitor analytics shared by vibhrav.com and its apps. The same file ships in the portfolio,
// StudyFlow, Nura and Vyaya repos; keep the copies identical.
//
// Google Analytics 4: one property for every site; its Hostname dimension says which app was visited.
// Cloudflare Web Analytics: cookieless, one zone-wide site; filter by Host in the dashboard.
//
// Runs only on the live hostnames, so localhost and preview deploys never count. Page views carry the
// path only (no query string or hash), so sign-in codes and tokens in a URL never reach Google.
(function () {
  // Hostname -> whether its page paths may be reported. Vyaya's paths can name a merchant or category
  // (/item/:field/:key), which its DECISIONS.md (D15, D23) keeps away from Google, so it reports the
  // visit only, and skips Cloudflare, whose beacon always sends the path.
  var SITES = { 'vibhrav.com': true, 'studyflow.vibhrav.com': true, 'nura.vibhrav.com': true, 'vyaya.vibhrav.com': false };
  var paths = SITES[location.hostname];
  if (typeof paths !== 'boolean' || window.__siteAnalytics) return;
  window.__siteAnalytics = true;
  var GA = 'G-1KM9H2DQ0G';
  var CF = '425d85835ebc4ecfae231862f92fc64e';

  function load(src, beacon) {
    var s = document.createElement('script');
    s.async = true;
    s.src = src;
    if (beacon) s.setAttribute('data-cf-beacon', JSON.stringify({ token: beacon }));
    document.head.appendChild(s);
  }
  function here() { return location.origin + (paths ? location.pathname : '/'); }
  function clean(url) {
    url = String(url).split(/[?#]/)[0];
    return !paths && url.indexOf(location.origin) === 0 ? location.origin + '/' : url;
  }

  // `l=dataLayer` lets the Firebase Analytics SDK (StudyFlow, Vyaya) reuse this gtag.js instead of loading a second copy.
  load('https://www.googletagmanager.com/gtag/js?id=' + GA + '&l=dataLayer');
  if (paths) load('https://static.cloudflareinsights.com/beacon.min.js', CF);

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // The Google tag sends its own page_view with the raw URL (query string included) on load, and the
  // config option alone does not stop it; this global `set`, queued before anything else, does.
  // Page views are sent below with a cleaned URL instead.
  gtag('set', { send_page_view: false });
  gtag('js', new Date());
  gtag('config', GA, { send_page_view: false });

  var last = '';
  function pageView() {
    var url = here();
    if (url === last) return;
    var referrer = last || clean(document.referrer);
    var title = paths ? document.title : location.hostname;
    last = url;
    // `set` applies to every Google tag on the page (Firebase Analytics included) and to scroll,
    // outbound-click and form events, so none of them carries the raw URL either.
    gtag('set', { page_location: url, page_referrer: referrer, page_title: title });
    gtag('event', 'page_view', { send_to: GA, page_location: url, page_referrer: referrer, page_title: title });
  }
  // Client-side navigations (Next.js, React Router) change the URL through the History API.
  ['pushState', 'replaceState'].forEach(function (name) {
    var original = history[name];
    history[name] = function () {
      var result = original.apply(this, arguments);
      setTimeout(pageView, 100); // after the router has updated document.title
      return result;
    };
  });
  addEventListener('popstate', function () { setTimeout(pageView, 100); });
  pageView();
})();
