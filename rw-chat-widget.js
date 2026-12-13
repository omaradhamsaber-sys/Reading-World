/* AI Support / BE THE LIGHT — interface integration, Developed by POP */
(function () {
  'use strict';
  const E = window.RWChatEngine;
  if (!E || document.getElementById('rw-chat-root')) return;
  const catalog = typeof books !== 'undefined' && Array.isArray(books) ? books : [];
  const home = document.body.dataset.page === 'home' && document.querySelector('#home .hero');
  const root = document.createElement('aside');
  root.id = 'rw-chat-root';
  root.className = home ? 'rw-inline' : 'rw-floating';
  root.setAttribute('aria-label', 'AI Support — BE THE LIGHT');
  root.innerHTML = `<section class="rw-panel" id="rw-chat-panel" ${home ? '' : 'hidden'} aria-label="AI Support">
    <div class="rw-brand-side">
      <img class="rw-mark" src="rw-be-the-light.svg" alt="BE THE LIGHT lightbulb logo" width="150" height="150">
      <span class="rw-kicker">READING WORLD / AI</span>
      <h2>BE THE LIGHT</h2><p>Your next chapter, illuminated.</p>
      <div class="rw-side-line"></div><p class="rw-side-copy">Discover books, explore your interests and get help with your reading journey.</p>
      <span class="rw-side-tag">Local + Gemini</span>
    </div>
    <div class="rw-chat-main">
      <div class="rw-top"><div class="rw-heading"><img src="rw-be-the-light.svg" alt="" width="48" height="48"><div><strong>AI Support</strong><small>BE THE LIGHT · عربي / English</small></div></div><button type="button" class="rw-close" ${home ? 'hidden' : ''} aria-label="Close chat">×</button></div>
      <div class="rw-controls"><div class="rw-engine"><label for="rw-chat-mode">Engine</label><select id="rw-chat-mode"><option value="local">Local · Offline</option><option value="gemini">Gemini · Online</option></select></div><button type="button" class="rw-clear" aria-label="Reset conversation">Reset</button><span class="rw-status" role="status">Local engine ready · Offline</span></div>
      <div class="rw-messages" role="log" aria-live="polite" aria-label="Conversation" tabindex="0"></div>
      <div class="rw-suggestions" aria-label="Suggested questions"><button type="button">رشحلي كتاب وأنا زهقان</button><button type="button">Beginner science books</button><button type="button">How do recommendations work?</button><button type="button">POP!</button></div>
      <form class="rw-form"><label class="rw-sr-only" for="rw-chat-input">Your message</label><textarea id="rw-chat-input" dir="auto" placeholder="Ask about books… / اسألني عن الكتب" rows="2" maxlength="600" required></textarea><div class="rw-actions"><span class="rw-credit">Developed by <strong>POP</strong></span><button type="submit" class="rw-send">Send <span aria-hidden="true">↗</span></button></div></form>
      <p class="rw-note">Local stays on this device. Gemini sends your question to Google. Do not share passwords.</p>
    </div>
  </section><button type="button" class="rw-launch" ${home ? 'hidden' : ''} aria-controls="rw-chat-panel" aria-expanded="false"><img src="rw-be-the-light.svg" alt="" width="40" height="40"> AI Support <span aria-hidden="true">✦</span></button>`;
  if (home) home.after(root); else document.body.append(root);
  const q = s => root.querySelector(s);
  const panel = q('.rw-panel'), launch = q('.rw-launch'), input = q('textarea'), status = q('.rw-status'), mode = q('select'), log = q('.rw-messages'), send = q('.rw-send');
  let prefs = {}, busy = false, epoch = 0, controller = null;
  const nav = document.querySelector('header nav');
  const navButton = document.createElement('button');
  navButton.type = 'button'; navButton.className = 'rw-nav-ai'; navButton.textContent = 'Your AI Assistant'; navButton.setAttribute('aria-controls', 'rw-chat-panel');
  if (nav) { const before = nav.querySelector('[data-view="help"], [data-view="about"]'); nav.insertBefore(navButton, before || null); }
  function show(open) {
    if (home) { root.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'}); input.focus({preventScroll:true}); return; }
    panel.hidden = !open; launch.setAttribute('aria-expanded', String(open)); navButton.setAttribute('aria-expanded', String(open));
    if(open) input.focus({preventScroll:true}); else launch.focus({preventScroll:true});
  }
  navButton.onclick = () => show(true); launch.onclick = () => show(panel.hidden); q('.rw-close').onclick = () => show(false);
  root.addEventListener('keydown', e => { if(e.key === 'Escape' && !home && !panel.hidden) show(false); });
  function add(text, who, engine) {
    const box = document.createElement('div'); box.className = 'rw-message' + (who === 'user' ? ' rw-user' : '');
    if(engine){const caption=document.createElement('small');caption.textContent=engine;box.append(caption);}
    const content=document.createElement('div');for(const line of text.split('\n')){const item=document.createElement('div');item.dir='auto';item.textContent=line||' ';content.append(item);}box.append(content);log.append(box);
    while(log.children.length>40)log.firstChild.remove(); log.scrollTop=log.scrollHeight; return box;
  }
  function welcome(){add('أهلًا! أنا BE THE LIGHT، مساعدك في Reading World. قولي بتحب تقرأ إيه أو مودك عامل إزاي.\nHi! Find your next book with me.','bot','AI Support · Local welcome');}
  function ready(){status.textContent=mode.value==='local'?'Local engine ready · Offline':'Gemini selected · Not connected yet';}
  function setBusy(v){busy=v;send.disabled=v;mode.disabled=v;send.textContent=v?'Preparing…':'Send ↗';}
  function waiting(online){const box=add('', 'bot', online?'Gemini · Request in progress':'Local engine · Preparing reply');box.classList.add('rw-waiting');box.lastChild.innerHTML='<span class="rw-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="rw-sr-only">Preparing response</span>';return box;}
  q('.rw-clear').onclick=()=>{epoch++;controller?.abort();controller=null;prefs={};setBusy(false);log.replaceChildren();welcome();ready();};
  mode.onchange=ready;
  root.querySelectorAll('.rw-suggestions button').forEach(b=>b.onclick=()=>{input.value=b.textContent;input.focus({preventScroll:true});});
  input.addEventListener('keydown', e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!busy)q('form').requestSubmit();}});
  const wait = ms => new Promise(resolve=>setTimeout(resolve,ms));
  function failure(data){const code=data?.error, http=data?.upstream_status; if(code==='gemini_not_configured')return 'check API key and PHP cURL';if(code==='local_rate_limit'||http===429)return 'API quota / rate limit';if(http===401||http===403)return 'API key or access denied';if(http===404)return 'model not available';if(http===400)return 'API request rejected';return 'connection unavailable';}
  q('form').addEventListener('submit',async e=>{
    e.preventDefault(); const message=input.value.trim(); if(!message||busy)return;
    const turn=++epoch, fixed=E.presetReply(message)!==null, online=mode.value==='gemini'&&!fixed; input.value=''; add(message,'user'); setBusy(true);
    const indicator=waiting(online); status.textContent=online?'Contacting Gemini…':'Preparing local reply…';
    const start=Date.now(); let timer=null;
    try {
      const local=E.answer(message,catalog,prefs); prefs=local.prefs||{};
      let text=local.text, label=fixed?'Local · Preset reply':'Local Engine · Offline', nextStatus=fixed?'Preset reply · Local':'Local engine ready · Offline';
      if(online){
        const abort=new AbortController(); controller=abort; timer=setTimeout(()=>abort.abort(),16000);
        try {const res=await fetch('rw-chat-api.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message}),signal:abort.signal,credentials:'same-origin',cache:'no-store'});const data=await res.json();if(res.ok&&data.ok&&data.reply){text=data.reply;label=data.model||'Gemini';nextStatus='Gemini connected · Online';}else{label='Local fallback · Gemini unavailable';nextStatus='Gemini unavailable — '+failure(data);}}
        catch(err){label='Local fallback · Gemini unavailable';nextStatus='Gemini unavailable — connection failed';}
      }
      // UX pacing, not model inference time: local retrieval remains rule-based.
      await wait(Math.max(0, 1450-(Date.now()-start)));
      if(turn!==epoch)return; indicator.remove();add(text,'bot',label);status.textContent=nextStatus;
    } catch(err){if(turn===epoch){indicator.remove();add('Please try again. / حاول مرة تانية.','bot','AI Support');status.textContent='Could not prepare reply';}}
    finally{clearTimeout(timer);if(turn===epoch){controller=null;setBusy(false);if(!panel.hidden)input.focus({preventScroll:true});}}
  });
  welcome();
})();
