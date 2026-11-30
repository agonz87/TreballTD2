(function () {
  var R = window.RUTES; if (!R || !window.L) return;
  var COL = ['#e6007e', '#6a1b9a', '#1565c0', '#0b7a75', '#ef6c00', '#2e7d32', '#c0392b', '#5d4037', '#455a64'];
  var APN = { 4: ['Monte Cinto', 'Capu Falu'], 9: ['Monte d’Oro'] };
  function base(el) {
    var m = L.map(el, { scrollWheelZoom: false });
    L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 16, attribution: '© OpenStreetMap, SRTM · OpenTopoMap' }).addTo(m);
    m.on('click', function () { m.scrollWheelZoom.enable(); });
    m.on('mouseout', function () { m.scrollWheelZoom.disable(); });
    return m;
  }
  function mk(m, lat, lon, txt, cls, tip) {
    L.marker([lat, lon], { icon: L.divIcon({ className: '', html: '<div class="l ' + (cls || '') + '">' + txt + '</div>', iconSize: [22, 22] }) }).bindTooltip(tip, { direction: 'top' }).addTo(m);
  }
  function legend(m, html) {
    var c = L.control({ position: 'topleft' });
    c.onAdd = function () { var d = L.DomUtil.create('div', 'imlg'); d.innerHTML = html; L.DomEvent.disableClickPropagation(d); return d; };
    c.addTo(m);
  }
  var maps = [];
  document.querySelectorAll('.imap').forEach(function (el) {
    var k = +el.getAttribute('data-day'), m = base(el), fit = [];
    var lg = '<i style="border-color:' + COL[k - 1] + '"></i>Pla A · Dia ' + k;
    // Pla A
    L.polyline(R.AD[k], { color: COL[k - 1], weight: 6, opacity: .95 }).bindTooltip('Pla A · Dia ' + k).addTo(m); fit = fit.concat(R.AD[k]);
    // Pla A+
    (R.AP && R.AP[k] || []).forEach(function (l2, j) {
      L.polyline(l2, { color: '#2e7d32', weight: 4, dashArray: '9 6' }).bindTooltip('Pla A+ · ' + APN[k][j]).addTo(m); fit = fit.concat(l2);
      lg += '<br><i style="border-top-style:dashed;border-color:#2e7d32"></i>Pla A+ · ' + APN[k][j];
    });
    // Pla C
    var hasC = !!(R.C && R.C[k]);
    (R.C && R.C[k] || []).forEach(function (s) {
      var t = s[0] === 'taxi';
      L.polyline(s[1], t ? { color: '#1565c0', weight: 4, dashArray: '10 8' } : { color: '#c0392b', weight: 4, dashArray: '1 7' }).bindTooltip(t ? 'Pla C · taxi' : 'Pla C · a peu').addTo(m);
      if (!t) fit = fit.concat(s[1]);
    });
    if (hasC) lg += '<br><i style="border-top-style:dotted;border-color:#c0392b"></i>Pla C · a peu<br><i style="border-top-style:dashed;border-color:#1565c0"></i>Pla C · taxi';
    // punts del Pla A
    var names = {};
    R.DW[k].forEach(function (w, i) {
      var last = i === R.DW[k].length - 1; names[w[0].toLowerCase()] = 1;
      mk(m, w[1], w[2], i, last ? 't' : '', i + '. ' + w[0] + ' · ' + w[3] + ' m');
      lg += '<br>' + i + '. ' + w[0] + ' (' + w[3] + ' m)';
    });
    // punts del Pla C (sense repetir els del Pla A), numerats C1, C2… i explicats a la llegenda
    var ci = 0, clg = '';
    (R.CM && R.CM[k] || []).forEach(function (w) {
      var dup = false;
      R.DW[k].forEach(function (p) { if (L.latLng(p[1], p[2]).distanceTo([w[1], w[2]]) < 400) dup = true; });
      if (!dup) { ci++; mk(m, w[1], w[2], 'C' + ci, 'o', 'Pla C · ' + w[0]); clg += '<br>C' + ci + '. ' + w[0]; }
    });
    if (clg) lg += '<br><b>Punts del Pla C</b>' + clg;
    legend(m, lg + (window.covLegend || ''));
    if (window.addCov) addCov(m);
    var b = L.latLngBounds(fit); m.fitBounds(b, { padding: [26, 26] });
    maps.push({ m: m, b: b }); window.IMAPS = maps;
    var det = el.closest('details');
    if (det) det.addEventListener('toggle', function () { setTimeout(function () { m.invalidateSize(); m.fitBounds(b, { padding: [26, 26] }); }, 60); });
  });
  window.addEventListener('load', function () { setTimeout(function () { maps.forEach(function (o) { o.m.invalidateSize(); o.m.fitBounds(o.b, { padding: [26, 26] }); }); }, 400); });
})();
