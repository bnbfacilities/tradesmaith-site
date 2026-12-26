// Tradesmaith own traffic counter: no cookies, no personal data stored.
// Open https://tradesmaith.com/?me=1 once on your own device to stop counting it (?me=0 turns it back on).
(() => {
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('me') === '1') localStorage.setItem('ts-me', '1');
    if (q.get('me') === '0') localStorage.removeItem('ts-me');
    if (localStorage.getItem('ts-me') === '1') return;
    const test = q.get('test') === '1' ? 1 : 0;
    const send = (e) => {
      const body = JSON.stringify({ e, p: location.pathname, r: document.referrer, c: q.get('utm_source') || '', l: document.documentElement.lang, w: screen.width, t: test });
      navigator.sendBeacon('https://vclgypldqqejhxcjxdrf.supabase.co/functions/v1/web-track', body);
    };
    send('pageview');
    document.addEventListener('click', (ev) => {
      const a = ev.target.closest && ev.target.closest('a[href^="mailto:"]');
      if (a) send('email_click');
    });
  } catch (e) { /* the counter must never affect the page */ }
})();
