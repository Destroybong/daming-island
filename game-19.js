
const render095dBase=render;
render=function(){render095dBase();if(page==='quiz'){let a=document.querySelector('.battle-separated095c .answers');if(a&&[...a.children].some(x=>x.textContent.trim().length>5))a.classList.add('long095d');let w=document.querySelector('.battle-separated095c .writing-pad'),c=w?.querySelector('#writingCanvas');if(c&&w){let fit=()=>{let r=w.getBoundingClientRect(),n=Math.max(40,Math.floor(Math.min(r.width*.51-5,r.height-5)));c.style.setProperty('width',n+'px','important');c.style.setProperty('height',n+'px','important')};fit();if(typeof ResizeObserver!=='undefined'){let o=new ResizeObserver(()=>{if(!w.isConnected){o.disconnect();return}fit()});o.observe(w)}}}};
render();
