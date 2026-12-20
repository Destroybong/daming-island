/* E4 — pet sanctuary, starter egg, individual care and evolution. */
const E4_TABS=['내 펫','입양 상점','용품 상점','보관함','꾸미기'];
let e4Tab='내 펫',petFull=false,pgGame=null,pgScene=null,pgEpoch=0,pgBusy=false,eggBusy=false;
const PG_TOOLS={feed:'food',treat:'treat',play:'ball',bath:'soap',brush:'brush',walk:'lead',sleep:'blanket'};
const PG_PROFILE={dragon:{stride:160,think:2300,range:130,rest:.08},rabbit:{stride:185,think:1300,range:180,rest:.05},fox:{stride:180,think:1700,range:190,rest:.07},penguin:{stride:120,think:3100,range:90,rest:.35},cat:{stride:145,think:2400,range:140,rest:.3},dog:{stride:178,think:1600,range:105,rest:.06},bear:{stride:110,think:3300,range:92,rest:.4},hamster:{stride:170,think:1250,range:135,rest:.13},unicorn:{stride:160,think:2250,range:150,rest:.12},owl:{stride:112,think:3200,range:100,rest:.37},deer:{stride:155,think:2500,range:115,rest:.18},gecko:{stride:175,think:1450,range:170,rest:.12}};
const pgToolPic=id=>assetURL(A+'pet-tool-'+id+'.webp');
const pgPrice=id=>35+5*SPECIES.findIndex(s=>s[0]===id);
function pgOwned(){return SPECIES.filter(s=>petData(s[0])?.owned)}
function petTabTo(t){if(!E4_TABS.includes(t))return;petFull=false;e4Tab=t;render();window.scrollTo(0,0)}
function enterPet(id=state.pet){
 ensureLife();if(id==='egg'){if(!state.starterEgg||state.starterEgg.hatched)return;state.pet='egg'}
 else if(!petData(id)?.owned)return;
 else state.pet=id;
 if(page!=='pet')go('pet');else {petFull=true;save();render();window.scrollTo(0,0)}
 if(!petFull){petFull=true;save();render()}
}
function exitPet(){petFull=false;eggBusy=false;pgBusy=false;render();window.scrollTo(0,0)}
function e4Adopt(id){
 if(!allowFree())return toast('오늘 학습을 마치면 입양할 수 있어요.');
 if(!SPECIES.some(s=>s[0]===id)||petData(id)?.owned)return;
 let price=pgPrice(id);if(state.gold<price)return toast('골드가 부족해요.');
 state.gold-=price;let p=petData(id);p.owned=true;p.xp=0;p.evoSeen=0;state.pet=id;save();e4Tab='내 펫';petFull=false;render();pgCeremony('adopt',id,0,0);
}
adoptPet=e4Adopt;
function petMiniStats(id=state.pet){
 let p=petData(id);if(id==='egg')return '<span>따뜻함 '+(state.starterEgg.warmth||0)+'/3</span>';
 return '<div class="pg-smallxp"><span>LV. '+petLevel(id)+' · '+GROWTH[petStage(id)]+'</span>'+bar(petLevel(id)===50?100:p.xp%100)+'</div>';
}
function pgCard(id){
 let e=id==='egg',p=petData(id),own=!e;
 return '<button class="pg-petcard '+(state.pet===id?'selected':'')+'" onclick="enterPet(\''+id+'\')" aria-label="'+esc(lifePetName(id))+' 전용 생활 공간"><div class="pg-petart">'+petLook(id)+'</div><div class="pg-petcardbody"><strong>'+esc(lifePetName(id))+'</strong>'+petMiniStats(id)+'<small>'+(id===state.pet?'함께하는 중':'나의 친구')+'</small></div><span class="pg-enter">›</span></button>';
}
function petHub(){
 let owned=pgOwned(),egg=state.starterEgg&&!state.starterEgg.hatched;
 let h=head('나의 펫','별빛을 함께 키우는 모험 친구','<span class="pill">🪙 '+state.gold+'</span>')+
 '<div class="pg-tabs">'+E4_TABS.map(t=>'<button class="pg-tab '+(e4Tab===t?'active':'')+'" onclick="petTabTo(\''+t+'\')">'+t+'</button>').join('')+'</div>';
 if(e4Tab==='내 펫'){
  h+='<section class="pg-feature"><img class="pg-featurebg" src="'+assetURL(A+'pet-sanctuary.webp')+'" alt=""><div class="pg-featurecopy"><span class="pg-featuretag">'+(eggActive()?'첫 번째 별빛 알':'현재 동행 중')+'</span><h2>'+esc(lifePetName())+'</h2><p>'+(eggActive()?'따뜻하게 보살펴 첫 친구를 만나자!':GROWTH[petStage()]+' · LV. '+petLevel())+'</p><button class="primary" onclick="enterPet()"> '+(eggActive()?'알 만나러 가기':'생활 공간 입장')+' ›</button></div><button class="pg-bigpet" onclick="enterPet()" aria-label="동행 펫 전용 화면 열기">'+petLook()+'</button></section>';
  h+='<div class="sectionhead pg-sectionhead"><h2>내 친구들</h2><span class="muted">'+owned.length+' / 12</span></div><div class="pg-collection">'+(egg?pgCard('egg'):'')+owned.map(s=>pgCard(s[0])).join('')+'</div>';
  if(!owned.length)h+='<p class="muted pg-note">처음에는 무작위 별빛 알 한 개만 받아요. 다른 친구는 입양 상점에서 골드로 만날 수 있어요.</p>';
 }else if(e4Tab==='입양 상점'){
  h+='<div class="pg-shopgrid">'+SPECIES.filter(s=>!petData(s[0]).owned).map(([id,n,person])=>'<article class="pg-shopcard"><img src="'+assetURL(A+'pet-'+id+'-s0.webp')+'" alt="'+n+'"><strong>'+n+'</strong><small>'+person+'</small><button class="secondary" onclick="e4Adopt(\''+id+'\')" '+(!allowFree()?'disabled':'')+'>🪙 '+pgPrice(id)+' 입양</button></article>').join('')+'</div>'+(!allowFree()?'<p class="pg-note">오늘 학습을 끝내면 입양할 수 있어요.</p>':'')+(owned.length===SPECIES.length?'<section class="panel center">모든 친구를 만났어요!</section>':'');
 }else if(['용품 상점','보관함'].includes(e4Tab)){
  const list=GOODS.filter(g=>e4Tab==='용품 상점'||state.petBag[g[0]]);
  h+='<div class="pg-goodsgrid">'+list.map(g=>'<article class="pg-good"><img src="'+pgToolPic(g[0])+'" alt="'+g[1]+'"><div><strong>'+g[1]+'</strong><small>'+g[4]+' · '+(g[6]?'재사용':'소모품')+'</small><small>보유 '+state.petBag[g[0]]+'</small></div><button class="secondary" '+(e4Tab==='용품 상점'&&g[6]&&state.petBag[g[0]]?'disabled':'')+' onclick="'+(e4Tab==='용품 상점'?'buySupply(\''+g[0]+'\')':'pgUseFromBag(\''+g[5]+'\')')+'">'+(e4Tab==='용품 상점'?'🪙 '+g[3]:'사용하기')+'</button></article>').join('')+'</div>'+(!list.length?'<section class="panel center stack"><h3>보관함이 비어 있어요</h3><button class="secondary" onclick="petTabTo(\'용품 상점\')">용품 상점</button></section>':'');
 }else if(e4Tab==='꾸미기'){
  if(eggActive())h+='<section class="panel center stack"><h3>알이 부화하면 꾸밀 수 있어요.</h3><button class="secondary" onclick="enterPet()">알 만나러 가기</button></section>';
  else h+='<section class="pg-dress panel">'+petLook()+'<div><h2>'+esc(lifePetName())+'</h2><small>선택한 장식은 이 펫에게만 적용돼요.</small></div></section><div class="pg-shopgrid">'+PET_WEAR.map(w=>'<article class="pg-shopcard"><span class="pg-wearicon">'+w[2]+'</span><strong>'+w[1]+'</strong><button class="secondary" onclick="buyWear(\''+w[0]+'\')">'+(petData().wear===w[0]?'착용 해제':state.petWear.includes(w[0])?'착용':'🪙 '+w[3]+' 구매')+'</button></article>').join('')+'</div>';
 }
 return h;
}
function pgStats(){
 let p=petData(),lv=petLevel();
 return '<div class="pg-statgrid"><div><label>성장 EXP <b id="pgXp">'+(lv===50?'MAX':p.xp%100+'/100')+'</b></label><div class="pg-bar"><i id="pgXpBar" style="width:'+(lv===50?100:p.xp%100)+'%"></i></div></div><div><label>친밀도 <b id="pgFriend">'+p.friend+'</b></label><div class="pg-bar heart"><i id="pgFriendBar" style="width:'+p.friend+'%"></i></div></div><div><label>포만감 <b id="pgSatiety">'+p.satiety+'</b></label><div class="pg-bar food"><i id="pgSatietyBar" style="width:'+p.satiety+'%"></i></div></div><div><label>활력 <b id="pgEnergy">'+p.energy+'</b></label><div class="pg-bar energy"><i id="pgEnergyBar" style="width:'+p.energy+'%"></i></div></div><div class="pg-cleanness"><label>청결 <b id="pgClean">'+p.clean+'</b></label><div class="pg-bar clean"><i id="pgCleanBar" style="width:'+p.clean+'%"></i></div></div></div>';
}
function pgActions(){
 return '<div class="pg-actiongrid">'+ACTIONS.map(a=>{let g=GOODS.find(x=>x[0]===a[3]);return '<button class="pg-act" data-action="'+a[0]+'" onclick="requestPetAction(\''+a[0]+'\')"><span class="pg-acticon">'+(g?'<img src="'+pgToolPic(g[0])+'" alt="">':a[2])+'</span><strong>'+a[1]+'</strong><small id="pgQty-'+a[0]+'">'+(g?(state.petBag[g[0]]?'보유 '+state.petBag[g[0]]:'용품 필요'):'언제든 가능')+'</small></button>'}).join('')+'</div>';
}
function petSanctuary(){
 const egg=eggActive(),p=petData(),s=SPECIES.find(x=>x[0]===state.pet),stage=petStage();
 return '<section class="pet-sanctuary" aria-label="펫 전용 생활 공간"><header class="pg-head"><button class="pg-back" onclick="exitPet()" aria-label="펫 목록으로">‹</button><div class="pg-title"><strong>'+esc(lifePetName())+'</strong><small id="pgLevel">'+(egg?'부화를 기다리는 별빛 알':'LV. '+petLevel()+' · '+GROWTH[stage]+' · '+s[2])+'</small></div><button class="pg-headgold" onclick="petTabTo(\'용품 상점\')">🪙 '+state.gold+' <span>상점</span></button></header>'+
 '<div class="pg-space"><div class="pg-field">'+(egg?'<div class="pg-eggfield"><img class="pg-eggbg" src="'+assetURL(A+'pet-sanctuary.webp')+'" alt=""><div class="pg-egglight"></div><button class="pg-egg" id="pgEgg" onclick="warmEgg()" aria-label="알 따뜻하게 해주기"><img src="'+petPic('egg')+'" alt="별빛 알"></button><div class="pg-eggtext"><strong id="pgWarmth">따뜻함 '+(state.starterEgg.warmth||0)+' / 3</strong><p>알을 살포시 쓰다듬어 보자!</p></div></div>':'<div id="pgMount" role="img" aria-label="펫 전용 정원. 바닥을 누르면 다민이가 이동하고 소품을 누르면 펫과 교감해요."></div><div class="pg-scenehud"><span class="pg-place">별빛 왕국 펫 공원</span><span id="pgMood">'+esc(p.mood)+'</span></div><div class="pg108-travel"><button onclick="pgScene?.panTo108(300)">왼쪽 정원</button><button onclick="pgScene?.panTo108(720)">중앙 광장</button><button onclick="pgScene?.panTo108(1150)">오른쪽 정원</button><button onclick="pgScene?.panTo108(pgScene.hero.x)">다민이</button></div><div class="pg-message" id="pgMessage" role="status">'+esc(petMessage||'바닥을 터치해 걸어가 보자!')+'</div>')+'</div>'+
 '<aside class="pg-controls">'+(egg?'<div class="pg-egginfo"><h2>첫 친구 만나기</h2><p>별빛 알 속에는 12종 중 한 친구가 잠들어 있어요. 따뜻하게 세 번 보살펴 주세요.</p><div class="pg-warmbar">'+[1,2,3].map(i=>'<span class="'+(i<=(state.starterEgg.warmth||0)?'warm':'')+'">♥</span>').join('')+'</div><button class="primary full" onclick="warmEgg()">💗 알 쓰다듬기</button></div>':pgStats()+'<div class="pg-toolhead"><h3>교감하기</h3><button onclick="petTabTo(\'보관함\')">보관함 ›</button></div>'+pgActions()+
 (p.evoSeen<stage?'<button id="pgEvo" class="primary full pg-evo-btn" onclick="celebrateEvolution()">✦ 진화 축하하기</button>':'<button id="pgEvo" class="primary full pg-evo-btn" onclick="celebrateEvolution()" hidden>✦ 진화 축하하기</button>')+
 '<details class="pg-details"><summary>친구 정보 · '+esc(s[3])+'</summary><div class="row"><input id="petNickname" maxlength="12" value="'+esc(p.name)+'" aria-label="펫 이름"><button class="secondary" onclick="petRename()">저장</button></div><p>학습 완료 후 교감별 하루 한 번 경험치와 친밀도가 올라가요. 언제든 돌볼 수 있어요.</p></details>')+'</aside></div></section>';
}
pet=function(){ensureLife();return petFull?petSanctuary():petHub()};
function pgRefreshStats(){
 let p=petData(),lv=petLevel(),st=petStage();if(!p||eggActive())return;
 for(let [k,v,n] of [['Xp',lv===50?100:p.xp%100,lv===50?'MAX':p.xp%100+'/100'],['Friend',p.friend,p.friend],['Satiety',p.satiety,p.satiety],['Energy',p.energy,p.energy],['Clean',p.clean,p.clean]]){
  let el=$('#pg'+k),barEl=$('#pg'+k+'Bar');if(el)el.textContent=n;if(barEl)barEl.style.width=v+'%';
 }
 let l=$('#pgLevel');if(l)l.textContent='LV. '+lv+' · '+GROWTH[st]+' · '+SPECIES.find(x=>x[0]===state.pet)[2];
 let m=$('#pgMood');if(m)m.textContent=p.mood;let evo=$('#pgEvo');if(evo)evo.hidden=!(p.evoSeen<st);
 for(let a of ACTIONS){let g=GOODS.find(x=>x[0]===a[3]),el=$('#pgQty-'+a[0]);if(g&&el)el.textContent=state.petBag[g[0]]?'보유 '+state.petBag[g[0]]:'용품 필요'}
}
function pgSay(s){let el=$('#pgMessage');if(el)el.textContent=s}
function warmEgg(){
 if(!eggActive()||eggBusy)return;eggBusy=true;let egg=state.starterEgg;egg.warmth=Math.min(3,(egg.warmth||0)+1);save();
 let el=$('#pgEgg');el?.classList.add('warming');let v=$('#pgWarmth');if(v)v.textContent='따뜻함 '+egg.warmth+' / 3';
 if(egg.warmth<3){document.querySelectorAll('.pg-warmbar span').forEach((h,i)=>h.classList.toggle('warm',i<egg.warmth));setTimeout(()=>{eggBusy=false;el?.classList.remove('warming')},430);return}
 let id=egg.id;if(!id||petData(id)?.owned)id=randomStarter();if(!id){eggBusy=false;return}
 el?.classList.add('hatching');playGameSound('hatch');
 setTimeout(()=>{if(state.starterEgg!==egg){eggBusy=false;return}hatchStarter();eggBusy=false;if(page==='pet'){petFull=false;render();pgCeremony('hatch',id,0,petStage(id))}},1100)
}
function hatchStarter(){
 let e=state.starterEgg;if(!e||e.hatched||e.warmth<3)return false;
 let id=e.id;if(!id||petData(id)?.owned)id=randomStarter();if(!id)return false;
 let p=petData(id);p.owned=true;p.xp=Math.min(4999,e.xp||0);p.evoSeen=petStage(id);e.id=id;e.hatched=true;state.pet=id;save();return id;
}
function celebrateEvolution(){
 let p=petData(),st=petStage();if(!p?.owned||p.evoSeen>=st)return;
 let prev=p.evoSeen;p.evoSeen=st;save();pgRefreshStats();pgCeremony('evolve',state.pet,prev,st);
}
function pgCeremony(kind,id,prev,next){
 if(typeof document.createElement!=='function')return;
 document.querySelector('.pg-ceremony')?.remove();let el=document.createElement('div');el.className='pg-ceremony';
 const old=kind==='hatch'?petPic('egg'):assetURL(A+'pet-'+id+'-s'+prev+'.webp'),pic=assetURL(A+'pet-'+id+'-s'+next+'.webp');
 el.innerHTML='<section class="pg-ceremony-card" role="dialog" aria-modal="true"><div class="pg-radiance"></div><div class="pg-ceremony-art"><img class="pg-before" src="'+old+'" alt=""><img class="pg-after" src="'+pic+'" alt="'+esc(lifePetName(id))+'"></div><h2>'+(kind==='hatch'?'새로운 친구가 태어났어요!':kind==='adopt'?'새로운 친구가 찾아왔어요!':'별빛 진화 성공!')+'</h2><strong>'+esc(lifePetName(id))+' · '+GROWTH[next]+'</strong><button class="primary" onclick="closePetCeremony()">함께 놀기</button></section>';document.body.append(el);playGameSound(kind==='evolve'?'evolve':'hatch');pgConfetti(el,20);
}
function closePetCeremony(){document.querySelector('.pg-ceremony')?.remove();if(!petFull&&page==='pet')enterPet()}
function testPetFresh(){if(!demoMode||!confirm('테스트 모드의 펫만 새 랜덤 알로 초기화할까요? 학습 기록과 재화는 유지돼요.'))return;state.pets={};for(const [id,n] of SPECIES)state.pets[id]=petRecord(n);state.starterEgg=newEgg();state.pet='egg';state.petXP=0;petMessage='';save();e4Tab='내 펫';go('pet');toast('테스트용 새 별빛 알을 받았어요!')}
function testPetStage(){if(!demoMode||eggActive())return toast('먼저 알을 부화해 주세요.');let p=petData(),st=petStage();if(st===3)return toast('최종 성장 단계예요.');p.xp=[0,900,2400,4900][st+1];save();petFull=false;go('pet');enterPet();celebrateEvolution()}
const pgTestPanel=testPanel;testPanel=function(){return pgTestPanel()+(demoMode?'<section class="panel stack section"><h2>펫 시스템 테스트</h2><p class="muted">실사용 펫과 학습 기록에는 영향을 주지 않아요.</p><button class="secondary" onclick="testPetFresh()">랜덤 알부터 시작 (테스트 펫만 초기화)</button><button class="secondary" onclick="testPetStage()" '+(eggActive()?'disabled':'')+'>현재 동행 펫 다음 진화 단계</button></section>':'')};
const pgGo=go;go=function(p){if(p!=='pet'||page!=='pet'){petFull=false;eggBusy=false;e4Tab='내 펫'}if(p==='pet'&&page==='pet')petFull=false;pgGo(p)};
function pgDestroy(){pgEpoch++;if(pgScene)clearTimeout(pgScene.recovery091);pgScene=null;pgBusy=false;if(pgGame){try{pgGame.destroy(true)}catch(_){}pgGame=null}}
function requestPetAction(action){
 if(eggActive())return warmEgg();let a=ACTIONS.find(x=>x[0]===action);if(!a)return;let g=GOODS.find(x=>x[0]===a[3]);
 if(g&&!state.petBag[g[0]]){pgSay(g[1]+'가 필요해요. 상점에서 구매해요.');return toast(g[1]+'가 필요해요.')}
 if(!pgScene){pgSay('정원을 준비 중이에요. 잠시 후 다시 눌러 주세요.');return}
 pgScene.cancelAct?.('switch');pgBusy=true;pgScene.care(action);
}
const pgRoomCare=doPetAction;doPetAction=function(id){if(page==='pet'&&petFull)return requestPetAction(id);return pgRoomCare(id)};

