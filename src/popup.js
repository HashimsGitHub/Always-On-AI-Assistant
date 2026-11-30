'use strict';
document.getElementById('version').textContent = 'Version ' + chrome.runtime.getManifest().version;
const providers={"ChatGPT":"https://chatgpt.com/","Claude":"https://claude.ai/","Gemini":"https://gemini.google.com/","Grok":"https://grok.com/","Copilot":"https://copilot.microsoft.com/","Mistral Vibe":"https://chat.mistral.ai/","DeepSeek":"https://chat.deepseek.com/"};
const defaults={compact:true,dim:false};
const status=document.getElementById('status');
const report=error=>{status.textContent=error.message || String(error);};
const render=values=>{for(const key of Object.keys(defaults)) document.getElementById(key).checked=values[key];};
chrome.storage.local.get(defaults).then(render).catch(report);
for(const key of Object.keys(defaults)) document.getElementById(key).addEventListener('change',e=>chrome.storage.local.set({[key]:e.target.checked}).catch(report));
chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local')for(const key of Object.keys(defaults))if(changes[key])document.getElementById(key).checked=changes[key].newValue??defaults[key];});
document.querySelectorAll('[data-provider]').forEach(button=>button.addEventListener('click',async()=>{
  try {
    await chrome.windows.create({url:providers[button.dataset.provider],type:'popup',width:420,height:680,focused:true});
    window.close();
  } catch(error){report(error);}
}));