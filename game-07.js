/* V0.9 : continuous 500-floor tower and all-unit curriculum exploration. */
const v3Save=save,v3Shell=shell,v3Home=home,v3World=world,v3Shop=shop,v3ItemCard=itemCard,v3Quiz=quiz,v3Finish=finish,v3Start=start,v3AllowFree=allowFree,v3Parent=parent,v3Restore=restore,v3Render=render,v3Backup=backup,v3Pet=pet,v3LockedNote=lockedNote;
const TEST_KEY=KEY+'-v04-test',MODE_KEY=KEY+'-v04-mode';
const MONSTERS=['말랑 슬라임','새싹 요정','물방울 정령','반짝 수정 골렘','구름 솜뭉치','별의 수호룡'];
const BOSS_NAMES=['별의 수호룡','달빛 수호룡','수정 수호룡','왕관 수호룡'];
const TOWER_MAX=500;
const TOWER_SCHEMA=2;
function readLocal(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function writeLocal(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('저장 공간을 사용할 수 없어요.');return false}}
function clone(v){return JSON.parse(JSON.stringify(v))}
let actualSnapshot=clone(state);
// Official edition: no automatic GM profile.
const gmFirstLaunch=false;
let demoMode=false;
window.__daminTest=demoMode;
function migrateV4(){
 if(!Number.isFinite(state.gold)||state.gold<0)state.gold=0;
 if(!Number.isInteger(state.towerBest)||state.towerBest<0||state.towerBest>TOWER_MAX)state.towerBest=0;
 if(state.towerSchema!==TOWER_SCHEMA){state.towerBest=Math.min(10,state.towerBest);state.towerSchema=TOWER_SCHEMA;
  for(const k of Object.keys(state.sessions||{}))if(k.endsWith('t')||k.endsWith('p'))delete state.sessions[k];
 }

 if(!state.towerDaily||typeof state.towerDaily!=='object'||Array.isArray(state.towerDaily))state.towerDaily={};
 if(![10,20,30,50,100].includes(Number(state.settings.towerCap)))state.settings.towerCap=20;
 if(demoMode)state.demoOnly=true;else delete state.demoOnly;
}
function createDemo(){let x=clone(actualSnapshot);x.stars=Math.max(x.stars||0,500);x.gold=Math.max(x.gold||0,500);x.demoOnly=true;return x}
if(demoMode){
 state=readLocal(TEST_KEY)||createDemo();
 if(gmFirstLaunch){state.stars=Math.max(Number(state.stars)||0,500);state.gold=Math.max(Number(state.gold)||0,500);}
}