/* The physical garden is a dedicated Phaser scene, not a scrolling card. */
let pgQueuedAction=null;
function pgUseFromBag(a){if(eggActive())return toast('알이 부화한 다음 용품을 사용해요.');pgQueuedAction=a;enterPet()}
/* 108 — continuous garden camera with a single physical coordinate system. */
const PG108_W=1440,PG108_H=720;
const PG108_BOUNDS=[56,336,1384,675];
const PG108_PROPS=[['feed',.16,.77,64],['play',.84,.76,59],['sleep',.80,.50,110],['bath',.17,.48,62],['brush',.17,.59,55]];
const PG108_OBS=PG108_PROPS.map(([k,x,y,w])=>[x*PG108_W-w*.48-12,y*PG108_H-w*.17-8,x*PG108_W+w*.48+12,y*PG108_H+w*.11+10]);
function pgValid108(p){let [l,t,r,b]=PG108_BOUNDS;return Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=l&&p.x<=r&&p.y>=t&&p.y<=b&&!(p.y>610&&(p.x<105||p.x>1335))&&!PG108_OBS.some(q=>p.x>q[0]&&p.x<q[2]&&p.y>q[1]&&p.y<q[3])}
pgValid108.blocks=()=>PG108_OBS;
function pgRoute108(a,b){return Spatial100.route(a,b,pgValid108,{bounds:PG108_BOUNDS,grid:32,strict:false})}
function pgTour108(start,points){let out=[],at=start;for(let p of points){let r=pgRoute108(at,p);out.push(...r);if(r.length)at=r[r.length-1]}return out}
function pgCam108(scene,host){
 let cam=scene.cameras.main;scene.viewX108=scene.hero.x;scene.manual108=false;scene.pan108=null;
 const layout=()=>{let w=Math.max(1,scene.scale.width),h=Math.max(1,scene.scale.height),z=Math.max(h/PG108_H,w/PG108_W);cam.setBounds(0,0,PG108_W,PG108_H);cam.setZoom(z);scene.viewX108=scene.clampCam108(scene.viewX108);cam.centerOn(scene.viewX108,PG108_H/2);host.dataset.ratio=String(w/h)};
 scene.clampCam108=x=>{let half=Math.min(PG108_W/2,Math.max(1,scene.scale.width)/(Math.max(.001,cam.zoom||1)*2));return E_CLAMP(x,half,PG108_W-half)};
 scene.panTo108=x=>{closeSceneMenu091();scene.manual108=true;scene.viewX108=scene.clampCam108(x);cam.centerOn(scene.viewX108,PG108_H/2)};
 layout();scene.scale.on('resize',layout);
 scene.input.on('pointerdown',p=>{closeSceneMenu091();scene.pan108={id:p.id,x:p.x,y:p.y,center:scene.viewX108,drag:false}});
 scene.input.on('pointermove',p=>{let a=scene.pan108;if(!a||a.id!==p.id||!p.isDown)return;let dx=p.x-a.x;if(Math.abs(dx)>12||a.drag){a.drag=true;scene.panTo108(a.center-dx/cam.zoom)}});
 scene.input.on('pointerup',p=>{let a=scene.pan108;scene.pan108=null;if(!a||a.id!==p.id||a.drag)return;let q=cam.getWorldPoint(p.x,p.y);if(!pgValid108(q))return;scene.cancelAct('move');scene.manual108=false;scene.heroPath=pgRoute108(scene.hero,q);scene.marker.setPosition(q.x,q.y).setAlpha(1).setVisible(true);scene.tweens.killTweensOf(scene.marker);scene.tweens.add({targets:scene.marker,alpha:0,duration:700,onComplete:()=>scene.marker.setVisible(false)});pgSay('다민이가 정원을 산책해요.')});
 scene.input.on('pointerupoutside',()=>scene.pan108=null)
}
function pgFollow108(scene,dt){if(scene.manual108)return;let cam=scene.cameras.main,wanted=scene.clampCam108(scene.hero.x);scene.viewX108+=(wanted-scene.viewX108)*Math.min(1,dt/125);cam.centerOn(scene.viewX108,PG108_H/2)}

