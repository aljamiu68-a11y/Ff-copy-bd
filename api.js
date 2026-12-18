/* Optional online features. The game works fully offline; this file only talks to
 * the Python server (server/run.py) when one is reachable.
 *
 * Server address: window.BF_SERVER (e.g. "http://192.168.0.5:8080"), or same origin.
 * Usage:  bfApi.ping().then(ok=>...);  bfApi.guest();  bfApi.leaderboard('rp');
 */
(function () {
  'use strict';
  var TOKEN_KEY = 'bf_token';
  function base() { return (window.BF_SERVER || '').replace(/\/$/, ''); }
  function tok() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function setTok(t) { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch (e) {} }

  function call(method, path, body) {
    var h = { 'Content-Type': 'application/json' };
    if (tok()) h.Authorization = 'Bearer ' + tok();
    var ctl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = ctl && setTimeout(function () { ctl.abort(); }, 6000);
    return fetch(base() + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, signal: ctl && ctl.signal })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) { var e = new Error(d.error || ('HTTP ' + r.status)); e.status = r.status; throw e; }
          return d;
        });
      })
      .finally(function () { timer && clearTimeout(timer); });
  }
  function session(d) { if (d && d.token) setTok(d.token); return d; }

  var api = {
    online: false,
    ping: function () {
      return call('GET', '/api/health').then(function () { api.online = true; return true; },
        function () { api.online = false; return false; });
    },
    loggedIn: function () { return !!tok(); },
    register: function (name, password) { return call('POST', '/api/register', { name: name, password: password }).then(session); },
    login: function (name, password) { return call('POST', '/api/login', { name: name, password: password }).then(session); },
    guest: function () { return call('POST', '/api/guest', {}).then(session); },
    logout: function () { return call('POST', '/api/logout', {}).catch(function () {}).then(function () { setTok(''); }); },
    me: function () { return call('GET', '/api/me'); },
    loadSave: function () { return call('GET', '/api/save'); },
    pushSave: function (save) { return call('PUT', '/api/save', { save: save }); },
    sendScore: function (r) { return call('POST', '/api/score', r); },
    leaderboard: function (by) { return call('GET', '/api/leaderboard?by=' + encodeURIComponent(by || 'rp')); },
    chat: function (since) { return call('GET', '/api/chat?since=' + (since || 0)); },
    say: function (text) { return call('POST', '/api/chat', { text: text }); },
    mail: function () { return call('GET', '/api/mail'); },
    claimMail: function (key) { return call('POST', '/api/mail/claim', { key: key }); },
    daily: function () { return call('POST', '/api/daily', {}); }
  };
  window.bfApi = api;
})();
