/* CafeYuk! — inti peta: memuat data dari 3 ekspor qgis2web dan
   memakai ulang PERSIS warna/simbol aslinya (tidak diubah). */
(function () {
  'use strict';

  // Kelas titik cafe (review_count) — sama di peta 1, 2, 3
  var POINT_CLASSES = [
    { lo: 0, hi: 92, fill: 'rgba(209,224,199,1.0)' },
    { lo: 92, hi: 269, fill: 'rgba(182,224,156,1.0)' },
    { lo: 269, hi: 635, fill: 'rgba(156,224,113,1.0)' },
    { lo: 635, hi: 1445, fill: 'rgba(130,224,70,1.0)' },
    { lo: 1445, hi: 2193, fill: 'rgba(103,224,27,1.0)' }
  ];

  var DENSITY_STROKE = 'rgba(122,76,43,0.7568627450980392)';

  var REGIONS = {
    peta1: {
      id: 'peta1',
      name: 'Peta 1',
      area: 'Kota Banjarmasin, Kota Banjarbaru, dan Kabupaten Banjar',
      files: {
        density: ['peta_1/data/kepadatan_cafe_0.js', 'json_kepadatan_cafe_0'],
        kec: ['peta_1/data/batas_kecamatan_1.js', 'json_batas_kecamatan_1'],
        kota: ['peta_1/data/batas_kota_2.js', 'json_batas_kota_2'],
        points: ['peta_1/data/peta1_3.js', 'json_peta1_3']
      },
      density: [
        [0, 5, 'rgba(236,226,219,1.0)'], [5, 10, 'rgba(223,209,199,1.0)'],
        [10, 15, 'rgba(211,192,180,1.0)'], [15, 20, 'rgba(198,176,160,1.0)'],
        [20, 25, 'rgba(185,159,141,1.0)'], [25, 30, 'rgba(173,142,121,1.0)'],
        [30, 35, 'rgba(160,126,101,1.0)'], [35, 40, 'rgba(147,109,82,1.0)'],
        [40, 45, 'rgba(135,92,62,1.0)'], [45, 46, 'rgba(122,76,43,1.0)']
      ],
      densityLine: { weight: 1.0, dashArray: '2.0,1.0' },
      kec: { color: 'rgba(108,67,247,1.0)', weight: 1.0, dashArray: '5.0,1.0' },
      kota: { color: 'rgba(35,35,35,1.0)', weight: 2.0 },
      pointStroke: { stroke: true, color: 'rgba(35,35,35,1.0)', weight: 1 }
    },
    peta2: {
      id: 'peta2',
      name: 'Peta 2',
      area: 'Kabupaten Barito Kuala, Hulu Sungai Selatan, Hulu Sungai Tengah, Hulu Sungai Utara, dan Tapin',
      files: {
        density: ['peta_2/layers/count_0.js', 'json_count_0'],
        kec: ['peta_2/layers/batas_kecamatan_1.js', 'json_batas_kecamatan_1'],
        kota: ['peta_2/layers/batas_kota_2.js', 'json_batas_kota_2'],
        points: ['peta_2/layers/peta2_3.js', 'json_peta2_3']
      },
      density: [
        [0, 5, 'rgba(236,226,219,1.0)'], [5, 10, 'rgba(213,196,184,1.0)'],
        [10, 15, 'rgba(190,166,148,1.0)'], [15, 20, 'rgba(168,136,113,1.0)'],
        [20, 25, 'rgba(145,106,78,1.0)'], [25, 30, 'rgba(122,76,43,1.0)']
      ],
      densityLine: { weight: 0.76, dashArray: '1.52,0.76' },
      kec: { color: 'rgba(108,67,247,1.0)', weight: 1.14, dashArray: '5.7,1.14' },
      kota: { color: 'rgba(35,35,35,1.0)', weight: 1.52 },
      pointStroke: { stroke: true, color: 'rgba(35,35,35,1.0)', weight: 1 }
    },
    peta3: {
      id: 'peta3',
      name: 'Peta 3',
      area: 'Kabupaten Balangan, Kotabaru, Tabalong, Tanah Bumbu, dan Tanah Laut',
      files: {
        density: ['peta_3/layers/count_0.js', 'json_count_0'],
        kec: ['peta_3/layers/batas_kecamatan_1.js', 'json_batas_kecamatan_1'],
        kota: ['peta_3/layers/batas_kota_2.js', 'json_batas_kota_2'],
        points: ['peta_3/layers/peta3_3.js', 'json_peta3_3']
      },
      density: [
        [0, 5, 'rgba(236,226,219,1.0)'], [5, 10, 'rgba(220,204,194,1.0)'],
        [10, 15, 'rgba(203,183,169,1.0)'], [15, 20, 'rgba(187,161,143,1.0)'],
        [20, 25, 'rgba(171,140,118,1.0)'], [25, 30, 'rgba(154,119,93,1.0)'],
        [30, 35, 'rgba(138,97,68,1.0)'], [35, 36, 'rgba(122,76,43,1.0)']
      ],
      densityLine: { weight: 0.76, dashArray: '1.52,0.76' },
      kec: { color: 'rgba(108,67,247,1.0)', weight: 1.14, dashArray: '5.7,1.14' },
      kota: { color: 'rgba(35,35,35,1.0)', weight: 1.52 },
      pointStroke: { stroke: true, color: 'rgba(35,35,35,1.0)', weight: 1 }
    }
  };

  // ---------- Pemuat skrip berurutan (nama variabel antar-ekspor sama) ----------
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Gagal memuat ' + src)); };
      document.head.appendChild(s);
    });
  }

  var queue = Promise.resolve();
  var cache = {};
  function loadRegion(id, parts) {
    var region = REGIONS[id];
    parts = parts || ['density', 'kec', 'kota', 'points'];
    cache[id] = cache[id] || {};
    var p = queue.then(function () {
      return parts.reduce(function (chain, key) {
        return chain.then(function () {
          if (cache[id][key]) return;
          var f = region.files[key];
          return loadScript(f[0]).then(function () {
            cache[id][key] = window[f[1]];
            try { delete window[f[1]]; } catch (e) { window[f[1]] = undefined; }
          });
        });
      }, Promise.resolve());
    }).then(function () { return cache[id]; });
    queue = p.catch(function () {});
    return p;
  }

  // ---------- Gaya asli ----------
  function classify(classes, v) {
    for (var i = 0; i < classes.length; i++) {
      if (v >= classes[i][0] && v <= classes[i][1]) return classes[i][2];
    }
    return null;
  }
  function densityStyle(region) {
    return function (feature) {
      var fill = classify(region.density, feature.properties.NUMPOINTS);
      return {
        color: DENSITY_STROKE, opacity: 1,
        weight: region.densityLine.weight, dashArray: region.densityLine.dashArray,
        lineCap: 'butt', lineJoin: 'miter',
        fill: !!fill, fillColor: fill || 'transparent', fillOpacity: 1
      };
    };
  }
  function kecStyle(region) {
    return { color: region.kec.color, weight: region.kec.weight, dashArray: region.kec.dashArray, opacity: 1, fill: false, lineCap: 'butt', lineJoin: 'miter' };
  }
  function kotaStyle(region) {
    return { color: region.kota.color, weight: region.kota.weight, opacity: 1, fill: false, lineCap: 'butt', lineJoin: 'miter' };
  }
  function pointFill(reviewCount) {
    var v = Number(reviewCount) || 0;
    for (var i = 0; i < POINT_CLASSES.length; i++) {
      if (v >= POINT_CLASSES[i].lo && v <= POINT_CLASSES[i].hi) return POINT_CLASSES[i].fill;
    }
    return POINT_CLASSES[POINT_CLASSES.length - 1].fill;
  }

  // Menambahkan lapisan poligon (kepadatan, kecamatan, kota) ke peta
  function addBaseLayers(map, region, data, opts) {
    opts = opts || {};
    var renderer = opts.renderer || L.canvas({ padding: 0.3 });
    var group = L.layerGroup();
    if (data.density) group.addLayer(L.geoJSON(data.density, { style: densityStyle(region), interactive: false, renderer: renderer }));
    if (data.kec) group.addLayer(L.geoJSON(data.kec, { style: kecStyle(region), interactive: false, renderer: renderer }));
    if (data.kota) group.addLayer(L.geoJSON(data.kota, { style: kotaStyle(region), interactive: false, renderer: renderer }));
    group.addTo(map);
    return group;
  }

  // ---------- Pemformat data cafe ----------
  var DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  var DAY_ID = { Monday: 'Senin', Tuesday: 'Selasa', Wednesday: 'Rabu', Thursday: 'Kamis', Friday: 'Jumat', Saturday: 'Sabtu', Sunday: 'Minggu' };

  function parseRupiah(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(String(v).replace(/[^\d]/g, ''));
    return isFinite(n) && n > 0 ? n : null;
  }
  function rupiah(n) { return n === null ? null : 'Rp' + n.toLocaleString('id-ID'); }
  function priceText(p) {
    var a = parseRupiah(p.harga_min), b = parseRupiah(p.harga_max);
    if (a === null && b === null) return null;
    if (a !== null && b !== null) return rupiah(a) + ' sampai ' + rupiah(b);
    return rupiah(a !== null ? a : b);
  }
  function wifiText(v) {
    if (v === 'Ada') return 'Ada';
    if (v === 'Tidak ada') return 'Tidak ada';
    if (v === 'Tidak tahu') return 'Tidak diketahui';
    return null;
  }

  // open_hours bisa berupa objek atau string JSON → selalu jadi objek
  function hoursObject(raw) {
    if (!raw) return null;
    if (typeof raw === 'string') {
      try { raw = JSON.parse(raw); } catch (e) { return null; }
    }
    return (raw && typeof raw === 'object' && Object.keys(raw).length) ? raw : null;
  }

  // "9.00 am–11.00 pm" → {open: 540, close: 1380} (menit); "4.00–11.00 pm" ikut akhiran kanan
  function parseTime(t, fallbackSuffix) {
    var m = /(\d{1,2})(?:[.:](\d{2}))?\s*(am|pm)?/i.exec(t || '');
    if (!m) return null;
    var h = Number(m[1]), min = Number(m[2] || 0), suf = (m[3] || fallbackSuffix || '').toLowerCase();
    if (suf === 'pm' && h < 12) h += 12;
    if (suf === 'am' && h === 12) h = 0;
    return h * 60 + min;
  }
  function parseRange(str) {
    if (!str) return null;
    var s = String(str).trim();
    if (/open 24 hours|24 jam/i.test(s)) return { allDay: true };
    if (/closed|tutup/i.test(s)) return { closed: true };
    var parts = s.split(/\s*[–\-—]\s*/);
    if (parts.length !== 2) return { text: s };
    var endSuf = (/(am|pm)/i.exec(parts[1]) || [])[1];
    var close = parseTime(parts[1]);
    var open = parseTime(parts[0], endSuf);
    // "12.00–10.00 pm" → siang; jika tanpa akhiran & hasil > tutup, coba am
    if (!/(am|pm)/i.test(parts[0]) && endSuf && endSuf.toLowerCase() === 'pm' && open > close && close !== 0) {
      open = parseTime(parts[0], 'am');
    }
    if (close === 0) close = 24 * 60;
    return { open: open, close: close };
  }
  function hhmm(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return String(h).padStart(2, '0') + '.' + String(m).padStart(2, '0');
  }
  function rangeText(r) {
    if (!r) return '—';
    if (r.allDay) return 'Buka 24 jam';
    if (r.closed) return 'Tutup';
    if (r.text) return r.text;
    return hhmm(r.open) + '–' + hhmm(r.close);
  }

  // Ringkasan jam buka per hari (Senin..Minggu)
  function weeklyHours(raw) {
    var obj = hoursObject(raw);
    if (!obj) return null;
    return DAYS.map(function (d) {
      var list = obj[d];
      if (!Array.isArray(list)) list = list ? [list] : [];
      var ranges = list.map(parseRange).filter(Boolean);
      return { day: d, label: DAY_ID[d], ranges: ranges, text: ranges.length ? ranges.map(rangeText).join(', ') : '—' };
    });
  }
  function is24h(raw) {
    var w = weeklyHours(raw);
    return !!w && w.some(function (d) { return d.ranges.some(function (r) { return r.allDay; }); });
  }
  function opensLate(raw) { // tutup ≥ 22.00 atau lewat tengah malam, minimal 1 hari
    var w = weeklyHours(raw);
    return !!w && w.some(function (d) {
      return d.ranges.some(function (r) { return r.allDay || (r.close !== undefined && (r.close >= 22 * 60 || r.close < r.open)); });
    });
  }
  function opensDaytime(raw) { // buka ≤ 10.00 minimal 1 hari
    var w = weeklyHours(raw);
    return !!w && w.some(function (d) {
      return d.ranges.some(function (r) { return r.allDay || (r.open !== undefined && r.open <= 10 * 60); });
    });
  }
  function openNow(raw, date) {
    var w = weeklyHours(raw);
    if (!w) return null;
    date = date || new Date();
    var jsDay = date.getDay(); // 0 = Minggu
    var idx = (jsDay + 6) % 7;
    var nowMin = date.getHours() * 60 + date.getMinutes();
    var today = w[idx], yest = w[(idx + 6) % 7];
    var known = w.some(function (d) { return d.ranges.length; });
    if (!known) return null;
    var open = today.ranges.some(function (r) {
      if (r.allDay) return true;
      if (r.open === undefined) return false;
      if (r.close > r.open) return nowMin >= r.open && nowMin < r.close;
      return nowMin >= r.open; // lewat tengah malam
    }) || yest.ranges.some(function (r) {
      return r.open !== undefined && r.close < r.open && nowMin < r.close;
    });
    return open;
  }
  function peakText(p) {
    var day = p.peak_day ? (DAY_ID[p.peak_day] || p.peak_day) : null;
    var h = (p.peak_hour === null || p.peak_hour === undefined) ? null : Number(p.peak_hour);
    return {
      day: day,
      hour: h === null || isNaN(h) ? null : hhmm(h * 60) + '–' + hhmm(((h + 1) % 24) * 60)
    };
  }

  function escapeHtml(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    if (!u) return null;
    var s = String(u).trim();
    return /^https?:\/\//i.test(s) ? s : null;
  }
  function distanceKm(a, b) {
    var R = 6371, toRad = Math.PI / 180;
    var dLat = (b[0] - a[0]) * toRad, dLon = (b[1] - a[1]) * toRad;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * toRad) * Math.cos(b[0] * toRad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  window.CafeCore = {
    REGIONS: REGIONS, POINT_CLASSES: POINT_CLASSES, DENSITY_STROKE: DENSITY_STROKE,
    loadRegion: loadRegion, addBaseLayers: addBaseLayers, pointFill: pointFill,
    parseRupiah: parseRupiah, priceText: priceText, wifiText: wifiText,
    weeklyHours: weeklyHours, is24h: is24h, opensLate: opensLate, opensDaytime: opensDaytime, openNow: openNow,
    peakText: peakText, escapeHtml: escapeHtml, safeUrl: safeUrl, distanceKm: distanceKm,
    DAYS: DAYS
  };
})();
