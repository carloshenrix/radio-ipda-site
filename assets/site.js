(function(){
  var EMAIL='carloshenri_@outlook.com';
  var T={pt:{},
  en:{nav_features:'Features',nav_privacy:'Privacy',nav_policy:'Privacy Policy',
   h1:'IPDA 106.03 SJRP on your phone',
   hero_p:'Listen to the live programming of the Igreja Pentecostal Deus é Amor radio, get notified when a program is about to start and find the church closest to you by city or neighborhood.',
   cta1:'Discover the app',cta2:'Contact us',soon:'Official app · Coming soon to Google Play.',
   f_title:'Everything you need',f_sub:'Simple, light and no sign-up.',
   f1t:'Live radio',f1p:'Listen to Rádio IPDA and keep listening with the screen locked or while using other apps.',
   f2t:'Program alerts',f2p:'A weekly notification when a live program is about to start. You can turn it off in your phone settings.',
   f3t:'Find a church',f3p:'Type your city or neighborhood and see church addresses, with directions on Google Maps or Waze.',
   f5t:'Holy Bible',f5p:'Complete Bible with reading themes, adjustable text size, verse and word highlights, and sharing with a link.',
   f4t:'3 languages',f4p:'Portuguese, English and Spanish.',
   g_title:'Get to know our church',g_sub:'A place of faith, welcome and fellowship.',
   l_title:'Location',l_sub:'Find',l_link:'Go to map',
   p_title:'Your privacy',p_sub:'No ads, no tracking and no account.',
   p1:'We do not ask for your name, e-mail, phone or password.',
   p2:'Location is optional and used only for temperature, city and directions to the church.',
   p3:'We have no server of our own that stores user data.',
   p_btn:'Read the full policy',
   c_title:'Contact us',c_subject:'Subject',c_msg:'Message',c_hint:'Include details that help our team respond accurately.',
   c_mail:'E-mail',c_opt:'(optional)',c_agree:'Do you agree with our',c_policy:'friendly privacy policy',c_send:'Send message',
   m_agree:'Check the box to agree with the privacy policy before sending.',m_fields:'Please fill in the subject and the message.',
   m_ok:'Your e-mail app was opened with the message ready. Just confirm sending there. If nothing opened, write to '+EMAIL+'.'},
  es:{nav_features:'Funciones',nav_privacy:'Privacidad',nav_policy:'Política de Privacidad',
   h1:'IPDA 106.03 SJRP en tu celular',
   hero_p:'Escucha la programación en vivo de la radio de la Igreja Pentecostal Deus é Amor, recibe un aviso cuando un programa esté por comenzar y encuentra la iglesia más cercana por ciudad o barrio.',
   cta1:'Conoce la app',cta2:'Contáctanos',soon:'App oficial · Próximamente en Google Play.',
   f_title:'Todo lo que necesitas',f_sub:'Simple, liviana y sin registro.',
   f1t:'Radio en vivo',f1p:'Escucha Rádio IPDA y sigue escuchando con la pantalla bloqueada o usando otras apps.',
   f2t:'Avisos de programas',f2p:'Una notificación semanal cuando un programa en vivo está por comenzar. Puedes desactivarla en los ajustes del celular.',
   f3t:'Encuentra una iglesia',f3p:'Escribe tu ciudad o barrio y mira las direcciones de las iglesias, con ruta en Google Maps o Waze.',
   f5t:'Santa Biblia',f5p:'Biblia completa con temas de lectura, tamaño de letra ajustable, marcado de versículos y palabras, y compartir con enlace.',
   f4t:'3 idiomas',f4p:'Portugués, inglés y español.',
   g_title:'Conoce nuestra iglesia',g_sub:'Un lugar de fe, acogida y comunión.',
   l_title:'Ubicación',l_sub:'Encuentra la',l_link:'Ir al mapa',
   p_title:'Tu privacidad',p_sub:'Sin anuncios, sin rastreo y sin cuenta.',
   p1:'No pedimos nombre, correo, teléfono ni contraseña.',
   p2:'La ubicación es opcional y se usa solo para temperatura, ciudad y ruta hasta la iglesia.',
   p3:'No tenemos servidor propio que guarde datos de los usuarios.',
   p_btn:'Leer la política completa',
   c_title:'Contáctanos',c_subject:'Asunto',c_msg:'Mensaje',c_hint:'Incluye detalles que ayuden a nuestro equipo a responder con precisión.',
   c_mail:'Correo electrónico',c_opt:'(opcional)',c_agree:'¿Estás de acuerdo con nuestra',c_policy:'política de privacidad amigable',c_send:'Enviar mensaje',
   m_agree:'Marca la casilla para aceptar la política de privacidad antes de enviar.',m_fields:'Completa el asunto y el mensaje.',
   m_ok:'Se abrió tu app de correo con el mensaje listo. Solo confirma el envío allí. Si no se abrió nada, escribe a '+EMAIL+'.'}};
  T.pt.m_agree='Marque a caixa para concordar com a política de privacidade antes de enviar.';
  T.pt.m_fields='Preencha o assunto e a mensagem.';
  T.pt.m_ok='Abrimos o seu aplicativo de e-mail com a mensagem pronta. Falta só confirmar o envio lá. Se nada abriu, escreva para '+EMAIL+'.';
  var els=[].slice.call(document.querySelectorAll('[data-i18n]'));
  els.forEach(function(e){T.pt[e.dataset.i18n]=e.textContent});
  var lang='pt';
  function t(k){return (T[lang]&&T[lang][k])||T.pt[k]}
  function setLang(l){
    lang=l;
    document.documentElement.lang=l==='pt'?'pt-BR':l;
    els.forEach(function(e){e.textContent=t(e.dataset.i18n)});
    [].forEach.call(document.querySelectorAll('.flang button'),function(b){b.classList.toggle('on',b.dataset.lang===l)});
    [].forEach.call(document.querySelectorAll('.pol section'),function(s){s.classList.toggle('on',s.id===l)});
    var n=document.getElementById('c_note'); if(n){n.className='msg';n.textContent=''}
    try{localStorage.setItem('lang',l)}catch(x){}
  }
  [].forEach.call(document.querySelectorAll('.flang button'),function(b){b.onclick=function(){setLang(b.dataset.lang)}});
  var saved=null;try{saved=localStorage.getItem('lang')}catch(x){}
  if(saved==='en'||saved==='es')setLang(saved);

  // ----- formulário de contato -----
  var dlg=document.getElementById('contactDlg'); if(!dlg)return;
  var f=document.getElementById('contactForm'),chk=document.getElementById('c_agree'),send=document.getElementById('c_send'),note=document.getElementById('c_note');
  function show(cls,k){note.className='msg '+cls;note.textContent=t(k)}
  var open=document.getElementById('openContact');
  if(open)open.onclick=function(){if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')};
  document.getElementById('dlgClose').onclick=function(){dlg.close()};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  chk.onchange=function(){send.disabled=!chk.checked;if(chk.checked&&note.classList.contains('err'))note.className='msg'};
  f.onsubmit=function(e){
    e.preventDefault();
    if(!chk.checked){show('err','m_agree');return}          // só envia se concordar
    var sub=document.getElementById('c_subject').value.trim(),msg=document.getElementById('c_msg').value.trim(),mail=document.getElementById('c_mail').value.trim();
    if(!sub||!msg){show('err','m_fields');return}
    var body=msg+(mail?'\n\n'+(lang==='pt'?'E-mail para resposta: ':lang==='es'?'Correo para respuesta: ':'Reply e-mail: ')+mail:'');
    window.location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('[Site IPDA] '+sub)+'&body='+encodeURIComponent(body);
    show('ok','m_ok');
  };

  // Revela os blocos ao rolar para baixo; depois de aparecer, ficam visíveis.
  (function(){
    var els=[].slice.call(document.querySelectorAll('.reveal'));
    if(!els.length) return;
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
    var io=new IntersectionObserver(function(ents){
      ents.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
    },{threshold:.15, rootMargin:'0px 0px -8% 0px'});
    els.forEach(function(e){io.observe(e)});
  })();

})();
