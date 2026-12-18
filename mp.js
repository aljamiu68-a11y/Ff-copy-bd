/* BANGLA FIRE - online test arena.
 * Connects to the C++ server (cpp/build/bf_server, WebSocket) and the Python server (server/run.py, HTTP API).
 * It is a separate 2D arena, NOT the 3D match: it shows how the real server works (authoritative movement,
 * shooting, bots, shrinking zone, chat). The game stays fully playable offline.
 * Open: lobby  ⋯ (More)  >  অনলাইন. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var host = location.hostname || 'localhost';
  var store = { get: function (k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* hidden launcher button, so the existing "More" menu can list it */
  var launch = document.createElement('button');
  launch.id = 'onlineBtn'; launch.style.display = 'none'; launch.textContent = 'অনলাইন';
  document.body.appendChild(launch);

  var root = document.createElement('div');
  root.id = 'bfOnline';
  root.innerHTML =
    '<div class="oh"><b>🌐 অনলাইন অ্যারেনা</b><span class="st" id="bfoSt"></span><button id="bfoX">✕</button></div>' +
    '<div class="ob"><input id="bfoWs" size="22" aria-label="WebSocket"><input id="bfoApi" size="22" aria-label="API">' +
    '<input id="bfoName" size="9" maxlength="14" placeholder="নাম">' +
    '<button class="pri" id="bfoGo">খেলো</button><button id="bfoLb">র‍্যাংক</button><button id="bfoNo">ছাড়ো</button></div>' +
    '<div class="om"><canvas id="bfoCv" width="480" height="480"></canvas>' +
    '<div class="os"><div class="ol" id="bfoLog"></div><div class="oi"><input id="bfoMsg" maxlength="100" placeholder="মেসেজ…"><button id="bfoSend">পাঠাও</button></div></div></div>';
  document.body.appendChild(root);

  var cv = $('bfoCv'), cx = cv.getContext('2d');
  var ws = null, myId = 0, snap = null, prev = null, snapAt = 0, rtt = 0, inputTimer = 0, joined = false;
  var keys = {}, stick = { x: 0, z: 0 }, aim = 0, fire = false, lastSent = '';

  function log(text, cls) {
    var d = document.createElement('div');
    if (cls) d.className = cls;
    d.textContent = text;                                     // textContent only: chat text is never HTML
    var l = $('bfoLog'); l.appendChild(d);
    while (l.children.length > 80) l.removeChild(l.firstChild);
    l.scrollTop = l.scrollHeight;
  }
  function status(html) { $('bfoSt').innerHTML = html; }
  function wsUrl() { var u = $('bfoWs').value.trim(); return /^wss?:\/\//.test(u) ? u : 'ws://' + u; }

  function open() {
    $('bfoWs').value = store.get('bf_ws', (window.BF_WS || host + ':9001'));
    $('bfoApi').value = store.get('bf_api', window.BF_SERVER || ('http://' + host + ':8080'));
    $('bfoName').value = store.get('bf_name', (window.BF && BF.getSv && BF.getSv().name) || 'Player');
    root.classList.add('on');
    if (window.bfSfxPlay) bfSfxPlay('open');
    status('সার্ভার চালু আছে কিনা দেখছি…'); pingApi(); draw();
  }
  function close() { root.classList.remove('on'); leave(); }
  launch.onclick = open;
  $('bfoX').onclick = close;

  function pingApi() {
    if (!window.bfApi) return;
    window.BF_SERVER = $('bfoApi').value.trim().replace(/\/$/, '');
    bfApi.ping().then(function (ok) {
      status(ok ? '<i>● Python API চালু</i>' : '<u>● Python API বন্ধ</u> (শুধু অফলাইন চলবে)');
    });
  }

  /* ---------------- WebSocket arena ---------------- */
  function connect() {
    leave();
    store.set('bf_ws', $('bfoWs').value.trim()); store.set('bf_api', $('bfoApi').value.trim());
    var name = $('bfoName').value.trim() || 'Player'; store.set('bf_name', name);
    log('সংযোগ হচ্ছে…', 's');
    try { ws = new WebSocket(wsUrl()); } catch (e) { log('ঠিকানা ঠিক নেই', 'k'); return; }
    ws.onopen = function () {
      ws.send(JSON.stringify({ t: 'join', name: name }));
      inputTimer = setInterval(sendInput, 50);
      pinger = setInterval(function () { send({ t: 'ping', c: Date.now() }); }, 2000);
    };
    ws.onmessage = function (e) {
      var m; try { m = JSON.parse(e.data); } catch (x) { return; }
      if (m.t === 'welcome') { myId = m.id; joined = true; log('ঢুকে গেছো! WASD / স্টিক দিয়ে চলো, ক্লিক করে গুলি করো', 's'); }
      else if (m.t === 'snap') { prev = snap; snap = m; snapAt = performance.now(); }
      else if (m.t === 'chat') log(m.from + ': ' + m.text);
      else if (m.t === 'kill') { log('☠ ' + m.killer + ' → ' + m.victim + ' (' + m.weapon + (m.head ? ', হেডশট' : '') + ')', 'k'); if (window.bfSfxPlay) bfSfxPlay('pop'); }
      else if (m.t === 'pong') { rtt = Date.now() - m.c; }
    };
    ws.onclose = function () { log('সংযোগ বন্ধ', 's'); cleanup(); };
    ws.onerror = function () { log('সার্ভারে যাওয়া যাচ্ছে না। cpp/build/bf_server চালু আছে?', 'k'); };
  }
  var pinger = 0;
  function cleanup() { clearInterval(inputTimer); clearInterval(pinger); joined = false; ws = null; }
  function leave() { if (ws) { try { ws.close(); } catch (e) {} } cleanup(); snap = prev = null; }
  function send(o) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); }

  function sendInput() {
    var dx = stick.x + (keys.d || keys.ArrowRight ? 1 : 0) - (keys.a || keys.ArrowLeft ? 1 : 0);
    var dz = stick.z + (keys.s || keys.ArrowDown ? 1 : 0) - (keys.w || keys.ArrowUp ? 1 : 0);
    var o = { t: 'in', dx: +dx.toFixed(2), dz: +dz.toFixed(2), aim: +aim.toFixed(2), fire: fire ? 1 : 0 };
    var s = JSON.stringify(o);
    if (s !== lastSent || Date.now() % 1000 < 50) { lastSent = s; send(o); }
  }

  /* ---------------- drawing ---------------- */
  var SCALE = 120 / 220;                        // world radius 120 -> fits canvas
  function me() { if (!snap) return null; for (var i = 0; i < snap.p.length; i++) if (snap.p[i][0] === myId) return snap.p[i]; return null; }
  function draw() {
    if (!root.classList.contains('on')) return;
    requestAnimationFrame(draw);
    var w = cv.width, h = cv.height, c = w / 2, k = (w / 2) / 125;
    cx.clearRect(0, 0, w, h);
    cx.fillStyle = '#0b1410'; cx.fillRect(0, 0, w, h);
    cx.strokeStyle = '#14301f'; cx.lineWidth = 1;
    for (var g = -120; g <= 120; g += 20) { cx.beginPath(); cx.moveTo(c + g * k, 0); cx.lineTo(c + g * k, h); cx.moveTo(0, c + g * k); cx.lineTo(w, c + g * k); cx.stroke(); }
    cx.strokeStyle = '#374151'; cx.beginPath(); cx.arc(c, c, 120 * k, 0, 7); cx.stroke();
    if (!snap) { cx.fillStyle = '#9ca3af'; cx.font = '600 16px system-ui'; cx.textAlign = 'center'; cx.fillText('"খেলো" চাপো', c, c); return; }
    cx.fillStyle = 'rgba(239,68,68,.12)'; cx.beginPath(); cx.rect(0, 0, w, h); cx.arc(c, c, snap.zr * k, 0, 7, true); cx.fill('evenodd');
    cx.strokeStyle = '#38bdf8'; cx.lineWidth = 2; cx.beginPath(); cx.arc(c, c, snap.zr * k, 0, 7); cx.stroke();
    cx.font = '600 10px system-ui'; cx.textAlign = 'center';
    snap.p.forEach(function (p) {
      var alive = p[6] & 1, bot = p[6] & 2, x = c + p[1] * k, y = c + p[2] * k, mine = p[0] === myId;
      if (!alive) { cx.fillStyle = '#6b7280'; cx.fillText('✕', x, y + 3); return; }
      cx.fillStyle = mine ? '#34d399' : bot ? '#fbbf24' : '#60a5fa';
      cx.beginPath(); cx.arc(x, y, 5, 0, 7); cx.fill();
      cx.strokeStyle = cx.fillStyle; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + Math.sin(p[3]) * 11, y + Math.cos(p[3]) * 11); cx.stroke();
      cx.fillStyle = '#fff'; cx.fillText(p[8], x, y - 9);
      cx.fillStyle = '#111827'; cx.fillRect(x - 10, y + 7, 20, 3);
      cx.fillStyle = '#ef4444'; cx.fillRect(x - 10, y + 7, 20 * Math.max(0, p[4]) / 100, 3);
    });
    var m = me();
    cx.textAlign = 'left'; cx.fillStyle = '#fff'; cx.font = '700 12px system-ui';
    cx.fillText('জীবিত ' + snap.alive + '   পিং ' + rtt + 'ms' + (m ? '   কিল ' + m[7] + '   HP ' + Math.round(m[4]) : ''), 8, 16);
    if (snap.over) { cx.textAlign = 'center'; cx.font = '800 24px system-ui'; cx.fillStyle = '#fbbf24'; cx.fillText(m && m[6] & 1 ? 'বুইয়া! 🏆' : 'ম্যাচ শেষ', c, c); }
  }

  /* ---------------- controls ---------------- */
  function toAim(e) {
    var r = cv.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * cv.width, py = (e.clientY - r.top) / r.height * cv.height;
    var m = me(), k = (cv.width / 2) / 125, cxp = cv.width / 2, cyp = cv.height / 2;
    var x0 = m ? cxp + m[1] * k : cxp, y0 = m ? cyp + m[2] * k : cyp;
    aim = Math.atan2(px - x0, py - y0);
  }
  cv.addEventListener('pointerdown', function (e) {
    cv.setPointerCapture(e.pointerId); toAim(e); fire = true;
    if (e.pointerType === 'touch') { var r = cv.getBoundingClientRect(); stickId = e.pointerId; stickO = { x: e.clientX, y: e.clientY, left: e.clientX - r.left < r.width / 2 }; if (stickO.left) fire = false; }
  });
  var stickId = -1, stickO = null;
  cv.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' && stickO && stickO.left && e.pointerId === stickId) {
      var dx = (e.clientX - stickO.x) / 40, dz = (e.clientY - stickO.y) / 40, l = Math.hypot(dx, dz) || 1;
      stick.x = dx / Math.max(1, l); stick.z = dz / Math.max(1, l);
    } else toAim(e);
  });
  function up(e) { if (e.pointerId === stickId) { stick.x = stick.z = 0; stickO = null; } fire = false; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  window.addEventListener('keydown', function (e) {
    if (!root.classList.contains('on') || e.target.tagName === 'INPUT') return;
    keys[e.key.toLowerCase().length === 1 ? e.key.toLowerCase() : e.key] = 1;
    if (e.key === ' ') { fire = true; e.preventDefault(); }
  });
  window.addEventListener('keyup', function (e) {
    keys[e.key.toLowerCase().length === 1 ? e.key.toLowerCase() : e.key] = 0;
    if (e.key === ' ') fire = false;
  });

  $('bfoGo').onclick = connect;
  $('bfoNo').onclick = function () { leave(); log('বেরিয়ে গেছো', 's'); };
  $('bfoApi').onchange = pingApi;
  function say() {
    var t = $('bfoMsg').value.trim(); if (!t) return;
    send({ t: 'chat', text: t }); $('bfoMsg').value = '';
  }
  $('bfoSend').onclick = say;
  $('bfoMsg').onkeydown = function (e) { if (e.key === 'Enter') say(); };
  $('bfoLb').onclick = function () {
    pingApi();
    bfApi.leaderboard('rp').then(function (d) {
      log('— র‍্যাংকিং (Python সার্ভার) —', 's');
      if (!d.players.length) log('এখনো কেউ ম্যাচ খেলেনি', 's');
      d.players.slice(0, 10).forEach(function (p) { log(p.pos + '. ' + p.name + '  RP ' + p.rp + '  কিল ' + p.kills); });
    }, function () { log('Python সার্ভারে যাওয়া যাচ্ছে না (python3 server/run.py)', 'k'); });
  };
})();
