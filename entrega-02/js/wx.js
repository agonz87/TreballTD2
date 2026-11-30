(function(){
  function url(d,ov){var lat=d.getAttribute('data-lat'),lon=d.getAttribute('data-lon');
    return 'https://embed.windy.com/embed2.html?lat='+lat+'&lon='+lon+'&detailLat='+lat+'&detailLon='+lon+'&zoom=10&level=surface&overlay='+ov+'&product=ecmwf&menu=&message=true&marker=true&calendar=now&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1';}
  document.querySelectorAll('details.wx').forEach(function(d){
    var f=d.querySelector('.wxf'),cur='rain';
    function show(){f.innerHTML='<iframe title="Windy" src="'+url(d,cur)+'" allowfullscreen></iframe>';}
    d.addEventListener('toggle',function(){if(d.open&&!f.firstChild)show();});
    d.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){cur=b.getAttribute('data-ov');d.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});b.classList.add('on');show();});});
  });
})();