migrateV4();
save=function(){migrateV4();if(demoMode)writeLocal(TEST_KEY,state);else{actualSnapshot=clone(state);v3Save()}};
function modeChange(on){
 if(on){toast('정식버전에서는 테스트 모드를 사용할 수 없어요.');return;}
 if(on===demoMode)return;
 if(on&&!admin){toast('부모님 관리센터에서 테스트 모드를 켜 주세요.');return}
 if(!on&&!confirm('실사용 모드로 변경할까요? 테스트 기록과 보상은 실제 기록에 반영되지 않아요.'))return;
 if(page==='quiz'&&session)sessionSave();
 stopWalking();save();
 if(on){actualSnapshot=clone(state);state=readLocal(TEST_KEY)||createDemo()}
 else state=clone(actualSnapshot);
 demoMode=on;window.__daminTest=on;writeLocal(MODE_KEY,on?'test':'real');
 towerViewLevel=0;page='home';session=null;admin=false;roomEdit=false;mapPos=[49,85];roomPos=[49,79];migrateV4();save();render();window.scrollTo(0,0);
 toast(on?'테스트 모드 시작!':'실사용 모드로 전환했어요.');
}
function testPanel(){
 if(!demoMode)return '<section class="panel stack"><h2>테스트 모드</h2><p>부모님 관리센터에서 시작할 수 있어요.</p><button class="primary" onclick="openParent()">부모님 관리센터</button></section>';
 return head('테스트 놀이터','실제 학습 기록과 완전히 분리된 테스트 데이터예요.')+'<section class="panel stack"><div class="test-tag">🧪 모든 지역 · 상점 · 펫 · 집 · 탑 개방</div><h2>학습 · 전투 테스트</h2><div class="formgrid">'+['k','m'].map(s=>'<label class="field">'+names[s]+' 테스트 LV.<select onchange="testLevel(\''+s+'\',this.value)">'+goals[s].map((t,i)=>'<option value="'+(i+1)+'" '+(state.levels[s]===i+1?'selected':'')+'>LV. '+(i+1)+' '+esc(t)+'</option>').join('')+'</select></label>').join('')+'</div><div class="test-actions"><button class="primary" onclick="testResetToday()">오늘 퀘스트 다시 열기</button><button class="secondary" onclick="testFund()">별 +500 · 골드 +500</button><button class="secondary" onclick="testComplete()">오늘 학습 완료 상태 만들기</button><button class="secondary" onclick="go(\'tower\')">시험의 탑 바로가기</button><button class="secondary" onclick="openCurriculum(0,\'test\')">전체 커리큘럼 체험</button></div><small>이곳의 조작은 실제 학습 데이터에 영향을 주지 않습니다. 테스트 중에도 일반 문제 풀이와 구매가 가능합니다.</small><button class="secondary" onclick="modeChange(false)">실사용 모드로 전환</button></section>';
}
function testLevel(s,v){if(!demoMode||!['k','m'].includes(s))return;state.levels[s]=Math.max(1,Math.min(20,Number(v)||1));delete state.sessions[datekey()+s];day()[s]=false;day().bonus=false;save();render()}
function testFund(){if(!demoMode)return;state.stars+=500;state.gold+=500;save();render();toast('테스트용 별과 골드를 지급했어요.')}
function testResetToday(){if(!demoMode)return;delete state.daily[datekey()];delete state.towerDaily[datekey()];for(const s of ['r','k','m','t'])delete state.sessions[datekey()+s];state.petCare='';save();render();toast('오늘의 테스트를 다시 시작할 수 있어요.')}
function testComplete(){if(!demoMode)return;Object.assign(day(),{r:true,k:true,m:true,bonus:true,freeSeconds:0});save();render();toast('테스트용 학습 완료 상태 적용!')}
allowFree=function(){return demoMode||v3AllowFree()};
lockedNote=function(){return demoMode?'🧪 테스트 모드에서는 학습 완료 없이 자유롭게 꾸밀 수 있어요.':v3LockedNote()};
const PET_GOODS=[['treat','별빛 간식','🍪',8,20],['toy','반짝 장난감','🧸',12,30]];
function petGoods(){return '<section class="section panel stack"><h2>펫 용품 상점</h2>'+PET_GOODS.map(([id,name,emoji,price,xp])=>'<div class="row"><span style="font-size:26px">'+emoji+'</span><div style="flex:1"><strong>'+name+'</strong><small style="display:block">펫 경험치 +'+xp+'</small></div><button class="gold-buy" '+(day()['pet_'+id]?'disabled':'')+' onclick="petGood(\''+id+'\')">'+(day()['pet_'+id]?'오늘 완료':'🪙 '+price+' 구매')+'</button></div>').join('')+'<small>용품마다 하루 한 번 사용할 수 있어요.</small></section>'}
pet=function(){return v3Pet()+petGoods()};
function petGood(id){if(!allowFree())return;let g=PET_GOODS.find(x=>x[0]===id);if(!g||day()['pet_'+id])return;if(state.gold<g[3]){toast('골드가 부족해요.');return}state.gold-=g[3];state.petXP+=g[4];day()['pet_'+id]=true;save();render();toast(g[1]+' 선물 완료!')};
function balanceGold(){return '<span class="pill gold-balance" aria-label="골드 '+state.gold+'">🪙 '+state.gold+'</span>'}
shell=function(content){
 let h=v3Shell(content).replaceAll('V0.3','V0.9').replace('모험하는 별빛 세계','500층 시험의 탑');
 h=h.replace('<button class="gear" aria-label="부모님 관리센터"',balanceGold()+'<button class="gear" aria-label="부모님 관리센터"');
 if(demoMode)h=h.replace('</header>','</header><div class="demo-banner"><span>🧪 GM 테스트 모드 <small>실제 기록과 분리</small></span><button onclick="go(\'test\')">테스트 설정</button></div>');
 return h;
};
function towerEntry(){return '<button class="tower-entry" onclick="go(\'tower\')"><img src="'+A+'tower.webp" alt=""><span><strong>시험의 탑</strong><small>500층 성장 · 골드 획득</small></span><span class="tower-arrow">›</span></button>'}
home=function(){return v3Home().replace('<section class="section quest-dock">',towerEntry()+'<section class="section quest-dock">')};
world=function(){return v3World()+towerEntry()};
parent=function(){
 let h=v3Parent();
 if(admin&&parentTab==='summary')h+='<section class="section panel stack"><h2>전체 학습 커리큘럼</h2><p class="muted">6개 지역의 한글·수학 20단계 문제를 학습 진도와 무관하게 체험합니다. 실제 기록이나 보상은 변경되지 않아요.</p><button class="primary" onclick="openCurriculum(0,\'parent\')">전체 단원·문제 체험</button></section>';

 if(admin&&parentTab==='settings'){
 let cap='<section class="panel stack section"><h2>시험의 탑 설정</h2><label class="field">하루 최대 골드<select onchange="updateSetting(\'towerCap\',this.value)">'+[10,20,30,50,100].map(n=>'<option value="'+n+'" '+(state.settings.towerCap===n?'selected':'')+'>'+n+' 골드</option>').join('')+'</select></label><small>정규 일일 학습 완료 후 현재까지 배운 단원의 층에 도전할 수 있어요. 같은 층 보상은 하루 한 번, 한도 이후에는 연습만 가능해요.</small></section>';h+=cap;
 }
 return h;
};
backup=function(){if(!admin)return;download('다민이_별빛모험_정식버전1_'+(demoMode?'TEST_':'')+datekey()+'.json',JSON.stringify(state,null,2),'application/json')};
restore=async function(file){if(!admin||!file)return;try{let d=JSON.parse(await file.text());if(!demoMode&&d.demoOnly){toast('테스트 백업은 실제 학습 데이터로 복원할 수 없어요.');return}}catch(e){toast('올바른 백업 파일이 아닙니다.');return}await v3Restore(file)};
shop=function(closet=false){return v3Shop(closet).replace('학습으로 모은 별로 원하는 아이템을 골라요.','별 또는 골드로 원하는 아이템을 골라요.').replace('<span class="pill star">⭐ '+state.stars+'</span>','')};
itemCard=function(i,closet=false){let h=v3ItemCard(i,closet);if(!state.owned.includes(i.id)&&i.price>0&&!closet)h=h.replace('</button></div>','</button><button class="gold-buy" onclick="buyGold(\''+i.id+'\')">🪙 '+(i.price*2)+' 구매</button></div>');return h};
function buyGold(id){if(!allowFree())return;let i=ITEMS.find(x=>x.id===id);if(!i||state.owned.includes(id)||i.price<=0)return;let n=i.price*2;if(state.gold<n){toast('골드가 부족해요. 시험의 탑에서 모아봐요!');return;}state.gold-=n;state.owned.push(id);save();render();toast(i.name+' 획득!')}
function towerDay(){let d=state.towerDaily[datekey()];if(!d||!Array.isArray(d.claimed)||!Number.isFinite(d.earned))d=state.towerDaily[datekey()]={earned:0,claimed:[],cleared:0};return d}
// The tower is shared across all regions. Ten consecutive floors per curriculum level.
function towerLevel(f){return Math.min(20,Math.max(1,Math.ceil(f/25)))}
function towerBand(f){return Math.min(50,Math.max(1,Math.ceil(f/10)))}
function towerSegment(f){return (f-1)%10+1}
function towerQuestionCount(f){let j=towerSegment(f);return j===10?8:j===5?6:j<=3?4:j<=6?5:6}
function towerRegion(l){return ZONES.reduce((i,z,n)=>z[3]<=l?n:i,0)}
function towerBossName(f){let tier=towerLevel(f),z=ZONES[towerRegion(tier)][0];return f===TOWER_MAX?'별빛의 대수호룡':f%50===0?'대형 보스 · '+z+' 수호룡':z+' · '+BOSS_NAMES[(Math.floor(f/10)-1)%BOSS_NAMES.length]}
function towerReward(f){return f===500?50:f%100===0?30:f%50===0?20:f%10===0?12:f>250?8:f>100?7:f>50?6:5}
function towerMonster(f){return f%10===0?5:((f-1)-Math.floor((f-1)/10))%5}
// Current level must have a completed standard quest; earlier levels are treated as acquired.
function learnedLevel(subject){
 let lv=Math.max(1,Math.min(20,Number(state.levels[subject])||1));
 let completed=state.history.some(h=>h.subject===subject&&h.level===lv&&h.total>0);
 return lv-(completed?0:1);
}
function towerLearned(){return Math.min(learnedLevel('k'),learnedLevel('m'))}
function towerCanEnter(f){return Number.isInteger(f)&&f>=1&&f<=TOWER_MAX&&(demoMode||(day().bonus&&f<=state.towerBest+1&&towerLevel(f)<=towerLearned()))}
function towerLockReason(f){
 if(!day().bonus)return '오늘 일일 학습 완료 후 열려요.';
 if(towerLevel(f)>towerLearned())return '한글·수학 LV. '+towerLevel(f)+' 학습을 완료하면 열려요.';
 return '이전 층을 클리어하면 열려요.';
}
function shuffled(a){let out=[...a];for(let i=out.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
// Final comprehensive level concentrates on the highest completed units rather than letting
// low-level topics dominate. Mark the actual underlying unit for the question label.
function towerMake(s,l){
 if(l!==20)return make(s,l);
 let source=pick([17,18,19]),q=make(s,source);return {...q,level:20,sourceLevel:source,id:s+':20:'+q.id}
}
function towerQuestions(f){
 if(!Number.isInteger(f)||f<1||f>TOWER_MAX||(!demoMode&&towerLevel(f)>towerLearned()))return [];
 let lv=towerLevel(f),n=towerQuestionCount(f),pool=Object.values(state.review||{}).map(x=>x.q).filter(q=>q&&['k','m'].includes(q.subject)&&q.level<=lv&&Array.isArray(q.options));
 let by={k:shuffled(pool.filter(q=>q.subject==='k')),m:shuffled(pool.filter(q=>q.subject==='m'))},list=[],used=new Set(),seen={k:0,m:0},first=Math.random()<.5?'k':'m';
 for(let i=0;i<n;i++){
  let s=i%2===0?first:first==='k'?'m':'k',pos=seen[s]++,review=lv>1&&pos>=2&&pos%2===0;
  let qLevel=review?Math.max(1,lv-1-Math.floor(Math.random()*Math.min(2,lv-1))):lv;
  // Aim for a majority of this floor's assigned unit, with recent cumulative review.
  let old=by[s].filter(q=>q.level===qLevel&&!used.has(q.id)&&(qLevel!==20||q.sourceLevel>=17));
  let q=old.length&&Math.random()<.5?old[0]:towerMake(s,qLevel);
  let retries=0;while(used.has(q.id)&&retries++<35)q=towerMake(s,qLevel);
  if(used.has(q.id)&&old.length)q=old[0];
  used.add(q.id);list.push({...q,options:shuffled(q.options)});
 }
 return shuffled(list);
}
let towerViewLevel=0;
function towerSetLevel(v){towerViewLevel=Math.max(1,Math.min(50,Number(v)||1));render()}
function towerJump(f){f=Number(f);if(!Number.isInteger(f)||f<1||f>TOWER_MAX){toast('1~500층 사이를 입력해 주세요.');return}towerViewLevel=towerBand(f);render();if(demoMode)startTower(f)}
function startTower(f){
 if(!towerCanEnter(f)){toast(towerLockReason(f));return}
 let key=datekey()+'t',current=state.sessions[key];if(current&&current.floor===f&&typeof sanitizeMathSession093==='function')sanitizeMathSession093(current);towerViewLevel=towerBand(f);
 if(current&&current.floor!==f){if(!confirm('이어서 할 수 있는 층이 있어요. 새 층을 시작할까요?'))return;current=null;}
 if(!current){let questions=towerQuestions(f);if(!questions.length){toast('한글과 수학 학습을 먼저 완료해 주세요.');return}current={s:'t',floor:f,towerSchema:TOWER_SCHEMA,questions,index:0,first:[],wrong:0,started:Date.now(),seconds:0,attempt:0,answer:null,correct:false}}
 stopWalking();session=current;session.last=Date.now();state.sessions[key]=session;page='quiz';save();render();window.scrollTo(0,0);
}
function tower(){
 let d=towerDay(),remain=Math.max(0,state.settings.towerCap-d.earned),open=true,active=state.sessions[datekey()+'t'];
 let next=Math.min(TOWER_MAX,state.towerBest+1),band=towerViewLevel||towerBand(active?.floor||next),from=(band-1)*10+1,to=band*10,lv=towerLevel(from),z=towerRegion(lv);
 let cap=towerLearned(),possible=Math.min(TOWER_MAX,(demoMode?20:cap)*25);
 let progress=state.towerBest*100/TOWER_MAX;
 return '<section class="tower-hero tower-hero-v5"><img src="'+A+'tower.webp" alt="빛나는 별 장식의 시험의 탑"><div class="tower-overlay"><button class="tower-back" onclick="go(\'world\')">← 월드맵</button><div><h1>시험의 탑</h1><p>500층을 향해 차근차근!</p></div><div class="tower-stats"><span>🏆 최고 '+state.towerBest+' / 500층</span><span>🪙 '+d.earned+' / '+(demoMode?'∞':state.settings.towerCap)+'</span></div></div></section><section class="panel stack tower-summary"><div class="tower-overall"><div class="row"><strong>전체 도전 기록</strong><small>'+state.towerBest+' / 500층</small></div>'+bar(progress)+(state.towerTitles?.length?'<small>🏅 '+state.towerTitles.at(-1)+'층 별빛 수호자</small>':'')+'</div>'+(!open?'<div class="feedback bad">🔒 오늘 일일 학습을 완료하면 입장할 수 있어요.</div><button class="primary full" onclick="go(\'home\')">일일 학습 하러 가기</button>':demoMode?'<div class="test-tag">🧪 모든 층 개방 · 층에 지정된 난이도로 문제 출제</div>':'<div class="tower-limit"><strong>도전 가능한 학습 범위 '+possible+'층까지</strong><small>한글 LV. '+learnedLevel('k')+' · 수학 LV. '+learnedLevel('m')+' 학습 완료</small><span class="pill gold-balance">오늘 🪙 '+remain+'</span></div>')+(active?'<button class="primary" onclick="startTower('+active.floor+')">'+active.floor+'층 이어서 도전</button>':'')+(demoMode?'<form class="tower-jump" onsubmit="event.preventDefault();towerJump(document.getElementById(\'towerJumpNum\').value)"><label for="towerJumpNum">테스트 층 바로 입장</label><div class="row"><input id="towerJumpNum" type="number" min="1" max="500" inputmode="numeric" placeholder="1~500" required><button class="secondary">입장</button></div></form>':'')+
 '<div class="tower-band-picker"><button class="secondary" '+(band===1?'disabled':'')+' onclick="towerSetLevel('+(band-1)+')" aria-label="이전 10층">‹</button><label class="field"><select aria-label="시험의 탑 층 구간" onchange="towerSetLevel(this.value)">'+range(1,50).map(i=>'<option value="'+i+'" '+(i===band?'selected':'')+'>'+((i-1)*10+1)+'~'+(i*10)+'층 · LV. '+towerLevel((i-1)*10+1)+'</option>').join('')+'</select></label><button class="secondary" '+(band===50?'disabled':'')+' onclick="towerSetLevel('+(band+1)+')" aria-label="다음 10층">›</button></div><div class="tower-band"><div class="row"><strong>'+ZONES[z][1]+' '+ZONES[z][0]+' · '+from+'~'+to+'층</strong><span class="badge">학습 LV. '+lv+'</span></div><p>한글 · '+esc(KUNITS[lv-1])+'<br>수학 · '+esc(MUNITS[lv-1])+'</p><small>10층마다 보스 · 50층마다 대형 보스 · 100층마다 칭호</small></div><div class="tower-floors">'+range(from,to).map(f=>{
 let boss=f%10===0,can=towerCanEnter(f),claimed=d.claimed.includes(f),done=f<=state.towerBest,mon=towerMonster(f);
 return '<button class="tower-floor '+(boss?'boss ':'')+(can?'':'floor-locked ')+'" '+(can?'':'disabled')+' onclick="startTower('+f+')"><img src="'+A+'monster-'+mon+'.webp" alt=""><span><strong>'+f+'층 '+(boss?'보스':'도전')+'</strong><small>'+towerQuestionCount(f)+'문제 · '+(boss?'보스 전투':esc(MONSTERS[mon]))+'</small></span><span class="floor-reward">'+(!can?'🔒':claimed?'✓ 연습':!demoMode&&remain===0?'연습':(done?'✓ ':'')+'🪙 '+towerReward(f))+'</span></button>'
 }).join('')+'</div>'+(!demoMode&&lv>cap?'<div class="feedback bad">🔒 이 구간은 한글·수학 LV. '+lv+' 학습을 마치면 열려요.</div>':'')+'</section>';
}
function battleMonster(S,q){
 if(S.s==='t'){let m=towerMonster(S.floor);return {i:m,name:S.floor%10===0?towerBossName(S.floor):MONSTERS[m],boss:S.floor%10===0}}
 let subj=S.s==='p'?S.previewSubject:S.s,l=S.s==='p'?S.previewLevel:(state.levels[S.s]||Math.max(state.levels.k,state.levels.m)),i=subj==='k'?(Math.floor((l-1)/4)+1)%5:subj==='m'?Math.floor((l-1)/4)%5:3;
 return {i,name:MONSTERS[i],boss:false}
}
function comboCount(S){let n=0,end=S.index+(S.correct?1:0);for(let j=end-1;j>=0&&S.first[j]===true;j--)n++;return n}
function battleScene(S,q){
 const m=battleMonster(S,q),n=S.questions.length,hp=Math.max(0,Math.round((n-S.index-(S.correct?1:0))*100/n)),old=Math.round((n-S.index)*100/n),damage=old-hp,combo=comboCount(S);
 return '<div class="battle-arena '+(S.correct?'strike ':'')+(S.attempt&&!S.correct?'retry ':'')+(hp===0?'defeated ':'')+(m.boss?'boss-arena boss-variant-'+(((S.floor/10-1)%4)+1):'')+'"><img class="battle-bg" src="'+A+'arena.webp" alt=""><div class="battle-label"><strong>'+m.name+'</strong><div class="monster-hp" role="progressbar" aria-label="몬스터 HP" aria-valuenow="'+hp+'" aria-valuemin="0" aria-valuemax="100"><span style="--hp-before:'+old+'%;--hp-after:'+hp+'%;width:'+hp+'%"></span></div><small>HP '+hp+' / 100</small></div><div class="battle-hero"><img src="'+outfitImage()+'" alt="다민이"><img class="battle-pet" src="'+A+'pet-'+state.pet+'.webp" alt="'+esc(petName())+'"></div><div class="battle-enemy"><img src="'+A+'monster-'+m.i+'.webp" alt="'+m.name+'"></div>'+(S.correct?'<div class="battle-magic">✦</div><div class="battle-damage">-'+damage+'</div>':'')+(combo>=2?'<div class="battle-combo">'+combo+' COMBO!</div>':'')+'<span class="battle-name">다민이</span><span class="battle-floor-label">'+(S.s==='t'?S.floor+'층 · LV. '+towerLevel(S.floor)+(m.boss?' · 보스':''):S.s==='p'?'단원 체험':'학습 모험')+'</span></div>';
}
quiz=function(){
 let S=session;if(!S)return '<div class="panel"><button class="primary" onclick="go(\'home\')">마을로</button></div>';
 let q=S.questions[S.index],html=v3Quiz();
 html=html.replace('<div class="trail" aria-label="별빛 길 진행">','<div class="trail battle-trail" aria-label="별빛 길 진행">');
 html=html.replace('<section class="panel quiz">',battleScene(S,q)+'<section class="panel quiz battle-quiz">');
 if(S.s==='t')html=html.replace("page='home';session=null;render()","page='tower';session=null;render()").replace('시험의 탑 퀘스트 · '+goals[q.subject][q.level-1], '시험의 탑 '+S.floor+'층 · '+names[q.subject]+' LV. '+q.level+' '+goals[q.subject][(q.sourceLevel||q.level)-1]+(q.level<towerLevel(S.floor)?' (복습)':'')).replace('퀘스트 완료','층 클리어');
 if(S.s==='p')html=html.replace("sessionSave();page='home';session=null;render()","exitPreview()").replace('단원 체험 퀘스트 ·','체험 · '+names[S.previewSubject]+' LV. '+S.previewLevel+' ·').replace('퀘스트 완료','체험 완료');
 if(S.correct)html=html.replace('🎉 참 잘했어요! 정답은','✦ 마법 공격 성공! 정답은');
 return html;
};
start=function(s){if(demoMode&&day()[s]){day()[s]=false;day().bonus=false;delete state.sessions[datekey()+s]}stopWalking();v3Start(s)};
function finishTower(){
 const S=session,f=S.floor,n=S.questions.length,correct=S.first.filter(Boolean).length,d=towerDay();
 let already=d.claimed.includes(f),reward=already?0:Math.max(0,Math.min(towerReward(f),demoMode?99999:state.settings.towerCap-d.earned));
 if(!already)d.claimed.push(f);d.earned+=reward;d.cleared=(d.cleared||0)+1;
 state.gold+=reward;let xp=reward>0?20:0;state.xp+=xp;if(reward>0)addPetXP(10);state.towerBest=Math.max(state.towerBest,f);state.towerTitles??=[];if(!demoMode&&f%100===0&&!state.towerTitles.includes(f))state.towerTitles.push(f);
 state.history.push({date:datekey(),subject:'t',level:f,total:n,correct,score:Math.round(correct/n*100),seconds:Math.round(S.seconds),wrong:S.questions.filter((q,i)=>!S.first[i]).map(q=>({q:q.text,a:q.answer}))});
 delete state.sessions[datekey()+'t'];session=null;page='result';save();
 app.innerHTML=inlineAssets(shell('<div class="quizwrap"><section class="panel stack center tower-victory"><img src="'+A+'monster-'+towerMonster(f)+'.webp" alt="몬스터 친구"><h1>'+f+'층 클리어!</h1><p>몬스터와 멋지게 모험했어요!</p>'+(f%100===0?'<div class="feedback">🏅 '+f+'층 별빛 수호자 칭호 '+(demoMode?'체험':'달성')+'</div>':'')+'<div class="grid3"><div class="stat"><small>첫 정답</small><strong>'+correct+'/'+n+'</strong></div><div class="stat"><small>골드</small><strong>+'+reward+'</strong></div><div class="stat"><small>경험치</small><strong>+'+xp+'</strong></div></div>'+(reward?'':'<small>이 층의 오늘 보상을 받았거나 일일 한도에 도달했어요. 복습 기록은 남아요.</small>')+(f<TOWER_MAX?(towerCanEnter(f+1)?'<button class="primary" onclick="startTower('+(f+1)+')">다음 층 도전</button>':'<div class="feedback bad">'+towerLockReason(f+1)+'</div>'):'<div class="feedback">🎉 시험의 탑 최상층 도달!</div>')+'<button class="secondary" onclick="go(\'tower\')">시험의 탑으로</button></section></div>'));
}
// Region learning rooms show the complete curriculum. Preview battles are ephemeral.
const savedSessionSave=sessionSave,savedRecord=record,regionInfoV4=worldRegionInfo;
let curriculumZone=0,curriculumBack='world';
function canPreview(){return demoMode||admin}
function openCurriculum(zone,back='world'){
 zone=Number(zone);if(!Number.isInteger(zone)||zone<0||zone>=ZONES.length)return;
 stopWalking();
 curriculumZone=zone;curriculumBack=['world','test','parent'].includes(back)?back:'world';
 if(curriculumBack==='parent'&&!admin)curriculumBack='world';
 page='curriculum';session=null;render();window.scrollTo(0,0);
}
function curriculumBackNow(){
 if(curriculumBack==='parent'&&admin){page='parent';session=null;render();window.scrollTo(0,0)}
 else go(curriculumBack==='test'&&demoMode?'test':'world')
}
function selectCurriculumZone(v){v=Number(v);if(!Number.isInteger(v)||v<0||v>=ZONES.length)return;curriculumZone=v;render()}
const UNIT_TYPES={k:['자음 모양·이름 찾기','모음 소리 찾기','자음과 모음 합치기','그림과 글자 연결','첫 자음 구별','복합 모음과 글자 연결','그림과 낱말 연결','기본 받침 고르기','여러 받침 구별','겹받침 찾기','비슷한 발음·표기 구별','음성 듣고 낱말 고르기·따라 쓰기','문장 읽고 답하기','바른 띄어쓰기 선택','문장 맞춤법 고르기','음성 듣고 문장 고르기','반대말·낱말 뜻','이야기 독해','자연스러운 문장 순서','상위 단원 종합 복습'],m:['숫자 이름과 기호','그림 개수 세기','다음 수 찾기','크기 비교','빠진 수 찾기','수 가르기·모으기','그림 덧셈','기초 뺄셈','50까지 수 순서','자릿값','한 자리 덧셈·뺄셈','두 자리 덧셈·뺄셈','받아올림 덧셈','받아내림 뺄셈','도형 이름·특징','수 배열 규칙','길이 비교','시각 읽기','이야기 속 계산','상위 단원 종합 복습']};
function unitState(subject,lv){
 if(lv<state.levels[subject])return '완료';
 if(lv===state.levels[subject])return '현재 학습';
 return '예정';
}
function curriculumRoom(){
 let i=curriculumZone,z=ZONES[i],from=z[3],to=ZONES[i+1]?ZONES[i+1][3]-1:20,preview=canPreview();
 return '<section class="curriculum-heading"><button class="secondary" onclick="curriculumBackNow()">← '+(curriculumBack==='parent'?'관리센터':curriculumBack==='test'?'테스트 설정':'월드맵')+'</button><div><span class="curriculum-emblem">'+z[1]+'</span><h1>'+z[0]+' 학습실</h1><p>학습 LV. '+from+'~'+to+' · 한글 '+(to-from+1)+'단원 / 수학 '+(to-from+1)+'단원</p></div></section><section class="panel stack curriculum-room"><div class="tower-band-picker"><button class="secondary" '+(i===0?'disabled':'')+' onclick="selectCurriculumZone('+(i-1)+')" aria-label="이전 지역">‹</button><label class="field"><select aria-label="커리큘럼 지역" onchange="selectCurriculumZone(this.value)">'+ZONES.map((x,n)=>'<option value="'+n+'" '+(i===n?'selected':'')+'>'+x[0]+'</option>').join('')+'</select></label><button class="secondary" '+(i===5?'disabled':'')+' onclick="selectCurriculumZone('+(i+1)+')" aria-label="다음 지역">›</button></div>'+(preview?'<div class="test-tag">🧪 모든 문제 체험 가능 · 실제 진도, 보상, 기록에 반영되지 않음</div>':i>worldMax()?'<div class="feedback bad">🔒 아직 열리지 않은 지역입니다. 단원 목록만 미리 볼 수 있어요.</div>':'<small>한글과 수학은 각각 단계별로 학습하며, 학습은 반복 가능하며 숙련도에 따라 다음 단원이 열립니다.</small>')+
 '<div class="curriculum-path">'+range(from,to).map(lv=>'<section class="curriculum-level"><div class="curriculum-level-head"><strong>LV. '+lv+'</strong><small>시험의 탑 '+((lv-1)*25+1)+'~'+lv*25+'층</small></div><div class="curriculum-subjects">'+['k','m'].map(s=>{
 let st=unitState(s,lv),action=preview?'<button class="primary" onclick="startPreview(\''+s+'\','+lv+')" aria-label="'+names[s]+' LV. '+lv+' '+esc(goals[s][lv-1])+' 문제 체험">문제 체험</button>':lv===state.levels[s]&&i<=worldMax()?'<button class="primary" onclick="start(\''+s+'\')">학습하기</button>':'';
 return '<article class="curriculum-unit '+s+'"><div class="unit-subject">'+(s==='k'?'📖 한글':'🔢 수학')+'</div><strong>'+esc(goals[s][lv-1])+'</strong><small>'+esc(UNIT_TYPES[s][lv-1])+'</small><span class="unit-status '+(st==='완료'?'unit-done':st==='현재 학습'?'unit-current':'')+'">'+st+'</span>'+action+'</article>'
 }).join('')+'</div></section>').join('')+'</div><button class="secondary full" onclick="go(\'tower\')">시험의 탑으로 이동</button></section>';
}
worldRegionInfo=function(i,travel=false){
 let original=regionInfoV4(i,travel);if(travel)return original;
 if(demoMode&&worldStatus(i)==='testopen'){
  let z=ZONES[i],end=ZONES[i+1]?ZONES[i+1][3]-1:20;
  original='<div class="world-region-title"><div class="world-region-emblem">'+z[1]+'</div><div><h2>'+z[0]+'</h2><p>학습 LV. '+z[3]+'~'+end+'</p></div><span class="world-region-badge testopen">🔓 테스트 개방</span></div><p class="world-hint muted">이 지역의 모든 실제 단원과 문제를 학습실에서 확인해요.</p>';
 }
 return original+'<button class="primary full region-room-entry" onclick="openCurriculum('+i+',\'world\')">'+(demoMode?'🧪 지역 학습실 입장':worldStatus(i)==='locked'?'📖 단원 목록 미리보기':'📖 지역 학습실 입장')+'</button>';
};
function startPreview(subject,lv){
 if(!canPreview()||!['k','m'].includes(subject)||!Number.isInteger(lv)||lv<1||lv>20){toast('테스트 모드 또는 부모님 관리센터에서 체험할 수 있어요.');return}
 let qs=[],used=new Set();
 for(let i=0;i<3;i++){let q=make(subject,lv),attempts=0;while(used.has(q.id)&&attempts++<35)q=make(subject,lv);used.add(q.id);qs.push({...q,options:shuffled(q.options)})}
 stopWalking();session={s:'p',previewSubject:subject,previewLevel:lv,questions:qs,index:0,first:[],wrong:0,started:Date.now(),last:Date.now(),seconds:0,attempt:0,answer:null,correct:false};
 page='quiz';render();window.scrollTo(0,0);
}
function exitPreview(){if(session?.s==='p')session=null;page='curriculum';render();window.scrollTo(0,0)}
sessionSave=function(){if(session?.s==='p'){session.seconds+=Math.min(180,(Date.now()-(session.last||Date.now()))/1000);session.last=Date.now();return}savedSessionSave()};
record=function(q,first){if(session?.s==='p')return;savedRecord(q,first)};
function finishPreview(){
 let S=session,subject=S.previewSubject,lv=S.previewLevel,n=S.questions.length,correct=S.first.filter(Boolean).length;
 session=null;page='result';
 app.innerHTML=inlineAssets(shell('<section class="panel stack center quizwrap tower-victory"><h1>단원 체험 완료</h1><p>'+names[subject]+' LV. '+lv+' · '+esc(goals[subject][lv-1])+'</p><div class="stat"><small>첫 정답</small><strong>'+correct+' / '+n+'</strong></div><div class="test-tag">실제 학습 진도·학습 기록·골드·경험치는 변경되지 않았어요.</div><button class="primary" onclick="startPreview(\''+subject+'\','+lv+')">다른 문제 체험</button><button class="secondary" onclick="exitPreview()">단원 목록으로</button></section>'));
}
finish=function(){if(session?.s==='p')finishPreview();else if(session?.s==='t')finishTower();else v3Finish()};
render=function(){migrateV4();v3Render()};
render();
