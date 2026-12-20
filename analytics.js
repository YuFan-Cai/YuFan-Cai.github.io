'use strict';
// This is only a write endpoint. Reports and account credentials stay off the site.
(() => {
  const endpoint = 'https://yufan-cai.goatcounter.com/count';
  const settings = document.getElementById('analytics-settings');
  const control = document.getElementById('allow-analytics');
  const blocked = navigator.doNotTrack === '1' || !!navigator.globalPrivacyControl;
  let excluded = true, storageFailed = false;

  function refreshPreference() {
    if (!storageFailed) {
      try { excluded = localStorage.getItem('skipgc') === 't'; }
      catch { storageFailed = true; }
    }
    if (!control) return;
    control.disabled = blocked || storageFailed;
    control.checked = !control.disabled && !excluded;
    document.getElementById('analytics-blocked').hidden = !blocked;
    document.getElementById('analytics-storage').hidden = blocked || !storageFailed;
    settings.hidden = false;
  }
  function setAllowed(allow) {
    if (blocked || storageFailed) return;
    try {
      if (allow) localStorage.removeItem('skipgc');
      else localStorage.setItem('skipgc', 't');
    } catch { storageFailed = true; }
    refreshPreference();
  }
  refreshPreference();
  if (control) control.addEventListener('change', () => setAllowed(control.checked));
  window.addEventListener('storage', e => {
    if (e.key === 'skipgc' || e.key === null) refreshPreference();
  });
  window.addEventListener('pageshow', refreshPreference);
  if (!endpoint || location.origin !== 'https://yufan-cai.github.io' ||
      window.self !== window.top || blocked || navigator.webdriver) return;

  // Respect the "disable for this browser" link in GoatCounter settings.
  function toggleExclusion() {
    if (location.hash !== '#toggle-goatcounter') return;
    history.replaceState(null, '', location.pathname + location.search);
    if (storageFailed) return;
    const enable = excluded;
    const prompt = enable ? t('Count visits and clicks from this browser again?', '恢复统计此浏览器的访问和点击？')
                          : t('Exclude visits and clicks from this browser?', '排除此浏览器的访问和点击？');
    if (window.confirm(prompt)) setAllowed(enable);
  }
  window.addEventListener('hashchange', toggleExclusion);
  toggleExclusion();

  // Do not forward the visitor's page URL, query string or referring page.
  function count(path, title, event = false) {
    if (excluded || storageFailed || document.prerendering) return;
    const params = new URLSearchParams({p:path, t:title, rnd:String(Math.random())});
    if (event) {
      params.set('e', '1');
      params.set('ns', '1');
    }
    fetch(endpoint + '?' + params, {
      mode:'no-cors', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true
    }).catch(() => {});
  }

  const links = new Map();
  const repositories = [];
  for (const item of papers) {
    if (item.url) links.set(new URL(item.url, document.baseURI).href, item);
    if (item.doi) links.set('https://doi.org/' + item.doi, item);
    if (item.code) repositories.push(item);
  }

  function record(item, action) {
    const name = {paper:'Paper', code:'GitHub', cite:'Cite'}[action];
    count(action + '-' + item.key, name + ' · ' + item.venue + ' ' + item.year + ' · ' + item.title, true);
  }
  // One delegated listener handles research cards, dialogs and both languages.
  function onAction(e) {
    if (!e.isTrusted || e.button !== (e.type === 'click' ? 0 : 1)) return;
    const el = e.target.closest('a[href],button[data-cite]');
    if (!el) return;
    if (el.matches('button')) {
      const item = papers[el.dataset.cite];
      if (item && e.type === 'click') record(item, 'cite');
      return;
    }
    const item = links.get(el.href);
    if (item) return record(item, 'paper');
    if (el.hostname !== 'github.com') return;
    const path = el.origin + el.pathname;
    const match = repositories.find(({code}) => path === code || path.startsWith(code + '/'));
    if (match) record(match, 'code');
  }
  document.addEventListener('click', onAction, true);
  document.addEventListener('auxclick', onAction, true);
  const home = () => count('/', 'YuFan Cai · Academic homepage');
  if (document.prerendering) document.addEventListener('prerenderingchange', home, {once:true});
  else home();
})();
