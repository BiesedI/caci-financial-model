const all=s=>Array.from(document.querySelectorAll(s)),tabs=all('[role=tab]');
function activate(i,focus=true){
 tabs.forEach((t,k)=>{t.tabIndex=k===i?0:-1;t.setAttribute('aria-selected',k===i);document.getElementById(t.getAttribute('aria-controls')).hidden=k!==i});
 if(focus)tabs[i].focus({preventScroll:true});
 window.scrollTo(0,0)
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(i));t.addEventListener('keydown',e=>{let j=({ArrowRight:(i+1)%tabs.length,ArrowLeft:(i-1+tabs.length)%tabs.length,Home:0,End:tabs.length-1})[e.key];if(j!==undefined){e.preventDefault();activate(j)}})});
all('[data-goto]').forEach(b=>b.onclick=()=>activate(tabs.findIndex(t=>t.getAttribute('aria-controls')===b.dataset.goto)));
all('[data-path]').forEach((b,i)=>b.onclick=()=>{all('[data-path]').forEach((c,j)=>c.setAttribute('aria-pressed',i===j));all('.case').forEach((n,j)=>n.hidden=i!==j)});
const select=document.getElementById('stresspick');
function switchStress(){all('.scenario').forEach((a,j)=>a.hidden=j!==+select.value)}
select.onchange=switchStress;switchStress();
all('.stress').forEach(t=>{t.parentElement.tabIndex=0;t.parentElement.setAttribute('aria-label','Scenario results. Scroll horizontally for debt, gap and coverage.');t.parentElement.role='region'});

all('[data-case]').forEach(btn=>btn.onclick=()=>{activate(tabs.findIndex(t=>t.getAttribute('aria-controls')==='stress'),true);select.value=btn.dataset.case;switchStress();select.scrollIntoView({block:"center"});select.focus({preventScroll:true});});
