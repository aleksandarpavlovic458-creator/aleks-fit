// Aleks Fit design system helpers for the style guide: icons, rings, bars, tab bar and theme.
(function(){
  // theme: ?theme=dark / ?theme=light, otherwise follow the phone
  const q=new URLSearchParams(location.search).get("theme");
  const mq=matchMedia("(prefers-color-scheme: dark)");
  const setT=()=>{document.documentElement.dataset.theme=q||(mq.matches?"dark":"light");};
  setT();mq.addEventListener&&mq.addEventListener("change",setT);
})();

const ICONS={
  home:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
  train:'<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  food:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  trend:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17M16 7h6v6"/>',
  gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  check:'<path d="M20 6 9 17l-5-5"/>', plus:'<path d="M5 12h14M12 5v14"/>', minus:'<path d="M5 12h14"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  cl:'<path d="m15 18-6-6 6-6"/>', cr:'<path d="m9 18 6-6-6-6"/>', cd:'<path d="m6 9 6 6 6-6"/>', more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  drop:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z"/>',
  pill:'<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  glass:'<path d="M8 22h8M12 15v7M7 2h10l1 7a6 6 0 0 1-12 0Z"/>',
  scale:'<path d="M6 20h12a2 2 0 0 0 2-2l-1.5-10a2 2 0 0 0-2-1.7h-9a2 2 0 0 0-2 1.7L4 18a2 2 0 0 0 2 2Z"/><path d="M12 6V4M10 13l2-2"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  steps:'<path d="M4 16v-2.4C4 11.5 3 10.5 3 8c0-2.7 1.5-6 4.5-6C9.4 2 10 3.8 10 5.5c0 3.1-2 5.7-2 8.7V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.4c0-2.1 1-3.1 1-5.6 0-2.7-1.5-6-4.5-6C14.6 6 14 7.8 14 9.5c0 3.1 2 5.7 2 8.7V20a2 2 0 1 0 4 0Z"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>', search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.2.3 1.5 1.3 2.7 2.5 2.7Z"/>',
  vial:'<path d="M9 2h6M10 2v6.5L4.5 18a2.5 2.5 0 0 0 2.2 4h10.6a2.5 2.5 0 0 0 2.2-4L14 8.5V2"/><path d="M7 15h10"/>',
  up:'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', down:'<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  note:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', swap:'<path d="m16 3 4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
};
const ic=(n,c)=>`<svg class="ic ${c||""}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;

// ring: <div class="ring" data-v data-max data-dom="pro" data-size="72" data-w="11"><div class="mid">..</div></div>
function drawRing(el,first){
  const v=+el.dataset.v,max=+el.dataset.max,dom=el.dataset.dom||"trn",S=+el.dataset.size||72,W=+el.dataset.w||10;
  const r=(S-W)/2,C=2*Math.PI*r,p=max?v/max:0,p1=Math.min(1,p),p2=Math.min(1,Math.max(0,p-1));
  el.style.width=el.style.height=S+"px";
  let svg=el.querySelector(":scope>svg");
  if(!svg){el.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 ${S} ${S}" aria-hidden="true"><circle cx="${S/2}" cy="${S/2}" r="${r}" stroke-width="${W}" style="stroke:color-mix(in srgb,var(--${dom}-a) 20%,transparent)"/><circle class="arc" cx="${S/2}" cy="${S/2}" r="${r}" stroke-width="${W}" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="stroke:var(--${dom}-a)"/><circle class="lap" cx="${S/2}" cy="${S/2}" r="${r}" stroke-width="${W}" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="stroke:var(--${dom}-i)"/></svg>`);svg=el.querySelector(":scope>svg");}
  const set=()=>{svg.querySelector(".arc").style.strokeDashoffset=C*(1-p1);svg.querySelector(".lap").style.strokeDashoffset=C*(1-p2);svg.querySelector(".lap").style.opacity=p2>0?1:0;};
  first?requestAnimationFrame(()=>requestAnimationFrame(set)):set();
}
function tabs(on){
  const T=[["today","Today","home","today-c.html"],["train","Train","train","train.html"],["food","Food","food","food.html"],["progress","Progress","trend","progress.html"]];
  const th=new URLSearchParams(location.search).get("theme");
  return `<nav class="tabs">${T.map(([k,l,i,h])=>`<button class="${k===on?"on":""}">${ic(i)}${l}</button>`).join("")}</nav>`;
}
function boot(){
  document.querySelectorAll("[data-ic]").forEach(e=>{e.outerHTML=ic(e.dataset.ic,e.className);});
  document.querySelectorAll(".ring").forEach(e=>drawRing(e,true));
  const tb=document.querySelector("[data-tabs]");if(tb)tb.outerHTML=tabs(tb.dataset.tabs);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    document.body.classList.add("go");
    document.querySelectorAll(".bar i[data-w]").forEach(i=>i.style.width=i.dataset.w+"%");
    document.querySelectorAll(".lvl[data-h]").forEach(i=>i.style.height=i.dataset.h+"%");
  }));
}
document.addEventListener("DOMContentLoaded",boot);
