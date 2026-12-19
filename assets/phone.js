(function(){
  var root=document.getElementById('app'); if(!root||!window.APP_DATA)return;
  var D=window.APP_DATA,lang='pt';
  var STREAM='https://24493.live.streamtheworld.com/SP_STUDIOC.mp3';
  var FORM='https://docs.google.com/forms/d/e/1FAIpQLSfQAVie3qZpMJwmjR3iD-Un-m4ApBtLbqbeHZSNKvp49qX-qw/viewform?usp=header';
  var IG='https://www.instagram.com/ipdaestadualsjriopretosp';
  var WA='https://wa.me/551732234704';
  function $(s){return root.querySelector(s)}
  function tr(k){return D.t[lang][k]}
  var SVG={
    wa:'<svg width="22" height="22" viewBox="0 0 24 24"><path class="f" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"/></svg>',
    chat:'<svg width="22" height="22" viewBox="0 0 24 24"><path class="f" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7l-5 4V6a2 2 0 0 1 2-2z"/></svg>',
    play:'<svg width="64" height="64" viewBox="0 0 24 24"><path class="f" d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>',
    pause:'<svg width="64" height="64" viewBox="0 0 24 24"><rect class="f" x="6" y="5" width="4" height="14" rx="1"/><rect class="f" x="14" y="5" width="4" height="14" rx="1"/></svg>',
    vdown:'<svg width="24" height="24" viewBox="0 0 24 24"><path class="f" d="M4 9v6h4l5 5V4L8 9z"/><path d="M16 9.5a4 4 0 0 1 0 5"/></svg>',
    voff:'<svg width="24" height="24" viewBox="0 0 24 24"><path class="f" d="M4 9v6h4l5 5V4L8 9z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    vup:'<svg width="24" height="24" viewBox="0 0 24 24"><path class="f" d="M4 9v6h4l5 5V4L8 9z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a8 8 0 0 1 0 10"/></svg>',
    fb:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2z"/><path d="M8 11l6.5-6.5 2 2L10 13H8z"/></svg>',
    moon:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 5.4 5.4 0 0 1-9-9z"/></svg>',
    sun:'<svg width="28" height="28" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    menu:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close:'<svg width="30" height="30" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    cam:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M4 7h3l2-2.5h6L17 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.8"/></svg>',
    pin:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M12 21s-7-6.6-7-12a7 7 0 0 1 14 0c0 5.4-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    pinf:'<svg width="30" height="30" viewBox="0 0 24 24"><path class="f" d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.500a2.5 2.5 0 0 1 0 5z"/></svg>',
    pod:'<svg width="28" height="28" viewBox="0 0 24 24"><circle cx="12" cy="11" r="2"/><path d="M12 13v7M8.5 7.5a5 5 0 0 0 0 7M15.5 7.5a5 5 0 0 1 0 7M5.8 5a8.5 8.5 0 0 0 0 12M18.2 5a8.5 8.5 0 0 1 0 12"/></svg>',
    search:'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
    go:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    back:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    chev:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    open:'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    wsun:'<svg width="20" height="20" viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>'
  };
  function flag(c,s){
    var inner={
      pt:'<rect width="28" height="28" fill="#009C3B"/><path d="M14 4l11 10-11 10L3 14z" fill="#FFDF00"/><circle cx="14" cy="14" r="5.6" fill="#002776"/>',
      en:'<rect width="28" height="28" fill="#fff"/>'+[0,2,4,6].map(function(i){return '<rect y="'+(i*4)+'" width="28" height="4" fill="#B22234"/>'}).join('')+'<rect width="14" height="16" fill="#3C3B6E"/>',
      es:'<rect width="28" height="28" fill="#AA151B"/><rect y="7" width="28" height="14" fill="#F1BF00"/>'}[c];
    return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 28 28" style="border-radius:50%;overflow:hidden">'+inner+'</svg>';
  }
  root.innerHTML=
   '<div class="ph-status"></div>'+
   '<div class="ph-bar"><button class="ib" id="bFb" aria-label="Feedback">'+SVG.fb+'</button><img src="assets/logo.png" alt="Deus é Amor"><div class="right"><button class="ib" id="bDark" aria-label="Modo escuro"></button><button class="ib" id="bMenu" aria-label="Menu">'+SVG.menu+'</button></div></div>'+
   '<div class="ph-body">'+
     '<div class="pg radio on" id="pgRadio"><a class="wa" id="wa" href="'+WA+'" target="_blank" rel="noopener">'+SVG.wa+'<span id="tPrayer"></span></a>'+
       '<button class="playb" id="play" aria-label="Play"></button><div class="ph-hint" id="hint"></div>'+
       '<div class="volr"><button class="mute" id="mute" aria-label="Mudo">'+SVG.vdown+'</button><input id="vol" type="range" min="0" max="1" step="0.01" value="1" aria-label="Volume">'+SVG.vup+'</div>'+
       '<hr class="ph-hr"><div class="ph-title" id="tTitle"></div></div>'+
     '<div class="pg addr" id="pgAddr"><h2 id="aTitle"></h2><div class="hint" id="aHint"></div>'+
       '<div class="sf">'+SVG.search+'<input id="q" maxlength="60" autocomplete="off"><span class="go">'+SVG.go+'</span></div><div id="res"></div></div>'+
   '</div>'+
   '<div class="ph-nav"><a id="nIg" href="'+IG+'" target="_blank" rel="noopener">'+SVG.cam+'<span id="tIg"></span></a><button id="nAd">'+SVG.pin+'<span id="tNa"></span></button><button id="nRa">'+SVG.pod+'<span id="tNr"></span></button></div>'+
   '<div class="scrim" id="scrim"></div>'+
   '<div class="drawer" id="drawer"><div class="dh"><button class="x" id="dX" aria-label="Fechar">'+SVG.close+'</button><div class="row"><img src="assets/icone.png" alt=""><div class="pill">'+SVG.wsun+'<span>28° São José do Rio Preto</span></div><div class="lang"><button id="bLang" aria-label="Idioma"></button><div class="menu" id="lmenu"></div></div></div></div>'+
     '<button class="lt" id="mRa">'+SVG.pod+'<span id="tMr"></span></button><button class="lt" id="mAd">'+SVG.pin+'<span id="tMa"></span></button><div class="dsp"></div>'+
     '<a class="dpriv" id="tPriv" href="politica-de-privacidade.html"></a><a class="dback" id="dBack" href="#">'+SVG.back+'<span id="tBack"></span></a></div>'+
   '<div class="dlg2" id="dlg"><div class="dbox"><div style="color:#3F4A8F;display:grid;place-items:center">'+SVG.fb.replace('width="28" height="28"','width="32" height="32"')+'</div><h4 id="fTitle"></h4><p id="fMsg"></p><a class="ob" id="fOpen" href="'+FORM+'" target="_blank" rel="noopener">'+SVG.open+'<span id="fOpenT"></span></a><button class="cl" id="fClose"></button></div></div>';

  var audio=null,playing=false,page='radio';
  function set(id,t){$(id).textContent=t}
  function icon(){ $('#play').innerHTML=playing?SVG.pause:SVG.play }
  function render(){
    set('#tPrayer',tr('prayer')); set('#tTitle',tr('radio_title')); $('#hint').textContent=playing?tr('tap_pause'):tr('tap_listen');
    set('#aTitle',tr('addresses_title')); set('#aHint',tr('addresses_hint')); $('#q').placeholder=tr('search_hint');
    set('#tIg',tr('instagram')); set('#tNa',tr('nav_addresses')); set('#tNr',tr('nav_radio'));
    set('#tMr',tr('menu_radio')); set('#tMa',tr('menu_addresses')); set('#tPriv',tr('privacy')); set('#tBack',tr('back'));
    set('#fTitle',tr('feedback')); set('#fMsg',tr('feedback_msg')); set('#fOpenT',tr('feedback_open')); set('#fClose',tr('close'));
    $('#nRa').className=page==='radio'?'sel':''; $('#mRa').className='lt'+(page==='radio'?' sel':''); $('#mAd').className='lt'+(page==='addr'?' sel':'');
    $('#bLang').innerHTML=flag(lang,28);
    $('#lmenu').innerHTML=[['pt','Português'],['en','English'],['es','Español']].map(function(l){return '<button data-l="'+l[0]+'" class="'+(l[0]===lang?'cur':'')+'">'+flag(l[0],26)+'<span>'+l[1]+'</span></button>'}).join('');
    [].forEach.call(root.querySelectorAll('#lmenu button'),function(b){b.onclick=function(e){e.stopPropagation();lang=b.dataset.l;$('#lmenu').classList.remove('on');render();filter()}});
    $('#bDark').innerHTML=root.classList.contains('dark')?SVG.sun:SVG.moon;
    icon();
  }
  function go(p){page=p;$('#pgRadio').classList.toggle('on',p==='radio');$('#pgAddr').classList.toggle('on',p==='addr');closeDrawer();render()}
  function openDrawer(){$('#drawer').classList.add('on');$('#scrim').classList.add('on')}
  function closeDrawer(){$('#drawer').classList.remove('on');$('#scrim').classList.remove('on');$('#lmenu').classList.remove('on')}
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function esc(s){return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function filter(){
    var q=norm($('#q').value.trim()),r=$('#res');
    if(q.length<2){r.innerHTML='';return}
    var list=D.addr.filter(function(a){return norm(a.c+' '+a.n+' '+a.a).indexOf(q)>-1});
    if(!list.length){r.innerHTML='<div class="pmsg">'+esc(tr('search_empty'))+'</div>';return}
    r.innerHTML=list.map(function(a){return '<a class="acard" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a.a)+'"><div class="ci">'+SVG.pinf+'</div><div class="tx"><b>'+esc(a.n)+'</b><span class="ad">'+esc(a.a)+'</span><span class="om">'+esc(tr('open_maps'))+'</span></div>'+SVG.chev+'</a>'}).join('');
  }
  $('#bMenu').onclick=openDrawer; $('#dX').onclick=closeDrawer; $('#scrim').onclick=closeDrawer;
  $('#mRa').onclick=function(){go('radio')}; $('#mAd').onclick=function(){go('addr')};
  $('#nRa').onclick=function(){go('radio')}; $('#nAd').onclick=function(){go('addr')};
  $('#dBack').onclick=function(e){e.preventDefault();go('radio')};
  $('#bLang').onclick=function(e){e.stopPropagation();$('#lmenu').classList.toggle('on')};
  root.addEventListener('click',function(){$('#lmenu').classList.remove('on')});
  $('#bDark').onclick=function(){root.classList.toggle('dark');render()};
  $('#bFb').onclick=function(){$('#dlg').classList.add('on')}; $('#fClose').onclick=function(){$('#dlg').classList.remove('on')};
  $('#q').oninput=filter;
  var lastVol=1;
  function muteIcon(){var v=+$('#vol').value;$('#mute').innerHTML=v===0?SVG.voff:SVG.vdown;$('#mute').setAttribute('aria-label',v===0?'Ativar som':'Mudo')}
  $('#vol').oninput=function(){if(audio)audio.volume=+this.value;if(+this.value>0)lastVol=+this.value;muteIcon()};
  $('#mute').onclick=function(){var v=$('#vol');if(+v.value>0){lastVol=+v.value;v.value=0}else{v.value=lastVol||1}if(audio)audio.volume=+v.value;muteIcon()};
  // ajusta a escala da tela ao tamanho real da moldura (evita a tela cortada)
  function fit(){var sc=root.parentNode,k=sc.clientWidth/390;root.style.transform='scale('+k+')';root.style.height=(sc.clientHeight/k)+'px'}
  fit(); if(window.ResizeObserver)new ResizeObserver(fit).observe(root.parentNode); else window.addEventListener('resize',fit);
  $('#play').onclick=function(){
    if(!audio){audio=new Audio();audio.preload='none';audio.volume=+$('#vol').value;
      audio.addEventListener('error',function(){playing=false;render()});}
    if(playing){audio.pause();audio.src='';playing=false;render();return}
    audio.src=STREAM;
    audio.play().then(function(){playing=true;render()}).catch(function(){playing=false;render()});
  };
  render();
})();
