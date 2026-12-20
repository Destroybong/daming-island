/* V0.8 — offline companions and room life. Existing save key and schema retained. */
const SPECIES=[
 ['dragon','초록 용','용감한','별빛 불꽃'],['rabbit','토끼','활발한','당근 점프'],['fox','여우','호기심 많은','반짝 꼬리'],['penguin','펭귄','느긋한','눈송이 춤'],['cat','고양이','다정한','별빛 발자국'],
 ['dog','강아지','충실한','멍멍 응원'],['bear','곰','포근한','꿀빛 방패'],['hamster','햄스터','부지런한','해바라기 돌진'],['unicorn','유니콘','신비로운','무지개 빛'],['owl','부엉이','차분한','지혜의 별'],['deer','사슴','상냥한','숲의 바람'],['gecko','크레스티드 게코','호기심 많은','달빛 도약']
];
PETS.splice(0,PETS.length,...SPECIES.map(x=>x.slice(0,2)));
const GROWTH=['아기','어린이','성장','별빛 수호자'];
const GOODS=[
 ['food','튼튼 사료','🥣',3,'먹이','feed',false],['treat','별 쿠키','🍪',5,'간식','treat',false],['ball','말랑 공','⚽',15,'장난감','play',true],['soap','거품 비누','🫧',4,'목욕','bath',false],['brush','보송 빗','🪮',12,'빗질','brush',true],['lead','산책 목줄','🎀',15,'산책','walk',true],['blanket','포근 이불','🌙',18,'잠재우기','sleep',true]
];
const ACTIONS=[
 ['feed','먹이 주기','🥣','food','맛있게 냠냠 먹어요!'],['treat','간식 주기','🍪','treat','달콤한 간식에 눈이 반짝!'],['play','놀아주기','⚽','ball','통통 공을 쫓아요!'],['pat','쓰다듬기','🖐️',null,'기분 좋은 표정이에요.'],['praise','칭찬하기','💬',null,'꼬리도 마음도 신나요!'],['hug','안아주기','💗',null,'포근하게 꼭 안겼어요.'],['bath','목욕시키기','🫧','soap','보송보송 깨끗해졌어요!'],['brush','빗질하기','🪮','brush','털과 비늘이 반짝여요!'],['walk','산책하기','🐾','lead','함께 신나게 걸어요!'],['sleep','재워주기','🌙','blanket','편안하게 꿈나라로!']
];
const PET_WEAR=[['bow','별빛 리본','🎀',12],['scarf','포근 목도리','🧣',16],['flower','꽃 장식','🌸',18],['crown','작은 왕관','👑',30],['star','별 목걸이','⭐',24],['cap','모험 모자','🧢',20]];
const WALLS=[['pink','복숭아','#f8c5a6'],['mint','민트','#a4d9b4'],['lavender','라벤더','#c6b9e5'],['blue','하늘','#a7cfea'],['cream','바닐라','#f6e6b1'],['rose','딸기','#e6a6c0']];
const FLOORS=[['wood','원목','#d39a5b'],['light','밝은 원목','#e5caa1'],['rose','장밋빛','#bf8a87'],['walnut','호두나무','#9e7758']];
const FURN_META=[
 ['침실','lie',33],['공부','read',23],['장식','water',13],['거실','sit',32],['장식','hug',15],['장식','light',13],['거실','sit',32],['공부','study',30]
];
const palettes=['딸기','민트','별빛','라벤더','바닐라'];
for(let i=0;i<8;i++){let it=ITEMS.find(x=>x.id==='furn'+i);Object.assign(it,{group:FURN_META[i][0],act:FURN_META[i][1],size:FURN_META[i][2]})}
for(let i=0;i<8;i++)for(let j=0;j<5;j++){let [group,act,size]=FURN_META[i];ITEMS.push({id:'fv'+i+'_'+j,cat:'furniture',group,act,size,name:palettes[j]+' '+furnitureNames[i],price:12+i*2+j*2,image:'fv'+i+'_'+j+'.webp'})}
const MORE_FURN=[
 ['토끼 쿠션','거실','sit',19,'cushion'],['별 쿠션','거실','sit',18,'star'],['구름 쿠션','침실','sit',20,'cloud'],['작은 원형 테이블','거실','sit',25,'table'],['찻잔 테이블','거실','eat',24,'tea'],['방울 조명','장식','light',14,'lamp'],['별 전등','장식','light',16,'starlamp'],['미니 옷장','침실','dress',24,'wardrobe'],['화장대','침실','dress',26,'mirror'],['그림책 선반','공부','read',22,'shelf'],['미술 이젤','공부','study',23,'easel'],['연필 통','공부','study',11,'pencils'],['별 지구본','공부','study',15,'globe'],['딸기 케이크','주방','eat',17,'cake'],['과일 바구니','주방','eat',16,'fruit'],['미니 냉장고','주방','eat',22,'fridge'],['소꿉 주방','주방','eat',31,'kitchen'],['튤립 화병','장식','water',13,'vase'],['선인장 화분','장식','water',13,'cactus'],['별빛 액자','장식','look',17,'frame'],['펫 방석','펫','pet',24,'petbed'],['펫 밥그릇','펫','pet',14,'bowl'],['펫 공 바구니','펫','pet',18,'toys'],['펫 숨숨집','펫','pet',25,'pethouse']
];
MORE_FURN.forEach(([name,group,act,size,shape],i)=>ITEMS.push({id:'fx'+i,cat:'furniture',name,group,act,size,price:9+(i%5)*4,image:'fx'+i+'.webp',shape}));
const FURN_GROUPS=['전체','침실','거실','공부','주방','장식','펫'];
let furGroup='전체',petTab='교감',roomSelected=null,roomPose='',roomAction='',petMessage='',petTick=0,roomMotion=0;
function petData(id=state.pet){return state.pets?.[id]||(id==='egg'?state.starterEgg:null)}
function petLevel(id=state.pet){return Math.min(50,1+Math.floor((petData(id)?.xp||0)/100))}
function petStage(id=state.pet){let l=petLevel(id);return l>=50?3:l>=25?2:l>=10?1:0}
function randomStarter(exclude=[]){let pool=SPECIES.filter(x=>!exclude.includes(x[0])&&!state.pets?.[x[0]]?.owned);return pool.length?pool[Math.floor(Math.random()*pool.length)][0]:null}
function newEgg(){return {id:randomStarter(),name:'별빛 알',hatched:false,warmth:0,xp:0,friend:0,wear:null,mood:'부화를 기다려요',last:{},satiety:100,energy:100,clean:100}}
function petRecord(n){return {name:n,xp:0,friend:0,owned:false,wear:null,last:{},mood:'평온',satiety:75,energy:80,clean:85,evoSeen:0}}
function eggActive(){return state.pet==='egg'&&!state.starterEgg?.hatched}
function ensureLife(){
 let old=state.lifeSchema!==9,oldPet=state.pet,oldXP=Math.max(0,Number(state.petXP)||0),oldPets=state.pets;
 if(!state.pets||typeof state.pets!=='object'||Array.isArray(state.pets))state.pets={};
 for(const [index,[id,n]] of SPECIES.entries()){
  let p=state.pets[id];if(!p||typeof p!=='object')p=state.pets[id]=petRecord(n);
  p.name=typeof p.name==='string'?p.name.slice(0,12):n;p.xp=Math.min(4999,Math.max(0,Number(p.xp)||0));p.friend=Math.min(100,Math.max(0,Number(p.friend)||0));
  if(!p.last||typeof p.last!=='object')p.last={};if(!PET_WEAR.some(x=>x[0]===p.wear))p.wear=null;
  for(const [k,v] of [['satiety',75],['energy',80],['clean',85]])p[k]=Number.isFinite(p[k])?Math.min(100,Math.max(0,p[k])):v;
  if(old&&id===oldPet&&oldXP>p.xp)p.xp=oldXP;
  if(old){let used=p.xp>0||p.friend>0||p.wear||Object.keys(p.last).length||p.name!==n||id===oldPet&&oldPet!=='dragon';p.owned=!!(p.owned&&(index>=5||used)||id===oldPet&&used);p.evoSeen=petStage(id)}
  else if(!Number.isFinite(p.evoSeen))p.evoSeen=petStage(id);
 }
 let owned=SPECIES.filter(x=>state.pets[x[0]].owned);
 if(old){
  if(owned.length){state.starterEgg={...newEgg(),id:null,hatched:true};state.pet=state.pets[oldPet]?.owned?oldPet:owned[0][0]}
  else{state.starterEgg=newEgg();state.pet='egg'}
 }
 if(!state.starterEgg||typeof state.starterEgg!=='object')state.starterEgg=owned.length?{...newEgg(),id:null,hatched:true}:newEgg();
 if(!state.starterEgg.hatched){
  if(!SPECIES.some(x=>x[0]===state.starterEgg.id)||state.pets[state.starterEgg.id]?.owned)state.starterEgg.id=randomStarter();
  if(!state.starterEgg.id&&owned.length)state.starterEgg.hatched=true;
 }
 if(state.starterEgg.hatched&&!state.pets[state.pet]?.owned)state.pet=owned[0]?.[0]||'egg';
 if(!state.starterEgg.hatched&&!state.pets[state.pet]?.owned)state.pet='egg';
 if(state.pet==='egg'&&state.starterEgg.hatched&&!owned.length){state.starterEgg=newEgg()}
 state.petXP=petData()?.xp||0;
 if(!state.petBag||typeof state.petBag!=='object')state.petBag={};for(const g of GOODS)state.petBag[g[0]]=Math.max(0,Math.floor(Number(state.petBag[g[0]])||0));
 if(!Array.isArray(state.petWear))state.petWear=[];
 if(!state.roomFlip||typeof state.roomFlip!=='object')state.roomFlip={};
 if(!WALLS.some(x=>x[0]===state.wall))state.wall='pink';if(!FLOORS.some(x=>x[0]===state.floor))state.floor='wood';
 state.lifeSchema=9;
}
function addPetXP(n){ensureLife();let p=petData();if(!p)return;p.xp=Math.min(4999,p.xp+Math.max(0,n));state.petXP=p.xp}
const lifeSave=save;save=function(){ensureLife();lifeSave()};
const lifeName=petName; // petName is a const; global callers use lifePetName for nicknames.
function lifePetName(id=state.pet){return petData(id)?.name||SPECIES.find(x=>x[0]===id)?.[1]||'별빛 알'}
function petPic(id=state.pet){return assetURL(A+(id==='egg'?'pet-egg.webp':'pet-'+id+'-s'+petStage(id)+'.webp'))}
function petLook(id=state.pet,cls=''){let p=petData(id),wear=PET_WEAR.find(x=>x[0]===p?.wear);return '<span class="life-petlook '+cls+'"><img draggable="false" src="'+petPic(id)+'" alt="'+esc(lifePetName(id))+'">'+(wear?'<span class="pet-wear wear-'+wear[0]+'">'+wear[2]+'</span>':'')+'</span>'}
choosePet=function(id){ensureLife();if(!petData(id)?.owned)return;state.pet=id;state.petXP=petData().xp;petMessage='반가워, 다민이!';save();render()}
function adoptPet(id){if(!allowFree()||!petData(id)||petData(id).owned)return;let price=35+SPECIES.findIndex(x=>x[0]===id)*5;if(state.gold<price){toast('골드가 부족해요!');return}state.gold-=price;petData(id).owned=true;petData(id).xp=0;petData(id).evoSeen=0;save();choosePet(id)}
function petRename(){if(eggActive())return;let v=$('#petNickname')?.value?.trim();if(v){petData().name=v.slice(0,12);save();render()}}
function buySupply(id){let g=GOODS.find(x=>x[0]===id);if(!g||!allowFree())return;if(g[6]&&state.petBag[id])return;if(state.gold<g[3])return toast('골드가 부족해요!');state.gold-=g[3];state.petBag[id]++;save();render();toast(g[1]+' 보관함에 담았어요!')}
function buyWear(id){if(eggActive())return toast('알이 부화한 후 꾸며요.');let w=PET_WEAR.find(x=>x[0]===id);if(!w||!allowFree())return;if(!state.petWear.includes(id)){if(state.gold<w[3])return toast('골드가 부족해요!');state.gold-=w[3];state.petWear.push(id)}petData().wear=petData().wear===id?null:id;save();render()}
function applyPetAction(id){
 ensureLife();let a=ACTIONS.find(x=>x[0]===id),p=petData();if(!a||!p||eggActive())return null;
 let g=GOODS.find(x=>x[0]===a[3]);if(g&&!state.petBag[g[0]])return {error:g[1]+'가 필요해요. 용품 상점에서 구매해요.'};
 let reward=p.last[id]!==datekey();
 if(g&&!g[6])state.petBag[g[0]]--;if(reward){p.last[id]=datekey();p.friend=Math.min(100,p.friend+3);addPetXP(g?12:8)}
 const changes={feed:{satiety:24},treat:{satiety:9},play:{energy:-12,satiety:-5},walk:{energy:-16,satiety:-8},sleep:{energy:40},bath:{clean:38},brush:{clean:15}};
 for(const [k,v] of Object.entries(changes[id]||{}))p[k]=Math.min(100,Math.max(0,p[k]+v));
 p.mood=id==='sleep'?'졸려요':id==='walk'||id==='play'?'신나요':id==='feed'||id==='treat'?'든든해요':'행복해요';
 petMessage=lifePetName()+' · '+a[4]+(reward?'  친밀도 +3 · EXP +'+(g?12:8):'');save();return {a,p,reward,message:petMessage};
}
function doPetAction(id){
 if(eggActive()){go('pet');return}
 let r=applyPetAction(id);if(!r)return;if(r.error){toast(r.error);return}
 if(page==='pet'){render();let el=$('#lifeGardenPet');el?.classList?.add('act-'+id)}else{let el=$('#roomPet');if(el){for(const x of ACTIONS)el.classList.remove('act-'+x[0]);el.classList.add('act-'+id)}toast(petMessage)}
}
function lifeSwitch(t){petTab=t;render()}
pet=function(){return head('펫 친구','별빛 알과 모험 친구들')+'<section class="panel center stack">'+petLook()+'<h2>'+esc(lifePetName())+'</h2></section>'};
const lifeStageActor=stageActor;
stageActor=function(id,coords,kind='hero'){if(kind!=='pet')return lifeStageActor(id,coords,kind);return '<div class="stage-actor stage-pet" id="'+id+'" style="left:'+coords[0]+'%;top:'+coords[1]+'%;z-index:'+Math.round(coords[1])+';scale:'+depthScale(coords[1])+'"><div class="actor-shadow"></div>'+petLook()+'</div>'};
const lifeHome=home;home=function(){return lifeHome().replace(A+'pet-'+state.pet+'.webp',petPic()).replace('다민이와 '+esc(lifeName()),'다민이와 '+esc(lifePetName()))};
const lifeBattle=battleScene;battleScene=function(S,q){let h=lifeBattle(S,q).replace(A+'pet-'+state.pet+'.webp',petPic());let p=petData(),combo=comboCount(S),skill=SPECIES.find(x=>x[0]===state.pet)?.[3]||'별빛 응원';if(S.correct&&!eggActive()){h=h.replace('class="battle-pet"','class="battle-pet life-assist"');h=h.replace('</div><span class="battle-name">','</div><span class="battle-name">');h=h.replace('<span class="battle-name">','<span class="pet-assist">'+esc(lifePetName())+' '+(combo>=2?skill+(p.friend>=40?' ♥':''):'응원!')+'</span><span class="battle-name">')}else if(S.attempt&&!S.correct&&!eggActive())h=h.replace('<span class="battle-name">','<span class="pet-assist">괜찮아, 다시 해 보자!</span><span class="battle-name">');return h};
const lifeCollection=collection;collection=function(){return lifeCollection()+'<section class="section"><h2>펫 도감 '+SPECIES.filter(x=>petData(x[0]).owned).length+' / '+SPECIES.length+'</h2><div class="life-pet-grid">'+SPECIES.map(([id,n])=>'<div class="panel item" style="opacity:'+(petData(id).owned?1:.65)+'">'+(petData(id).owned?petLook(id):'<span class="unknown-pet">?</span>')+'<h3>'+ (petData(id).owned?n:'아직 만나지 않은 친구')+'</h3><small>'+(petData(id).owned?'LV. '+petLevel(id)+' · '+GROWTH[petStage(id)]:'아직 만나지 않았어요')+'</small></div>').join('')+'</div></section>'};
const lifeShop=shop;shop=function(closet=false){let h=lifeShop(closet);if(shopTab!=='furniture')return h;let marker='<div class="grid4">',k=h.lastIndexOf(marker);if(k<0)return h;let list=ITEMS.filter(i=>i.cat==='furniture'&&(furGroup==='전체'||i.group===furGroup)&&(!closet||state.owned.includes(i.id)||i.price===0));return h.slice(0,k)+'<div class="tabs life-tabs">'+FURN_GROUPS.map(g=>'<button class="tab '+(g===furGroup?'active':'')+'" onclick="furGroup=\''+g+'\';render()">'+g+'</button>').join('')+'</div><p class="muted">'+list.length+'종 · 별 또는 골드로 구매</p>'+marker+list.map(i=>itemCard(i,closet)).join('')+'</div>'};
function furnitureItem(id){return ITEMS.find(i=>i.cat==='furniture'&&i.id===id)}
function placement(id){return state.roomPositions[id]||posDefaults[id]||[50,75]}
furnitureSprite=function(id){let it=furnitureItem(id);if(!it)return '';let p=placement(id),rug=id==='furn6'||id.startsWith('fv6_');return '<button class="room-object '+(rug?'rug ':'')+(roomSelected===id&&roomEdit?'selected-furn':'')+'" data-id="'+id+'" style="left:'+p[0]+'%;top:'+p[1]+'%;width:'+it.size+'%;z-index:'+(rug?3:Math.round(p[1]))+'" aria-label="'+esc(it.name)+'"><img draggable="false" style="transform:scaleX('+(state.roomFlip[id]?-1:1)+')" src="'+A+it.image+'" alt="'+esc(it.name)+'">'+(roomEdit?'<span class="drag-mark">↔</span>':'')+'</button>'}
const ACT_LABEL={lie:'침대에 누워요',sit:'편안하게 앉아요',read:'책을 읽어요',water:'물 주기',hug:'인형을 안아요',light:'불을 켜요',study:'공부해요',eat:'간식을 먹어요',dress:'옷을 골라요',look:'그림을 감상해요',pet:'펫과 놀아요'};
function roomBackground(){return A+'room-'+state.wall+'-'+state.floor+'.webp'}
room=function(){
 ensureLife();return head('우리 집','다민이와 친구가 살아가는 공간','<button class="secondary" onclick="shopTab=\'furniture\';furGroup=\'전체\';go(\'shop\')">가구 상점</button>')+
 '<div class="room-top"><span class="badge">'+(roomEdit?'배치 편집':'생활 모드')+'</span><button class="'+(roomEdit?'primary':'secondary')+'" onclick="toggleRoomEdit()">'+(roomEdit?'✓ 배치 저장':'가구 배치')+'</button></div><div class="stage room-scene '+(roomEdit?'editmode':'')+'" id="roomStage"><img class="stage-bg" src="'+roomBackground()+'" alt="우리 집">'+state.room.map(furnitureSprite).join('')+stageActor('roomHero',roomPos)+stageActor('roomPet',stageExtraPet(roomPos),'pet')+'<div class="roomtip">'+(roomEdit?'가구를 끌어 이동 · 가구 선택 후 뒤집기':'바닥 또는 가구를 터치해요')+'</div></div>'+
 '<div class="life-speech" id="roomLifeStatus">'+esc(roomAction||'다민이와 '+lifePetName()+'의 우리 집')+'</div>'+
 (roomEdit?'<div class="room-controls"><button class="secondary" onclick="flipFurniture()" '+(!roomSelected?'disabled':'')+'>↔ 좌우 뒤집기</button><button class="secondary" onclick="removeFurniture()" '+(!roomSelected?'disabled':'')+'>↩ 보관하기</button></div>':'<div class="room-controls"><button class="secondary" onclick="roomWave()">👋 인사</button><button class="secondary" onclick="doPetAction(\'pat\')">💗 펫 쓰다듬기</button><button class="secondary" onclick="standRoom()">🚶 일어나기</button></div>')+
 '<section class="panel stack section"><h2>벽지</h2><div class="wall-swatches life-swatches">'+WALLS.map(([id,n,c])=>'<button class="wall-swatch '+(state.wall===id?'selected':'')+'" onclick="wall(\''+id+'\')"><span style="background:'+c+'"></span>'+n+'</button>').join('')+'</div><h2>바닥</h2><div class="wall-swatches">'+FLOORS.map(([id,n,c])=>'<button class="wall-swatch '+(state.floor===id?'selected':'')+'" onclick="floorSet(\''+id+'\')"><span style="background:'+c+'"></span>'+n+'</button>').join('')+'</div></section><section class="section"><h2>내 가구 · '+state.room.length+'개 배치</h2><div class="grid3 furniture-grid">'+ITEMS.filter(i=>i.cat==='furniture'&&state.owned.includes(i.id)).map(i=>itemCard(i,true)).join('')+'</div></section>';
};
function floorSet(id){if(!FLOORS.some(x=>x[0]===id))return;state.floor=id;save();render()}
function flipFurniture(){if(!roomSelected||!state.room.includes(roomSelected))return;state.roomFlip[roomSelected]=!state.roomFlip[roomSelected];save();render()}
function removeFurniture(){if(!roomSelected)return;state.room=state.room.filter(x=>x!==roomSelected);roomSelected=null;save();render()}
const lifeEquip=equip;equip=function(id){let it=furnitureItem(id);if(it&&state.owned.includes(id)){if(!state.room.includes(id)&&!state.roomPositions[id])state.roomPositions[id]=[25+Math.random()*50,65+Math.random()*20];roomSelected=null;roomPose='';}lifeEquip(id)};
const lifeToggle=toggleRoomEdit;toggleRoomEdit=function(){roomSelected=null;standRoom();lifeToggle()};
function standRoom(){roomMotion++;stopWalking();roomPose='';roomAction='';let h=$('#roomHero');h?.classList?.remove('pose-sit','pose-lie','pose-study','pose-read','pose-eat','pose-water','pose-hug','pose-dress','pose-light','pose-look','pose-pet');let img=h?.querySelector('img');if(img){img.src=outfitImage();img.style.transform=''}if(h)moveActor(h,roomPos,100);let status=$('#roomLifeStatus');if(status)status.textContent='어디로 가 볼까?'}
function roomPath(target,exclude=null){let from=roomPos,obs=state.room.filter(id=>id!==exclude&&furnitureItem(id)?.act!=='sit'&&id!=='furn6'&&!id.startsWith('fv6_')).map(id=>placement(id));let blocks=obs.some(([x,y])=>Math.abs(x-(from[0]+target[0])/2)<10&&Math.abs(y-(from[1]+target[1])/2)<8);return blocks?[[from[0],Math.min(91,Math.max(from[1],target[1])+12)],[target[0],Math.min(91,Math.max(from[1],target[1])+12)],target]:[target]}
function roomInteract(id){let it=furnitureItem(id);if(!it)return;standRoom();let p=placement(id),act=it.act,token=++roomMotion;
 let target=[Math.max(8,Math.min(92,p[0]+(act==='study'||act==='read'?4:0))),Math.max(39,Math.min(91,p[1]+(act==='lie'||act==='sit'?-2:4)))];
 moveStage('room',roomPath(target,id),()=>{if(page!=='room'||token!==roomMotion)return;roomPose=act;roomAction=it.name+' · '+ACT_LABEL[act];let h=$('#roomHero');if(h){h.classList.add('pose-'+act);h.style.zIndex=Math.round(p[1])+2;if(act==='lie'){h.style.left=(p[0]+(state.roomFlip[id]?-2:2))+'%';h.style.top=(p[1]-it.size*.42)+'%';h.style.transitionDuration='220ms'}else if(act==='sit'){h.style.top=(p[1]-it.size*.16)+'%'}let img=h.querySelector('img');if(img&&['sit','lie','study','read','eat'].includes(act))img.src=assetURL(A+'pose-'+(state.equipped.outfit||BASE)+'-'+(act==='lie'?'lie':'sit')+'.webp');if(img&&act==='lie'&&state.roomFlip[id])img.style.transform='scaleX(-1)'}let st=$('#roomLifeStatus');if(st)st.textContent=roomAction;if(act==='pet')doPetAction('pat')});
}
roomListeners=function(){
 let stage=$('#roomStage');if(!stage)return;
 if(!roomEdit){stage.addEventListener('click',e=>{let f=e.target.closest('.room-object');if(f){roomInteract(f.dataset.id);return}if(e.target.closest('.stage-pet')){doPetAction('pat');return}if(e.target.closest('.stage-damin')){roomWave();return}let r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;if(y<39||e.target.closest('.roomtip'))return;standRoom();moveStage('room',roomPath([Math.max(8,Math.min(92,x)),Math.max(39,Math.min(91,y))]))});return}
 for(let el of stage.querySelectorAll('.room-object'))el.addEventListener('pointerdown',e=>{
  e.preventDefault();e.stopPropagation();let id=el.dataset.id;roomSelected=id;let r=stage.getBoundingClientRect(),orig=placement(id),start=[e.clientX,e.clientY],newPos=orig;
  stage.querySelectorAll('.room-object').forEach(x=>x.classList.toggle('selected-furn',x===el));el.classList.add('dragging');try{el.setPointerCapture(e.pointerId)}catch(_){}
  let drag=ev=>{newPos=[Math.max(11,Math.min(89,orig[0]+(ev.clientX-start[0])/r.width*100)),Math.max(36,Math.min(90,orig[1]+(ev.clientY-start[1])/r.height*100))];el.style.left=newPos[0]+'%';el.style.top=newPos[1]+'%';el.style.zIndex=Math.round(newPos[1])};
  let end=()=>{el.removeEventListener('pointermove',drag);el.removeEventListener('pointerup',end);el.removeEventListener('pointercancel',end);state.roomPositions[id]=newPos;save();render()};el.addEventListener('pointermove',drag);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 });
};
function petAutonomy(){if(page!=='room'||roomEdit||walkFrameTimer||document.hidden)return;let el=$('#roomPet');if(!el)return;let p=petData(),s=SPECIES.findIndex(x=>x[0]===state.pet);petTick++;
 if(p.mood==='졸려요'||(s%4===3&&petTick%3===0)){el.classList.add('act-sleep');return}
 el.classList.remove('act-sleep');let target=stageExtraPet(roomPos);
 if(petTick%3===0&&s%3!==0){let toys=state.room.filter(id=>furnitureItem(id)?.group==='펫');if(toys.length){let q=placement(toys[petTick%toys.length]);target=[q[0]+4,q[1]+5]}else target=[Math.max(12,Math.min(88,roomPos[0]+(petTick%2?22:-22))),Math.min(90,roomPos[1]+8)]}
 let safe=state.room.every(id=>{let q=placement(id);return Math.hypot(q[0]-target[0],q[1]-target[1])>7});if(!safe)target=[Math.max(10,Math.min(90,roomPos[0]-15)),Math.min(92,roomPos[1]+9)];
 moveActor(el,target,800);el.classList.add('walking');setTimeout(()=>el.classList.remove('walking'),850);
}
setInterval(petAutonomy,4200);
const lifeRender=render;render=function(){ensureLife();if(page!=='room'){roomPose='';roomAction='';roomSelected=null}lifeRender()};
ensureLife();render();
