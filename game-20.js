/* Existing scoring / rewards stay authoritative. Battle damage is apportioned, never inflated. */
function attackPlan096(S,q){
 const m=battleMonster(S,q),total=Math.max(1,S.questions.length);
 const before=Math.max(0,Math.round((total-S.index)*100/total));
 const hp=Math.max(0,Math.round((total-S.index-(S.correct?1:0))*100/total));
 const damage=before-hp,combo=comboCount(S);
 const pet=petData(),hatched=!eggActive()&&!!pet&&pet.owned===true;
 const assist=!!(S.correct&&hatched&&damage>=2&&(combo>=2||hp===0)&&(pet.energy??80)>=20);
 const fraction=pet&&petStage()>=2?.32:pet&&pet.friend>=40?.26:.20;
 const petDamage=assist?Math.max(1,Math.min(damage-1,Math.round(damage*fraction))):0;
 return {m,before,hp,damage,heroDamage:damage-petDamage,petDamage,combo,assist,hatched,phase:before>65?1:before>30?2:3,finish:hp===0&&S.correct};
}
const battle095e=battleScene;
battleScene=function(S,q){
 const p=attackPlan096(S,q),low=state.settings.effectQuality==='low';
 let h=battle095e(S,q).replace('class="battle-arena ','class="battle-arena battle096 profile-'+p.m.i+(p.assist?' assist096':'')+(p.m.boss?' phase-'+p.phase+'-096':'')+(low?' low096':'')+' ');
 // No change to HP maximum or question/answer flow; only render the timing.
 if(p.m.boss){
  const name=p.phase===1?'1단계 · 준비':p.phase===2?'2단계 · 각성':'3단계 · 마지막 도전';
  h=h.replace('</small></div><div class="battle-hero">','</small><small class="phase096">'+name+'</small></div><div class="battle-hero">');
 }
 let fx='';
 if(S.correct){
  fx='<div class="combat-fx096" aria-hidden="true"><i class="charge096"></i><i class="bolt096"></i><i class="impact096"></i><span class="damage096">−'+p.heroDamage+'</span>';
  if(p.assist)fx+='<i class="assistBolt096"></i><i class="petImpact096"></i><span class="damage096 petDamage096">−'+p.petDamage+'</span>';
  if(!low)for(let i=0;i<6;i++){const a=i*Math.PI/3;fx+='<i class="spark096" style="--dx:'+Math.round(Math.cos(a)*28)+'px;--dy:'+Math.round(Math.sin(a)*28)+'px"></i>'}
  fx+='</div>';
  if(p.hatched)fx+='<span class="cue096">'+esc(p.assist?(SPECIES.find(x=>x[0]===state.pet)?.[3]||'별빛 지원'):'펫의 응원!')+'</span>';
  if(p.finish)fx+='<span class="win096">전투 승리!</span>';
 }else if(S.attempt){
  fx='<span class="encourage096">괜찮아, 다시 도전!</span><div class="combat-fx096" aria-hidden="true"><i class="counter096"></i></div>'+(p.m.boss?'<i class="bossCue096" aria-hidden="true"></i>':'');
 }
 return h.replace('<span class="battle-name">',fx+'<span class="battle-name">');
};
let combatTimers096=[],combatLast096=null;
function clearCombat096(){for(let id of combatTimers096)clearTimeout(id);combatTimers096=[]}
function combatMount096(){
 clearCombat096();
 if(page!=='quiz'||!session){combatLast096=null;return}
 let S=session,q=S.questions[S.index],arena=document.querySelector('.battle096');
 if(!q||!arena)return;
 const p=attackPlan096(S,q),index=S.index;
 const fresh=!combatLast096||combatLast096.S!==S||combatLast096.index!==index;
 const repeated=!!combatLast096&&!fresh&&combatLast096.correct===S.correct&&combatLast096.attempt===S.attempt;
 combatLast096={S,index,correct:S.correct,attempt:S.attempt};
 const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const alive=()=>page==='quiz'&&session===S&&S.index===index&&arena.isConnected;
 const wait=(ms,fn)=>combatTimers096.push(setTimeout(()=>{if(alive())fn()},ms));
 const image=arena.querySelector('.battle-hero>img:first-child'),health=arena.querySelector('.monster-hp'),fill=health?.querySelector('span'),label=arena.querySelector('.battle-label>small:not(.phase096)');
 const updateHP=n=>{if(fill)fill.style.width=n+'%';if(health)health.setAttribute('aria-valuenow',String(n));if(label)label.textContent='HP '+n+' / 100'};
 const n=rigOutfit(state.equipped.outfit),lookKey=v09LookKey(v09LookSpec());
 const sprite=(kind)=>{if(!image)return;let path=A+kind.replace('@',n)+'.webp',map=v09Looks.get(lookKey);let rendered=map?.get(path);
  // Avoid swapping a customized character for the uncolored original during asynchronous preparation.
  if(rendered)image.src=rendered;else if(!map?.size)image.src=assetURL(path);
 };
 arena.style.setProperty('--idle-delay',(-((performance.now()/1000)%2.5)).toFixed(2)+'s');
 if(fresh&&!reduce&&!S.correct&&!S.attempt)document.querySelector('.quiz-separated095c')?.classList.add('question-in096');
 if(S.correct){
  if(reduce||repeated){updateHP(p.hp);if(repeated){arena.querySelector('.combat-fx096')?.remove();arena.classList.remove('strike','assist096');arena.classList.add('resolved096');}return}
  if(fill)fill.style.transition='none';
  updateHP(p.before);
  // Commit starting width before arming the impact transitions.
  if(fill){void fill.offsetWidth;fill.style.transition=''}
  sprite('dir-@-se');
  wait(65,()=>sprite('step-@-se-0'));wait(142,()=>sprite('step-@-se-2'));
  wait(215,()=>sprite('act-@-reach-3'));
  wait(320,()=>{updateHP(p.before-p.heroDamage);if(state.settings.sfx!==false)playImpact096(false)});
  if(p.assist)wait(500,()=>{updateHP(p.hp);if(state.settings.sfx!==false)playImpact096(true)});
  wait(430,()=>sprite('step-@-se-2'));wait(540,()=>sprite('step-@-se-0'));wait(665,()=>sprite('dir-@-se'));
 }else{
  updateHP(p.hp);if(repeated&&S.attempt){arena.classList.remove('retry');arena.querySelector('.combat-fx096')?.remove()}if(S.attempt&&!repeated&&!reduce){wait(105,()=>sprite('step-@-se-1'));wait(480,()=>sprite('dir-@-se'))}
 }
}
function playImpact096(pet){
 if(state.settings.sfx===false)return;let c=pgAudioContext();if(!c||c.state!=='running')return;
 pgTone(pet?880:440,c.currentTime,.09,.022,'sine');pgTone(pet?1047:659,c.currentTime+.045,.12,.018,'triangle');
}
const render095eCombat=render;
render=function(){clearCombat096();render095eCombat();combatMount096()};
const finish095eCombat=finish;
finish=function(){
 const was=session,lab=was?.strokeLab;
 clearCombat096();combatLast096=null;finish095eCombat();
 if(page!=='result'||lab)return;
 let panel=document.querySelector('.v09-result .quizwrap .panel,.v09-result .tower-victory');
 if(panel){panel.classList.add('victory096');if(!panel.querySelector('.pg-particle'))pgConfetti(panel,10)}
};
render();
