
Object.assign(window.__DaminAssets,{"assets/world110.webp":__DaminReleaseData[2096],"assets/tower110.webp":__DaminReleaseData[2097]});
/* V0.11.0 — 6: connected quarter-view adventure map and tower; 7: stable scene updates. */
const ADVENTURE110=[
 {point:[21,82.7],sign:[15,62.6],icon:'🌱'},
 {point:[42,80],sign:[42,62.2],icon:'🌿'},
 {point:[65.5,76.4],sign:[73,56.2],icon:'⛵'},
 {point:[78.5,34.4],sign:[81.5,16.8],icon:'💎'},
 {point:[50.8,23.4],sign:[50.5,12],icon:'☁️'},
 {point:[21.8,35.4],sign:[18.5,11],icon:'🏰'}
];
// Ground anchors in the actual 1536×1024 painting, not screen coordinates.
// Harbor passage is occluded by the buildings, so the actor fades through it rather than walking over roofs.
const ROADS110=[
 [[21,82.7],[24.2,80.8],[27.3,80],[31.5,81.1],[36.2,81.5],[42,80]],
 [[42,80],[47.5,82.1],[51.7,82.1],[55.8,80.5],[57.4,77],[60.8,76.6],[65.5,76.4]],
 [[65.5,76.4],[68.8,73.5],[80.7,56,true],[81.9,53],[85.5,48.7],[88,44.5],[87.2,41],[84.8,38],[81.5,36],[78.5,34.4]],
 [[78.5,34.4],[73.5,32.8],[69.6,28.2],[65.5,25.9],[61,25.1],[57.3,25.7],[53.8,24.8],[50.8,23.4]],
 [[50.8,23.4],[46.7,24.6],[43.1,25.8],[39.4,27.8],[36.4,29.8],[34.5,32.7],[30.5,34.9],[25.5,35.8],[21.8,35.4]]
];
const FLOOR_END110=[15,30,45,60,75,90,105,120,135,150,175,210,245,290,325,360,390,425,460,500];
const TIER110=['별꽃 정원','속삭임의 숲','꽃빛 회랑','수정 동굴','별빛 전당','서리 성소','물빛 궁정','별의 회랑','달빛 전당','천공 왕좌'];
const TIER_COLOR110=['#bde6a0','#83d1a1','#edabd6','#a795f5','#ceaff3','#a6dfff','#92d6dd','#c4b3ff','#d6b5ff','#ffe1a2'];
const towerLevel109=towerLevel;
towerLevel=function(f){let n=FLOOR_END110.findIndex(v=>Number(f)<=v);return n<0?20:n+1};
function floorRange110(l){l=E_CLAMP(Math.floor(Number(l)||1),1,20);return [l===1?1:FLOOR_END110[l-2]+1,FLOOR_END110[l-1]]}
function towerLimit110(){let l=E_CLAMP(towerLearned(),0,20);return l===0?0:FLOOR_END110[l-1]}
function towerTier110(f){return Math.min(9,Math.max(0,Math.floor((f-1)/50)))}
function floorStudy110(f){let l=towerLevel(f);return !demoMode&&f<=state.towerBest?Math.max(1,Math.min(l,towerLearned()||1)):l}
function floorReward110(f){let d=towerDay(),room=Math.max(0,state.settings.towerCap-d.earned);return d.claimed.includes(f)?0:demoMode?towerReward(f):Math.min(room,towerReward(f))}
towerCanEnter=function(f){return Number.isInteger(f)&&f>=1&&f<=TOWER_MAX&&(demoMode||f<=state.towerBest||f===state.towerBest+1&&towerLevel(f)<=towerLearned())};
towerLockReason=function(f){return towerLevel(f)>towerLearned()?'한글과 수학 레벨 '+towerLevel(f)+'를 모두 마치면 열려요.':'이전 층부터 차례로 클리어해요.'};
// Existing in-progress sessions are left intact. Fresh floors use matching taught units plus cumulative review.
const towerQuestions109=towerQuestions;
towerQuestions=function(f){
 if(!Number.isInteger(f)||f<1||f>TOWER_MAX||(!demoMode&&!towerCanEnter(f)&&towerLevel(f)>towerLearned()))return [];
 let l=floorStudy110(f),n=towerQuestionCount(f),out=[],seen=new Set(),first=rand(2)?'k':'m',mCount=0,kCount=0;
 for(let j=0;j<n;j++){
  let s=j%2===0?first:first==='k'?'m':'k',i=(f+j)%5,source=l,pen=s==='k'&&kCount++===1;
  if(s==='m'){
   let count=mCount++;
   // Review previously taught operations in later floors. Never introduce an unlearned operation.
   if(l>=11&&count%3===2)source=l>=19?pick([13,14,15,16,17,18]):l>=17?pick([12,13,14,15,16]):l>=15?pick([12,13,14]):Math.max(11,l-1);
   if(l>=19&&count%3!==2){let op=['+','−','×','÷'][(f+count)%4],d=l===19?5:6;
    let q=questionWithNewId(()=>wrapQ098(math093(op,d,(f+j)%4===0),'m',l,i),seen);
    out.push({...q,towerTier:towerLevel(f),towerDifficulty:d});continue;
   }
  }
  let q=questionWithNewId(()=>subQuestion098(s,source,i,pen),seen);
  out.push({...q,towerTier:towerLevel(f),towerDifficulty:q.difficulty||0,practiceRole:source<l?'review':'current'});
 }
 return shuffled(out);
};
let mapRun110=null,mapResize110=null,viewWorld110=false,worldPanelOpen110=false,worldWalkTarget110=null,towerPick110=0,currSubject110='k';
let mapTicket110=0,towerWalkPos110=[50,72];
const clamp110=(x,l,h)=>Math.max(l,Math.min(h,x));
function atlasRoute110(from,to){
 let out=[];
 if(from<to)for(let i=from;i<to;i++)out.push(...ROADS110[i].slice(1).map(p=>[...p]));
 else for(let i=from-1;i>=to;i--){let road=ROADS110[i];for(let j=road.length-2;j>=0;j--)out.push([road[j][0],road[j][1],!!road[j+1][2]])}
 return out;
}
function worldAvailable110(i){return demoMode||i<=worldMax()}
function atlasPet110(p,dir='s',kind='world'){let q=stagePetOffset100({x:p[0],y:p[1]},dir,'world'),k=kind==='world'?.55:1;return [clamp110(p[0]+(q.x-p[0])*k,5,95),clamp110(p[1]+(q.y-p[1])*k,8,94)]}
function atlasActorMarkup110(kind,pos,pet=false){let id=kind+(pet?'Pet':'Hero');return stageActor(id,pos,pet?'pet':'hero')}
function sceneMarkup110(kind,pos,body){
 let art=kind==='world'?'world110.webp':'tower110.webp';
 return '<div class="map-scene110 '+kind+'-scene110" id="'+kind+'Stage110" aria-label="'+(kind==='world'?'별빛 세계 지도':'시험의 탑 입구')+'"><div class="map-plane110"><img class="map-art110" draggable="false" src="'+A+art+'" alt="'+(kind==='world'?'여섯 지역으로 이어지는 모험 지도':'시험의 탑 전이문과 대광장')+'">'+atlasActorMarkup110(kind,pos)+atlasActorMarkup110(kind,atlasPet110(pos,'s',kind),true)+body+'</div></div>';
}
function mapPanelTitle110(title,sub,cls=''){return '<div class="map-panel-title110 '+cls+'"><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></div>'}
function worldMarker110(i){
 let z=ZONES[i],r=ADVENTURE110[i],open=worldAvailable110(i),s=worldSelected===i?'selected110':'',here=worldCurrent===i?'here110':'';
 return '<button class="landmark110 '+s+' '+here+' '+(!open?'locked110':'')+'" style="left:'+r.sign[0]+'%;top:'+r.sign[1]+'%" data-zone110="'+i+'" aria-pressed="'+(worldSelected===i)+'" onclick="worldChoose110('+i+')" aria-label="'+esc(z[0])+(!open?' 잠김':' 이동')+'"><i>'+r.icon+'</i><span>'+esc(z[0])+'<small>'+(!open?'🔒 레벨 '+z[3]:worldCurrent===i?'현재 위치':'레벨 '+z[3])+'</small></span></button>'
}
function worldPanel110(){
 let i=worldSelected,z=ZONES[i],open=worldAvailable110(i),end=ZONES[i+1]?ZONES[i+1][3]-1:20,travel=worldWalkTarget110!==null,target=ADVENTURE110[i];
 let first=floorRange110(z[3])[0],last=floorRange110(end)[1],ready=worldCurrent===i;
 return '<div class="atlas-detail-head110">'+mapPanelTitle110(z[0],'학습 레벨 '+z[3]+'~'+end)+'<button class="close-map110" onclick="worldClose110()" aria-label="닫기">×</button></div><div class="atlas-desc110">'+esc(z[2])+'</div><div class="atlas-progress110"><span>한글 <b>'+state.levels.k+'</b></span><span>수학 <b>'+state.levels.m+'</b></span><span>탑 <b>'+first+'~'+last+'층</b></span></div>'+(!open?'<p class="map-notice110">한글과 수학 모두 레벨 '+z[3]+'에 도달하면 이 지역이 열려요.</p>':travel?'<p class="map-notice110">길을 따라 이동 중…</p>':'')+'<button class="map-primary110" '+(travel?'disabled':'')+' onclick="'+(!open?'openCurriculum('+i+',\'world\')':ready?'openCurriculum('+i+',\'world\')':'worldChoose110('+i+')')+'">'+(!open?'학습 계획 보기':travel?'이동 중…':ready?'학습실 입장':'이동하기')+'</button>'
}
world=function(){
 let saved=Number(state.worldLastZone);worldCurrent=Number.isInteger(saved)&&saved>=0&&saved<ZONES.length&&worldAvailable110(saved)?saved:worldMax();worldCurrent=clamp110(worldCurrent,0,5);worldSelected=worldCurrent;worldPos=[...ADVENTURE110[worldCurrent].point];worldWalkTarget110=null;worldPanelOpen110=false;
 return '<section class="adventure110 atlas110">'+sceneMarkup110('world',worldPos,ADVENTURE110.map((r,i)=>worldMarker110(i)).join(''))+'<div class="world-top110"><div class="scene-title110"><strong>별빛 세계</strong><small>'+ (worldMax()+1)+' / 6 지역 해금</small></div><select class="map-select110" aria-label="모험 지역 선택" onchange="worldChoose110(Number(this.value))"><option value="" disabled selected>지역 이동</option>'+ZONES.map((z,i)=>'<option value="'+i+'">'+(worldAvailable110(i)?'':'🔒 ')+esc(z[0])+'</option>').join('')+'</select></div><div class="map-bottom110"><button class="map-tool110" onclick="atlasCenter110()" aria-label="내 위치">⌖ <span>내 위치</span></button><button class="map-tool110" onclick="worldOpen110()">📖 <span id="worldHere110">'+esc(ZONES[worldCurrent][0])+'</span></button><button class="map-tool110" onclick="go(\'tower\')">✦ <span>시험의 탑</span></button></div><aside class="atlas-card110" id="atlasCard110" hidden>'+worldPanel110()+'</aside></section>';
};
function worldRefresh110(){let c=$('#atlasCard110');if(c){c.hidden=!worldPanelOpen110;c.innerHTML=worldPanel110()}let tag=$('#worldHere110');if(tag)tag.textContent=worldWalkTarget110!==null?'이동 중…':ZONES[worldCurrent][0];document.querySelectorAll('[data-zone110]').forEach(b=>{let i=Number(b.dataset.zone110);b.classList.toggle('selected110',i===worldSelected);b.classList.toggle('here110',i===worldCurrent);b.setAttribute('aria-pressed',String(i===worldSelected));let sm=b.querySelector('small');if(sm)sm.textContent=!worldAvailable110(i)?'🔒 레벨 '+ZONES[i][3]:i===worldCurrent?'현재 위치':'레벨 '+ZONES[i][3]})}
function worldOpen110(){if(page!=='world')return;worldSelected=worldWalkTarget110??worldCurrent;worldPanelOpen110=true;worldRefresh110();mapCenter110(mapRun110,ADVENTURE110[worldSelected].point)}
function worldClose110(){worldPanelOpen110=false;worldRefresh110();if(mapRun110?.kind==='world')mapCenter110(mapRun110,worldPos)}
function worldChoose110(i){
 if(page!=='world'||!Number.isInteger(i)||!ADVENTURE110[i]||worldWalkTarget110!==null)return;
 worldSelected=i;worldPanelOpen110=true;worldRefresh110();
 if(!worldAvailable110(i)){mapCenter110(mapRun110,ADVENTURE110[i].point);return}
 if(i===worldCurrent){mapCenter110(mapRun110,worldPos);return}
 let route=atlasRoute110(worldCurrent,i);if(!mapRun110||!route.length)return;
 worldWalkTarget110=i;worldRefresh110();mapWalk110(mapRun110,route,()=>{worldPos=[...ADVENTURE110[i].point];worldCurrent=i;worldSelected=i;state.worldLastZone=i;worldWalkTarget110=null;save();worldRefresh110();mapCenter110(mapRun110,worldPos)});
}
function atlasCenter110(){if(page==='world'&&mapRun110){mapRun110.manual=false;mapCenter110(mapRun110,mapRun110.pos);}}
function towerFloorLabel110(f){let l=towerLevel(f),r=floorRange110(l),status=f<=state.towerBest?'완료':towerCanEnter(f)?'도전 가능':'잠김';return {l,r,status,kind:f===500?'최종 보스':f%50===0?'대형 보스':f%10===0?'보스':f%5===0?'정예':'일반'}}
function towerBand110(b){let from=(b-1)*10+1;return Array.from({length:10},(_,i)=>from+i)}
function towerSelectInitial110(){let active=state.sessions[datekey()+'t'],next=clamp110((state.towerBest||0)+1,1,500);let b=towerViewLevel||towerBand(active?.floor||next);b=clamp110(b,1,50);let floors=towerBand110(b);if(!floors.includes(towerPick110))towerPick110=floors.includes(active?.floor)?active.floor:floors.includes(next)?next:floors[0];towerViewLevel=b}
function towerFloorCard110(f){
 let d=towerFloorLabel110(f),label=f===500?'최종':f%50===0?'대형':f%10===0?'보스':f%5===0?'정예':'';
 return '<button class="floor110 '+(f===towerPick110?'selected110 ':'')+(f%10===0?'boss110 ':'')+(!towerCanEnter(f)?'locked110 ':'')+(f<=state.towerBest?'done110':'')+'" data-floor110="'+f+'" aria-pressed="'+(f===towerPick110)+'" aria-label="'+f+'층 '+d.kind+' '+d.status+'" onclick="pickFloor110('+f+')"><strong>'+f+'</strong><small>'+(!towerCanEnter(f)?'🔒':f<=state.towerBest?'✓':label||'도전')+'</small></button>'
}
function towerDetail110(){
 let f=towerPick110||1,d=towerFloorLabel110(f),l=floorStudy110(f),can=towerCanEnter(f),active=state.sessions[datekey()+'t'],reward=floorReward110(f),monster=towerMonster(f);
 return '<div class="tower-floor-detail110"><img src="'+A+'monster098-'+monster+'-0.webp" alt="" draggable="false"><div><strong>'+f+'층 · '+d.kind+'</strong><small>레벨 '+l+' · '+towerQuestionCount(f)+'문제'+(reward?' · 골드 '+reward:' · 복습 보상 없음')+'</small><small>'+esc(KUNITS[l-1])+' · '+esc(MUNITS[l-1])+'</small></div></div>'+(!can?'<p class="tower-lock110">'+esc(towerLockReason(f))+'</p>':'')+(active?.floor===f?'<p class="tower-resume110">'+active.index+' / '+active.questions.length+' 진행 중</p>':'')+'<button id="towerEnter110" class="map-primary110" '+(!can?'disabled':'')+' onclick="towerEnter110()">'+(!can?'아직 잠긴 층':active?.floor===f?'이어서 도전':f<=state.towerBest?'다시 도전':'도전 시작')+'</button>'
}
function towerPanel110(){
 let f=towerPick110||1,b=towerViewLevel||1,t=towerTier110(f),d=towerDay(),next=Math.min(500,state.towerBest+1),cap=Math.max(state.towerBest,towerLimit110());
 return '<div class="tower-head110">'+mapPanelTitle110('시험의 탑',TIER110[t]+' · '+(t*50+1)+'~'+(t*50+50)+'층')+'<button class="map-tool110 compact110" onclick="towerFocusNext110()">현재 층</button></div><div class="tower-progress110"><span>클리어 <b>'+state.towerBest+' / 500층</b></span><span>'+(demoMode?'GM 전층 개방':'학습 범위 '+Math.max(0,cap)+'층')+'</span><div class="tower-progress-track110"><i style="width:'+state.towerBest/5+'%"></i></div></div><div class="tower-filter110"><button class="map-tool110" onclick="towerBrowse110('+(b-1)+')" '+(b===1?'disabled':'')+' aria-label="이전 10층">‹</button><select class="map-select110" aria-label="10층 구간" onchange="towerBrowse110(Number(this.value))">'+range(1,50).map(n=>'<option value="'+n+'" '+(n===b?'selected':'')+'>'+((n-1)*10+1)+'~'+n*10+'층</option>').join('')+'</select><button class="map-tool110" onclick="towerBrowse110('+(b+1)+')" '+(b===50?'disabled':'')+' aria-label="다음 10층">›</button><select class="map-select110" aria-label="50층 지역" onchange="towerBrowse110(Number(this.value)*5+1)">'+TIER110.map((z,i)=>'<option value="'+i+'" '+(i===t?'selected':'')+'>'+esc(z)+'</option>').join('')+'</select></div><div class="floor-grid110">'+towerBand110(b).map(towerFloorCard110).join('')+'</div><div id="towerDetail110">'+towerDetail110()+'</div>'
}
tower=function(){
 towerSelectInitial110();let t=towerTier110(towerPick110),color=TIER_COLOR110[t];towerWalkPos110=[50,72];
 return '<section class="adventure110 tower-layout110"><div class="tower-stagebox110" style="--tier110:'+color+'">'+sceneMarkup110('tower',towerWalkPos110,'<button class="tower-gate110" onclick="towerEnter110()" aria-label="선택한 층 입구"><i>✦</i><span id="towerGateLabel110">'+towerPick110+'층 입구</span></button>')+'<div class="tower-scene-title110"><strong>'+esc(TIER110[t])+'</strong><small id="towerStageRange110">'+(t*50+1)+'~'+(t*50+50)+'층</small></div><div class="tower-scene-tools110"><button class="map-tool110" onclick="go(\'world\')">‹ 모험 지도</button><button class="map-tool110" onclick="atlasTowerCenter110()">⌖ 내 위치</button></div></div><aside class="tower-panel110" id="towerPanel110">'+towerPanel110()+'</aside></section>'
};
function towerRefresh110(full=true){
 let p=$('#towerPanel110');if(!p)return;if(full)p.innerHTML=inlineAssets(towerPanel110());else{let d=$('#towerDetail110');if(d)d.innerHTML=inlineAssets(towerDetail110());document.querySelectorAll('[data-floor110]').forEach(b=>{let selected=Number(b.dataset.floor110)===towerPick110;b.classList.toggle('selected110',selected);b.setAttribute('aria-pressed',String(selected))})}
 let t=towerTier110(towerPick110),label=$('#towerGateLabel110'),range=$('#towerStageRange110'),name=document.querySelector('.tower-scene-title110 strong'),box=document.querySelector('.tower-stagebox110');if(label)label.textContent=towerPick110+'층 입구';if(range)range.textContent=(t*50+1)+'~'+(t*50+50)+'층';if(name)name.textContent=TIER110[t];box?.style.setProperty('--tier110',TIER_COLOR110[t]);
}
function towerBrowse110(b){if(page!=='tower'||mapRun110?.moving)return;b=clamp110(Math.floor(Number(b)||1),1,50);towerViewLevel=b;towerPick110=(b-1)*10+1;towerRefresh110()}
function pickFloor110(f){if(page!=='tower'||mapRun110?.moving||!Number.isInteger(f)||f<1||f>500)return;let b=towerBand(f),old=towerViewLevel;towerViewLevel=b;towerPick110=f;towerRefresh110(old!==b)}
function towerFocusNext110(){let f=state.sessions[datekey()+'t']?.floor||Math.min(500,state.towerBest+1);pickFloor110(f)}
function atlasTowerCenter110(){if(mapRun110?.kind==='tower')mapCenter110(mapRun110,mapRun110.pos)}
function towerEnter110(){
 if(page!=='tower'||!towerCanEnter(towerPick110)||mapRun110?.moving)return;
 let f=towerPick110;if(!mapRun110){startTower(f);return}let run=mapRun110;
 let button=$('#towerEnter110');if(button){button.disabled=true;button.textContent='전이문으로 이동 중…'}
 mapWalk110(run,[[50,44.5]],()=>{if(page==='tower'&&towerPick110===f){towerWalkPos110=[50,44.5];startTower(f);if(page==='tower'){towerRefresh110();mapCenter110(mapRun110,towerWalkPos110)}}});
}
function mapSceneClick110(run,e){
 if(e.target.closest('button')||performance.now()<run.mute||run.moving)return;
 if(run.kind!=='tower')return;
 let rect=run.plane.getBoundingClientRect(),x=clamp110((e.clientX-rect.left)/Math.max(1,rect.width)*100,5,95),y=clamp110((e.clientY-rect.top)/Math.max(1,rect.height)*100,44.5,94);
 if(x>43&&x<57&&y<=45){towerEnter110();return}
 if(y<45)return;mapWalk110(run,[[x,y]],()=>{towerWalkPos110=[...run.pos]})
}
// Shared scene camera: no CSS stretching. Pan in both axes; camera follows footsteps.
function mapLayout110(w,h,ratio=1.5){let pw=Math.max(w,h*ratio),ph=pw/ratio;return {w,h,pw,ph,maxX:Math.max(0,pw-w),maxY:Math.max(0,ph-h)}}
function mapCamera110(l,p,off=[0,0]){return [clamp110(p[0]*l.pw/100-l.w*.5+off[0],0,l.maxX),clamp110(p[1]*l.ph/100-l.h*.5+off[1],0,l.maxY)]}
function mapPaint110(run,x,y){if(!run?.layout)return;let l=run.layout;run.cam=[clamp110(x,0,l.maxX),clamp110(y,0,l.maxY)];run.plane.style.transform='translate3d('+(-run.cam[0])+'px,'+(-run.cam[1])+'px,0)'}
function mapCenter110(run,p,smooth=false){if(!run?.layout)return;let l=run.layout,off=run.kind==='world'&&worldPanelOpen110?[l.w>l.h?l.w*.12:0,l.w>l.h?0:l.h*.12]:[0,0];let cam=mapCamera110(l,p,off);if(smooth)cam=cam.map((v,i)=>run.cam[i]+(v-run.cam[i])*.19);mapPaint110(run,...cam)}
function mapSize110(run){let w=run.stage.clientWidth,h=run.stage.clientHeight;if(w<2||h<2)return;run.layout=mapLayout110(w,h);let l=run.layout;run.plane.style.width=l.pw+'px';run.plane.style.height=l.ph+'px';run.plane.style.setProperty('--map-hero110',Math.max(39,Math.min(run.kind==='world'?74:130,l.ph*(run.kind==='world'?.12:.205)))+'px');mapCenter110(run,run.pos)}
function mapPose110(run,dir,step=-1){
 if(!run.hero)return;
 let v=spriteKey(state.equipped.outfit||BASE,dir,step),key=v.key,tag=key+'|'+v.flip;if(run.pose===tag)return;run.pose=tag;run.hero.dataset.dir100=dir;
 let spec=v09LookSpec(),look=v09Looks.get(v09LookKey(spec)),file=A+key+'.webp';
 if(look?.has(file)){rigFace100(run.hero,key,v.flip);return}
 // Do not show a raw other hairstyle while walking. Keep the registered equipped frame until ready.
 v095Frame(spec,file).then(()=>{if(mapRun110===run&&run.pose===tag)rigFace100(run.hero,key,v.flip)}).catch(()=>{if(mapRun110===run&&run.pose===tag)rigFace100(run.hero,key,v.flip)})
}
function mapPetArt110(run,dir,frame){if(!run.pet)return;let im=run.pet.querySelector('img');if(!im)return;
 let path='pet-motion-'+state.pet+'-'+petStage()+'-'+frame,flip=['w','sw','nw'].includes(dir);
 if(!eggActive()&&frame>=0&&window.__DaminAssets[A+path+'.webp'])rigFace100(run.pet,path,flip,false);
 else{let src=petPic();if(im.getAttribute('src')!==src)im.src=src;im.style.transform='scaleX('+(flip?-1:1)+')'}
}
function mapPut110(run,pos,pet){
 setActor100(run.hero,{x:pos[0],y:pos[1]});setActor100(run.pet,{x:pet[0],y:pet[1]});
}
function mapStop110(run){if(!run)return;if(run.raf)cancelAnimationFrame(run.raf);run.raf=0;run.moving=false;run.hero?.classList.remove('walking');run.pet?.classList.remove('walking');if(run.hero)run.hero.style.opacity='1';if(run.pet)run.pet.style.opacity='1';if(run.stage)run.stage.classList.remove('traveling110');mapPose110(run,run.dir||'s');mapPetArt110(run,run.dir||'s',-1)}
function mapWalk110(run,points,done){
 if(!run||run!==mapRun110||!points.length)return;mapStop110(run);let ticket=++mapTicket110,start=run.pos.slice(),p=start.slice(),route=points.map(a=>[...a]),pet=run.petPos.slice(),prev=0,elapsed=0,step=0,dir=run.dir||'s',hiddenSegment=null;run.moving=true;run.manual=false;run.stage.classList.add('traveling110');run.hero?.classList.add('walking');run.pet?.classList.add('walking');
 let reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function tick(now){if(run!==mapRun110||ticket!==mapTicket110||!run.stage.isConnected)return;
  let dt=prev?Math.min(48,Math.max(1,now-prev)):16;prev=now;elapsed+=dt;let aim=route[0];
  if(aim){
   let dx=aim[0]-p[0],dy=aim[1]-p[1],dist=Math.hypot(dx*1.5,dy),velocity=run.kind==='world'?0.064:0.049;
   if(aim[2]){if(!hiddenSegment)hiddenSegment={since:elapsed,from:[...p]};let a=clamp110((elapsed-hiddenSegment.since)/450,0,1);let opacity=a<.17?1-a/.17:a>.83?(a-.83)/.17:0;if(run.hero)run.hero.style.opacity=String(opacity);if(run.pet)run.pet.style.opacity=String(opacity);p=[hiddenSegment.from[0]+(aim[0]-hiddenSegment.from[0])*a,hiddenSegment.from[1]+(aim[1]-hiddenSegment.from[1])*a];pet=atlasPet110(p,dir,run.kind);if(a>=1){route.shift();hiddenSegment=null}}
   else{let d=Math.min(dist,dt*velocity*(reduce?4:1));if(dist>.01){dir=rigDirection(dx*1.5,dy,dir);p[0]+=dx*d/dist;p[1]+=dy*d/dist}if(d>=dist-.01){p=[aim[0],aim[1]];route.shift()}}
   run.dir=dir;let goal=atlasPet110(p,dir,run.kind),pd=Math.hypot((goal[0]-pet[0])*1.5,goal[1]-pet[1]),pdStep=Math.min(pd,dt*.075);if(pd>.01){pet[0]+=(goal[0]-pet[0])*pdStep/pd;pet[1]+=(goal[1]-pet[1])*pdStep/pd}
   step=Math.floor(elapsed/115)%4;mapPose110(run,dir,reduce?-1:step);mapPetArt110(run,dir,reduce?-1:Math.floor(elapsed/130)%4)
  }
  run.pos=p.slice();run.petPos=pet.slice();if(run.kind==='world')worldPos=p.slice();else towerWalkPos110=p.slice();mapPut110(run,p,pet);if(!run.manual)mapCenter110(run,p,true);
  if(!route.length){mapStop110(run);mapCenter110(run,p);done?.();return}
  run.raf=requestAnimationFrame(tick)
 }run.raf=requestAnimationFrame(tick)
}
function mountMap110(){
 if(!['world','tower'].includes(page))return;
 let kind=page,stage=$('#'+kind+'Stage110'),plane=stage?.querySelector('.map-plane110');if(!stage||!plane)return;
 let pos=kind==='world'?worldPos:towerWalkPos110,run={kind,stage,plane,hero:$('#'+kind+'Hero'),pet:$('#'+kind+'Pet'),pos:[...pos],petPos:atlasPet110(pos,'s',kind),cam:[0,0],dir:'s',mute:0,raf:0,moving:false,manual:false};mapRun110=run;
 mapSize110(run);mapPut110(run,run.pos,run.petPos);mapPose110(run,'s');mapPetArt110(run,'s',-1);
 let drag=null;stage.addEventListener('pointerdown',e=>{if(e.button>0||e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,cam:run.cam.slice(),active:false}});
 stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active&&Math.hypot(dx,dy)<8)return;drag.active=true;run.manual=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}mapPaint110(run,drag.cam[0]-dx,drag.cam[1]-dy);e.preventDefault()},{passive:false});
 function end(e){if(!drag||drag.id!==e.pointerId)return;if(drag.active)run.mute=performance.now()+350;drag=null}
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);stage.addEventListener('click',e=>mapSceneClick110(run,e));
 if(typeof ResizeObserver!=='undefined'){mapResize110=new ResizeObserver(()=>{if(mapRun110===run)mapSize110(run)});mapResize110.observe(stage)}
}
function unmountMap110(){if(mapRun110){mapTicket110++;mapStop110(mapRun110);mapRun110=null;}mapResize110?.disconnect?.();mapResize110=null}
window.addEventListener('resize',()=>{if(mapRun110)mapSize110(mapRun110)},{passive:true});
// Compact curriculum: one subject at a time, actual five subunits and exact associated floor ranges.
function chooseCurrSubject110(s){if(!['k','m'].includes(s))return;currSubject110=s;render()}
function subReview110(s,l,i){
 if(!['k','m'].includes(s)||!Number.isInteger(l)||l<1||l>20||!Number.isInteger(i)||i<0||i>4)return;
 if(canPreview()){previewSub098(s,l,i);return}
 if(l>state.levels[s]||!(l<state.levels[s]||subState098(s,l)[i]>=2))return;
 let qs=[subQuestion098(s,l,i,false),subQuestion098(s,l,i,true),subQuestion098(s,l,i,false)];
 stopWalking();session={s:'p',previewSubject:s,previewLevel:l,questions:qs,index:0,first:[],wrong:0,started:Date.now(),last:Date.now(),seconds:0,attempt:0,answer:null,correct:false};page='quiz';render();window.scrollTo(0,0)
}
curriculumRoom=function(){
 let z=ZONES[curriculumZone],from=z[3],to=ZONES[curriculumZone+1]?ZONES[curriculumZone+1][3]-1:20,l=selected098>=from&&selected098<=to?selected098:from,s=currSubject110,st=subState098(s,l),a=state.levels[s],r=floorRange110(l),iActive=subIndex098(s,l),can=canPreview(),total=st.reduce((n,x)=>n+Math.min(2,x),0);
 return '<section class="adventure110 curriculum110"><header class="curr-top110"><button class="map-tool110" onclick="curriculumBackNow()">‹ 지도</button><div>'+mapPanelTitle110(z[0]+' 학습실','레벨 '+from+'~'+to)+'</div><select class="map-select110" aria-label="학습 지역" onchange="selectCurriculumZone(this.value)">'+ZONES.map((x,i)=>'<option value="'+i+'" '+(i===curriculumZone?'selected':'')+'>'+esc(x[0])+'</option>').join('')+'</select></header><div class="curr-levels110">'+range(from,to).map(n=>'<button class="map-tool110 '+(n===l?'active110':'')+'" onclick="pickUnit098('+n+')">레벨 '+n+'</button>').join('')+'</div><div class="curr-subject110"><button class="map-tool110 '+(s==='k'?'active110':'')+'" onclick="chooseCurrSubject110(\'k\')">한글</button><button class="map-tool110 '+(s==='m'?'active110':'')+'" onclick="chooseCurrSubject110(\'m\')">수학</button></div><div class="curr-body110"><div class="curr-cover110"><img src="'+A+'arena098-'+(curriculumZone===4?7:curriculumZone)+'.webp" alt="" draggable="false"><div><small>레벨 '+l+' · '+(l<a?'숙달 완료':l===a?'현재 학습':'예정 단원')+'</small><h2>'+esc(goals[s][l-1])+'</h2><span>시험의 탑 '+r[0]+'~'+r[1]+'층</span><span>단원 숙달 '+Math.min(10,total)+' / 10회</span></div></div><div class="curr-lessons110">'+subNames098[s][l-1].map((t,i)=>{let done=l<a||st[i]>=2,active=l===a&&i===iActive;return '<div class="curr-lesson110 '+(active?'current110':'')+'"><span class="curr-dot110">'+(done?'✓':i+1)+'</span><div><strong>'+esc(t)+'</strong><small>'+(done?'완료':active?'현재 학습':'예정')+' · '+(done?2:st[i])+'/2</small></div><div class="curr-actions110">'+(active?'<button class="map-primary110" onclick="start(\''+s+'\')">학습</button>':'')+(can||done?'<button class="map-tool110" onclick="subReview110(\''+s+'\','+l+','+i+')">'+(can?'체험':'복습')+'</button>':'')+'</div></div>'}).join('')+'</div></div><div class="curr-footer110">한글·수학 모두 숙달하면 연결된 탑 층이 열려요. '+(can?'GM 체험은 진도와 보상에 반영되지 않아요.':'완료한 단원은 체력 소모 없이 복습할 수 있어요.')+'</div></section>'
};
const render109Final=render;
render=function(){unmountMap110();render109Final();mountMap110()};
const stop109Final=stopWalking;
stopWalking=function(){if(mapRun110?.moving){mapTicket110++;mapStop110(mapRun110);worldWalkTarget110=null}stop109Final()};
// Official first-launch flow. The welcome flag lives with the real save.
function officialStart(choice){
 state.officialWelcomeSeen=true;save();closeModal();
 if(choice==='pet'){go('pet');enterPet('egg');}
 else if(choice==='learn'){start('k');}
}
function officialWelcome(){
 if(state.officialWelcomeSeen)return;
 showModal('<div style="text-align:center;display:grid;gap:12px"><div style="font-size:32px">✨</div><h2>다밍아일랜드</h2><p>다민아, 별빛 왕국에 온 걸 환영해!</p><p>너만의 별빛 알이 기다리고 있어. 첫 친구를 만나고, 한글과 수학을 배우며 모험을 떠나자!</p><img style="width:88px;height:88px;justify-self:center" src="'+petPic('egg')+'" alt="별빛 알"><button class="primary full" onclick="officialStart(\'pet\')">첫 친구 만나기</button><button class="secondary full" onclick="officialStart(\'learn\')">한글 모험 시작</button><button class="secondary full" onclick="officialStart(\'home\')">왕국 먼저 둘러보기</button><small>정식버전 1.0.1 · 부모님 관리는 톱니바퀴에서</small></div>');
}
const officialGoBase=go;go=function(p){if(p==='test')return;officialGoBase(p)};
render();save();officialWelcome();


// Persist current real session and all saved game state before backgrounding.
// Preview sessions are intentionally excluded from progression and persistence.
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState==='hidden'){
  if(page==='quiz'&&session&&session.s!=='p'&&session.index<session.questions.length)sessionSave();
  save();
 }
});
window.addEventListener('pagehide',()=>{
 if(page==='quiz'&&session&&session.s!=='p'&&session.index<session.questions.length)sessionSave();
 save();
});
