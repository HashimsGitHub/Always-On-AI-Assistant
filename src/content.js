(() => {
  'use strict';
  const host = location.hostname;
  const provider = {"chatgpt.com":"chatgpt","claude.ai":"claude","gemini.google.com":"gemini","grok.com":"grok","copilot.microsoft.com":"copilot","chat.mistral.ai":"mistral","chat.deepseek.com":"deepseek","copilot.com":"copilot"}[host];
  if (!provider) return;
  const urls = {"ChatGPT":"https://chatgpt.com/","Claude":"https://claude.ai/","Gemini":"https://gemini.google.com/","Grok":"https://grok.com/","Copilot":"https://copilot.microsoft.com/","Mistral Vibe":"https://chat.mistral.ai/","DeepSeek":"https://chat.deepseek.com/"};
  const defaults = {compact:true, dim:false};
  let state = {...defaults}, root, panel, toggle, mode, dim, pending = false;
  const apply = () => {
    const html = document.documentElement;
    if (!html) return;
    html.dataset.caoProvider = provider;
    html.toggleAttribute('data-cao-compact', state.compact);
    html.toggleAttribute('data-cao-dim', state.dim && !document.hasFocus());
    if (mode) mode.textContent = state.compact ? 'Restore full UI' : 'Enable compact UI';
    if (dim) dim.checked = state.dim;
  };
  async function save(patch) {
    state = {...state,...patch}; apply();
    try { await chrome.storage.local.set(patch); }
    catch (error) { console.warn('Always-On-AI-Assistant: could not save preferences',error); }
  }
  function close() { if (panel) panel.hidden = true; if (toggle) toggle.setAttribute('aria-expanded','false'); }
  function mount() {
    if (!document.body) return;
    if (root?.isConnected) return;
    root = document.createElement('div');
    root.id = 'cao-overlay';
    const shadow = root.attachShadow({mode:'open'});
    const style = document.createElement('style');
    style.textContent = `
      :host { all:initial; position:fixed!important; top:8px!important; right:8px!important; z-index:999999!important; color-scheme:light dark; font:14px system-ui,sans-serif; }
      * { box-sizing:border-box; }
      button,a,label { font:inherit; color:inherit; }
      button,a { cursor:pointer; }
      button:focus-visible,a:focus-visible,input:focus-visible { outline:2px solid #14b8a6; outline-offset:2px; }
      #burger { width:36px;height:36px;border-radius:12px;border:1px solid #8886;background:light-dark(#ffffffe8,#242424e8);color:light-dark(#202124,#eee);box-shadow:0 2px 12px #0002;backdrop-filter:blur(12px);font-size:20px; }
      section { position:absolute;right:0;top:44px;width:min(245px,calc(100vw - 20px));padding:12px;max-height:calc(100vh - 60px);overflow-y:auto;border:1px solid #8885;border-radius:14px;background:light-dark(#fff,#222);color:light-dark(#202124,#eee);box-shadow:0 8px 30px #0003; }
      section[hidden] {display:none!important;}
      strong {display:block;margin-bottom:10px;}
      section button,section a {display:block;width:100%;text-align:left;border:0;background:transparent;text-decoration:none;padding:9px;border-radius:7px;}
      section button:hover,section a:hover {background:#8882;}
      label {display:flex;align-items:center;gap:8px;padding:9px 4px;}
      small {display:block;opacity:.7;padding:4px;}
      hr {border:0;border-top:1px solid #8884;}
    `;
    toggle = document.createElement('button');
    toggle.id='burger'; toggle.textContent='☰'; toggle.title='Always-On-AI-Assistant settings';
    toggle.setAttribute('aria-label',toggle.title); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-controls','cao-menu');
    panel = document.createElement('section'); panel.id='cao-menu'; panel.hidden=true; panel.setAttribute('aria-label','Overlay settings');
    const title=document.createElement('strong'); title.textContent='Always-On-AI-Assistant';
    mode=document.createElement('button'); mode.addEventListener('click',()=>{save({compact:!state.compact});close();});
    const hint=document.createElement('small'); hint.textContent='Alt + Shift + C';
    panel.append(title,mode,hint,document.createElement('hr'));
    for (const [name,url] of Object.entries(urls)) {
      const link=document.createElement('a'); link.href=url; link.textContent=name;
      if (({"chatgpt.com":"chatgpt","claude.ai":"claude","gemini.google.com":"gemini","grok.com":"grok","copilot.microsoft.com":"copilot","chat.mistral.ai":"mistral","chat.deepseek.com":"deepseek","copilot.com":"copilot"})[new URL(url).hostname]===provider) link.setAttribute('aria-current','page');
      link.addEventListener('click',e=>{e.preventDefault();location.assign(url);});
      panel.append(link);
    }
    const label=document.createElement('label'); dim=document.createElement('input'); dim.type='checkbox';
    dim.addEventListener('change',()=>save({dim:dim.checked}));
    label.append(dim,document.createTextNode('Dim when unfocused')); panel.append(document.createElement('hr'),label);
    toggle.addEventListener('click',()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));});
    shadow.append(style,toggle,panel); document.body.append(root); apply();
  }
  document.addEventListener('keydown',e=>{
    if(e.code==='KeyC' && e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && !e.repeat && !e.isComposing) {
      e.preventDefault(); e.stopPropagation(); save({compact:!state.compact}); close();
    } else if(e.key==='Escape' && panel && !panel.hidden) {close();toggle.focus();}
  },true);
  document.addEventListener('pointerdown',e=>{if(root && !e.composedPath().includes(root))close();},true);
  window.addEventListener('focus',apply); window.addEventListener('blur',()=>{close();apply();});
  chrome.storage.onChanged.addListener((changes,area)=>{
    if(area!=='local') return;
    for(const key of Object.keys(defaults)) if(changes[key]) state[key]=changes[key].newValue ?? defaults[key];
    apply();
  });
  // Keep selectors active across SPA navigation; restore controls if the app replaces its body.
  const observer = new MutationObserver(()=>{
    if(pending) return;
    pending=true;
    queueMicrotask(()=>{pending=false;apply();mount();});
  });
  observer.observe(document,{childList:true,subtree:true});
  chrome.storage.local.get(defaults).then(values=>{state={...defaults,...values};apply();mount();}).catch(()=>{apply();mount();});
})();
