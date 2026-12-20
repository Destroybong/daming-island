/* V0.3: one continuous illustrated adventure continent. */
const WORLD_REGIONS=[
 {p:[44,85],label:[65,88]},
 {p:[20,64],label:[16,54]},
 {p:[67,53],label:[82,41]},
 {p:[23,37],label:[17,27]},
 {p:[76,24],label:[81,16]},
 {p:[46,14],label:[43,5]}
];
// Ordered path segments follow the painted roads and bridges instead of straight lines through scenery.
const WORLD_ROADS=[
 [[40,82],[40,78],[47,74],[44,71],[31,69],[23,66],[20,64]],
 [[23,66],[29,66],[42,64],[48,61],[47,58],[56,55],[62,53],[67,53]],
 [[64,51],[62,48],[52,46],[45,45],[39,42],[30,41],[25,39],[23,37]],
 [[34,36],[40,34],[32,32],[35,30],[44,27],[51,25],[62,24],[76,24]],
 [[64,24],[60,22],[63,20],[62,18],[54,16],[46,15],[46,14]]
];
const shellV2=shell;
let worldPos=[...WORLD_REGIONS[0].p], worldCurrent=0,worldSelected=0;
function worldMax(){const lv=Math.min(state.levels.k,state.levels.m);return ZONES.reduce((max,z,i)=>lv>=z[3]?i:max,0)}
function worldPetPos(p){return [Math.max(8,p[0]-6),Math.min(95,p[1]+2)]}
function worldRoad(from,to){
 let steps=[];
 if(to>from){for(let i=from;i<to;i++)steps.push(...WORLD_ROADS[i]);}
 else if(to<from){for(let i=from-1;i>=to;i--)steps.push(...[WORLD_REGIONS[i].p,...WORLD_ROADS[i]].slice(0,-1).reverse());}
 return steps;
}
function worldAccessMax(){return window.__daminTest?5:worldMax()}
function worldStatus(i){let m=worldMax();return i>m?(window.__daminTest?'testopen':'locked'):i===m?'active':'cleared'}
function worldRegionInfo(i,travel=false){
 let [name,icon,desc,lv]=ZONES[i],m=worldMax(),status=worldStatus(i),end=ZONES[i+1]?ZONES[i+1][3]-1:20;
 let tag=travel?'이동 중…':status==='locked'?'🔒 잠긴 지역':status==='active'?'✦ 현재 모험 지역':status==='testopen'?'🔓 테스트 개방':'✓ 지나온 지역';
 let body='<div class="world-region-title"><div class="world-region-emblem">'+icon+'</div><div><h2>'+name+'</h2><p>'+desc+' · 학습 LV. '+lv+'~'+end+'</p></div><span class="world-region-badge '+status+'">'+tag+'</span></div>';
 if(travel){return body+'<div class="world-travel-note"><span class="world-travel-dot"></span> 다민이와 '+esc(petName())+'의 모험! 길을 따라 이동하고 있어요.</div>'}
 if(status==='locked'){
  return body+'<div class="world-unlock"><strong>한글과 수학이 모두 LV. '+lv+'가 되면 열려요!</strong><div class="world-unlock-row"><span>한글 LV. '+state.levels.k+'</span>'+bar(state.levels.k/lv*100)+'</div><div class="world-unlock-row"><span>수학 LV. '+state.levels.m+'</span>'+bar(state.levels.m/lv*100)+'</div><button class="secondary full" onclick="worldSelect('+m+')">현재 모험 지역으로 돌아가기</button></div>';
 }
 if(status==='cleared'){
  return body+'<p class="muted world-hint">지나온 지역이에요. 오늘의 복습으로 기억을 더욱 튼튼하게 해요.</p><div class="quest-list">'+quest('r','🔮')+'</div><button class="secondary full" onclick="worldSelect('+m+')">현재 모험 지역으로 이동</button>';
 }
 if(status==='testopen')body+='<p class="world-hint muted">테스트 전용으로 개방된 지역입니다. 학습 문제는 설정한 현재 단원에서 나와요.</p>';
 let count=['r','k','m'].filter(s=>day()[s]).length;
 return body+'<div class="world-quest-head"><strong>📜 오늘의 모험 퀘스트</strong><small>'+count+'/3 완료 · 약 '+state.settings.minutes+'분</small></div>'+bar(count/3*100)+'<div class="quest-list world-quest-list">'+quest('r','🔮')+quest('k','가')+quest('m','123')+'</div>'+(count===3?'<div class="feedback center" style="margin-top:12px">🌟 오늘의 모험 완료!</div>':'');
}
function worldUI(i,travel=false){
 worldSelected=i;
 document.querySelectorAll('.world-marker').forEach(b=>{let n=Number(b.dataset.zone);b.classList.toggle('selected',n===i);b.classList.toggle('here',!travel&&n===worldCurrent);b.setAttribute('aria-pressed',String(n===i))});
 let detail=$('#worldInfo');if(detail)detail.innerHTML=inlineAssets(worldRegionInfo(i,travel));
 let action=$('#worldInfoLink');if(action){action.textContent=travel?'이동 중…':'학습실 입장';action.disabled=travel;action.onclick=()=>openCurriculum(i,'world')};
 let label=$('#worldLocation');if(label)label.textContent=travel?'이동 중 · '+ZONES[i][0]:'📍 '+ZONES[worldCurrent][0];
}
function worldSelect(i){
 if(page!=='world'||mapBusy||!WORLD_REGIONS[i])return;
 if(i>worldAccessMax()){worldUI(i);toast('🔒 한글과 수학 모두 LV. '+ZONES[i][3]+'가 되면 열려요!');return;}
 let atAnchor=Math.hypot(worldPos[0]-WORLD_REGIONS[worldCurrent].p[0],worldPos[1]-WORLD_REGIONS[worldCurrent].p[1])<1;
 if(i===worldCurrent&&atAnchor){worldUI(i);return;}
 worldUI(i,true);
 $('#worldStage')?.classList.add('traveling');
 moveStage('world',[...(atAnchor?[]:[WORLD_REGIONS[worldCurrent].p]),...worldRoad(worldCurrent,i)],()=>{
  if(page!=='world')return;
  worldCurrent=i;state.worldLastZone=i;save();worldUI(i);toast(ZONES[i][0]+' 도착!');
 });
}
function worldMapClick(e){
 if(e.target.closest('button')||mapBusy)return;
 let r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
 let distances=WORLD_REGIONS.map(z=>Math.min(Math.hypot((x-z.p[0])*.85,(y-z.p[1])*1.2), Math.hypot((x-z.label[0])*.85,(y-z.label[1])*1.2)));
 let closest=distances.indexOf(Math.min(...distances));if(distances[closest]<17)worldSelect(closest);
}
function worldMarker(i){
 let z=ZONES[i],r=WORLD_REGIONS[i],status=worldStatus(i);
 return '<button type="button" class="world-marker '+status+(i===worldSelected?' selected':'')+(i===worldCurrent?' here':'')+'" style="left:'+r.label[0]+'%;top:'+r.label[1]+'%" data-zone="'+i+'" aria-pressed="'+(i===worldSelected)+'" aria-label="'+z[0]+(status==='locked'?' 잠김, 학습 레벨 '+z[3]:', 탐험 가능')+'" onclick="worldSelect('+i+')"><span class="world-marker-symbol">'+(status==='locked'?'🔒':status==='active'?'✦':status==='testopen'?'🔓':'✓')+'</span><span class="world-marker-name">'+z[0]+'<small>LV. '+z[3]+'</small></span></button>'
}
world=function(){
 let m=worldMax(),saved=state.worldLastZone;
 worldCurrent=Number.isInteger(saved)&&saved>=0&&saved<=worldAccessMax()?saved:m;
 // A return to the map after gaining a new level starts at the last visited open region.
 worldSelected=worldCurrent;worldPos=!Number.isInteger(saved)&&worldCurrent===0?[46,94]:[...WORLD_REGIONS[worldCurrent].p];state.worldLastZone=worldCurrent;
 return '<section class="village-intro world-intro"><div><h1>별빛 세계</h1><p>새로운 모험의 땅을 발견해요!</p></div><span class="rankchip">'+(worldAccessMax()+1)+' / 6<br><small>'+(window.__daminTest?'테스트 개방':'지역 해금')+'</small></span></section><section class="world-layout"><div class="world-map"><div class="stage world-stage" id="worldStage" onclick="worldMapClick(event)" aria-label="별빛 세계 모험 지도. 지역을 선택하면 다민이와 펫이 이동합니다."><img class="stage-bg" draggable="false" src="'+A+'world-v3.webp" alt="길과 다리로 연결된 마을, 숲, 항구, 수정 동굴, 하늘섬과 왕국의 모험 지도">'+stageActor('worldHero',worldPos)+stageActor('worldPet',worldPetPos(worldPos),'pet')+WORLD_REGIONS.map((r,i)=>worldMarker(i)).join('')+'<button class="tower-portal" onclick="go(\'tower\')" aria-label="시험의 탑 입장"><span>🏰</span><strong>시험의 탑</strong></button><div class="world-map-guide">가고 싶은 지역을 눌러요!</div></div><div class="world-toolbar"><strong id="worldLocation">📍 '+ZONES[worldCurrent][0]+'</strong><button class="world-info-link" id="worldInfoLink" onclick="openCurriculum(worldSelected,\'world\')">학습실 입장</button><small>한글 '+state.levels.k+' · 수학 '+state.levels.m+'</small></div></div><div class="world-side"><section class="panel world-info" id="worldInfo" aria-live="polite">'+worldRegionInfo(worldCurrent)+'</section>'+'</div></section>';
}
shell=function(c){return shellV2(c).replaceAll('V0.2','V0.3').replace('살아있는 별빛 마을','모험하는 별빛 세계')};
backup=function(){if(admin)download('다민이_별빛모험_V0.3_'+datekey()+'.json',JSON.stringify(state,null,2),'application/json')};
render();
