// Visitor analytics shared by vibhrav.com and its apps. The same file ships in the portfolio,
// StudyFlow and Nura repos; keep the copies identical.
//
// Google Analytics 4: one property for every site; its Hostname dimension says which app was visited.
// Cloudflare Web Analytics: cookieless, one zone-wide site; filter by Host in the dashboard.
//
// Runs only on the live hostnames, so localhost and preview deploys never count. Page views carry the
// path only (no query string or hash), so sign-in codes and tokens in a URL never reach Google.
(function () {
  var HOSTS = ['vibhrav.com', 'studyflow.vibhrav.com', 'nura.vibhrav.com', 'vyaya.vibhrav.com'];
  if (HOSTS.indexOf(location.hostname) < 0 || window.__siteAnalytics) return;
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
  function clean(url) { return String(url).split(/[?#]/)[0]; }

  // `l=dataLayer` lets the Firebase Analytics SDK (StudyFlow) reuse this gtag.js instead of loading a second copy.
  load('https://www.googletagmanager.com/gtag/js?id=' + GA + '&l=dataLayer');
  load('https://static.cloudflareinsights.com/beacon.min.js', CF);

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
    var url = location.origin + location.pathname;
    if (url === last) return;
    var referrer = last || clean(document.referrer);
    last = url;
    // `set` also cleans the URL on scroll, outbound-click and form events.
    gtag('set', { page_location: url, page_referrer: referrer });
    gtag('event', 'page_view', { send_to: GA, page_location: url, page_referrer: referrer, page_title: document.title });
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
