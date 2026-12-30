(function(){
  var root=document.getElementById('app'); if(!root||!window.APP_DATA)return;
  var D=window.APP_DATA,lang='pt';
  var STREAM=D.stream;
  var FORM='https://docs.google.com/forms/d/e/1FAIpQLSfQAVie3qZpMJwmjR3iD-Un-m4ApBtLbqbeHZSNKvp49qX-qw/viewform?usp=header';
  var IG=D.ig, FB=D.fb, YT=D.yt;
  var CONTACT_FORM='https://docs.google.com/forms/d/1ASD5zzyaeIgOdpj-rS6cogIuyidanq7yrCQJiiReK-U/viewform';
  var CFO_WA=WA+'?text='+encodeURIComponent('Olá! Gostaria de mais informações sobre o curso do CFO.');
  // Curtidas reais (Supabase). Preencha igual ao app para mostrar o total.
  var SB_URL='https://xyayizvvigqogilwwkmi.supabase.co', SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5YXlpenZ2aWdxb2dpbHd3a21pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1MDE5NTAsImV4cCI6MjExNDA3Nzk1MH0.9plTk9tndYM7YIj_lW6eP_OoqDF5KMltX2PVa5HPMw8';
  var WA='https://wa.me/551732234704';
  var SHARE='https://carloshenrix.github.io/radio-ipda-site/v/';
  var CREDIT='Bíblia Livre (BLIVRE), Copyright © 2018 Diego Santos, Mario Sérgio e Marco Teles. Licença Creative Commons Atribuição 4.0 Brasil.';
  var BOOKS=[['gn','Gênesis'],['ex','Êxodo'],['lv','Levítico'],['nm','Números'],['dt','Deuteronômio'],['js','Josué'],['jz','Juízes'],['rt','Rute'],['1sm','1 Samuel'],['2sm','2 Samuel'],['1rs','1 Reis'],['2rs','2 Reis'],['1cr','1 Crônicas'],['2cr','2 Crônicas'],['ed','Esdras'],['ne','Neemias'],['et','Ester'],['job','Jó'],['sl','Salmos'],['pv','Provérbios'],['ec','Eclesiastes'],['ct','Cânticos'],['is','Isaías'],['jr','Jeremias'],['lm','Lamentações'],['ez','Ezequiel'],['dn','Daniel'],['os','Oseias'],['jl','Joel'],['am','Amós'],['ob','Obadias'],['jn','Jonas'],['mq','Miqueias'],['na','Naum'],['hc','Habacuque'],['sf','Sofonias'],['ag','Ageu'],['zc','Zacarias'],['ml','Malaquias'],['mt','Mateus'],['mc','Marcos'],['lc','Lucas'],['jo','João'],['at','Atos'],['rm','Romanos'],['1co','1 Coríntios'],['2co','2 Coríntios'],['gl','Gálatas'],['ef','Efésios'],['fp','Filipenses'],['cl','Colossenses'],['1ts','1 Tessalonicenses'],['2ts','2 Tessalonicenses'],['1tm','1 Timóteo'],['2tm','2 Timóteo'],['tt','Tito'],['fm','Filemom'],['hb','Hebreus'],['tg','Tiago'],['1pe','1 Pedro'],['2pe','2 Pedro'],['1jo','1 João'],['2jo','2 João'],['3jo','3 João'],['jd','Judas'],['ap','Apocalipse']];
  var THEMES=[['#FFFFFF','#151A2E',0],['#F7EEEC','#3A2F2D',0],['#ECEEEE','#2A2D30',0],['#FDF4EA','#3B3127',0],['#2B2F2E','#E6E4E0',1],['#1C2A3D','#E4EAF3',1],['#121212','#EDEDED',1]];
  var MARKS=['#FFF59D','#B2FF59','#FFB463'];
  function $(s){return root.querySelector(s)}
  function tr(k){return D.t[lang][k]||D.t.pt[k]||k}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem('ipda_'+k));localStorage.setItem('ipda_'+k,JSON.stringify(v))}catch(e){return null}}
  function vib(){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
  var I={
    wa:'<svg width="22" height="22" viewBox="0 0 24 24"><path class="f" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.3 1 2.5.1.2 1.7 2.6 4.2 3.7 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"/></svg>',
    play:'<svg width="64" height="64" viewBox="0 0 24 24"><path class="f" d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>',
    pause:'<svg width="64" height="64" viewBox="0 0 24 24"><rect class="f" x="6" y="5" width="4" height="14" rx="1"/><rect class="f" x="14" y="5" width="4" height="14" rx="1"/></svg>',
    vdown:'<svg width="24" height="24" viewBox="0 0 24 24"><path class="f" d="M4 9v6h4l5 5V4L8 9z"/><path d="M16 9.5a4 4 0 0 1 0 5"/></svg>',
    voff:'<svg width="24" height="24" viewBox="0 0 24 24"><path class="f" d="M4 9v6h4l5 5V4L8 9z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    vup:'<svg width="24" height="24" viewBox="0 0 24 24"><path class="f" d="M4 9v6h4l5 5V4L8 9z"/><path d="M16 9.5a4 4 0 0 1 0 5M18.5 7a8 8 0 0 1 0 10"/></svg>',
    fb:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2z"/><path d="M8 11l6.5-6.5 2 2L10 13H8z"/></svg>',
    moon:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 5.4 5.4 0 0 1-9-9z"/></svg>',
    sun:'<svg width="28" height="28" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    menu:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close:'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    cam:'<svg viewBox="0 0 24 24"><path d="M4 7h3l2-2.5h6L17 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.8"/></svg>',
    pin:'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 21s-7-6.6-7-12a7 7 0 0 1 14 0c0 5.4-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    pinf:'<svg width="30" height="30" viewBox="0 0 24 24"><path class="f" d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    pod:'<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="11" r="2"/><path d="M12 13v7M8.5 7.5a5 5 0 0 0 0 7M15.5 7.5a5 5 0 0 1 0 7M5.8 5a8.5 8.5 0 0 0 0 12M18.2 5a8.5 8.5 0 0 1 0 12"/></svg>',
    radio:'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 9h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/><path d="M16 4L7 8"/><circle cx="8" cy="15" r="2.5"/><path d="M16 13h2"/></svg>',
    forum:'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 4h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H8l-4 3V5a1 1 0 0 1 1-1z"/><path d="M8 16v1a1 1 0 0 0 1 1h8l3 2V10a1 1 0 0 0-1-1h-2"/></svg>',
    book:'<svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7M8 10.5h7"/></svg>',
    search:'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',
    go:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    back:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',
    chev:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    chevl:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    down:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    open:'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    wsun:'<svg width="20" height="20" viewBox="0 0 24 24"><circle class="f" cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
    tf:'<svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 6V4h11v2M8.5 4v15M6 19h5M14 12v-1.5h7V12M17.5 10.5V19M16 19h3"/></svg>',
    dots:'<svg width="24" height="24" viewBox="0 0 24 24"><circle class="f" cx="12" cy="5" r="1.8"/><circle class="f" cx="12" cy="12" r="1.8"/><circle class="f" cx="12" cy="19" r="1.8"/></svg>',
    hist:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
    copy:'<svg width="24" height="24" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    share:'<svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    yt:'<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path class="f" d="M10 9v6l5-3z"/></svg>',
    people:'<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.6.1 4.4 1.7 5 4.8"/></svg>',
    heart:'<svg width="30" height="30" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9.2-9.2C1.6 7.4 3.9 4.5 7 4.5c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.1 0 5.4 2.9 4.2 6.3C19.5 15.4 12 20 12 20z"/></svg>',
    heartf:'<svg width="30" height="30" viewBox="0 0 24 24"><path class="f" d="M12 20s-7.5-4.6-9.2-9.2C1.6 7.4 3.9 4.5 7 4.5c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 3.1 0 5.4 2.9 4.2 6.3C19.5 15.4 12 20 12 20z"/></svg>',
    more:'<svg width="30" height="30" viewBox="0 0 24 24"><circle class="f" cx="5" cy="12" r="2"/><circle class="f" cx="12" cy="12" r="2"/><circle class="f" cx="19" cy="12" r="2"/></svg>',
    fbk:'<svg width="20" height="20" viewBox="0 0 24 24"><path class="f" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg>',
    igk:'<svg width="20" height="20" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle class="f" cx="17.3" cy="6.7" r="1.1"/></svg>',
    check:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  function flag(c,s){
    var inner={pt:'<rect width="28" height="28" fill="#009C3B"/><path d="M14 4l11 10-11 10L3 14z" fill="#FFDF00"/><circle cx="14" cy="14" r="5.6" fill="#002776"/>',
      en:'<rect width="28" height="28" fill="#fff"/>'+[0,2,4,6].map(function(i){return '<rect y="'+(i*4)+'" width="28" height="4" fill="#B22234"/>'}).join('')+'<rect width="14" height="16" fill="#3C3B6E"/>',
      es:'<rect width="28" height="28" fill="#AA151B"/><rect y="7" width="28" height="14" fill="#F1BF00"/>'}[c];
    return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 28 28" style="border-radius:50%;overflow:hidden">'+inner+'</svg>';
  }
  root.innerHTML=
   '<div class="ph-status"></div>'+
   '<div class="ph-bar" id="bar"><button class="ib" id="bFb" aria-label="Feedback">'+I.fb+'</button><img src="assets/logo.png" alt="Deus é Amor"><div class="right"><button class="ib" id="bDark" aria-label="Modo escuro"></button></div></div>'+
   '<div class="ph-body">'+
     '<div class="pg radio on" id="pgRadio"><a class="wa" href="'+WA+'" target="_blank" rel="noopener">'+I.wa+'<span id="tPrayer"></span></a>'+
       '<button class="playb" id="play" aria-label="Play"></button><div class="ph-hint" id="hint"></div>'+
       '<div class="volr"><button class="mute" id="mute" aria-label="Mudo">'+I.vdown+'</button><input id="vol" type="range" min="0" max="1" step="0.01" value="1" aria-label="Volume">'+I.vup+'</div>'+
       '<hr class="ph-hr"><div class="ph-title" id="tTitle"></div>'+
       '<div class="votd" id="votd"><div class="vbg"></div><div class="vin"><div class="vl" id="vL"></div><div class="vr" id="vR"></div><div class="vt" id="vT"></div><div class="vact"><button class="vlike" id="vLike"></button><button id="vMore">'+I.more+'<span id="tMore"></span></button></div></div></div></div>'+
     '<div class="pg addr" id="pgAddr"><h2 id="aTitle"></h2><div class="hint" id="aHint"></div>'+
       '<div class="sf">'+I.search+'<input id="q" maxlength="60" autocomplete="off"><span class="go">'+I.go+'</span></div><div id="res"></div></div>'+
     '<div class="pg bible" id="pgBible"><div class="bh"><button class="ib" id="bBooks" aria-label="Livros">'+I.menu+'</button><div class="bn" id="bName"></div><button class="cap" id="bCap"><span id="bCapT"></span>'+I.down+'</button></div>'+
       '<div class="bs" id="bs"></div>'+
       '<button class="fab" id="fab" aria-label="Aparência">'+I.tf+'</button>'+
       '<div class="mpanel" id="mp"><div class="hd" id="mpHd"></div><div class="lb" id="mpLb"></div><div class="mrow"><div class="mcolors">'+
         MARKS.map(function(c,i){return '<button data-m="'+i+'" style="background:'+c+'" aria-label="Cor"></button>'}).join('')+'<button data-m="-1" style="background:#fff" aria-label="Limpar"></button></div>'+
         '<button class="mact" id="mCopy">'+I.copy+'<span id="tCopy"></span></button><button class="mact" id="mShare">'+I.share+'<span id="tShare"></span></button></div></div>'+
     '</div>'+
   '</div>'+
   '<div class="pill" id="pill"><button id="nRa">'+I.radio.replace('width="26" height="26" ','')+'<span id="tNr"></span></button><button id="nBi">'+I.book.replace('width="26" height="26" ','')+'<span id="tNb"></span></button><button id="nSo">'+I.forum.replace('width="26" height="26" ','')+'<span id="tNs"></span></button><button id="nAd">'+I.pin.replace('width="26" height="26" ','')+'<span id="tNa"></span></button><button id="nMe">'+I.menu.replace('width="28" height="28" ','')+'<span id="tNm"></span></button></div>'+
   '<div class="scrim" id="scrim"></div>'+
   '<div class="drawer" id="drawer"><div class="dh"><button class="x" id="dX" aria-label="Fechar">'+I.close+'</button><div class="row"><img src="assets/icone.png" alt=""><div class="lang"><button id="bLang" aria-label="Idioma"></button><div class="menu" id="lmenu"></div></div></div><div class="wpill">'+I.wsun+'<span>28° São José do Rio Preto</span></div></div>'+
     '<button class="lt" id="mRa"><span id="tMr"></span></button>'+
     '<button class="lt" id="mIp"><span id="tMip"></span><i class="chv">'+I.down+'</i></button>'+
     '<div class="soc" id="ipdasoc"><div><a href="#" id="cultosLink"><span id="tCultos"></span></a><a href="#" id="cfoLink">CFO</a></div></div>'+
     '<button class="lt" id="mAd"><span id="tMa"></span></button>'+
     '<button class="lt" id="mSo"><span id="tMs"></span><i class="chv">'+I.down+'</i></button>'+
     '<div class="soc" id="soc"><div><a href="'+FB+'" target="_blank" rel="noopener">Facebook</a><a href="'+IG+'" target="_blank" rel="noopener">Instagram</a><a href="'+WA+'" target="_blank" rel="noopener">WhatsApp</a><a href="'+YT+'" target="_blank" rel="noopener">YouTube</a></div></div>'+
     '<button class="lt" id="mCo"><span id="tMco"></span><i class="chv">'+I.down+'</i></button>'+
     '<div class="soc" id="cosoc"><div><a href="#" id="contactLink"><span id="tTalk"></span></a></div></div>'+
     '<button class="lt" id="mBi"><span id="tMb"></span></button>'+
     '<button class="lt" id="mAb"><span id="tMab"></span></button><div class="dsp"></div>'+
     '<a class="dpriv" id="tPriv" href="politica-de-privacidade.html"></a><a class="dback" id="dBack" href="#">'+I.back+'<span id="tBack"></span></a></div>'+
   '<div class="books" id="books"><button class="x" id="bkX" aria-label="Fechar">'+I.close+'</button><div class="tt"><b id="bkT"></b><button class="dots" id="bkDots" aria-label="Mais">'+I.dots+'</button></div>'+
     '<div class="bm" id="bkMenu"><button data-r="1">'+I.hist+'<span id="tRec"></span></button><button data-r="0">'+I.book+'<span id="tAll"></span></button></div><div class="blist" id="blist"></div></div>'+
   '<div class="sheet" id="shCh"><div class="hd"></div><h5 id="chT"></h5><div class="cgrid" id="cgrid"></div></div>'+
   '<div class="sheet" id="shAp"><div class="hd"></div><div class="frow"><b id="tFs"></b><button class="rb" id="fMinus" style="font-size:16px">A-</button><div class="fv" id="fVal"></div><button class="rb" id="fPlus" style="font-size:20px">A+</button></div><div class="trow" id="trow"></div></div>'+
   '<div class="dlg2" id="dlg"><div class="dbox"><div style="color:#3F4A8F;display:grid;place-items:center">'+I.fb+'</div><h4 id="fTitle"></h4><p id="fMsg"></p><a class="ob" href="'+FORM+'" target="_blank" rel="noopener">'+I.open+'<span id="fOpenT"></span></a><button class="cl" id="fClose"></button></div></div>'+
   '<div class="vfull" id="vfull"><div class="vbg"></div><div class="vtop"><button class="vc" id="vfBack" aria-label="Voltar">'+I.chevl.replace('width="22" height="22"','width="26" height="26"')+'</button><button class="vc" id="vfMore" aria-label="Mais">'+I.more.replace('width="30" height="30"','width="26" height="26"')+'</button></div>'+
     '<div class="vfin"><div class="vl" id="vfL"></div><div class="vr" id="vfR"></div><div class="vt" id="vfT"></div></div><div class="vfact"><button class="vlike" id="vfLike"></button></div>'+
     '<div class="vmenu" id="vMenu"><button id="vRead">'+I.book+'<span id="tRead"></span></button></div></div>'+
   '<div class="toast" id="toast"></div>';

  // ----- escala da tela à moldura -----
  function fit(){var sc=root.parentNode,k=sc.clientWidth/390;root.style.transform='scale('+k+')';root.style.height=(sc.clientHeight/k)+'px'}
  fit(); if(window.ResizeObserver)new ResizeObserver(fit).observe(root.parentNode); else window.addEventListener('resize',fit);

  // ----- estado -----
  var audio=null,playing=false,page='radio',overlay=null;
  var book=0,chap=1,bible=null,loading=false,font=store('font')||20,theme=store('theme'),recent=store('recent')||[],marks=store('marks')||{};
  var sel=[],selWord=null,showRecent=false;
  var last=store('last'); if(last){book=last[0];chap=last[1]}
  function set(id,t){$(id).textContent=t}
  function render(){
    set('#tPrayer',tr('prayer')); set('#tTitle',tr('radio_title')); $('#hint').textContent=playing?tr('tap_pause'):tr('tap_listen');
    set('#aTitle',tr('addresses_title')); set('#aHint',tr('addresses_hint')); $('#q').placeholder=tr('search_hint');
    set('#tNr',tr('nav_radio')); set('#tNb',tr('nav_bible')); set('#tNs',tr('social')); set('#tNa',tr('nav_addresses')); set('#tNm',tr('nav_menu'));
    set('#tMr',tr('menu_radio')); set('#tMip',tr('ipda_rp')); set('#tCultos',tr('services')); set('#tMa',tr('menu_addresses')); set('#tMco',tr('contact')); set('#tTalk',tr('talk_to_us')); set('#tMb',tr('menu_bible')); set('#tMab',tr('about')); set('#tPriv',tr('privacy')); set('#tBack',tr('back'));
    set('#fTitle',tr('feedback')); set('#fMsg',tr('feedback_msg')); set('#fOpenT',tr('feedback_open')); set('#fClose',tr('close'));
    set('#tCopy',tr('copy')); set('#tShare',tr('share')); set('#tRec',tr('recent')); set('#tAll',tr('all_books')); set('#tFs',tr('font_size'));
    $('#nRa').className=page==='radio'?'sel':''; $('#nBi').className=page==='bible'?'sel':''; $('#nAd').className=page==='addr'?'sel':'';
    ['Ra','Bi'].forEach(function(k,i){$('#m'+k).className='lt'+(page===['radio','bible'][i]?' sel':'')});
    $('#bLang').innerHTML=flag(lang,28);
    $('#lmenu').innerHTML=[['pt','Português'],['en','English'],['es','Español']].map(function(l){return '<button data-l="'+l[0]+'" class="'+(l[0]===lang?'cur':'')+'">'+flag(l[0],26)+'<span>'+l[1]+'</span></button>'}).join('');
    [].forEach.call(root.querySelectorAll('#lmenu button'),function(b){b.onclick=function(e){e.stopPropagation();lang=b.dataset.l;$('#lmenu').classList.remove('on');render();filter();renderBible(false)}});
    $('#bDark').innerHTML=root.classList.contains('dark')?I.sun:I.moon;
    $('#play').innerHTML=playing?I.pause:I.play;
    set('#tMs',tr('social')); set('#tMore',tr('more')); set('#tRead',tr('read_chapter'));
    renderVotd();
  }
  function go(p){
    page=p; closeAll();
    ['Radio','Addr','Bible'].forEach(function(n,i){$('#pg'+n).classList.toggle('on',p===['radio','addr','bible'][i])});
    if(p!=='bible')setC(0);
    if(p==='bible')openBible();
    render();
  }
  // ----- camadas (menu, livros, folhas) -----
  function openLayer(id,light){closeAll(true);overlay=id;$(id).classList.add('on');$('#scrim').classList.toggle('light',!!light);$('#scrim').classList.add('on')}
  function closeAll(keep){
    ['#drawer','#books','#shCh','#shAp'].forEach(function(s){$(s).classList.remove('on')});
    $('#lmenu').classList.remove('on');$('#bkMenu').classList.remove('on');
    if(!keep){$('#scrim').classList.remove('on');overlay=null}
  }
  $('#dX').onclick=function(){closeAll()}; $('#scrim').onclick=function(){closeAll()};
  $('#mRa').onclick=function(){go('radio')}; $('#mAd').onclick=function(){closeAll();window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Igreja Pentecostal Deus é Amor'),'_blank','noopener')}; $('#mBi').onclick=function(){go('bible')};
  function expander(btn,panel){$(btn).onclick=function(){$(btn).classList.toggle('open');$(panel).classList.toggle('open')}}
  expander('#mSo','#soc'); expander('#mIp','#ipdasoc'); expander('#mCo','#cosoc');
  $('#cultosLink').onclick=function(e){e.preventDefault();closeAll();toast(tr('coming_soon'))};
  $('#cfoLink').onclick=function(e){e.preventDefault();window.open(CFO_WA,'_blank','noopener')};
  $('#contactLink').onclick=function(e){e.preventDefault();window.open(CONTACT_FORM,'_blank','noopener')};
  $('#mAb').onclick=function(){closeAll()};
  $('#nRa').onclick=function(){go('radio')}; $('#nAd').onclick=function(){go('addr')}; $('#nBi').onclick=function(){go('bible')};
  $('#nSo').onclick=function(){openLayer('#drawer');$('#mSo').classList.add('open');$('#soc').classList.add('open')};
  $('#nMe').onclick=function(){openLayer('#drawer')};
  $('#dBack').onclick=function(e){e.preventDefault();go('radio')};
  $('#bLang').onclick=function(e){e.stopPropagation();$('#lmenu').classList.toggle('on')};
  $('#bDark').onclick=function(){root.classList.toggle('dark');render();applyTheme()};
  $('#bFb').onclick=function(){$('#dlg').classList.add('on')}; $('#fClose').onclick=function(){$('#dlg').classList.remove('on')};
  $('#dlg').onclick=function(e){if(e.target.id==='dlg')$('#dlg').classList.remove('on')};
  // deslizar para fechar menus
  function swipeClose(el,dir){var x0=null;el.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});el.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(dx*dir>50)closeAll();x0=null})}
  swipeClose($('#drawer'),1); swipeClose($('#books'),-1);

  // ----- rádio -----
  var lastVol=1;
  function muteIcon(){var v=+$('#vol').value;$('#mute').innerHTML=v===0?I.voff:I.vdown}
  $('#vol').oninput=function(){if(audio)audio.volume=+this.value;if(+this.value>0)lastVol=+this.value;muteIcon()};
  $('#mute').onclick=function(){var v=$('#vol');if(+v.value>0){lastVol=+v.value;v.value=0}else{v.value=lastVol||1}if(audio)audio.volume=+v.value;muteIcon()};
  $('#play').onclick=function(){
    if(!audio){audio=new Audio();audio.preload='none';audio.volume=+$('#vol').value;audio.addEventListener('error',function(){playing=false;render()})}
    if(playing){audio.pause();audio.src='';playing=false;render();return}
    audio.src=STREAM; audio.play().then(function(){playing=true;render()}).catch(function(){playing=false;render()});
  };
  // ----- endereços -----
  function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function filter(){
    var q=norm($('#q').value.trim()),r=$('#res');
    if(q.length<2){r.innerHTML='';return}
    var list=D.addr.filter(function(a){return norm(a.c+' '+a.n+' '+a.a).indexOf(q)>-1});
    if(!list.length){r.innerHTML='<div class="pmsg">'+esc(tr('search_empty'))+'</div>';return}
    r.innerHTML=list.map(function(a,i){return '<a class="acard" style="animation-delay:'+Math.min(i,8)*40+'ms" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a.a)+'"><div class="ci">'+I.pinf+'</div><div class="tx"><b>'+esc(a.n)+'</b><span class="ad">'+esc(a.a)+'</span><span class="om">'+esc(tr('open_maps'))+'</span></div>'+I.chev+'</a>'}).join('');
  }
  $('#q').oninput=filter;

  // ----- barras que diminuem (com mola) -----
  var C=0,small=false,collapsedOnce=false,idle=null,raf=null,endT=null;
  function setC(v){C=Math.max(0,Math.min(1,v));root.style.setProperty('--c',C.toFixed(4));var s=C>0.5;if(s!==small){small=s;root.classList.toggle('small',s)}}
  function spring(to,vel){
    cancelAnimationFrame(raf);var x=C,v=vel||0,k=210,d=26,t0=performance.now();
    if(to>=1)collapsedOnce=true;
    (function step(t){var dt=Math.min(.032,(t-t0)/1000);t0=t;var a=-k*(x-to)-d*v;v+=a*dt;x+=v*dt;setC(x);
      if(Math.abs(x-to)>.002||Math.abs(v)>.01)raf=requestAnimationFrame(step);else setC(to)})(t0);
  }
  function restartIdle(){clearTimeout(idle);if(!collapsedOnce||page!=='bible')return;idle=setTimeout(function(){if(sel.length||selWord||overlay)return;if($('#bs').scrollTop<40)return;if(C<1)spring(1)},3000)}
  function expand(){spring(0);restartIdle()}
  [$('#bar'),$('#pill')].forEach(function(el){el.addEventListener('click',function(e){if(small){e.preventDefault();e.stopPropagation();expand()}},true)});
  var lastTop=0,lastT=0,speed=0;
  $('#bs').addEventListener('scroll',function(){
    var top=this.scrollTop,d=top-lastTop,now=performance.now();speed=d/Math.max(1,now-lastT);lastTop=top;lastT=now;
    cancelAnimationFrame(raf);setC(top<=0?0:C+d/90);if(C>=1)collapsedOnce=true;
    clearTimeout(endT);endT=setTimeout(function(){if(C>0&&C<1)spring(C+speed*.15>.5?1:0,speed*-.5);restartIdle()},120);
    restartIdle();
  },{passive:true});

  // ----- Bíblia -----
  function T(){var i=theme;if(i===null||i===undefined)i=root.classList.contains('dark')?6:0;return i}
  function applyTheme(){var th=THEMES[T()],p=$('#pgBible');p.style.setProperty('--tbg',th[0]);p.style.setProperty('--tfg',th[1]);p.classList.toggle('tdark',!!th[2])}
  function chapters(){return bible&&bible[book]?bible[book].chapters:[]}
  function openBible(){
    applyTheme();
    if(bible||loading){renderBible(false);return}
    loading=true;$('#bs').innerHTML='<div class="bload">…</div>';renderHead();
    fetch('assets/blivre.json').then(function(r){return r.json()}).then(function(j){bible=j;loading=false;openChapter(book,chap)}).catch(function(){loading=false;$('#bs').innerHTML='<div class="bload">—</div>'});
  }
  function renderHead(){set('#bName',BOOKS[book][1]);set('#bCapT',tr('chapter_short')+' '+chap)}
  function openChapter(b,c,verse){
    book=Math.max(0,Math.min(65,b));var n=chapters().length||1;chap=Math.max(1,Math.min(n,c));
    sel=[];selWord=null;recent=[book].concat(recent.filter(function(x){return x!==book})).slice(0,8);
    store('recent',recent);store('last',[book,chap]);
    renderBible(true);
    if(verse){var el=$('#bv'+verse),bs=$('#bs');if(el){bs.scrollTo({top:el.offsetTop-bs.clientHeight*0.3,behavior:'smooth'});sel=[verse];paintSel()}}
    else $('#bs').scrollTop=0;
    spring(0);
  }
  function renderBible(anim){
    if(!bible)return;renderHead();var bs=$('#bs'),vs=chapters()[chap-1]||[];
    bs.style.setProperty('--fs',font+'px');
    var h='';
    vs.forEach(function(t,i){var v=i+1,vm=marks[book+'.'+chap+'.'+v],w=0;
      h+='<p class="bv" id="bv'+v+'" data-v="'+v+'"><sup>'+v+'</sup>'+t.split(/(\s+)/).map(function(tok){if(!tok.trim())return tok;var wm=marks[book+'.'+chap+'.'+v+'.'+w];var m=wm!==undefined?wm:vm;return '<span class="w'+(m!==undefined?' m'+m:'')+'" data-w="'+(w++)+'">'+esc(tok)+'</span>'}).join('')+'</p>'});
    h+='<div class="bnote">'+esc(tr('bible_hint'))+'</div><div class="bnote" style="font-size:11px">'+esc(CREDIT)+'</div>';
    h+='<div class="bnav">'+((chap>1||book>0)?'<button id="bPrev">'+I.chevl+esc(tr('prev_ch'))+'</button>':'<span></span>')+((chap<chapters().length||book<65)?'<button id="bNext">'+esc(tr('next_ch'))+I.chev+'</button>':'')+'</div>';
    bs.innerHTML=h;
    if(anim){bs.classList.remove('in');void bs.offsetWidth;bs.classList.add('in')}
    var p=$('#bPrev'),n=$('#bNext');
    if(p)p.onclick=function(e){e.stopPropagation();if(chap>1)openChapter(book,chap-1);else openChapter(book-1,(bible[book-1].chapters||[]).length)};
    if(n)n.onclick=function(e){e.stopPropagation();if(chap<chapters().length)openChapter(book,chap+1);else openChapter(book+1,1)};
    paintSel();
  }
  function paintSel(){
    [].forEach.call(root.querySelectorAll('.bv'),function(p){p.classList.toggle('sel',sel.indexOf(+p.dataset.v)>-1)});
    [].forEach.call(root.querySelectorAll('.bv .w.sel'),function(w){w.classList.remove('sel')});
    if(selWord){var w=root.querySelector('#bv'+selWord[0]+' [data-w="'+selWord[1]+'"]');if(w)w.classList.add('sel')}
    var has=sel.length>0||!!selWord;$('#pgBible').classList.toggle('hassel',has);
    set('#mpLb',selWord?tr('word'):tr('verse'));
  }
  // toque no versículo / segurar na palavra
  var pressT=null,pressed=false;
  $('#bs').addEventListener('pointerdown',function(e){var w=e.target.closest('.w');pressed=false;if(!w)return;var p=w.closest('.bv');
    pressT=setTimeout(function(){pressed=true;vib();sel=[];selWord=[+p.dataset.v,+w.dataset.w];paintSel();expand()},450)});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){$('#bs').addEventListener(ev,function(){clearTimeout(pressT)})});
  $('#bs').addEventListener('scroll',function(){clearTimeout(pressT)},{passive:true});
  $('#bs').addEventListener('contextmenu',function(e){if(e.target.closest('.bv'))e.preventDefault()});
  $('#bs').addEventListener('click',function(e){
    if(pressed){pressed=false;return}
    var p=e.target.closest('.bv');if(!p){expand();return}
    vib();var v=+p.dataset.v;selWord=null;var i=sel.indexOf(v);if(i>-1)sel.splice(i,1);else sel.push(v);paintSel();expand();
  });
  [].forEach.call(root.querySelectorAll('.mcolors button'),function(b){b.onclick=function(){
    var m=+b.dataset.m;
    if(selWord){var k=book+'.'+chap+'.'+selWord[0]+'.'+selWord[1];if(m<0)delete marks[k];else marks[k]=m}
    else sel.forEach(function(v){var k=book+'.'+chap+'.'+v;if(m<0){delete marks[k];Object.keys(marks).forEach(function(x){if(x.indexOf(k+'.')===0)delete marks[x]})}else marks[k]=m});
    store('marks',marks);var top=$('#bs').scrollTop;sel=[];selWord=null;renderBible(false);$('#bs').scrollTop=top;
  }});
  $('#mpHd').onclick=function(){sel=[];selWord=null;paintSel()};
  function selText(){
    var vs=selWord?[selWord[0]]:sel.slice().sort(function(a,b){return a-b});if(!vs.length)return '';
    var arr=chapters()[chap-1],text=vs.map(function(v){return arr[v-1].trim()}).join(' ');
    var spec=vs.length===1?''+vs[0]:(vs[vs.length-1]-vs[0]===vs.length-1?vs[0]+'-'+vs[vs.length-1]:vs.join(','));
    return '“'+text+'”\n'+BOOKS[book][1]+' '+chap+':'+spec+' (BLIVRE)\n'+SHARE+'?r='+BOOKS[book][0]+'.'+chap+'.'+spec;
  }
  function toast(t){var el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('on')},1800)}
  function copyText(t){if(navigator.clipboard)return navigator.clipboard.writeText(t);var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();return Promise.resolve()}
  $('#mCopy').onclick=function(){copyText(selText()).then(function(){toast(tr('copied'))});sel=[];selWord=null;paintSel()};
  $('#mShare').onclick=function(){var t=selText();if(navigator.share)navigator.share({text:t}).catch(function(){});else copyText(t).then(function(){toast(tr('copied'))});sel=[];selWord=null;paintSel()};
  // livros
  function renderBooks(){
    set('#bkT',showRecent?tr('recent'):tr('bible_title'));
    var h='';function item(i){return '<button data-b="'+i+'" class="'+(i===book?'on':'')+'"><i></i>'+esc(BOOKS[i][1])+'</button>'}
    if(showRecent){h=recent.length?recent.map(item).join(''):'<div class="empty">'+esc(tr('no_recent'))+'</div>'}
    else{h='<div class="sec">'+esc(tr('old_t').toUpperCase())+'</div>';for(var i=0;i<39;i++)h+=item(i);h+='<div class="sec">'+esc(tr('new_t').toUpperCase())+'</div>';for(i=39;i<66;i++)h+=item(i)}
    $('#blist').innerHTML=h;
    [].forEach.call(root.querySelectorAll('#blist button'),function(b){b.onclick=function(){closeAll();openChapter(+b.dataset.b,1)}});
  }
  $('#bBooks').onclick=$('#bName').onclick=function(){renderBooks();openLayer('#books',true);var on=root.querySelector('#blist .on'),bl=$('#blist');if(on)bl.scrollTop=on.offsetTop-bl.clientHeight/2};
  $('#bkX').onclick=function(){closeAll()};
  $('#bkDots').onclick=function(e){e.stopPropagation();$('#bkMenu').classList.toggle('on')};
  [].forEach.call(root.querySelectorAll('#bkMenu button'),function(b){b.onclick=function(){showRecent=b.dataset.r==='1';$('#bkMenu').classList.remove('on');renderBooks()}});
  root.addEventListener('click',function(){$('#lmenu').classList.remove('on');$('#bkMenu').classList.remove('on')});
  // capítulos
  $('#bCap').onclick=function(){if(!bible)return;set('#chT',BOOKS[book][1]+' · '+tr('choose_chapter'));var n=chapters().length,h='';for(var i=1;i<=n;i++)h+='<button class="'+(i===chap?'on':'')+'" data-c="'+i+'">'+i+'</button>';$('#cgrid').innerHTML=h;
    [].forEach.call(root.querySelectorAll('#cgrid button'),function(b){b.onclick=function(){closeAll();openChapter(book,+b.dataset.c)}});openLayer('#shCh')};
  // aparência
  function renderAp(){set('#fVal',font);var cur=T();$('#trow').innerHTML=THEMES.map(function(th,i){return '<button class="tcard'+(th[2]?' dk':'')+(i===cur?' on':'')+'" data-t="'+i+'" style="background:'+th[0]+';color:'+th[1]+'"><i style="width:70px;background:'+th[1]+'"></i><i style="width:56px;background:'+th[1]+'"></i><i style="width:70px;background:'+th[1]+'"></i><i style="width:46px;background:'+th[1]+'"></i><span class="ck" style="border-color:'+th[1]+'40">'+I.check+'</span></button>'}).join('');
    [].forEach.call(root.querySelectorAll('.tcard'),function(b){b.onclick=function(){vib();theme=+b.dataset.t;store('theme',theme);applyTheme();renderAp()}})}
  $('#fab').onclick=function(){renderAp();openLayer('#shAp')};
  function setFont(v){font=Math.max(14,Math.min(36,v));store('font',font);$('#bs').style.setProperty('--fs',font+'px');set('#fVal',font);vib()}
  $('#fMinus').onclick=function(){setFont(font-2)}; $('#fPlus').onclick=function(){setFont(font+2)};

  // ----- Versículo do Dia -----
  var V=null,likes=null;
  function today(){var d=new Date();if(d.getHours()<7)d.setDate(d.getDate()-1);return {key:d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),n:Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}}
  function fmt(n){function one(v){var s=v.toFixed(1).replace('.',',');return s.slice(-2)===',0'?s.slice(0,-2):s}if(n>=1e6)return one(n/1e6)+' mi';if(n>=1e4)return one(n/1e3)+' mil';return ''+n}
  function liked(){return !!store('liked_'+today().key)}
  function likeHtml(){var l=liked(),n=likes===null?(l?1:0):likes+(l&&!SB_URL?0:0);return (l?'<span class="on">'+I.heartf+'</span>':I.heart)+'<span>'+fmt(n)+'</span>'}
  function renderVotd(){
    var t=today(),r=D.votd[(t.n*7919)%D.votd.length];V={b:r[0],c:r[1],v:r[2],text:r[3],key:t.key};
    var ref=BOOKS[V.b][1]+' '+V.c+':'+V.v+' BLIVRE';
    ['#vL','#vfL'].forEach(function(s){set(s,tr('votd'))});['#vR','#vfR'].forEach(function(s){set(s,ref)});['#vT','#vfT'].forEach(function(s){set(s,V.text)});
    $('#vLike').innerHTML=likeHtml();$('#vfLike').innerHTML=likeHtml();
  }
  function loadLikes(){if(!SB_URL)return;fetch(SB_URL+'/rest/v1/rpc/verse_like_count',{method:'POST',headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({d:today().key})}).then(function(r){return r.json()}).then(function(n){likes=+n||0;renderVotd()}).catch(function(){})}
  function toggleLike(e){e.stopPropagation();vib();var l=!liked();store('liked_'+today().key,l);if(likes!==null)likes=Math.max(0,likes+(l?1:-1));renderVotd()}
  $('#vLike').onclick=toggleLike;$('#vfLike').onclick=toggleLike;
  function openFull(){$('#vfull').classList.add('on')}
  $('#votd').onclick=openFull;$('#vMore').onclick=function(e){e.stopPropagation();openFull()};
  $('#vfBack').onclick=function(){$('#vMenu').classList.remove('on');$('#vfull').classList.remove('on')};
  $('#vfMore').onclick=function(e){e.stopPropagation();$('#vMenu').classList.toggle('on')};
  $('#vfull').addEventListener('click',function(e){if(!e.target.closest('#vMenu,#vfMore'))$('#vMenu').classList.remove('on')});
  $('#vRead').onclick=function(){$('#vMenu').classList.remove('on');$('#vfull').classList.remove('on');go('bible');
    (function wait(){if(bible){openChapter(V.b,V.c,V.v)}else setTimeout(wait,150)})()};
  // troca às 7h, igual ao app
  (function mid(){var d=new Date(),n=new Date(d.getFullYear(),d.getMonth(),d.getDate()+(d.getHours()<7?0:1),7,0,2);setTimeout(function(){renderVotd();loadLikes();mid()},n-d)})();

  render(); loadLikes();
})();
