/* V0.2 mobile village, animated characters, furnishing editor and Korean voice settings */
const V2='0.2', BASE='outfit-0', posDefaults={furn0:[25,52],furn1:[75,46],furn2:[49,38],furn3:[75,65],furn4:[23,76],furn5:[86,39],furn6:[51,72],furn7:[78,52]};
const originalRender=render, originalGo=go, originalHome=home, originalParent=parent, originalPet=pet, originalItemCard=itemCard, originalEquip=equip, originalShell=shell, originalBackup=backup, originalReset=resetData;
let roomEdit=false, walkingToken=0, walkFrameTimer=null, walkTimers=[], voiceList=[], lastSpeech=null;
let mapPos=[49,85],roomPos=[49,79];let mapBusy=false;
const destinations=[
 {id:'world',label:'모험 학교',detail:'한글 · 수학',icon:'📖',x:27,y:27,labelX:25,labelY:13,way:[[49,34],[27,27]]},
 {id:'shop',label:'별빛 상점',detail:'의상 · 가구',icon:'🛍️',x:78,y:28,labelX:78,labelY:14,way:[[49,34],[78,28]]},
 {id:'room',label:'우리 집',detail:'우리만의 공간',icon:'🏡',x:78,y:61,labelX:80,labelY:47,way:[[49,67],[78,61]]},
 {id:'pet',label:'펫 공원',detail:'친구와 함께',icon:'🐾',x:23,y:49,labelX:22,labelY:43,way:[[49,51],[23,49]]}
];
const furnitureSizes=[33,23,13,32,15,13,32,30],furnitureNames=['침대','책장','화분','소파','곰인형','스탠드','러그','책상'];
function ensureV2(){
 if(!state.roomPositions||typeof state.roomPositions!=='object')state.roomPositions={};
 if(!state.rpgV2){state.rpgV2=true;let starters=['furn0','furn2','furn7'];starters.forEach(id=>{if(!state.owned.includes(id))state.owned.push(id)});if(state.room.length===0)state.room=[...starters,'furn6'];if(!state.owned.includes('furn6'))state.owned.push('furn6');}
 if(!state.settings.voice)state.settings.voice='auto';
 if(![.7,.8,.9,1].includes(Number(state.settings.voiceRate)))state.settings.voiceRate=.8;
 state.room=state.room.filter(id=>ITEMS.some(i=>i.id===id&&i.cat==='furniture')&&state.owned.includes(id));
 for(const id of state.room){let xy=state.roomPositions[id];if(!Array.isArray(xy)||xy.length!==2||!xy.every(Number.isFinite))state.roomPositions[id]=[...(posDefaults[id]||[50,70])];}
}
for(const i of ITEMS){if(i.cat==='outfit')i.image=i.id+'.webp';if(i.cat==='furniture'){i.image=i.id+'.webp';i.price=['furn0','furn2','furn6','furn7'].includes(i.id)?0:i.price;delete i.art}}
function stopWalking(){walkingToken++;mapBusy=false;if(walkFrameTimer){clearInterval(walkFrameTimer);walkFrameTimer=null}for(const t of walkTimers)clearTimeout(t);walkTimers=[]}
function stageActor(id,coords,kind='hero'){let src=kind==='hero'?outfitImage():assetURL(A+'pet-'+state.pet+'.webp');return '<div class="stage-actor '+(kind==='pet'?'stage-pet':'stage-damin')+'" id="'+id+'" style="left:'+coords[0]+'%;top:'+coords[1]+'%;z-index:'+Math.round(coords[1])+';scale:'+depthScale(coords[1])+'"><div class="actor-shadow"></div><img draggable="false" src="'+src+'" alt="'+(kind==='hero'?'다민이':esc(petName()))+'"></div>'}
function stageExtraPet(coords){return [Math.max(9,coords[0]-12),Math.min(93,coords[1]+3)]}
function depthScale(y){return Math.max(.75,Math.min(1.08,.70+y*.0044))}
function moveActor(el,xy,dur=0){if(!el)return;el.style.transitionDuration=dur+'ms';el.style.left=xy[0]+'%';el.style.top=xy[1]+'%';el.style.zIndex=Math.round(xy[1]);el.style.scale=depthScale(xy[1]);}
function moveStage(kind,path,callback){
 let stage=$('#'+kind+'Stage'), hero=$('#'+kind+'Hero'),petEl=$('#'+kind+'Pet');if(!stage||!hero)return;
 stopWalking();let token=walkingToken,coords=kind==='world'?worldPos:kind==='village'?mapPos:roomPos;mapBusy=kind!=='room';let sprite=hero.querySelector('img'),actualOutfit=state.equipped.outfit||BASE,frame=0,direction='s';hero.classList.add('walking');petEl?.classList.add('walking');
 let queue=path.map(x=>[Math.max(8,Math.min(92,x[0])),Math.max(kind==='world'?8:kind==='room'?39:24,Math.min(94,x[1]))]);
 function animationFrame(){if(sprite&&typeof spriteKey==='function'){let v=spriteKey(actualOutfit,direction,frame++%4);sprite.src=assetURL(A+v.key+'.webp');sprite.style.transform=v.flip?'scaleX(-1)':'scaleX(1)'}else if(actualOutfit===BASE&&sprite){sprite.src=assetURL(A+'walk-'+(frame++%2)+'.webp')}}
 animationFrame();walkFrameTimer=setInterval(animationFrame,135);
 const step=()=>{
  if(token!==walkingToken)return;if(!hero.isConnected){stopWalking();return;}
  if(!queue.length){
    clearInterval(walkFrameTimer);walkFrameTimer=null;hero.classList.remove('walking');petEl?.classList.remove('walking');if(sprite){if(typeof spriteKey==='function'){let v=spriteKey(actualOutfit,direction);sprite.src=assetURL(A+v.key+'.webp');sprite.style.transform=v.flip?'scaleX(-1)':'scaleX(1)'}else{sprite.src=outfitImage();sprite.style.transform=''}}mapBusy=false;stage.classList.remove('traveling');
    if(actualOutfit===BASE&&sprite&&callback&&typeof spriteKey!=='function'){sprite.src=assetURL(A+'wave.webp');hero.classList.add('arrive');walkTimers.push(setTimeout(()=>{if(token===walkingToken){sprite.src=outfitImage();hero.classList.remove('arrive');callback()}},260))}
    else callback?.();
    return;
  }
  let next=queue.shift(),dx=next[0]-coords[0],dy=next[1]-coords[1],duration=Math.round(Math.max(140,Math.min(580,Math.hypot(dx,dy)*18)));
  if(typeof rigDirection==='function'){direction=rigDirection(dx,dy,direction);animationFrame()}else if(sprite&&Math.abs(dx)>1)sprite.style.transform=dx<0?'scaleX(-1)':'scaleX(1)';
  moveActor(hero,next,duration);moveActor(petEl,kind==='world'?worldPetPos(next):stageExtraPet(next),duration+120);
  coords=next;if(kind==='world')worldPos=next;else if(kind==='village')mapPos=next;else roomPos=next;
  walkTimers.push(setTimeout(step,duration+20));
 };step();
}
function visitDestination(id){const dest=destinations.find(x=>x.id===id);if(!dest||mapBusy)return;let path=[],current=mapPos;if(Math.abs(current[0]-49)>9)path.push([49,current[1]]);path.push(...dest.way);$('#villageStage')?.classList.add('traveling');moveStage('village',path,()=>{if(page==='home')go(id)})}
function villageClick(e){if(e.target.closest('button')||mapBusy)return;const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(y<32&&x<43){visitDestination('world');return}if(y<32&&x>59){visitDestination('shop');return}if(y>33&&y<64&&x>65){visitDestination('room');return}if(y>32&&y<61&&x<38){visitDestination('pet');return}if(y<28)return;moveStage('village',[[x,y]])}
function lockedNote(){if(day().bonus)return state.settings.free>0?'오늘 자유 활동 '+Math.max(0,Math.ceil(state.settings.free-(day().freeSeconds||0)/60))+'분 남았어요.':'오늘 자유 활동을 즐겨요!';return '집 배치와 산책은 자유롭게! 학습 완료 후 새 아이템 구매와 펫 선택이 열려요.'}
home=function(){
 const d=day(),count=['r','k','m'].filter(s=>d[s]).length,next=['r','k','m'].find(s=>!d[s]);
 return '<section class="village-intro"><div><h1>별빛 마을</h1><p>다민이와 '+esc(petName())+'의 모험</p></div><span class="rankchip">LV. '+level()+'<br><small>'+rank()+'</small></span></section><section class="village-map"><div class="stage" id="villageStage" onclick="villageClick(event)" aria-label="별빛 마을. 건물을 선택하면 다민이가 걸어갑니다."><img class="stage-bg" src="'+A+'capital102.webp" alt="길과 학교, 상점, 집이 있는 아기자기한 마을" draggable="false">'+stageActor('villageHero',mapPos)+stageActor('villagePet',stageExtraPet(mapPos),'pet')+destinations.map(b=>'<button class="map-destination" style="left:'+b.labelX+'%;top:'+b.labelY+'%" onclick="visitDestination(\''+b.id+'\')" aria-label="'+b.label+' 방문"><span>'+b.icon+'</span><strong>'+b.label+'</strong><small>'+b.detail+'</small></button>').join('')+'<div class="map-caption">건물을 누르면 다민이가 걸어가요!</div></div><div class="map-toolbar"><span class="map-star">⭐ '+state.stars+' 별</span>'+bar(state.xp%300/3)+'<small>'+state.xp%300+' / 300 EXP</small></div></section><section class="section quest-dock"><div class="sectionhead"><h2>📜 오늘의 퀘스트</h2><span class="badge">'+count+' / 3 완료 · 약 '+state.settings.minutes+'분</span></div><div class="panel"><div class="progressline"><span>오늘의 학습</span><span>'+Math.round(count/3*100)+'%</span></div>'+bar(count/3*100)+'<div class="quest-list" style="margin-top:13px">'+quest('r','🔮')+quest('k','가')+quest('m','123')+'</div><div class="row" style="margin-top:13px"><small>완료 보상 ⭐ '+state.settings.reward+'</small><span class="badge">'+(d.bonus?'받기 완료':'퀘스트 3개 완료')+'</span></div>'+(next?'<button class="primary full" style="margin-top:13px" onclick="start(\''+next+'\')">오늘의 모험 시작</button>':'<div class="feedback center" style="margin-top:13px">🌟 오늘의 학습을 모두 완료했어요!</div>')+'</div></section><section class="section"><div class="sectionhead"><h2>모험가 성장</h2><button class="secondary" onclick="go(\'closet\')">꾸미기</button></div><div class="panel row adventurer-panel"><img src="'+outfitImage()+'" alt="다민이"><div style="flex:1"><strong>다민이 · LV. '+level()+'</strong><p class="muted">'+rank()+'</p>'+bar(state.xp%300/3)+'<small>한글 LV. '+state.levels.k+' · 수학 LV. '+state.levels.m+'</small></div><img class="mini-pet" src="'+A+'pet-'+state.pet+'.webp" alt="'+esc(petName())+'"></div></section>'+(state.special.some(q=>q.status!=='approved')?'<section class="section"><h2>💌 가족 퀘스트</h2>'+specialList(false)+'</section>':'')
};
go=function(p){
 updateFree();if(page==='quiz'&&p!=='quiz'&&!confirm('학습 진행 상황을 저장하고 나갈까요?'))return;if(page==='quiz')sessionSave();
 stopWalking();if(p!=='parent')admin=false;roomEdit=false;page=p;session=null;render();window.scrollTo(0,0);
};
function furnitureSprite(id){
 const idx=Number(id.replace('furn','')), p=state.roomPositions[id]||posDefaults[id], depth=idx===6?14:Math.round(p[1]);
 return '<button class="room-object '+(idx===6?'rug':'')+'" data-id="'+id+'" style="left:'+p[0]+'%;top:'+p[1]+'%;width:'+furnitureSizes[idx]+'%;z-index:'+depth+'" aria-label="'+furnitureNames[idx]+'"><img draggable="false" src="'+A+id+'.webp" alt="'+furnitureNames[idx]+'">'+(roomEdit?'<span class="drag-mark">↔</span>':'')+'</button>'
}
room=function(){
 ensureV2();return head('우리 집','다민이와 펫이 편히 쉬는 공간이에요.','<button class="secondary" onclick="shopTab=\'furniture\';go(\'shop\')">가구 상점</button>')+
 '<div class="room-top"><span class="badge">'+(roomEdit?'가구 이동 모드':'자유롭게 산책')+'</span><button class="'+(roomEdit?'primary':'secondary')+'" onclick="toggleRoomEdit()">'+(roomEdit?'✓ 배치 저장':'가구 이동')+'</button></div>'+
 '<div class="stage room-scene '+(roomEdit?'editmode':'')+'" id="roomStage" aria-label="우리 집. 바닥을 누르면 캐릭터가 이동합니다."><img class="stage-bg" src="'+A+'room-v2.webp" alt="원목 바닥과 아치형 창문을 갖춘 우리 집" draggable="false"><div class="wall-color wall-'+state.wall+'"></div>'+state.room.map(furnitureSprite).join('')+stageActor('roomHero',roomPos)+stageActor('roomPet',stageExtraPet(roomPos),'pet')+'<div class="roomtip">'+(roomEdit?'가구를 손가락으로 끌어 배치해요.':'바닥을 터치해서 다민이를 움직여요.')+'</div></div>'+
 '<div class="room-controls"><button class="secondary" onclick="roomWave()">👋 다민이에게 인사</button><button class="secondary" onclick="roomPetJump()">💗 펫 쓰다듬기</button></div><section class="section panel stack"><div class="row"><h2>벽지 바꾸기</h2><small>4가지 색상</small></div><div class="wall-swatches">'+[['pink','분홍','#f5ad95'],['mint','민트','#a8d8b3'],['lavender','라벤더','#cdb8e9'],['blue','하늘','#a8cfea']].map(([id,n,c])=>'<button class="wall-swatch '+(state.wall===id?'selected':'')+'" onclick="wall(\''+id+'\')"><span style="background:'+c+'"></span>'+n+'</button>').join('')+'</div><small>'+lockedNote()+'</small></section><section class="section"><h2>내 가구</h2><div class="grid3 furniture-grid" style="margin-top:12px">'+ITEMS.filter(i=>i.cat==='furniture'&&state.owned.includes(i.id)).map(i=>itemCard(i,true)).join('')+'</div></section>';
};
function toggleRoomEdit(){stopWalking();roomEdit=!roomEdit;save();render();if(!roomEdit)toast('가구 배치가 저장됐어요!')}
wall=function(id){state.wall=id;save();render()};
equip=function(id){const i=ITEMS.find(x=>x.id===id);if(i?.cat==='furniture'&&state.owned.includes(id)){state.room=state.room.includes(id)?state.room.filter(x=>x!==id):[...state.room,id];save();render();toast('가구 배치를 저장했어요!');return}originalEquip(id)};
function roomWave(){let el=$('#roomHero'),img=el?.querySelector('img');if(!el||!img)return;el.classList.add('greet');if(state.equipped.outfit===BASE)img.src=assetURL(A+'wave.webp');setTimeout(()=>{if(el.isConnected){img.src=outfitImage();el.classList.remove('greet')}},650);toast('안녕, 다민이!')}
function roomPetJump(){let el=$('#roomPet');if(!el)return;el.classList.remove('pet-jump');void el.offsetWidth;el.classList.add('pet-jump');setTimeout(()=>el.classList.remove('pet-jump'),600);toast(petName()+'가 좋아해요!');if((window.__daminTest||day().bonus)&&allowFree()&&state.petCare!==datekey()){state.petCare=datekey();state.petXP+=10;save();}}
function roomListeners(){
 const stage=$('#roomStage');if(!stage)return;
 if(!roomEdit){stage.addEventListener('click',e=>{if(e.target.closest('.stage-pet')){roomPetJump();return}if(e.target.closest('.stage-damin')){roomWave();return}if(e.target.closest('.room-object'))return;const r=stage.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(y<39)return;moveStage('room',[[x,y]])});return;}
 for(const el of stage.querySelectorAll('.room-object')){
  el.addEventListener('pointerdown',e=>{
   if(!roomEdit)return;e.preventDefault();e.stopPropagation();const r=stage.getBoundingClientRect(),id=el.dataset.id,orig=state.roomPositions[id]||posDefaults[id],startX=e.clientX,startY=e.clientY;let moving=false,newPos=[...orig];el.setPointerCapture(e.pointerId);el.classList.add('dragging');
   const move=ev=>{moving=true;let x=orig[0]+(ev.clientX-startX)/r.width*100,y=orig[1]+(ev.clientY-startY)/r.height*100;newPos=[Math.max(11,Math.min(89,x)),Math.max(36,Math.min(89,y))];el.style.left=newPos[0]+'%';el.style.top=newPos[1]+'%';el.style.zIndex=id==='furn6'?'14':Math.round(newPos[1])};
   const finish=()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',finish);el.removeEventListener('pointercancel',finish);el.classList.remove('dragging');if(moving){state.roomPositions[id]=newPos;save()}};
   el.addEventListener('pointermove',move);el.addEventListener('pointerup',finish);el.addEventListener('pointercancel',finish);
  })
 }
}
pet=function(){
 return head('펫 공원','다민이와 함께 모험하는 소중한 친구')+'<div class="pet-garden"><div class="garden-cloud"></div><img class="garden-hero" src="'+outfitImage()+'" alt="다민이"><button class="garden-pet" onclick="gardenCare()"><img src="'+A+'pet-'+state.pet+'.webp" alt="'+esc(petName())+'"></button><div class="garden-label"><strong>'+esc(petName())+' · LV. '+Math.min(50,1+Math.floor(state.petXP/100))+'</strong>'+bar(state.petXP%100)+'</div></div><div class="panel stack" style="margin-top:14px"><p class="center">'+(state.petCare===datekey()?'오늘 교감 완료!':'친구를 쓰다듬어 가까워져요.')+'</p><button class="primary full" onclick="gardenCare()">💗 쓰다듬기</button><small class="center">학습 완료 후 하루 한 번 펫 경험치를 얻어요. 언제든 놀아줄 수 있어요.</small></div><section class="section"><h2>모험 친구 선택</h2><div class="grid3" style="margin-top:12px">'+PETS.map(([id,n])=>'<div class="panel item"><img class="pet-card-art" src="'+A+'pet-'+id+'.webp" alt="'+n+'"><h3>'+n+'</h3><button class="secondary" onclick="choosePet(\''+id+'\')" '+(id===state.pet?'disabled':'')+'>'+(id===state.pet?'함께하는 중':'친구 선택')+'</button></div>').join('')+'</div></section>'
};
function gardenCare(){const el=$('.garden-pet');if(!el)return;el.classList.remove('pet-jump');void el.offsetWidth;el.classList.add('pet-jump');setTimeout(()=>el.classList.remove('pet-jump'),550);if((window.__daminTest||day().bonus)&&state.petCare!==datekey())care();else toast(petName()+'가 신나게 뛰어요!')}

