(() => {
  const local = location.origin === 'http://127.0.0.1:4179';
  const service = local ? location.origin : ''; // Set the HTTPS service origin after verification.
  if (!service) return;
  const wa = document.querySelector('#whatsapp-quick-chat');
  const launcher = document.createElement('button');
  launcher.id = 'web-chat';
  launcher.innerHTML = '<svg aria-hidden="true" class="icon"><use href="#i-chat"/></svg><span></span>';
  launcher.setAttribute('aria-controls','support-window');
  launcher.setAttribute('aria-expanded','false');
  const panel = document.createElement('section');
  panel.id='support-window';
  panel.hidden=true;
  panel.innerHTML='<header><strong dir="auto"></strong><button type="button">×</button></header><iframe referrerpolicy="no-referrer"></iframe><a target="_blank" rel="noopener noreferrer"></a>';
  const frame=panel.querySelector('iframe'), close=panel.querySelector('button'), link=panel.querySelector('a');
  function translate(){
    const ar=document.documentElement.lang==='ar';
    launcher.querySelector('span').textContent=ar?'محادثة مباشرة':'Live chat';
    panel.querySelector('strong').textContent=frame.title=ar?'دعم الهدهد':'alhudahuda Support';
    close.setAttribute('aria-label',ar?'إغلاق':'Close chat');
    link.textContent=ar?'تواصل عبر واتساب':'Chat on WhatsApp';
    link.href=wa.href;
    if(frame.src)frame.contentWindow?.postMessage({lang:ar?'ar':'en'},service);
  }
  function toggle(open){
    panel.hidden=!open;
    launcher.setAttribute('aria-expanded',String(open));
    if(open && !frame.src)frame.src=service+'/widget?lang='+document.documentElement.lang;
    (open?close:launcher).focus();
  }
  launcher.onclick=()=>toggle(panel.hidden);
  close.onclick=()=>toggle(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)});
  window.addEventListener('message',e=>{
    if(e.origin===service && e.source===frame.contentWindow && e.data==='close-chat')toggle(false);
  });
  document.body.append(launcher,panel);
  translate();
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
