/* Progress from one device to another by QR code, the same way 路书 Itinera sends a trip:
   - online: the progress is encrypted (AES-GCM) and handed over live through the public relay ppng.io
     (Piping Server: the sender's upload waits until the other device downloads it, nothing is stored).
     The code on screen holds only the path and the key, so the relay never sees the progress; the 4-digit
     code under it gives the same path and key via PBKDF2 (for a device without camera). It works while
     this screen stays open; when the other device has it, the screen says so and closes.
   - offline, or when the relay cannot be reached: a loop of codes (base45 parts) that the other camera
     reads one after another.
   Received progress is merged (store.js combine()): nothing on either device is lost, the same code twice
   changes nothing. Libraries are loaded on first use: lib/qrcode-generator-2.0.4.js, lib/jsqr-1.4.0.js
   (jsQR only where the browser has no BarcodeDetector, e.g. Safari). */
(function () {
  'use strict';
  var S = G.store;
  function tr(k, v) { return G.t(k, v); }
  function toast(m) { if (G.ui) G.ui.toast(m); }

  var QR_PART = 1170, QR_FPS = 5, QR_ONE = 620, B45 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
  var RELAY = 'https://ppng.io/', RELAY_GET_WAIT = 20000;
  var PIN_N = 4, PIN_SALT = 'umlaut-pin-v1';

  // ---------- bytes ----------
  function b64u(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(str) {
    var s = atob(str.replace(/-/g, '+').replace(/_/g, '/')), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return b;
  }
  function b45(b) {
    var o = '';
    for (var i = 0; i < b.length; i += 2) {
      if (i + 1 < b.length) { var x = b[i] * 256 + b[i + 1]; o += B45[x % 45] + B45[(x / 45 | 0) % 45] + B45[x / 2025 | 0]; }
      else o += B45[b[i] % 45] + B45[b[i] / 45 | 0];
    }
    return o;
  }
  function unb45(t) {
    var o = [];
    for (var i = 0; i < t.length; i += 3) {
      var v = t.slice(i, i + 3).split('').map(function (c) { return B45.indexOf(c); });
      if (v.some(function (x) { return x < 0; })) throw new Error('b45');
      var x = v[0] + v[1] * 45 + (v.length > 2 ? v[2] * 2025 : 0);
      if (v.length > 2) { if (x > 65535) throw new Error('b45'); o.push(x >> 8, x & 255); }
      else { if (x > 255) throw new Error('b45'); o.push(x); }
    }
    return new Uint8Array(o);
  }
  function stream(bytes, how) { return new Response(new Blob([bytes]).stream().pipeThrough(how)).arrayBuffer(); }
  // the progress travels as one letter (z: deflate-raw, j: plain JSON) and the bytes
  function pack() {
    var bytes = new TextEncoder().encode(JSON.stringify(S.state));
    function wrap(letter, b) { var o = new Uint8Array(b.length + 1); o[0] = letter.charCodeAt(0); o.set(b, 1); return o; }
    if (!window.CompressionStream) return Promise.resolve(wrap('j', bytes));
    return stream(bytes, new CompressionStream('deflate-raw')).then(function (z) { return wrap('z', new Uint8Array(z)); }, function () { return wrap('j', bytes); });
  }
  function unpack(b) {
    var k = String.fromCharCode(b[0]), rest = b.subarray(1);
    if (k === 'z') return stream(rest, new DecompressionStream('deflate-raw')).then(function (x) { return new TextDecoder().decode(x); });
    if (k === 'j') return Promise.resolve(new TextDecoder().decode(rest));
    return Promise.reject(new Error('format'));
  }

  // ---------- libraries ----------
  var libs = {};
  function loadLib(src) {
    return libs[src] || (libs[src] = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok;
      s.onerror = function () { delete libs[src]; no(new Error('load ' + src)); };
      document.head.appendChild(s);
    }));
  }

  // ---------- relay ----------
  // a weak connection goes straight to the loop of codes: no waiting on the relay
  function weakNet() {
    var c = navigator.connection;
    if (navigator.onLine === false) return true;
    if (!c) return false;
    return !!(c.saveData || /^(slow-2g|2g)$/.test(c.effectiveType || '') || c.rtt > 800 || (c.downlink > 0 && c.downlink < 0.4));
  }
  function pinKeys(pin) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, ['deriveBits']).then(function (base) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(PIN_SALT), iterations: 300000 }, base, 384);
    }).then(function (bits) {
      var b = new Uint8Array(bits);
      return 'uml' + b64u(b.subarray(0, 15)) + '.' + b64u(b.subarray(16, 48));
    });
  }
  function relayPin() { return String(crypto.getRandomValues(new Uint32Array(1))[0] % Math.pow(10, PIN_N)).padStart(PIN_N, '0'); }
  // the encrypted progress: iv (12 bytes) then the ciphertext
  function seal(code, bytes) {
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return crypto.subtle.importKey('raw', unb64u(code.split('.')[1]), 'AES-GCM', false, ['encrypt']).then(function (key) {
      return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, key, bytes);
    }).then(function (ct) { var o = new Uint8Array(12 + ct.byteLength); o.set(iv); o.set(new Uint8Array(ct), 12); return o; });
  }
  // Sender: the upload stays open until a receiver has taken it (resolves 'sent'). A path already in use by
  // another sender answers 400 (resolves 'busy': pick another code); no relay at all rejects.
  function relayPut(code, body, signal) {
    return fetch(RELAY + code.split('.')[0], { method: 'POST', body: body, signal: signal }).then(function (r) {
      // the answer starts at once ("Waiting for 1 receiver(s)…") and ends when the download is complete
      if (r.ok) return r.text().then(function (t) { if (/received successfully/i.test(t)) return 'sent'; throw new Error('cut'); });
      if (r.status === 400) return 'busy';
      throw new Error('relay ' + r.status);
    });
  }
  // Receiver: waits a while for the sender (it may still be preparing), then gives up
  function relayGet(code) {
    var parts = code.split('.'), ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, RELAY_GET_WAIT);
    return fetch(RELAY + parts[0], { signal: ctl.signal }).then(function (r) {
      if (!r.ok) throw new Error('relay ' + r.status);
      return r.arrayBuffer();
    }).then(function (buf) {
      clearTimeout(timer);
      var b = new Uint8Array(buf);
      if (b.length < 29) throw new Error('gone');
      return crypto.subtle.importKey('raw', unb64u(parts[1]), 'AES-GCM', false, ['decrypt']).then(function (key) {
        return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, key, b.subarray(12));
      }).then(function (x) { return new Uint8Array(x); });
    }, function (e) { clearTimeout(timer); throw e && e.name === 'AbortError' ? new Error('gone') : e; });
  }

  // ---------- receiving ----------
  var base = function () { return location.href.split('#')[0]; };
  function receive(bytes) {
    return unpack(bytes).then(function (text) {
      S.mergeJSON(text);
      if (G.app) G.app.refresh();
      toast(tr('Fortschritt übernommen'));
      return true;
    }).catch(function () { toast(tr('Der Fortschritt im QR-Code ist unvollständig')); return false; });
  }
  function receiveRelay(code, pin) {
    toast(tr('Fortschritt wird empfangen …'));
    return (pin ? pinKeys(code) : Promise.resolve(code)).then(relayGet).then(receive, function (e) {
      toast(e && e.message === 'gone'
        ? tr('Nichts empfangen. Ist der QR-Code auf dem anderen Gerät noch offen?')
        : tr('Nichts empfangen. Verbindung prüfen und noch einmal versuchen'));
      return false;
    });
  }
  // codes as they are read: parts are kept per session until all n are in
  function scanState() { return { sid: null, n: 0, parts: [] }; }
  function scanFeed(st, text) {
    var m = /^UM1\/(\w+)\/(\d+)\/(\d+)\/([\s\S]*)$/.exec(text);
    if (m) {
      var k = +m[2], n = +m[3];
      if (!(n > 0 && k >= 1 && k <= n)) return { bad: true };
      if (st.sid !== m[1] || st.n !== n) { st.sid = m[1]; st.n = n; st.parts = []; for (var i = 0; i < n; i++) st.parts.push(null); }
      st.parts[k - 1] = m[4];
      var got = st.parts.filter(function (x) { return x != null; }).length;
      if (got < n) return { got: got, n: n };
      try { return { got: got, n: n, bytes: unb45(st.parts.join('')) }; } catch (e) { st.sid = null; return { bad: true }; }
    }
    m = /#rx=([A-Za-z0-9_-]{16,64}\.[A-Za-z0-9_-]{43})(?![A-Za-z0-9_-])/.exec(text);
    if (m) return { got: 1, n: 1, rx: m[1] };
    m = /#sync=([A-Za-z0-9_-]+)/.exec(text);
    if (m) { try { return { got: 1, n: 1, bytes: unb64u(m[1]) }; } catch (e) { return { bad: true }; } }
    return { bad: true };
  }

  // ---------- sending ----------
  function qrMatrix(text, ver) {
    var q = qrcode(ver || 0, 'L');
    q.addData(text, /^[0-9A-Z $%*+\-./:]*$/.test(text) ? 'Alphanumeric' : 'Byte');
    q.make();
    var n = q.getModuleCount(), m = new Uint8Array(n * n);
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) m[r * n + c] = q.isDark(r, c) ? 1 : 0;
    return { n: n, m: m };
  }
  // a loop of codes all at the version of the largest one
  function qrSame(texts) {
    var f = texts.map(function (x) { return qrMatrix(x); }), v = Math.max.apply(null, f.map(function (x) { return (x.n - 17) / 4; }));
    return f.map(function (x, k) { return x.n === v * 4 + 17 ? x : qrMatrix(texts[k], v); });
  }
  function qrFrames(bytes) {
    var url = base() + '#sync=' + b64u(bytes);
    if (url.length <= QR_ONE) return [url];
    var t = b45(bytes), n = Math.ceil(t.length / QR_PART), per = Math.ceil(t.length / n), sid = Math.random().toString(36).slice(2, 6).toUpperCase(), out = [];
    for (var k = 0; k < n; k++) out.push('UM1/' + sid + '/' + (k + 1) + '/' + n + '/' + t.slice(k * per, (k + 1) * per));
    return out;
  }
  function qrDraw(cv, f) {
    var q = 4, px = Math.max(2, Math.floor(cv.width / (f.n + q * 2))), o = Math.floor((cv.width - px * f.n) / 2), g = cv.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.fillStyle = '#111';
    for (var r = 0; r < f.n; r++) for (var c = 0; c < f.n; c++) if (f.m[r * f.n + c]) g.fillRect(o + c * px, o + r * px, px, px);
  }
  var live = null;  // the open sending screen: { close } (one at a time)
  function send() {
    var bytes;
    Promise.all([loadLib('lib/qrcode-generator-2.0.4.js'), pack()]).then(function (r) {
      bytes = r[1];
      var loop = function () { return qrSame(qrFrames(bytes)); };
      // online: one code + 4-digit code through the relay; offline: the loop of codes
      if (weakNet() || !(window.crypto && crypto.subtle)) return show(loop());
      toast(tr('QR-Code wird vorbereitet …'));
      var ctl = new AbortController(), tries = 0, ui = null;
      function attempt() {
        var pin = relayPin(), code;
        return pinKeys(pin).then(function (c) { code = c; return seal(code, bytes); }).then(function (body) {
          if (ctl.signal.aborted) return;
          if (!ui) ui = show([qrMatrix(base() + '#rx=' + code)], pin, function () { ctl.abort(); });
          else ui.update([qrMatrix(base() + '#rx=' + code)], pin);
          // a browser may drop an upload that waited long (iOS): offer the same code again
          function put() {
            var t0 = Date.now();
            return relayPut(code, body, ctl.signal).then(function (res) {
              if (ctl.signal.aborted) return;
              if (res === 'busy' && ++tries < 5) return attempt();
              if (res === 'sent') { ui.done(); return; }
              throw new Error('busy');
            }, function (e) {
              if (ctl.signal.aborted || Date.now() - t0 < 5000) throw e;
              return put();
            });
          }
          return put();
        });
      }
      return attempt().catch(function () {
        if (ctl.signal.aborted) return;
        // the relay cannot be reached: the same screen switches to the loop of codes
        if (ui) ui.update(loop(), null); else show(loop());
      });
    }).catch(function () { toast(tr('QR-Code konnte nicht erstellt werden')); });
  }
  var timer = 0;
  function show(frames, pin, onClose) {
    if (live) live.close();
    var tEl = document.getElementById('toast'); if (tEl) tEl.classList.remove('show');  // the "preparing" note would cover the code
    var s = G.ui.sheet(
      '<div class="sheet-head"><div><h2>' + tr('An anderes Gerät senden') + '</h2></div></div>' +
      '<div class="qrx"><canvas width="720" height="720" role="img" aria-label="' + tr('QR-Code') + '"></canvas>' +
        '<div class="qrx-n" hidden><span class="trk"><i></i></span><span class="num"></span></div>' +
        '<div class="qrx-pin" aria-label="' + tr('Code') + '" hidden></div>' +
      '</div>' +
      '<p class="qrx-p"></p>' +
      '<div class="sheet-actions stack"><button class="btn" data-autofocus data-x>' + tr('Schließen') + '</button></div>',
      { onClose: function () { clearInterval(timer); live = null; if (onClose) onClose(); } });
    var cv = s.el.querySelector('canvas'), nEl = s.el.querySelector('.qrx-n'), bar = nEl.querySelector('i'), num = nEl.querySelector('.num'),
      pinEl = s.el.querySelector('.qrx-pin'), note = s.el.querySelector('.qrx-p');
    function update(fr, code) {
      var many = fr.length > 1, k = 0;
      nEl.hidden = !many;
      pinEl.hidden = !code; pinEl.textContent = code || '';
      note.textContent = code ? tr('Auf dem anderen Gerät: QR-Code scannen oder Code eingeben') : tr('Auf dem anderen Gerät: QR-Code scannen');
      function step() {
        qrDraw(cv, fr[k]);
        if (many) { bar.style.width = ((k + 1) / fr.length * 100) + '%'; num.textContent = (k + 1) + ' / ' + fr.length; }
        k = (k + 1) % fr.length;
      }
      clearInterval(timer);
      step();
      if (many) timer = setInterval(step, 1000 / QR_FPS);
    }
    update(frames, pin);
    s.el.querySelector('[data-x]').onclick = s.close;
    live = {
      close: s.close, update: update,
      // the other device has taken the progress
      done: function () { if (G.sound && G.sound.ok) try { G.sound.ok(); } catch (e) {} toast(tr('Auf das andere Gerät übertragen')); s.close(); }
    };
    return live;
  }

  // ---------- camera ----------
  function scan() {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { toast(tr('Dieser Browser kann die Kamera nicht nutzen')); return; }
    var box = document.createElement('div');
    box.className = 'scan'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', tr('QR-Code scannen'));
    box.innerHTML = '<video playsinline muted></video><div class="scan-f" aria-hidden="true"></div>' +
      '<div class="scan-n" role="status" aria-live="polite"><span>' + tr('Auf den QR-Code richten') + '</span><i hidden><b></b></i></div>' +
      '<button type="button" class="scan-pin">' + tr('Code eingeben') + '</button>' +
      '<button type="button" class="scan-x" aria-label="' + tr('Schließen') + '">' + G.ICON.close + '</button>';
    document.body.appendChild(box);
    var video = box.querySelector('video'), msg = box.querySelector('.scan-n span'), bar = box.querySelector('.scan-n i'), fill = bar.querySelector('b');
    var media = null, live = true, raf = 0, badAt = 0, detect = null, st = scanState();
    function stop() {
      live = false; cancelAnimationFrame(raf);
      if (media) media.getTracks().forEach(function (t) { t.stop(); });
      box.remove(); document.removeEventListener('keydown', esc, true);
    }
    function esc(e) { if (e.key === 'Escape') { e.stopPropagation(); stop(); } }
    document.addEventListener('keydown', esc, true);
    box.querySelector('.scan-x').onclick = stop;
    box.querySelector('.scan-pin').onclick = function () { stop(); pinOpen(); };
    function buzz() { if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) {} }
    function tick() {
      if (!live) return;
      Promise.resolve().then(detect).catch(function () { return null; }).then(function (text) {
        if (!live) return;
        if (text) {
          var r = scanFeed(st, text);
          if (r.bad) { if (Date.now() - badAt > 2500) { badAt = Date.now(); msg.textContent = tr('Das ist kein QR-Code von Umlaut'); } }
          else if (r.rx) { buzz(); stop(); receiveRelay(r.rx); return; }
          else if (r.bytes) { buzz(); stop(); receive(r.bytes); return; }
          else { msg.textContent = tr('{a} von {b} empfangen', { a: r.got, b: r.n }); bar.hidden = false; fill.style.width = (r.got / r.n * 100) + '%'; }
        }
        raf = requestAnimationFrame(tick);
      });
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false }).then(function (m) {
      media = m;
      if (!live) { m.getTracks().forEach(function (t) { t.stop(); }); throw 0; }
      video.srcObject = m;
      return video.play().catch(function () {});
    }, function () { stop(); toast(tr('Kamera konnte nicht geöffnet werden')); throw 0; }).then(function () {
      // the browser's own reader where there is one (Chrome on Android), jsQR elsewhere (Safari)
      if (!('BarcodeDetector' in window)) return false;
      return BarcodeDetector.getSupportedFormats().then(function (f) {
        if (f.indexOf('qr_code') < 0) return false;
        var bd = new BarcodeDetector({ formats: ['qr_code'] });
        detect = function () { return bd.detect(video).then(function (r) { return r.length ? r[0].rawValue : null; }); };
        return true;
      }).catch(function () { return false; });
    }).then(function (native) {
      if (native) return;
      return loadLib('lib/jsqr-1.4.0.js').then(function () {
        var cv = document.createElement('canvas'), g = cv.getContext('2d', { willReadFrequently: true });
        detect = function () {
          var w = video.videoWidth, h = video.videoHeight;
          if (!w) return null;
          var s = Math.min(w, h), z = Math.min(1, 720 / s);
          cv.width = cv.height = Math.round(s * z);
          g.drawImage(video, (w - s) / 2, (h - s) / 2, s, s, 0, 0, cv.width, cv.height);
          var r = jsQR(g.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: 'dontInvert' });
          return r ? r.data : null;
        };
      }, function () { stop(); toast(tr('Der Scanner wurde nicht geladen. Online noch einmal versuchen')); throw 0; });
    }).then(function () { if (live) tick(); }, function () {});
  }

  // ---------- typing the code from the other device ----------
  function pinOpen() {
    if (navigator.onLine === false) { toast(tr('Keine Internetverbindung')); return; }
    if (!(window.crypto && crypto.subtle)) { toast(tr('Dieser Browser kann das nicht')); return; }
    var s = G.ui.sheet(
      '<div class="sheet-head"><div><h2>' + tr('Code eingeben') + '</h2></div></div>' +
      '<label class="sr-only" for="pin-in">' + tr('Code') + '</label><input id="pin-in" class="pin-in" inputmode="numeric" pattern="[0-9]*" maxlength="' + PIN_N + '" autocomplete="one-time-code" placeholder="' + '0'.repeat(PIN_N) + '" aria-label="' + tr('Code') + '">' +
      '<div class="sheet-actions stack"><button class="btn ghost" data-x>' + tr('Abbrechen') + '</button></div>');
    var inp = s.el.querySelector('.pin-in'), busy = false;
    s.el.querySelector('[data-x]').onclick = s.close;
    inp.addEventListener('input', function () {
      inp.value = inp.value.replace(/\D/g, '').slice(0, PIN_N);
      if (inp.value.length < PIN_N || busy) return;
      busy = true; inp.disabled = true; inp.blur();
      receiveRelay(inp.value, true).then(function (ok) {
        busy = false;
        if (ok) { s.close(); return; }
        inp.disabled = false; inp.value = ''; inp.focus();
      });
    });
    setTimeout(function () { inp.focus(); }, 50);
  }

  // a code opened by the phone camera as a link: #rx=… or #sync=… (read before the router clears the hash).
  // A link can come from anyone, so it asks first; scanning or typing a code inside the app is already a choice.
  var incoming = scanFeed(scanState(), location.hash);
  if (!incoming.bad) {
    try { history.replaceState(null, '', base()); } catch (e) {}
    window.addEventListener('load', function () {
      setTimeout(function () {
        G.ui.confirm({ title: tr('Fortschritt übernehmen?'), text: tr('Er wird mit dem Fortschritt auf diesem Gerät zusammengeführt.'), ok: tr('Zusammenführen') }).then(function (yes) {
          if (!yes) return;
          if (incoming.rx) receiveRelay(incoming.rx); else receive(incoming.bytes);
        });
      }, 300);
    });
  }

  G.sync = { send: send, scan: scan, pin: pinOpen, canScan: function () { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); },
    // for tests.html
    _t: { b45: b45, unb45: unb45, pack: pack, unpack: unpack, qrFrames: qrFrames, scanFeed: scanFeed, scanState: scanState } };
})();