const EXTRA_CON=['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ'],EXTRA_CN=['쌍기역','쌍디귿','쌍비읍','쌍시옷','쌍지읒'];
const VOICE_TESTS=[...CON.map((c,i)=>({symbol:c,name:CN[i],kind:'자음'})),...EXTRA_CON.map((c,i)=>({symbol:c,name:EXTRA_CN[i],kind:'자음'})),...VOW.map((c,i)=>({symbol:c,name:VN[i],kind:'모음'})),...CV.map((c,i)=>({symbol:c,name:CVN[i],kind:'모음'}))];
function refreshVoices(){if('speechSynthesis' in window)voiceList=speechSynthesis.getVoices().filter(v=>/^ko(?:-|_|$)/i.test(v.lang||''));}
refreshVoices();if('speechSynthesis' in window)speechSynthesis.addEventListener?.('voiceschanged',()=>{const before=voiceList.map(v=>v.voiceURI).join('|');refreshVoices();if(before!==voiceList.map(v=>v.voiceURI).join('|')&&page==='parent'&&parentTab==='voice'&&admin)render()});
function koreanVoice(){refreshVoices();let selected=voiceList.find(v=>v.voiceURI===state.settings.voice);return selected||voiceList.find(v=>v.localService&&v.default)||voiceList.find(v=>v.localService)||voiceList.find(v=>v.default)||voiceList[0]||null}
function sayKorean(text,repeat=false){
 if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){toast('이 기기에서 음성을 지원하지 않아요.');return}
 let all=speechSynthesis.getVoices(),voice=koreanVoice();if(all.length&&!voice){toast('한국어 음성이 없어요. 기기에서 한국어 TTS를 설정해 주세요.');return;}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';if(voice)u.voice=voice;u.rate=Number(state.settings.voiceRate)||.8;u.pitch=1;u.volume=1;
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('음성을 재생하지 못했어요. 한국어 음성 설정을 확인해 주세요.')};lastSpeech=u;speechSynthesis.speak(u);
}
function spellPrompt(name,kind){return kind+' '+name+'. '+kind+' '+name+'입니다.'}
function speakSymbol(symbol){const x=VOICE_TESTS.find(e=>e.symbol===symbol);if(x)sayKorean(spellPrompt(x.name,x.kind))}
function speak(){
 if(!session)return;const q=session.questions[session.index],t=q.speak||q.text;
 // A consonant name without context can sound aspirated at the beginning of an utterance.
 // Put the standard name in a natural Korean phrase, without changing the written answer.
 const x=VOICE_TESTS.find(v=>v.name===t&&((q.level===1||q.level===5)?v.kind==='자음':v.kind==='모음'));
 if(q.subject==='k'&&x&&[1,2,5,6].includes(q.level)){sayKorean(spellPrompt(x.name,x.kind));return;}
 sayKorean(t)
}
function voicePanel(){refreshVoices();return '<section class="panel stack"><h2>🔊 한국어 음성 설정</h2><label class="field">한국어 음성<select onchange="chooseVoice(this.value)"><option value="auto" '+(state.settings.voice==='auto'?'selected':'')+'>자동 선택 (한국어 우선)</option>'+voiceList.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(state.settings.voice===v.voiceURI?'selected':'')+'>'+esc(v.name)+(v.localService?' · 기기 내':'')+'</option>').join('')+'</select></label><label class="field">읽기 속도<select onchange="chooseRate(this.value)">'+[.7,.8,.9,1].map(x=>'<option value="'+x+'" '+(Number(state.settings.voiceRate)===x?'selected':'')+'>'+x.toFixed(1)+'배</option>').join('')+'</select></label><div class="row"><button class="secondary" onclick="speakSymbol(\'ㄷ\')">ㄷ 디귿 듣기</button><button class="secondary" onclick="speakSymbol(\'ㅌ\')">ㅌ 티읕 듣기</button></div><p class="muted">자음 이름은 표준 표기를 사용해 문장 안에서 두 번 읽어요. 음성 엔진마다 발음 차이가 있어요. 모든 자음·모음을 눌러 확인하세요.</p><div class="voice-grid">'+VOICE_TESTS.map(x=>'<button class="voice-test" onclick="speakSymbol(\''+x.symbol+'\')"><strong>'+x.symbol+'</strong><span>'+x.name+'</span><small>🔊</small></button>').join('')+'</div><button class="secondary" onclick="sayKorean(\'다민아, 오늘도 참 잘했어요. 같이 별빛 마을로 가요.\')">문장 음성 듣기</button><small>기기에 한국어 TTS 음성이 없으면 안드로이드 음성 출력 설정에서 한국어를 추가해야 할 수 있어요.</small></section>'}
function chooseVoice(v){if(!admin)return;state.settings.voice=v;save();sayKorean('한국어 음성을 선택했어요. 자음 디귿입니다.')}
function chooseRate(v){if(!admin)return;state.settings.voiceRate=Number(v);save();sayKorean('한국어 음성 읽기 속도를 바꾸었어요.')}
parent=function(){
 if(parentTab==='voice'&&admin){
  let tabs=[['voice','음성 검토'],['summary','학습 현황'],['analysis','오답 분석'],['settings','학습·게임 설정'],['quest','특별 퀘스트'],['system','데이터 관리']];return head('부모님 관리센터','학습 기록과 게임 환경을 관리합니다.','<button class="secondary" onclick="admin=false;go(\'home\')">모험으로 돌아가기</button>')+'<div class="tabs">'+tabs.map(([id,t])=>'<button class="tab '+(parentTab===id?'active':'')+'" onclick="parentTab=\''+id+'\';render()">'+t+'</button>').join('')+'</div>'+voicePanel();
 }
 let h=originalParent();return h.replace('<div class="tabs">','<div class="tabs"><button class="tab" onclick="parentTab=\'voice\';render()">🔊 음성 검토</button>');
};
shell=function(content){return originalShell(content).replaceAll('V0.1','V0.2').replace('첫 번째 모험','살아있는 별빛 마을').replace('<span class="mobilebrand">다밍아일랜드</span>','<span class="mobilebrand">다밍아일랜드</span>')}
render=function(){ensureV2();originalRender();if(page==='room')roomListeners();if(page==='parent'&&parentTab==='voice')refreshVoices();};
backup=function(){if(admin)download('다민이_별빛모험_V0.2_'+datekey()+'.json',JSON.stringify(state,null,2),'application/json')};
render();
