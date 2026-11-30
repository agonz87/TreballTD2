// Capes de cobertura de veu (2G/3G) de l'ARCEP «Mon Réseau Mobile», 2T 2026. Cobertura teòrica (modelada pels operadors).
window.addCov = function (map) {
  if (!window.L) return;
  var b = [[42.02, 8.70], [42.62, 9.30]];
  map.createPane('cov'); map.getPane('cov').style.zIndex = 250; map.getPane('cov').style.pointerEvents = 'none';
  function ov(f) { return L.imageOverlay('img/cov_' + f + '.png', b, { opacity: 0.85, interactive: false, pane: 'cov' }); }
  var none = L.layerGroup();
  var layers = {
    'Cap': none,
    'Qualsevol operador (referència 112)': ov('qualsevol'),
    'Orange': ov('orange'), 'SFR': ov('sfr'), 'Bouygues': ov('bouygues'), 'Free': ov('free')
  };
  none.addTo(map);
  var c = L.control.layers(layers, null, { collapsed: true, position: 'topright' }); c.addTo(map);
  var t = document.createElement('div'); t.className = 'covt'; t.textContent = 'Cobertura de veu'; var cc = c.getContainer();
  cc.title = 'Cobertura de veu (ARCEP, teòrica)';
  // radar de pluja en directe (RainViewer)
  try{fetch('https://api.rainviewer.com/public/weather-maps.json').then(function(r){return r.json();}).then(function(d){var p=d.radar&&d.radar.past&&d.radar.past[d.radar.past.length-1];if(!p)return;map.createPane('rad');map.getPane('rad').style.zIndex=255;map.getPane('rad').style.pointerEvents='none';var rl=L.tileLayer(d.host+p.path+'/256/{z}/{x}/{y}/2/1_1.png',{opacity:0.7,maxNativeZoom:7,maxZoom:17,pane:'rad',attribution:'Radar © RainViewer'});c.addOverlay(rl,'Radar de pluja en directe (RainViewer)');}).catch(function(){});}catch(e){}
};
window.covLegend = '<div style="margin-top:5px;border-top:1px solid #999;padding-top:4px"><b>Cobertura de veu (ARCEP, teòrica)</b><br><span style="background:#0a3cc8;opacity:.75">&nbsp;&nbsp;&nbsp;&nbsp;</span> molt bona · <span style="background:#14aaf0;opacity:.75">&nbsp;&nbsp;&nbsp;&nbsp;</span> bona · <span style="background:#aa5ae6;opacity:.75">&nbsp;&nbsp;&nbsp;&nbsp;</span> limitada<br>Sense color = sense cobertura. S’activa amb el botó de capes (dalt a la dreta).</div>';
