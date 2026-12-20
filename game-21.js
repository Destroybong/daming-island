/* V0.9.7: persistent HP, optional bonus quests, free practice and recovery. */
const REC097={small:{name:'소형 회복 물약',percent:30,price:8},large:{name:'대형 회복 물약',percent:70,price:16}};
const CLINIC_COST097=12;
let recoverLayer097=null,koTimer097=0,lastHealthSave097=0;
function maxHP097(){return 100+Math.min(50,Math.floor((level()-1)/5)*5)+(state.equipped?.accessory?10:0)}
function health097(now=Date.now()){
 let max=maxHP097(),h=state.health097;
 if(!h||typeof h!=='object')h=state.health097={hp:max,max,last:now,freeDate:'',small:0,large:0};
 const oldMax=Number.isFinite(h.max)&&h.max>0?h.max:max;
 h.hp=Math.max(0,Math.min(oldMax,Number.isFinite(h.hp)?h.hp:oldMax));
 if(oldMax!==max)h.hp=h.hp/oldMax*max;
 h.max=max;h.last=Number.isFinite(h.last)?Math.min(now,h.last):now;if(h.hp>=h.max*.2)h.exhausted=false;
 h.freeDate=typeof h.freeDate==='string'?h.freeDate:'';
 for(let id of Object.keys(REC097))h[id]=Math.max(0,Math.min(999,Math.floor(Number(h[id])||0)));
 return h;
}
function protectedPractice097(S=session){return !S||S.s==='r'||S.s==='p'}
function sleeping097(){return page==='room'&&typeof engineScene!=='undefined'&&engineScene?.motion?.kind==='bed'&&engineScene.motion.phase==='sleep'}
function healRate097(){return page==='quiz'?0:sleeping097()?10:5}
function tickHP097(now=Date.now()){
 let h=health097(now),elapsed=Math.max(0,now-h.last),rate=healRate097();
 h.hp=Math.min(h.max,h.hp+h.max*(rate/100)*elapsed/60000);h.last=now;if(h.hp>=h.max*.2)h.exhausted=false;return h;
}
function healthFull097(){return health097().hp>=health097().max-.01}
function shownHP097(h=health097()){return Math.min(h.max,Math.ceil(h.hp))}
function hpText097(h=health097()){return shownHP097(h)+' / '+h.max}
function hpWidth097(h=health097()){return (h.hp/h.max*100).toFixed(2)+'%'}
function syncHealthDOM097(){
 let h=health097();
 document.querySelectorAll('.hp-value097').forEach(el=>el.textContent=hpText097(h));
 document.querySelectorAll('.hp-fill097').forEach(el=>el.style.width=hpWidth097(h));
 document.querySelectorAll('.hp-rate097').forEach(el=>el.textContent=page==='quiz'?'전투 중 자연 회복 정지':sleeping097()?'침대 휴식 · 분당 10%':'자연 회복 · 분당 5%');
 document.querySelectorAll('.hp-clinic-price097').forEach(el=>el.textContent=h.freeDate===datekey()?'🪙 '+CLINIC_COST097:'오늘 무료');
 document.querySelectorAll('.hp-gold097').forEach(el=>el.textContent=state.gold);document.querySelectorAll('.top .gold-balance').forEach(el=>el.textContent='🪙 '+state.gold);
 for(let id of Object.keys(REC097))document.querySelectorAll('.hp-stock097-'+id).forEach(el=>el.textContent=h[id]);
}
function hpBar097(extra=''){let h=health097();return '<span class="hp-track097 '+extra+'"><i class="hp-fill097" style="width:'+hpWidth097(h)+'"></i></span>'}
function hpHeader097(){return '<button class="hp-chip097" onclick="openRecovery097(\'clinic\')" aria-label="다민이 HP 및 회복">♥ <span class="hp-value097">'+hpText097()+'</span></button>'}
function closeRecovery097(){recoverLayer097?.remove();recoverLayer097=null}
function openRecovery097(kind='clinic'){
 tickHP097();closeRecovery097();
 kind=page==='quiz'?'battle':kind==='shop'?'shop':'clinic';
 // Full recovery is available only in the village; elsewhere the button navigates there.
 if(kind==='clinic'&&page!=='home'){go('home');if(page!=='home')return}
 let el=document.createElement('div');el.className='recovery097';el.dataset.kind=kind;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',kind==='battle'?'회복 물약 사용':kind==='shop'?'회복 물약 상점':'별빛 마을 회복소');recoverLayer097=el;document.body.append(el);
 el.addEventListener('click',e=>{if(e.target===el)closeRecovery097()});paintRecovery097(kind);
}
function paintRecovery097(kind){
 if(!recoverLayer097)return;const h=health097(),clinic=kind==='clinic',battle=kind==='battle';
 recoverLayer097.innerHTML='<section class="recovery-card097"><div class="recovery-head097"><strong>'+(clinic?'별빛 마을 회복소':battle?'회복 물약':'회복 물약 상점')+'</strong><button class="secondary" onclick="closeRecovery097()" aria-label="닫기">×</button></div><div class="hp-total097">♥ <b class="hp-value097">'+hpText097(h)+'</b>'+hpBar097()+'<small class="hp-rate097">'+(battle?'전투 중 자연 회복 정지':'자연 회복 · 분당 5%')+'</small></div>'+(clinic?(h.exhausted?'<small>HP가 모두 소진되면 20% 이상 회복해야 전투에 복귀할 수 있어요.</small>':'')+'<div class="recover-row097"><span>마을 회복소 · HP 100%</span><button class="primary" onclick="clinicHeal097()"> <span class="hp-clinic-price097">'+(h.freeDate===datekey()?'🪙 '+CLINIC_COST097:'오늘 무료')+'</span></button></div><button class="secondary" onclick="closeRecovery097();go(\'room\')">우리 집 침대에서 휴식 · 분당 10%</button>':'')+'<div class="recover-balance097">보유 골드 🪙 <b class="hp-gold097">'+state.gold+'</b></div>'+Object.entries(REC097).map(([id,p])=>'<div class="recover-row097"><div><strong>'+p.name+'</strong><small>HP '+p.percent+'% · 보유 <b class="hp-stock097-'+id+'">'+h[id]+'</b>개</small></div><div class="recover-actions097">'+(!battle?'<button class="secondary" onclick="buyPotion097(\''+id+'\',\''+kind+'\')">🪙 '+p.price+'</button>':'')+'<button class="primary" onclick="usePotion097(\''+id+'\',\''+kind+'\')">사용</button></div></div>').join('')+(clinic?'<button class="secondary" onclick="closeRecovery097();start(\'r\')">HP 소모 없는 복습하기</button>':'')+'</section>';
 syncHealthDOM097();
}
function clinicHeal097(){
 if(page!=='home')return;
 let h=tickHP097();if(healthFull097())return toast('이미 HP가 가득해요.');
 if(h.freeDate!==datekey())h.freeDate=datekey();else{if(state.gold<CLINIC_COST097)return toast('골드가 부족해요. 자연 회복이나 침대 휴식을 이용해요.');state.gold-=CLINIC_COST097}
 h.hp=h.max;save();syncHealthDOM097();toast('HP가 모두 회복됐어요!');
}
function buyPotion097(id,kind){
 if(page==='quiz'||!REC097[id])return;let h=health097(),p=REC097[id];if(h[id]>=999)return toast('보관함이 가득해요.');
 if(state.gold<p.price)return toast('골드가 부족해요.');state.gold-=p.price;h[id]++;save();syncHealthDOM097();toast(p.name+' 구매 완료');
}
function usePotion097(id,kind){
 let p=REC097[id];if(!p)return;let h=tickHP097();if(page==='quiz'&&(!session||session.ko097||h.hp<=0))return toast('마을로 돌아가 회복해요.');
 if(healthFull097())return toast('이미 HP가 가득해요.');if(!h[id])return toast('보유한 물약이 없어요.');
 h[id]--;h.hp=Math.min(h.max,h.hp+h.max*p.percent/100);save();syncHealthDOM097();toast(p.name+' 사용!');
 if(page==='quiz')closeRecovery097();
}
function canAnswer097(){return protectedPractice097()||(!session?.ko097&&health097().hp>0)}
function hitPlayer097(S,pen=false){
 if(protectedPractice097(S)||S.ko097)return false;
 // One tracing penalty per syllable/question, not per tiny imperfect stroke.
 if(pen&&S.penDamage097===S.index)return false;
 if(pen)S.penDamage097=S.index;
 const h=tickHP097(),before=h.hp,amount=S.s==='t'?12+Math.floor((S.floor-1)/50)+(S.floor%10===0?3:0):10;
 h.hp=Math.max(0,h.hp-amount);S.heroHit097={before,after:h.hp,damage:Math.round(before-h.hp),index:S.index,attempt:S.attempt};
 if(h.hp<=0){h.exhausted=true;S.ko097=true;S.heroHit097.ko=true}
 return true;
}
function healPet097(S){
 if(protectedPractice097(S)||S.ko097||eggActive())return;
 let h=health097(),p=petData(),combo=comboCount(S);
 if(!p?.owned||!['bear','unicorn','deer'].includes(state.pet)||combo<3||combo%3!==0||h.hp>=h.max||p.energy<20)return;
 let amount=Math.min(h.max-h.hp,h.max*(5+3*petStage())/100);h.hp+=amount;S.petHeal097={index:S.index,amount:Math.round(amount)};
}
function settleKO097(S,owner){
 if(state!==owner||!S.ko097)return;
 const key=datekey()+S.s;
 if(S.s==='t'&&state.sessions[key]===S)delete state.sessions[key];
 if(page==='quiz'&&session===S){
  clearTimeout(autoNextTimer);clearCombat096();session=null;page='home';save();render();window.scrollTo(0,0);
  toast(S.s==='t'?'도전 종료! 마을에서 회복한 뒤 다시 도전해요.':'잠시 쉬어가요. 회복하면 이어서 학습할 수 있어요.');openRecovery097('clinic');
 }else save();
}
function requireHP097(s){
 tickHP097();let h=health097();if(s==='r'||s==='p'||(h.hp>0&&!h.exhausted))return true;
 if(page!=='home')go('home');if(page==='home')openRecovery097('clinic');toast('HP가 소진되면 20%까지 회복해야 해요. 복습은 언제든 가능해요.');return false;
}
const start096Health=start;
start=function(s){
 if(!['r','k','m'].includes(s))return start096Health(s);
 if(!requireHP097(s))return;closeRecovery097();stopWalking();
 let key=datekey()+s,S=state.sessions[key];if(S&&S.index>=S.questions.length)S=null;
 if(!S)S=makeSession(s);else upgradeSession07(S);
 delete S.ko097;delete S.heroHit097;session=S;session.last=Date.now();state.sessions[key]=S;page='quiz';save();render();window.scrollTo(0,0);
};
const startTower096Health=startTower;
startTower=function(f){
 if(!requireHP097('t'))return;
 let k=datekey()+'t';if(state.sessions[k]?.ko097)delete state.sessions[k];
 closeRecovery097();startTower096Health(f);
};
allowFree=function(){return true};
lockedNote=function(){return '마을, 상점, 펫과 우리 집은 언제든 이용할 수 있어요.'};
towerCanEnter=function(f){return Number.isInteger(f)&&f>=1&&f<=TOWER_MAX&&(demoMode||(f<=state.towerBest+1&&towerLevel(f)<=towerLearned()))};
towerLockReason=function(f){return towerLevel(f)>towerLearned()?'한글·수학 LV. '+towerLevel(f)+' 학습을 완료하면 열려요.':'이전 층을 클리어하면 열려요.'};
const quest096Health=quest;
quest=function(s,icon){
 let title=s==='r'?'HP 보호 복습':names[s]+' 학습',subtitle=s==='r'?'HP 소모 없이 언제든 복습':'LV. '+state.levels[s]+' · '+goals[s][state.levels[s]-1];
 return '<div class="quest '+s+'"><div class="iconbox">'+icon+'</div><div><h3>'+title+'</h3><p>'+subtitle+'</p><small>'+(day()[s]?'오늘 추가 보상 획득':'첫 완료 보너스 🪙 5 · EXP 15')+'</small></div><button class="start" onclick="start(\''+s+'\')">'+(state.sessions[datekey()+s]?'이어서':'시작')+'</button></div>';
};
const home096Health=home;
home=function(){
 let h=home096Health(),d=day(),count=['k','m','r'].filter(s=>d[s]).length;
 let dock='<section class="section quest-dock"><div class="sectionhead"><h2>학습 모험</h2><span class="badge">오늘 보너스 '+count+'/3</span></div><div class="panel"><div class="village-health097"><div><strong>다민이 HP <span class="hp-value097">'+hpText097()+'</span></strong>'+hpBar097()+'</div><button class="secondary" onclick="openRecovery097(\'clinic\')">♥ 회복소</button></div><div class="quest-list">'+quest('r','🔮')+quest('k','가')+quest('m','123')+'</div><div class="row"><small>3개 첫 완료 보너스 ⭐ '+state.settings.reward+' · EXP 50</small><span class="badge">'+(d.bonus?'획득 완료':'선택 퀘스트')+'</span></div></div></section>';
 h=h.replace(/<section class="section quest-dock">[\s\S]*?<\/section>/,dock);
 return h;
};
const shell096Health=shell;
shell=function(content){return shell096Health(content)};
const shop096Health=shop;
shop=function(closet=false){let h=shop096Health(closet);if(!closet)h=h.replace('<strong>별빛 상점</strong>','<strong>별빛 상점</strong><button class="secondary" onclick="openRecovery097(\'shop\')">회복 물약</button>');return h};
const room096Health=room;
room=function(){let h=room096Health();if(!roomEdit)h=h.replace('<span id="roomLifeStatus">바닥을 터치하거나 좌우로 밀어 보세요.</span>','<span id="roomLifeStatus">침대 휴식 시 분당 HP 10%</span><span class="hp-chip097">♥ <span class="hp-value097">'+hpText097()+'</span></span>');return h};
const battle096Health=battleScene;
battleScene=function(S,q){
 let h=battle096Health(S,q),safe=protectedPractice097(S),v=health097();
 let hero='<div class="hero-health097"><strong>다민이 '+(safe?'· HP 보호':'')+'</strong>'+hpBar097()+'<div><small class="hp-value097">'+hpText097(v)+'</small>'+(!safe?'<button onclick="openRecovery097(\'battle\')" aria-label="회복 물약 사용">물약</button>':'')+'</div></div>';
 let hit=S.heroHit097;
 if(!safe&&!S.correct&&hit?.index===S.index&&hit.attempt===S.attempt)hero+='<span class="hero-damage097">−'+hit.damage+'</span>';
 if(!safe&&S.correct&&S.petHeal097?.index===S.index)hero+='<span class="hero-damage097 healed097">+'+S.petHeal097.amount+' HP</span>';
 return h.replace('<div class="battle-label">',hero+'<div class="battle-label">');
};
const render096Health=render;
render=function(){
 tickHP097();if(recoverLayer097?.dataset.kind==='battle'&&page!=='quiz')closeRecovery097();render096Health();syncHealthDOM097();
 if(page==='quiz'&&session?.ko097&&!protectedPractice097()){
  const S=session,owner=state;
  document.querySelectorAll('.quiz-separated095c button').forEach(el=>el.disabled=true);
  const cv=document.querySelector('#writingCanvas');if(cv)cv.style.pointerEvents='none';
  clearTimeout(koTimer097);koTimer097=setTimeout(()=>settleKO097(S,owner),680);
 }
};
const go096Health=go;
go=function(p){tickHP097();closeRecovery097();go096Health(p)};
const test096Health=testPanel;
testPanel=function(){return test096Health().replace('<h2>학습 · 전투 테스트</h2>','<h2>학습 · 전투 테스트</h2><button class="secondary" onclick="if(demoMode){health097().hp=health097().max;save();render();toast(\'GM HP 회복 완료\')}">GM HP 회복</button>')};
const parent096Health=parent;
parent=function(){let h=parent096Health();return h.replace(/<label class="field">학습 후 자유 활동 시간[\s\S]*?<\/label>/,'').replaceAll('하루 문제 수는 한글·수학·복습 전체 기준입니다. 실제 소요 시간은 아이의 풀이 속도에 따라 달라집니다.','학습은 횟수 제한 없이 반복할 수 있습니다.').replaceAll('일일 전체 학습 별 보상','보너스 퀘스트 전체 별 보상').replace(/하루 학습 시간/g,'한 번 학습 분량')};
setInterval(()=>{const h=tickHP097();syncHealthDOM097();if(Date.now()-lastHealthSave097>10000){lastHealthSave097=Date.now();save()}},1000);
window.addEventListener('pagehide',()=>{tickHP097();save()});
render();