function pgMount(){
 let host=$('#pgMount');if(!host||typeof Phaser==='undefined'||eggActive())return;
 let W=PG108_W,H=PG108_H,epoch=++pgEpoch,id=state.pet,stage=petStage(),outfit=state.equipped.outfit||BASE;
 const profile=PG_PROFILE[id]||PG_PROFILE.dog;let mode=state.settings.effectQuality||'auto',low=mode==='low'||mode==='auto'&&((navigator.deviceMemory||8)<=3||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
 const limit=(x,y)=>({x:E_CLAMP(x,PG108_BOUNDS[0],PG108_BOUNDS[2]),y:E_CLAMP(y,PG108_BOUNDS[1],PG108_BOUNDS[3])});
 const config={type:Phaser.CANVAS,parent:host,width:Math.max(1,host.clientWidth||500),height:Math.max(1,host.clientHeight||480),backgroundColor:'#d2e6ae',audio:{noAudio:true},banner:false,render:{antialias:true},scale:{mode:Phaser.Scale.RESIZE},fps:{target:low?40:60,smoothStep:false},scene:{
 preload(){
  this.load.image('garden',assetURL(A+'park108.webp'));preloadRig(this,outfit);
  this.load.image('pet-base',petPic(id));
  for(let i=0;i<4;i++)this.load.image('pet-walk'+i,assetURL(A+'pet-motion-'+id+'-'+stage+'-'+i+'.webp'));if(stage===0)this.load.image('pet-sleep',assetURL(A+'pet-sleep-'+id+'-0.webp'));
  for(const key of Object.keys(PG_TOOLS))this.load.image('tool-'+key,pgToolPic(PG_TOOLS[key]));
 },
 create(){
  if(pgEpoch!==epoch)return;pgScene=this;host.dataset.garden='ready';host.dataset.ratio=String((host.clientWidth||1)/Math.max(host.clientHeight||1,1));
  let bg=this.add.image(0,0,'garden').setOrigin(0).setDisplaySize(W,H).setDepth(-10);
  this.hero={x:W*.45,y:H*.76};this.pet={x:this.hero.x+92,y:this.hero.y+12};this.dir='s';this.targetDir='s';this.clock=0;this.nextWander=1900;this.gait=0;this.pace=0;this.petFace=1;this.heroPath=[];this.petPath=[];this.act=null;this.rest=false;this.restUntil=0;this.autoRestUntil=0;
  this.rig=new DaminRig(this,this.hero.x,this.hero.y,outfit);
  this.shadow=this.add.ellipse(0,0,47,13,0x526339,.22);this.petShadow=this.add.ellipse(0,0,48,13,0x526339,.23);
  this.petSprite=this.add.image(this.pet.x,this.pet.y,'pet-base').setOrigin(.5,.91).setInteractive({useHandCursor:true});this.petSprite.on('pointerdown',(p,x,y,e)=>{e.stopPropagation();openSceneMenu091('pet',this.pet,this)});this.rig.root.on('pointerdown',(p,x,y,e)=>{e.stopPropagation();openSceneMenu091('hero',this.hero,this)});
  let wear=PET_WEAR.find(w=>w[0]===petData().wear);if(wear)this.wear=this.add.text(0,0,wear[2],{fontSize:'31px'}).setOrigin(.5);
  this.props={};
  for(let [key,x,y,size] of [['feed',.16,.77,64],['play',.84,.76,59],['sleep',.80,.50,110],['bath',.17,.48,62],['brush',.17,.59,55]]){
   let im=this.add.image(W*x,H*y,'tool-'+key).setOrigin(.5,.9);im.setScale(size/im.width).setDepth(H*y-1).setInteractive({useHandCursor:true});
   this.props[key]={x:W*x,y:H*y,im};im.on('pointerdown',(p,x,y,e)=>{e.stopPropagation();requestPetAction(key)});
  }
  this.marker=this.add.ellipse(0,0,39,14,0xfff2a5,.7).setStrokeStyle(2,0xffffff,.8).setDepth(1).setVisible(false);
  pgCam108(this,host);
  this.pop=(label,x,y,color='#fff4b1')=>{if(low&&Math.random()>.6)return;let t=this.add.text(x,y,label,{fontSize:'26px',fontStyle:'bold',color,stroke:'#91754b',strokeThickness:2}).setOrigin(.5).setDepth(1000);this.tweens.add({targets:t,y:y-55,alpha:0,scale:1.35,duration:950,ease:'Sine.Out',onComplete:()=>t.destroy()})};
  this.cancelAct=why=>{
   let a=this.act;this.act=null;clearTimeout(this.recovery091);this.heroPath=[];this.petPath=[];this.rest=false;this.restUntil=0;this.autoRestUntil=0;pgBusy=false;
   if(a?.tool){try{this.tweens.killTweensOf(a.tool);a.tool.destroy()}catch(_){}a.tool=null}
   this.rig?.setPose({...R_IDLE,dir:this.dir,clock:0},0,.57);this.petSprite?.setAngle(0);host.dataset.motion='idle';
   if(a?.stageChanged){this.stageRefresh=true}
   if(why==='timeout')pgSay('다민이와 친구가 쉬고 있어요. 다시 선택할 수 있어요.');
  };
  this.emote=id=>{this.cancelAct('emote');this.emote091={id,until:this.clock+1450};pgSay(EMOTES091.find(x=>x[0]===id)?.[1]||'안녕!')};
  this.care=action=>{this.actionStartedAt=this.clock;this.actionStartedWall=Date.now();this.emote091=null;clearTimeout(this.recovery091);this.recovery091=setTimeout(()=>{if(pgScene===this&&this.act){let stalled=Date.now()-this.lastTick091>1500;this.cancelAct('timeout');if(stalled&&page==='pet'&&petFull)render()}},24000);
   this.rest=false;this.restUntil=0;this.autoRestUntil=0;this.petPath=[];this.heroPath=[];
   if(action==='walk'){this.act={action,phase:'walk',elapsed:0};this.manual108=false;this.heroPath=pgTour108(this.hero,[limit(W*.36,H*.67),limit(W*.48,H*.55),limit(W*.65,H*.66),limit(W*.54,H*.82)]);pgSay('다민이와 '+lifePetName()+'가 함께 산책해요!');return}
   let prop=this.props[action]||((action==='treat')?this.props.feed:null),target=prop?limit(prop.x+(prop.x<W/2?68:-68),prop.y+30):limit(this.pet.x-60,this.pet.y+12);
   this.manual108=false;this.heroPath=pgRoute108(this.hero,target);this.petPath=pgRoute108(this.pet,limit(target.x+(target.x<W*.65?83:-83),target.y-7));
   this.act={action,phase:'approach',elapsed:0,tool:null};pgSay('다민이가 '+lifePetName()+'에게 다가가요.');
  };
  this.startAct=a=>{
   a.phase='interact';a.elapsed=0;let before=petStage();let result=applyPetAction(a.action);if(!result||result.error){this.cancelAct('error');pgSay(result?.error||'다시 시도해 주세요.');return}
   a.result=result;a.stageChanged=petStage()!==before;pgRefreshStats();pgSay(result.message);playGameSound(a.action==='sleep'?'gentle':'care');
   if(PG_TOOLS[a.action]&&a.action!=='walk'){
    let obj=this.add.image(this.hero.x,this.hero.y-52,'tool-'+a.action).setOrigin(.5);obj.setScale(48/obj.width).setDepth(999);a.tool=obj;
    this.tweens.add({targets:obj,x:this.pet.x+(a.action==='brush'?8:0),y:this.pet.y-(a.action==='brush'?65:a.action==='bath'?38:6),duration:350,ease:'Sine.InOut',onComplete:()=>{
     if(this.act!==a||!a.tool?.active)return;if(a.action==='brush')this.tweens.add({targets:obj,x:obj.x+26,y:obj.y-10,yoyo:true,repeat:3,duration:180,ease:'Sine.InOut'});
     if(a.action==='play')this.tweens.add({targets:obj,x:Math.min(W*.88,obj.x+65),y:obj.y-36,yoyo:true,repeat:2,duration:230,ease:'Sine.InOut'});
     if(['feed','treat'].includes(a.action))this.tweens.add({targets:obj,alpha:.25,delay:350,duration:650});
    }});
   }
   this.pop(result.reward?'♥ +3':'♥',this.pet.x,this.pet.y-92,'#ffe1ed');
  };
  this.finishAct=a=>{if(this.act!==a)return;this.cancelAct('done');this.rest=a.action==='sleep';this.restUntil=this.rest?this.clock+4000:0;
   if(this.rest)pgSay(lifePetName()+'가 잠들었어요. 바닥이나 다른 놀이를 눌러 깨울 수 있어요.');
   else pgSay(a.result?.message||'함께 놀았어요!');
   if(a.stageChanged||this.stageRefresh){this.stageRefresh=false;let current=state.pet;setTimeout(()=>{if(page==='pet'&&petFull&&state.pet===current){render();celebrateEvolution()}},0)}
  };
  if(pgQueuedAction){let a=pgQueuedAction;pgQueuedAction=null;this.time.delayedCall(250,()=>requestPetAction(a))}
 },
 update(time,delta){
  if(epoch!==pgEpoch)return;this.lastTick091=Date.now();let d=Math.min(50,delta);this.clock+=d;
  if(this.rest&&this.clock>=this.restUntil){this.rest=false;this.restUntil=0;this.nextWander=this.clock+800;pgSay(lifePetName()+'가 기지개를 켜고 일어났어요!');this.pop('✦',this.pet.x,this.pet.y-75)}
  if(this.act&&(this.clock-this.actionStartedAt>21000||Date.now()-this.actionStartedWall>23000)){this.cancelAct('timeout')}
  if(this.stageRefresh&&!this.act){this.stageRefresh=false;let current=state.pet;setTimeout(()=>{if(page==='pet'&&petFull&&state.pet===current){render();celebrateEvolution()}},0);return}
  const travel=(body,path,speed)=>{
   let p=path[0];if(!p)return false;let dx=p.x-body.x,dy=p.y-body.y,dist=Math.hypot(dx,dy),step=speed*d/1000;
   if(dist<=step){body.x=p.x;body.y=p.y;path.shift()}else{body.x+=dx/dist*step;body.y+=dy/dist*step}return true;
  };
  let a=this.act;
  if(this.heroPath.length){let p=this.heroPath[0];this.targetDir=rigDirection(p.x-this.hero.x,p.y-this.hero.y,this.dir)}
  let heroMoving=travel(this.hero,this.heroPath,185);
  if(this.clock>(this.turnAt||0)){this.dir=rigTurn(this.dir,this.targetDir);this.turnAt=this.clock+70}
  if(a?.phase==='walk'){
   if(heroMoving){let t=limit(this.hero.x-52,this.hero.y+20);this.petPath=pgRoute108(this.pet,t)}else{this.petPath=[];this.startAct(a)}
  }else if(a?.phase==='approach'&&!this.heroPath.length&&!this.petPath.length)this.startAct(a);
  if(!this.act&&!this.rest&&this.clock>this.autoRestUntil){
   let dist=Math.hypot(this.hero.x-this.pet.x,this.hero.y-this.pet.y),person=SPECIES.findIndex(s=>s[0]===id);
   if(dist>150){this.petPath=pgRoute108(this.pet,limit(this.hero.x+(this.hero.x>W*.7?-56:58),this.hero.y+18))}
   else if(!this.petPath.length&&this.clock>this.nextWander){
    this.nextWander=this.clock+profile.think;let dir=person%2?-1:1;
    if(Math.random()<profile.rest||petData().energy<25){this.autoRestUntil=this.clock+2200;pgSay(lifePetName()+'가 잠깐 쉬어가요.');this.pop('Zz',this.pet.x,this.pet.y-75,'#eee5ff');}else{
    let t=limit(this.pet.x+dir*(Math.random()-.5)*profile.range,this.pet.y+(Math.random()-.5)*95);this.petPath=pgRoute108(this.pet,t);
    if(!low&&[0,2,7,11].includes(person)&&Math.random()<.45)this.pop('✦',this.pet.x,this.pet.y-72)}
   }
  }
  if(this.petPath.length){let p=this.petPath[0];if(Math.abs(p.x-this.pet.x)>3)this.petFace=p.x>this.pet.x?1:-1}
  let moving=travel(this.pet,this.petPath,profile.stride);
  if(moving)this.pace+=d/115;else this.pace=0;
  let visual=heroMoving?'walk':'idle',frame=heroMoving?Math.floor(this.clock/125)%4:undefined,pose={...R_IDLE,dir:this.dir,visual,frame,face:this.dir==='w'||this.dir==='sw'||this.dir==='nw'?-1:1,clock:this.clock};
  let petTilt=0,petY=this.pet.y,petSquash=1,petStretch=1,petKey=moving?'pet-walk'+Math.floor(this.pace)%4:'pet-base';
  if(moving&&['rabbit','fox','dog','deer','unicorn'].includes(id))petY-=Math.abs(Math.sin(this.pace*Math.PI/2))*9;
  a=this.act;
  if(a?.phase==='interact'){
   a.elapsed+=d;let t=a.elapsed;
   this.targetDir=rigDirection(this.pet.x-this.hero.x,this.pet.y-this.hero.y,this.dir);
   pose={...R_REACH,dir:this.dir,visual:a.action==='sleep'?'sit':a.action==='hug'?'curl':a.action==='walk'?'idle':'reach',frame:Math.floor(t/150)%4,face:this.pet.x<this.hero.x?-1:1,clock:this.clock};
   this.petFace=this.hero.x>this.pet.x?1:-1;
   if(a.action==='feed'||a.action==='treat'){petTilt=this.petFace*(9+5*Math.sin(t/100));petY+=4*Math.sin(t/92);petStretch=.96}
   if(a.action==='play'){petY-=Math.abs(Math.sin(t/130))*22;petKey='pet-walk'+Math.floor(t/125)%4;petTilt=5*Math.sin(t/115)}
   if(a.action==='bath'){petTilt=5*Math.sin(t/100);if(Math.floor(t/190)!==a.tick){a.tick=Math.floor(t/190);this.pop('○',this.pet.x+(Math.random()-.5)*50,this.pet.y-50,'#f0ffff')}}
   if(a.action==='brush'||a.action==='pat'||a.action==='hug'||a.action==='praise'){petTilt=3*Math.sin(t/155);petY-=Math.abs(Math.sin(t/240))*5;petStretch=1+.035*Math.sin(t/160);if(t>720&&!a.heart){a.heart=true;this.pop('♥',this.pet.x,this.pet.y-95,'#ffd5eb')}}
   if(a.action==='sleep'){petSquash=1.10;petStretch=.84;petTilt=-this.petFace*8;petY+=5;if(t>700&&!a.heart){a.heart=true;this.pop('Zz',this.pet.x,this.pet.y-75,'#eee5ff')}}
   if(t>=1700){this.finishAct(a);pose={...R_IDLE,dir:this.dir,clock:time};a=null;petTilt=0;petStretch=1;petSquash=1;petKey='pet-base'}
  }
  if(this.rest||this.clock<this.autoRestUntil){petStretch=.86;petSquash=1.08;petTilt=-this.petFace*8+Math.sin(time/650);if(Math.floor(time/2400)!==this.lastZ){this.lastZ=Math.floor(time/2400);this.pop('Zz',this.pet.x,this.pet.y-70,'#eee5ff')}}
  let scale=.57*actorDepth100(this.hero.y,0,H);
  if(this.emote091){let e=this.emote091;if(this.clock>=e.until)this.emote091=null;else{let dt=e.until-this.clock;pose={...R_IDLE,dir:this.dir,visual:e.id==='wave'?'reach':'idle',frame:Math.floor(dt/130)%4,clock:time};if(e.id==='jump'||e.id==='dance')pose.hip=-Math.abs(Math.sin(dt/160))*30}}
  host.dataset.motion=this.act?.phase|| (this.rest?'sleep':heroMoving?'walk':'idle');this.rig.position(this.hero.x,this.hero.y);this.rig.depth(this.hero.y);this.rig.setPose(pose,0,scale);
  this.shadow.setPosition(this.hero.x,this.hero.y-2).setDepth(this.hero.y-2);
  if(stage===0&&(this.rest||this.clock<this.autoRestUntil||a?.phase==='interact'&&a.action==='sleep')){petKey='pet-sleep';petSquash=1;petStretch=1;petTilt=0}this.petSprite.setTexture(petKey).setOrigin(.5,.91);let ph=330*.57*actorDepth100(this.pet.y,0,H)*petRatio100(),pw=ph*this.petSprite.width/Math.max(1,this.petSprite.height);
  this.petSprite.setDisplaySize(pw*petSquash,ph*petStretch*(1+.016*Math.sin(time/460))).setPosition(this.pet.x,petY).setAngle(petTilt).setFlipX(this.petFace<0).setDepth(this.pet.y);
  this.petShadow.setPosition(this.pet.x,this.pet.y+5).setDepth(this.pet.y-2);
  if(this.wear)this.wear.setPosition(this.pet.x+10,petY-ph*.67).setDepth(this.pet.y+1);pgFollow108(this,d);
 }
 }};
 try{pgGame=new Phaser.Game(config)}catch(e){console.warn('Pet garden startup',e);host.innerHTML='<div class="pg-fallback">'+petLook()+'<p>정원을 다시 열어 주세요.</p><button onclick="render()">다시 열기</button></div>'}
}

/* Daming Island original synthesized soundtrack. All pitch and rhythm data below
   are written for this game; no samples, recordings, remote resources or third-party tunes. */
let pgAudio=null,pgMusicTimer=null,pgMusicStep=0,pgMusicRun=null;
const pgClamp=(v,d)=>Number.isFinite(Number(v))&&v!=null?Math.max(0,Math.min(100,Number(v))):d;
function pgAudioContext(){
 if(typeof window.AudioContext!=='function'&&typeof window.webkitAudioContext!=='function')return null;
 try{
  if(!pgAudio||pgAudio.state==='closed'){
   pgAudio=new (window.AudioContext||window.webkitAudioContext)();
   pgAudio.addEventListener?.('statechange',()=>{if(pgAudio?.state==='running')pgMusicSync()});
  }
  if(pgAudio.state!=='running'&&typeof pgAudio.resume==='function')pgAudio.resume().then(pgMusicSync).catch(()=>{});
  return pgAudio;
 }catch(_){return null}
}
function pgTone(hz,when,len=.12,vol=.035,type='sine'){
 let c=pgAudio;if(!c||c.state!=='running'||state.settings.sfx===false||document.hidden)return;
 const v=vol*pgClamp(state.settings.sfxVolume,75)/100;if(v<=0)return;
 let o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(hz,when);g.gain.setValueAtTime(.0001,when);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),when+.018);g.gain.exponentialRampToValueAtTime(.0001,when+len);o.connect(g);g.connect(c.destination);o.onended=()=>{try{o.disconnect();g.disconnect()}catch(_){}};o.start(when);o.stop(when+len+.025);
}
function playGameSound(kind){
 if(state.settings.sfx===false)return;let c=pgAudioContext();if(!c)return;
 const notes={tap:[620],care:[523,660],gentle:[392,440],hatch:[392,523,659,784],evolve:[523,659,784,1047],reward:[660,880],correct:[587,784],level:[523,659,784,1047]};
 (notes[kind]||notes.tap).forEach((n,i)=>pgTone(n,c.currentTime+i*.085,kind==='tap'?.063:.23,kind==='tap'?.013:.035,kind==='tap'?'sine':'triangle'))
}
// Eight subdivisions per measure, MIDI pitch numbers. 0 means rest.
// Original melodies and independent chord voicings for each location.
const pgTracks102={
 kingdom:{bpm:96,voice:'bell',chords:[[48,55,60,64],[45,52,57,60],[53,60,65,69],[43,50,55,59],[52,59,64,67],[45,52,57,60],[53,60,65,69],[48,55,60,64]],melody:[
 [72,0,76,79,74,0,76,0],[69,0,72,76,79,0,76,0],[77,0,72,74,81,0,79,0],[74,0,71,74,67,0,69,0],
 [76,0,79,83,81,0,79,0],[72,0,76,69,74,0,72,0],[77,0,81,79,74,0,76,0],[72,0,79,76,72,0,0,0]]},
 room:{bpm:74,voice:'piano',chords:[[53,60,64,69],[50,57,60,65],[46,53,57,62],[48,55,60,64],[53,60,64,69],[57,64,69,72],[46,53,57,62],[53,60,65,69]],melody:[
 [69,0,72,0,67,0,65,0],[65,0,69,72,74,0,0,0],[74,0,72,0,69,0,65,0],[67,0,64,67,72,0,0,0],
 [72,0,76,0,74,72,69,0],[69,0,72,0,76,0,79,0],[77,0,74,72,69,0,65,0],[67,0,69,0,65,0,0,0]]},
 park:{bpm:110,voice:'pluck',chords:[[55,62,67,71],[52,59,64,67],[48,55,60,64],[50,57,62,66],[55,62,67,71],[48,55,60,64],[50,57,62,66],[55,62,67,71]],melody:[
 [71,74,0,79,76,0,74,71],[67,0,71,76,74,71,0,67],[72,76,79,0,76,72,71,0],[69,0,74,78,74,0,69,0],
 [74,71,0,67,71,74,79,0],[76,72,0,79,81,79,76,0],[78,74,0,69,74,76,78,0],[79,0,74,71,67,0,0,0]]},
 shop:{bpm:102,voice:'pluck',chords:[[50,57,62,66],[59,66,71,74],[55,62,67,71],[57,64,69,73],[54,61,66,69],[59,66,71,74],[55,62,67,71],[50,57,62,66]],melody:[
 [66,69,0,74,69,0,66,64],[71,0,74,78,76,74,0,71],[67,71,74,0,71,67,69,0],[73,76,0,69,64,0,66,0],
 [69,66,0,73,76,73,69,0],[74,71,0,78,74,71,74,0],[71,74,0,79,76,0,71,69],[66,69,74,0,62,0,0,0]]},
 adventure:{bpm:90,voice:'bell',chords:[[57,64,69,72],[53,60,65,69],[48,55,60,64],[55,62,67,71],[57,64,69,72],[54,61,66,69],[53,60,65,69],[52,59,64,68]],melody:[
 [76,0,81,84,79,0,81,0],[77,0,81,79,72,0,74,0],[76,79,0,72,67,0,72,0],[74,0,79,83,81,0,79,0],
 [81,0,84,88,86,0,84,0],[81,0,78,73,76,0,78,0],[77,0,81,84,79,0,77,0],[76,0,80,83,81,0,0,0]]},
 study:{bpm:80,voice:'piano',chords:[[48,55,60,64],[55,62,67,71],[45,52,57,60],[53,60,65,69],[48,55,60,64],[50,57,62,65],[55,62,67,71],[48,55,60,64]],melody:[
 [64,0,67,0,72,0,0,0],[71,0,67,0,74,0,0,0],[72,0,69,0,64,0,0,0],[65,0,69,0,72,0,0,0],
 [72,0,76,0,67,0,0,0],[65,0,69,0,74,0,0,0],[71,0,74,0,67,0,0,0],[67,0,64,0,60,0,0,0]]},
 tower:{bpm:118,voice:'bold',chords:[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59],[45,52,57,60],[50,57,62,65],[41,48,53,57],[52,59,64,68]],melody:[
 [69,0,72,76,74,0,72,69],[65,0,69,72,77,0,76,72],[67,72,0,76,79,76,74,0],[71,74,79,0,74,71,67,0],
 [76,72,0,81,79,76,72,0],[77,74,0,81,84,81,77,0],[81,77,0,72,77,76,72,0],[76,80,83,0,81,0,0,0]]},
 victory:{bpm:108,voice:'bell',once:true,chords:[[48,55,60,64],[53,60,65,69],[55,62,67,71],[48,55,60,64]],melody:[
 [72,76,79,0,76,79,84,0],[81,77,0,72,77,81,84,0],[83,79,0,74,79,83,86,0],[84,0,79,0,84,0,0,0]]}
};
function pgMusicKey(){
 if(document.hidden||state.settings.music===false||pgClamp(state.settings.musicVolume,55)===0)return null;
 if(page==='result')return 'victory';
 if(page==='quiz')return session?.s==='t'?'tower':'study';
 if(page==='tower')return 'tower';
 if(page==='shop'||page==='closet')return 'shop';
 if(page==='room'||page==='collection'||page==='parent')return 'room';
 if(page==='pet')return 'park';
 if(page==='world'||page==='curriculum')return 'adventure';
 if(page==='home')return 'kingdom';
 return null;
}
function pgMusicLevel(key){
 const q=page==='quiz'&&session?.questions?.[session.index];
 const talking=Boolean(window.speechSynthesis?.speaking||window.speechSynthesis?.pending);
 return pgClamp(state.settings.musicVolume,55)/100*(talking?.14:q?.speak?.23:key==='study'?.44:key==='tower'&&page==='quiz'?.58:1);
}
const pgHz102=p=>440*Math.pow(2,(p-69)/12);
function pgMusicVoice(run,p,at,length,volume,type){
 if(!p||volume<=0||!run.bus||!pgAudio)return;
 let c=pgAudio,base=pgHz102(p);
 const tones=type==='bell'?[[1,1,'sine'],[2.003,.19,'sine'],[3,.06,'sine']]:type==='piano'?[[1,1,'triangle'],[2,.15,'sine']]:type==='bold'?[[1,1,'triangle'],[2,.18,'sine']]:[[1,1,'sine'],[2,.25,'triangle']];
 let attack=type==='pad'?.13:.032;
 for(const [multiple,amp,wave] of tones){
  let o=c.createOscillator(),g=c.createGain();o.type=wave;o.frequency.setValueAtTime(base*multiple,at);
  let v=Math.max(.0002,volume*amp),end=at+Math.max(length,attack+.03);
  g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(v,at+attack);g.gain.exponentialRampToValueAtTime(.0001,end);
  o.connect(g);g.connect(run.bus);o.onended=()=>{try{o.disconnect();g.disconnect()}catch(_){}};o.start(at);o.stop(end+.015);
 }
}
function pgMusicFade(run,instant=false){
 if(!run||!pgAudio)return;let k=run.bus.gain,t=pgAudio.currentTime;
 try{k.cancelScheduledValues(t);k.setTargetAtTime(0,t,instant?.012:.10)}catch(_){k.value=0}
 setTimeout(()=>{try{run.bus.disconnect()}catch(_){}},instant?140:700)
}
function pgMusicStop(instant=false){
 if(pgMusicTimer!==null){clearInterval(pgMusicTimer);pgMusicTimer=null}
 pgMusicFade(pgMusicRun,instant);pgMusicRun=null;pgMusicStep=0;
}
function pgMusicGain(run){
 let v=pgMusicLevel(run.key);if(run.target===v)return;
 run.target=v;let now=pgAudio.currentTime;run.bus.gain.cancelScheduledValues(now);run.bus.gain.setTargetAtTime(v,now,.12)
}
function pgMusicTick(){
 let r=pgMusicRun,c=pgAudio;if(!r||!c)return;
 if(pgMusicKey()!==r.key||c.state!=='running'){pgMusicSync();return}
 pgMusicGain(r);
 let beat=60/r.track.bpm/2;
 // Drop stale events after browser throttling rather than playing a burst.
 if(r.next<c.currentTime-.18)r.next=c.currentTime+.035;
 while(!r.done&&r.next<c.currentTime+.14){
  let idx=r.step,bar=Math.floor(idx/8),j=idx%8;
  if(r.track.once&&bar>=r.track.melody.length){r.done=true;break}
  bar%=r.track.melody.length;
  let chord=r.track.chords[bar],melody=r.track.melody[bar][j],at=Math.max(c.currentTime+.012,r.next),style=r.track.voice;
  let lively=r.key==='park'||r.key==='shop'||r.key==='tower';
  if(melody)pgMusicVoice(r,melody,at,beat*(lively?1.1:2.15),.075,style);
  if(j===0||j===4)pgMusicVoice(r,j===0?chord[0]:chord[1]-12,at,beat*3.8,.048,r.key==='tower'?'bold':'piano');
  let a=[0,2,1,3,0,1,2,3][j];
  if(lively||j%2===0)pgMusicVoice(r,chord[a],at,beat*(lively?1.3:2.6),.026,style==='bold'?'pluck':'piano');
  if(j===0&&r.key!=='study')for(let p of chord.slice(1))pgMusicVoice(r,p,at,beat*7.8,.012,'pad');
  r.step++;pgMusicStep=r.step;r.next+=beat;
 }
}
function pgMusicSync(){
 if(typeof document.hidden==='undefined')return;
 let key=pgMusicKey();if(!key||!pgAudio||pgAudio.state!=='running'){if(pgMusicRun)pgMusicStop(document.hidden||!key);return}
 if(pgMusicRun?.key===key){pgMusicGain(pgMusicRun);return}
 if(pgMusicRun)pgMusicStop(false);
 let bus=pgAudio.createGain();bus.gain.value=0;bus.connect(pgAudio.destination);
 pgMusicRun={key,track:pgTracks102[key],bus,target:-1,step:0,next:pgAudio.currentTime+.035,done:false};
 pgMusicGain(pgMusicRun);pgMusicTick();pgMusicTimer=setInterval(pgMusicTick,80);
}
// Browser sound unlock: first genuine user gesture; never autoplay against browser policy.
function pgUnlock102(){if(state.settings.music!==false||state.settings.sfx!==false){pgAudioContext();pgMusicSync()}}
document.addEventListener('pointerdown',pgUnlock102,{passive:true});
document.addEventListener('keydown',pgUnlock102);
document.addEventListener('click',e=>{if(e.target?.closest?.('button')){if(page!=='quiz')playGameSound('tap');pgUnlock102()}});
document.addEventListener('visibilitychange',pgMusicSync);
window.addEventListener('pagehide',()=>pgMusicStop(true));
window.addEventListener('pageshow',pgMusicSync);
function setGameOption(k,v){
 if(!admin||!['sfx','music','effectQuality','musicVolume','sfxVolume'].includes(k))return;
 if(k==='musicVolume'||k==='sfxVolume'){state.settings[k]=pgClamp(v,k==='musicVolume'?55:75);save();pgUnlock102();let o=document.getElementById(k+'102');if(o)o.textContent=state.settings[k]+'%';return}
 state.settings[k]=v;save();if(k==='music'||k==='sfx')pgUnlock102();pgMusicSync();render()
}
const pgParent=parent;parent=function(){
 let h=pgParent();
 if(admin&&parentTab==='settings'){
 const vol=(id,label,d)=>'<label class="field">'+label+' <span id="'+id+'102">'+pgClamp(state.settings[id],d)+'%</span><input type="range" aria-label="'+label+'" min="0" max="100" step="5" value="'+pgClamp(state.settings[id],d)+'" oninput="setGameOption(\''+id+'\',this.value)"></label>';
 h+='<section class="panel stack section"><h2>게임 연출과 소리</h2><label class="row"><input type="checkbox" onchange="setGameOption(\'music\',this.checked)" '+(state.settings.music!==false?'checked':'')+'> 배경음악</label>'+vol('musicVolume','배경음악 음량',55)+'<label class="row"><input type="checkbox" onchange="setGameOption(\'sfx\',this.checked)" '+(state.settings.sfx!==false?'checked':'')+'> 효과음</label>'+vol('sfxVolume','효과음 음량',75)+'<label class="field">이펙트 품질<select onchange="setGameOption(\'effectQuality\',this.value)">'+[['auto','자동 조절'],['high','높음'],['low','간소화']].map(([v,n])=>'<option value="'+v+'" '+((state.settings.effectQuality||'auto')===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label></section>'
 }
 return h
};
function pgConfetti(el,count=14){
 if(typeof document.createElement!=='function'||state.settings.effectQuality==='low'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 for(let i=0;i<count;i++){let p=document.createElement('span');p.className='pg-particle';p.textContent=['✦','✧','☆','♥'][i%4];p.style.left='50%';p.style.top='40%';let a=i/count*2*Math.PI,r=110+Math.random()*170;p.style.setProperty('--px',Math.cos(a)*r+'px');p.style.setProperty('--py',Math.sin(a)*r+'px');p.style.setProperty('--pr',(Math.random()*150-75)+'deg');p.style.animationDelay=Math.random()*.2+'s';el.append(p);setTimeout(()=>p.remove(),1800)}
}
let pgRendered={page:null,view:null,gold:state.gold,stars:state.stars,level:level(),demo:demoMode};
function pgFly(kind,selector,amount,old){
 if(typeof document.createElement!=='function'||amount<=0)return;let target=$(selector);if(!target||!target.getBoundingClientRect)return;
 let r=target.getBoundingClientRect();if(!r.width)return;let x=window.innerWidth*.49,y=Math.min(window.innerHeight*.69,490),tx=r.x+r.width/2,ty=r.y+r.height/2;
 const reduce=state.settings.effectQuality==='low'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 if(!reduce)for(let i=0;i<Math.min(6,Math.max(3,amount));i++){let el=document.createElement('span');el.textContent=kind;el.className='pg-reward-fly';el.style.left=(x+(i-2)*12)+'px';el.style.top=(y+(i%2)*15)+'px';el.style.setProperty('--dx',tx-x-(i-2)*12+'px');el.style.setProperty('--dy',ty-y-(i%2)*15+'px');el.style.animationDelay=i*65+'ms';document.body.append(el);setTimeout(()=>el.remove(),1350)}
 const textValue=target.textContent,begin=performance.now(),dur=reduce?1:680;
 function step(t){if(!target.isConnected)return;let f=Math.min(1,(t-begin)/dur);target.textContent=kind+' '+Math.round(old+amount*(1-Math.pow(1-f,3)));if(f<1)requestAnimationFrame(step);else{target.textContent=textValue;target.classList.add('pg-balance-pop');setTimeout(()=>target.classList.remove('pg-balance-pop'),500)}}
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(step)
}
function pgAfterRender(){
 if(typeof document.createElement!=='function')return;
 let now={page,view:petFull?'sanctuary':e4Tab,gold:state.gold,stars:state.stars,level:level(),demo:demoMode},prev=pgRendered;
 let changed=now.page!==prev.page||now.view!==prev.view;
 if(changed&&!petFull&&page!=='quiz')$('.main')?.classList.add('pg-page-in');
 if(prev.demo===now.demo&&page!=='quiz'){
  if(now.gold>prev.gold){pgFly('🪙','.gold-balance',now.gold-prev.gold,prev.gold);playGameSound('reward')}
  if(now.stars>prev.stars)pgFly('⭐','.pill.star',now.stars-prev.stars,prev.stars);
  if(now.level>prev.level){let target=$('.xp');target?.classList.add('pg-balance-pop');playGameSound('level');if(page==='result'){let panel=$('.quizwrap .panel');if(panel){panel.classList.add('pg-level-celebrate');pgConfetti(panel,14)}}}
 }
 pgRendered=now;pgMusicSync();
 if(page==='home'){let stage=$('#villageStage');if(stage&&state.settings.effectQuality!=='low'){for(let i=0;i<2;i++){let sp=document.createElement('span');sp.className='pg-sparkle';sp.textContent='✦';stage.append(sp)}}}
}
const pgRender=render;render=function(){pgDestroy();if(page!=='pet')petFull=false;pgRender();if(page==='pet'&&petFull&&!eggActive()&&typeof Phaser!=='undefined')pgMount();pgAfterRender()};
const pgResult=renderResult;renderResult=function(info){pgResult(info);pgAfterRender();playGameSound('reward')};
const pgTowerFinish=finishTower;finishTower=function(){pgTowerFinish();pgAfterRender();playGameSound('reward')};
const pgCheck=check;check=function(raw){let before=session?.correct;pgCheck(raw);if(!before&&session?.correct)playGameSound('correct')};
const pgMode=modeChange;modeChange=function(on){petFull=false;eggBusy=false;pgQueuedAction=null;document.querySelector('.pg-ceremony')?.remove?.();pgMode(on)};
render();

let pgResizeTimer;window.addEventListener?.('resize',()=>{clearTimeout(pgResizeTimer);pgResizeTimer=setTimeout(()=>{let h=$('#pgMount');if(page==='pet'&&petFull&&!eggActive()&&h?.dataset?.ratio&&!pgBusy){let r=h.clientWidth/Math.max(1,h.clientHeight);if(pgScene)h.dataset.ratio=String(r)}},230)});
