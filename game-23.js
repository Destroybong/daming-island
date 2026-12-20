/* V0.10.1 spatial kernel. Coordinates represent ground contact, not sprite centers. */
/* Initial collision geometry belongs to V0.9.8 art, not the upcoming royal city. */
const townCollision100={wide:[[14,5,36,26],[65,5,89,28],[69,33,96,65],[11,46,28,61],[4,64,20,83]],portrait:[[7,5,44,24],[60,8,94,25],[61,31,98,53],[7,35,31,51],[3,59,29,73]]};
function townValid100(p){let rects=townCollision100[landscape098()?'wide':'portrait'];return p.x>=5&&p.x<=95&&p.y>=25&&p.y<=95&&!rects.some(([x,y,r,b])=>p.x>x-.6&&p.x<r+.6&&p.y>y-.6&&p.y<b+.6)}
townValid100.blocks=()=>townCollision100[landscape098()?'wide':'portrait'].map(([l,t,r,b])=>[l-.6,t-.6,r+.6,b+.6]);
function point100(p){return Array.isArray(p)?{x:p[0],y:p[1]}:{x:p.x,y:p.y}}
function townNearest100(p){if(townValid100(p))return p;let best=null,dist=Infinity;for(let x=5;x<=95;x+=2)for(let y=25;y<=95;y+=2){let a={x,y};if(townValid100(a)){let d=Spatial100.dist(a,p);if(d<dist){best=a;dist=d}}}return best||{x:50,y:85}}
function townDest100(id){let v=coords098()[id];if(!v)return null;let a={x:v[0],y:v[1]};if(id==='pet')a=landscape098()?{x:30,y:62}:{x:34,y:52};return townNearest100(a)}
const ePath100Base=ePath;ePath=function(start,end,obs,ignore,strict=false){
 if(eBlocked(start.x,start.y,obs,ignore))return ePath100Base(start,end,obs,ignore,strict);
 let target={x:E_CLAMP(end.x,55,E_WIDTH-55),y:E_CLAMP(end.y,392,682)},valid=p=>!eBlocked(p.x,p.y,obs,ignore);
 valid.blocks=()=>obs.filter(o=>o.id!==ignore).map(o=>[o.x-o.w,o.y-o.h,o.x+o.w,o.y+o.h]);
 if(strict&&!valid(end))return[];
 return Spatial100.route(start,target,valid,{grid:E_GRID,bounds:[55,392,E_WIDTH-55,682],strict,aspect:1})
};
let walker100=null,walkRAF100=0,cameraX100=0;
const stop100Base=stopWalking;
stopWalking=function(){if(walkRAF100)cancelAnimationFrame(walkRAF100);walkRAF100=0;if(walker100){walker100.hero?.classList.remove('walking');if(walker100.hero?.isConnected){let v=spriteKey(state.equipped.outfit||BASE,walker100.hero.dataset.dir100||'s');rigFace100(walker100.hero,v.key,v.flip)}walker100.pet?.classList.remove('walking');let im=walker100.pet?.querySelector('img');if(im)im.src=petPic();walker100.stage?.classList.remove('traveling');walker100=null}stop100Base()};
function rigFace100(el,path,flip,foot=true){if(!el)return;let im=el.querySelector('img');if(!im)return;let src=assetURL(A+path+'.webp');if(im.getAttribute('src')!==src)im.src=src;im.style.setProperty('--flip100',flip?-1:1);im.style.transform='scaleX('+(flip?-1:1)+')';if(foot){let a=ROOM_FEET093[path]||WORLD100.foot,ox=flip?1-a[0]:a[0];im.style.transformOrigin=(ox*100)+'% '+(a[1]*100)+'%';im.style.translate=((.5-ox)*100)+'% '+((1-a[1])*100)+'%'}}
function setActor100(el,p){if(!el)return;el.style.transitionDuration='0ms';el.style.left=p.x+'%';el.style.top=p.y+'%';el.style.zIndex=String(Math.round(p.y*10));el.style.scale=actorDepth100(p.y).toFixed(3)}
function camera100(stage,p,snap=false){let w=stage.querySelector('.town-world100');if(!w)return;let sw=stage.clientWidth,ww=w.offsetWidth;if(!sw||!ww)return;let target=Spatial100.camera(p.x*ww/100,sw,ww);cameraX100=snap?target:cameraX100+(target-cameraX100)*.12;if(Math.abs(target-cameraX100)<.1)cameraX100=target;w.style.transform='translate3d('+(-cameraX100)+'px,0,0)'}
function stagePetOffset100(p,dir='s',kind='village'){const vec={e:[-7,2],se:[-6,1],s:[-6,-4],sw:[6,-1],w:[7,2],nw:[6,5],n:[-6,5],ne:[-6,5]}[dir]||[-7,2];let q={x:Math.max(5,Math.min(95,p.x+vec[0])),y:Math.max(8,Math.min(95,p.y+vec[1]))};return kind==='village'?townNearest100(q):q}
function stageExtraPet(coords){let q=stagePetOffset100(point100(coords),'s','village');return [q.x,q.y]}
const moveStage100Base=moveStage;
moveStage=function(kind,waypoints,callback){
 if(kind==='room')return moveStage100Base(kind,waypoints,callback);
 let stage=$('#'+kind+'Stage'),hero=$('#'+kind+'Hero'),pet=$('#'+kind+'Pet');if(!stage||!hero)return;
 stopWalking();let token=walkingToken,raw=kind==='world'?worldPos:mapPos,start=point100(raw);if(kind==='village')start=townNearest100(start);
 let plane=stage.querySelector('.town-world100')||stage,aspect=Math.max(.5,Math.min(3.5,plane.clientWidth/Math.max(1,plane.clientHeight))),route=[],cur=start;
 for(let xy of waypoints){let p=point100(xy);if(kind==='village'){p=townNearest100(p);let q=Spatial100.route(cur,p,townValid100,{bounds:[5,25,95,95],grid:2.5,aspect,strict:true});if(!q.length&&Spatial100.dist(cur,p,aspect)>.2){toast('길이 막혀 있어요. 다른 길을 선택해요.');return}route.push(...q);cur=p}else{p={x:Math.max(8,Math.min(92,p.x)),y:Math.max(8,Math.min(94,p.y))};route.push(p);cur=p}}
 if(!route.length){callback?.();return}
 let p=start,pp=point100([parseFloat(pet?.style.left)||start.x-7,parseFloat(pet?.style.top)||start.y+2]);if(kind==='village')pp=townNearest100(pp);let petRoute=[],lastGoal=null,dir=hero.dataset.dir100||'s',frame=0,elapsed=0,last=0,lastPet=-Infinity,outfit=state.equipped.outfit||BASE,petFace=1,petFrame=0,petElapsed=0;
 mapBusy=true;hero.classList.add('walking');pet?.classList.add('walking');stage.classList.add('traveling');walker100={stage,hero,pet};
 let done=false,settledAt=0,started=performance.now();
 function tick(now){if(token!==walkingToken||!hero.isConnected){if(token===walkingToken)stopWalking();return}
  let dt=last?Math.min(48,Math.max(0,now-last)):16;last=now;elapsed+=dt;
  let next=route[0];if(next){dir=rigDirection((next.x-p.x)*aspect,next.y-p.y,dir);hero.dataset.dir100=dir;Spatial100.advance(p,route,dt*.055,aspect);frame=Math.floor(elapsed/115)%4;let v=spriteKey(outfit,dir,frame);rigFace100(hero,v.key,v.flip)}else{if(!settledAt)settledAt=elapsed;let v=spriteKey(outfit,dir);rigFace100(hero,v.key,v.flip);hero.classList.remove('walking')}
  setActor100(hero,p);if(kind==='world')worldPos=[p.x,p.y];else{mapPos=[p.x,p.y];camera100(stage,p)}
  if(pet&&elapsed-lastPet>170){lastPet=elapsed;let goal=stagePetOffset100(p,dir,kind);if(kind==='village'){if(!lastGoal||Spatial100.dist(lastGoal,goal,aspect)>3||!petRoute.length&&Spatial100.dist(pp,goal,aspect)>1){petRoute=Spatial100.route(pp,goal,townValid100,{bounds:[5,25,95,95],grid:3,aspect,strict:false});lastGoal=goal}}else petRoute=[goal]}
  if(pet){let q=petRoute[0];if(q&&Math.abs(q.x-pp.x)>.25)petFace=q.x<pp.x?-1:1;let moved=Spatial100.advance(pp,petRoute,dt*.061,aspect);if(moved>.001){petElapsed+=dt;petFrame=Math.floor(petElapsed/130)%4;let k='pet-motion-'+state.pet+'-'+petStage()+'-'+petFrame;if(!eggActive()&&window.__DaminAssets[A+k+'.webp'])rigFace100(pet,k,petFace<0,false);pet.classList.add('walking')}else{let im=pet.querySelector('img');if(im){let url=petPic();if(im.getAttribute('src')!==url)im.src=url;im.style.transform='scaleX('+petFace+')'}pet.classList.remove('walking')}setActor100(pet,pp)}
  if(!route.length&&(elapsed-settledAt>400||!petRoute.length)){done=true}
  if(done||now-started>30000){walkRAF100=0;let still=spriteKey(outfit,dir);rigFace100(hero,still.key,still.flip);hero.classList.remove('walking');pet?.classList.remove('walking');stage.classList.remove('traveling');walker100=null;mapBusy=false;if(pet){let im=pet.querySelector('img');if(im)im.src=petPic()}if(done)callback?.();return}
  walkRAF100=requestAnimationFrame(tick)
 }walkRAF100=requestAnimationFrame(tick)
};
visitDestination=function(id){let dest=townDest100(id);if(!dest||page!=='home')return;moveStage('village',[[dest.x,dest.y]],()=>{if(page!=='home')return;if(id==='heal')openRecovery097('clinic');else go(id)})};
villageClick=function(e){if(e.target.closest('button'))return;let plane=e.currentTarget.querySelector('.town-world100')||e.currentTarget,r=plane.getBoundingClientRect(),p={x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100};let hit=Object.entries(coords098()).find(([id,v])=>Math.abs(p.x-v[2])<10&&Math.abs(p.y-v[3])<10);if(hit){visitDestination(hit[0]);return}if(p.y<25)return;let t=townNearest100(p);moveStage('village',[[t.x,t.y]])};
const stageActor100Base=stageActor;
stageActor=function(id,c,kind='hero'){let h=stageActor100Base(id,c,kind);return h.replace('class="stage-actor ','class="actor100 stage-actor ').replace('style="left:','style="--pet-ratio100:'+petRatio100()+';left:')};
const home100Base=home;
home=function(){let p=townNearest100(point100(mapPos));mapPos=[p.x,p.y];return home100Base().replace('<picture>','<div class="town-world100"><picture>').replace('<div class="town-tools098">','</div><div class="town-tools098">')};
const battle100Base=battleScene;
battleScene=function(S,q){let m=battleMonster(S,q),ratio=enemyRatio100(S,m),pet=petRatio100(),hero=Math.min(.76,.89/Math.max(1,ratio)),enemy=hero*ratio;
 return battle100Base(S,q).replace('class="battle-arena ','style="--hero-h100:'+hero*100+'%;--enemy-h100:'+enemy*100+'%;--pet-h100:'+pet*100+'%;" class="arena100 battle-arena ')};
const render100Base=render;render=function(){render100Base();if(page==='home'){let stage=$('#villageStage');if(stage){camera100(stage,point100(mapPos),true);let im=$('#villageHero');if(im){let v=spriteKey(state.equipped.outfit||BASE,im.dataset.dir100||'s');rigFace100(im,v.key,v.flip);setActor100(im,point100(mapPos))}}}};
const shell100Base=shell;shell=function(c){return shell100Base(c).replaceAll('V0.9.8','정식버전 1.0.2')};

/* V0.10.2: a single original capital map, orientation-independent world coordinates. */
const CAPITAL102={
 world:{name:'모험 학교',door:[16,42.5],sign:[15,24.5],poly:[[0,0],[28,0],[32,25],[30,35],[23,40],[9,41.5],[0,41.5]]},
 heal:{name:'회복소',door:[48,43],sign:[48,25],poly:[[39,11],[58,12],[64,33],[60,39.5],[52,41],[43,41],[35,36]]},
 shop:{name:'별빛 상점',door:[90,44.5],sign:[87,27.5],poly:[[73,10],[100,7],[100,42],[89,43],[78,41],[72,34]]},
 pet:{name:'펫 공원',door:[23,83],sign:[18,65],poly:[[0,43.5],[18,44],[28,48],[33,57],[35,68],[33,76],[27,81],[16,82],[0,82]]},
 room:{name:'우리 집',door:[84,80],sign:[85,64],poly:[[76,47],[95,44],[100,48],[100,77],[93,79],[79,78.5],[71,75],[69,65]]}
};
const CAPITAL_OTHER102=[
 [[0,84],[15,85],[21,89],[23,100],[0,100]],
 [[78,82],[100,80],[100,100],[69,100],[72,88]],
 [[24,84],[28,84],[29,92],[27,96],[24,95]], // foreground lamp
 [[65,83],[68,83],[70,93],[68,96],[65,95]],
 [[29,46.5],[32,46.5],[32,53],[29,53]], // lamp
 [[72,49],[74,49],[75,55],[72,55]]
];
function capitalInside102(p,poly){let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 let [xi,yi]=poly[i],[xj,yj]=poly[j];
 if(((yi>p.y)!==(yj>p.y))&&p.x<(xj-xi)*(p.y-yi)/(yj-yi)+xi)inside=!inside;
}return inside}
function capitalValid102(p){
 if(p.x<5||p.x>95||p.y<25||p.y>95)return false;
 return !Object.values(CAPITAL102).some(v=>capitalInside102(p,v.poly))&&!CAPITAL_OTHER102.some(poly=>capitalInside102(p,poly));
}
function capitalNearest102(p){if(capitalValid102(p))return p;let best={x:50,y:61},d=Infinity;for(let x=5;x<=95;x+=1.5)for(let y=25;y<=95;y+=1.5){let a={x,y};if(capitalValid102(a)){let e=Spatial100.dist(p,a,1.5);if(e<d){d=e;best=a}}}return best}
/* Exact segment/polygon collision: checking only sampled points misses narrow corners. */
const capitalClearBase102=Spatial100.clear;
function capitalCross102(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
function capitalSegments102(a,b,c,d){const eps=1e-8;
 if(Math.max(a.x,b.x)+eps<Math.min(c.x,d.x)||Math.max(c.x,d.x)+eps<Math.min(a.x,b.x)||Math.max(a.y,b.y)+eps<Math.min(c.y,d.y)||Math.max(c.y,d.y)+eps<Math.min(a.y,b.y))return false;
 let ab1=capitalCross102(a,b,c),ab2=capitalCross102(a,b,d),cd1=capitalCross102(c,d,a),cd2=capitalCross102(c,d,b);
 return ab1*ab2<=eps&&cd1*cd2<=eps;
}
function capitalClear102(a,b){if(!capitalValid102(a)||!capitalValid102(b))return false;
 for(let poly of [...Object.values(CAPITAL102).map(v=>v.poly),...CAPITAL_OTHER102]){
  for(let i=0;i<poly.length;i++){let c=poly[i],d=poly[(i+1)%poly.length];if(capitalSegments102(a,b,{x:c[0],y:c[1]},{x:d[0],y:d[1]}))return false}
 }return true;
}
Spatial100.clear=function(a,b,valid,step,aspect){return valid===capitalValid102?capitalClear102(a,b):capitalClearBase102.call(this,a,b,valid,step,aspect)};
townValid100=capitalValid102;
townNearest100=capitalNearest102;
townDest100=function(id){let d=CAPITAL102[id]?.door;return d?capitalNearest102({x:d[0],y:d[1]}):null};
coords098=function(){return Object.fromEntries(Object.entries(CAPITAL102).map(([id,v])=>[id,[...v.door,...v.sign]]))};
mapPos=[50,63];
let capitalCamY102=0,capitalDrag102=null,capitalMute102=0,capitalMounted102=null,capitalManual102=false,capitalMoveTicket102=0;
function capitalPlane102(stage){let w=stage?.querySelector('.town-world100');if(!w)return null;let sw=stage.clientWidth,sh=stage.clientHeight;if(!(sw>0&&sh>0))return null;
 let ww=Math.max(sw,sh*1.5),wh=ww/1.5;
 w.style.width=ww+'px';w.style.height=wh+'px';return {w,sw,sh,ww,wh};
}
function capitalClamp102(n,max){return Math.max(0,Math.min(Math.max(0,max),n))}
function capitalPaint102(v,x,y){cameraX100=capitalClamp102(x,v.ww-v.sw);capitalCamY102=capitalClamp102(y,v.wh-v.sh);v.w.style.transform='translate3d('+(-cameraX100)+'px,'+(-capitalCamY102)+'px,0)'}
camera100=function(stage,p,snap=false){if(!stage?.closest('.capital102'))return;let v=capitalPlane102(stage);if(!v)return;
 if(capitalManual102&&!snap)return;
 let tx=capitalClamp102(p.x*v.ww/100-v.sw/2,v.ww-v.sw),ty=capitalClamp102(p.y*v.wh/100-v.sh*.58,v.wh-v.sh);
 let x=snap?tx:cameraX100+(tx-cameraX100)*.17,y=snap?ty:capitalCamY102+(ty-capitalCamY102)*.17;
 if(Math.abs(x-tx)<.2)x=tx;if(Math.abs(y-ty)<.2)y=ty;
 capitalPaint102(v,x,y)
};
function capitalCenter102(){let stage=$('#villageStage');if(!stage)return;capitalManual102=false;camera100(stage,point100(mapPos),true)}
function capitalBind102(stage){
 if(!stage||capitalMounted102===stage)return;capitalMounted102=stage;capitalDrag102=null;
 stage.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button'))return;capitalDrag102={id:e.pointerId,x:e.clientX,y:e.clientY,ox:cameraX100,oy:capitalCamY102,drag:false}});
 stage.addEventListener('pointermove',e=>{let d=capitalDrag102;if(!d||d.id!==e.pointerId)return;
 let dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.drag&&Math.hypot(dx,dy)<9)return;
 if(!d.drag){d.drag=true;capitalMoveTicket102++;stopWalking();capitalManual102=true;try{stage.setPointerCapture(e.pointerId)}catch(_){}}
 let v=capitalPlane102(stage);if(v)capitalPaint102(v,d.ox-dx,d.oy-dy);e.preventDefault()
 },{passive:false});
 function end(e){let d=capitalDrag102;if(!d||d.id!==e.pointerId)return;if(d.drag)capitalMute102=performance.now()+350;capitalDrag102=null}
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 stage.addEventListener('click',e=>{if(performance.now()<capitalMute102){e.preventDefault();e.stopImmediatePropagation()}},true);
}
const capitalMoveBase102=moveStage;
moveStage=function(kind,waypoints,callback){
 if(kind!=='village')return capitalMoveBase102(kind,waypoints,callback);
 capitalManual102=false;
 let spec=v09LookSpec(),key=v09LookKey(spec),ticket=++capitalMoveTicket102,stage=$('#villageStage');
 let n=rigOutfit(spec.outfit),m=v09Looks.get(key),paths=Object.keys(LOOK095_META.frames).filter(k=>k.split('-')[1]===String(n)).map(k=>A+k+'.webp');
 // Wait for the equipped appearance before a walk; never switch to raw default hair mid-step.
 if(paths.every(p=>m?.has(p)))return capitalMoveBase102(kind,waypoints,callback);
 v09Prepare(spec,key).then(a=>{if(ticket!==capitalMoveTicket102||page!=='home'||stage!==$('#villageStage')||key!==v09LookKey(v09LookSpec()))return;if(!paths.every(p=>a?.has(p))){toast('착용 이미지를 준비하지 못했어요. 다시 시도해 주세요.');return}capitalMoveBase102(kind,waypoints,callback)}).catch(()=>toast('착용 이미지 준비 오류'));
};
villageClick=function(e){
 if(e.target.closest('button')||performance.now()<capitalMute102)return;
 let plane=e.currentTarget.querySelector('.town-world100'),r=plane?.getBoundingClientRect();if(!r?.width||!r?.height)return;
 let p={x:(e.clientX-r.left)*100/r.width,y:(e.clientY-r.top)*100/r.height};
 let hit=Object.entries(CAPITAL102).find(([id,v])=>capitalInside102(p,v.poly));
 if(hit)return visitDestination(hit[0]);
 if(capitalValid102(p))moveStage('village',[[p.x,p.y]]);
};
home=function(){
 let d=day(),count=['k','m','r'].filter(s=>d[s]).length,p=capitalNearest102(point100(mapPos));mapPos=[p.x,p.y];
 return '<section class="village-map village098 capital102"><div id="villageStage" class="stage" onclick="villageClick(event)" aria-label="별빛 왕국 수도"><div class="town-world100"><img class="capital-bg102" src="'+assetURL(A+'capital102.webp')+'" alt="별빛 왕국 수도의 중앙광장" draggable="false">'+stageActor('villageHero',mapPos)+stageActor('villagePet',stageExtraPet(mapPos),'pet')+
 Object.entries(CAPITAL102).map(([id,v])=>'<button class="sign098 sign098-'+id+'" style="left:'+v.sign[0]+'%;top:'+v.sign[1]+'%" onclick="visitDestination(\''+id+'\')" aria-label="'+v.name+'"><i>'+icons098[id]+'</i><span>'+v.name+'</span></button>').join('')+
 '</div><div class="capital-title102">별빛 왕국 수도</div><div class="capital-hint102">터치하여 이동 · 밀어서 둘러보기</div><div class="town-tools098"><button onclick="capitalCenter102()" class="town-tool098"><span>⌖</span><b>내 위치</b></button><button onclick="openQuest098()" class="town-tool098"><span>📜</span><b>퀘스트</b><small>'+count+'/3</small></button><button onclick="openBag098()" class="town-tool098"><span>🎒</span><b>가방</b></button></div></div></section>'
};
const capitalRenderBase102=render;
render=function(){capitalManual102=false;capitalRenderBase102();if(page==='home'){let stage=$('#villageStage');if(stage){capitalBind102(stage);camera100(stage,point100(mapPos),true);}}};
window.addEventListener('resize',()=>{if(page==='home'){let stage=$('#villageStage');if(stage){capitalManual102=false;camera100(stage,point100(mapPos),true)}}},{passive:true});

/* V0.10.3: boutique interior, world interaction and the original fitting room.
   No curriculum, save schema, price, ownership or avatar-compositor changes. */
const SHOP103={
 outfit:{name:'한벌옷',icon:'✦',sign:[12,27],door:[23.5,68],hit:[[0,10],[23.5,11],[24,51],[21,60],[0,66]]},
 hair:{name:'헤어스타일',icon:'✿',sign:[31.5,26],door:[32,56],hit:[[24,14],[39,14],[39,50],[24,51]]},
 color:{name:'헤어 컬러',icon:'◈',sign:[70.5,26],door:[66.5,56],hit:[[62,12],[79,12],[79,50],[62,51]]},
 accessory:{name:'장신구',icon:'◇',sign:[90,26],door:[70,57.5],hit:[[79,9],[100,9],[100,43],[79,43]]},
 furniture:{name:'가구',icon:'⌂',sign:[88,54],door:[68,72],hit:[[73,46],[100,43],[100,77],[91,78],[78,76],[70,68]]},
 npc:{name:'상점 주인 루미',icon:'✧',sign:[50,34],door:[50,57],hit:[[39,17],[62,17],[62,53],[39,53]]}
};
const SHOP_OBS103=[
 ...Object.values(SHOP103).map(x=>x.hit),
 [[0,78],[9,83],[22,86],[27,92],[28,100],[0,100]],
 [[74,100],[77,92],[85,86],[100,81],[100,100]]
];
delete SHOP103.accessory;
function shopValid103(p){
 if(p.x<5||p.x>95||p.y<53.4||p.y>95)return false;
 return !SHOP_OBS103.some(poly=>capitalInside102(p,poly));
}
function shopClear103(a,b){
 if(!shopValid103(a)||!shopValid103(b))return false;
 for(let poly of SHOP_OBS103)for(let i=0;i<poly.length;i++){
  let c=poly[i],d=poly[(i+1)%poly.length];
  if(capitalSegments102(a,b,{x:c[0],y:c[1]},{x:d[0],y:d[1]}))return false;
 }
 return true;
}
const shopClearBase103=Spatial100.clear;
Spatial100.clear=function(a,b,valid,step,aspect){return valid===shopValid103?shopClear103(a,b):shopClearBase103.call(this,a,b,valid,step,aspect)};
function shopRoute103(a,b){return Spatial100.route(a,b,shopValid103,{bounds:[5,53.4,95,95],grid:1.8,aspect:1.5,strict:true})}
let shopMode103='floor',shopPos103={x:50,y:63.5},shopDir103='s',shopTicket103=0,shopRAF103=0;
let shopCamX103=0,shopCamY103=0,shopDrag103=null,shopMute103=0,shopMounted103=null,shopNpcTimer103=0,shopSnap103=true;
function shopPlane103(stage){
 const w=stage?.querySelector('.shop-plane103');if(!w||!stage.clientWidth||!stage.clientHeight)return null;
 const sw=stage.clientWidth,sh=stage.clientHeight,ww=Math.max(sw,sh*1.5),wh=ww/1.5;
 w.style.width=ww+'px';w.style.height=wh+'px';return {w,sw,sh,ww,wh};
}
function shopCamPaint103(v,x,y){
 shopCamX103=capitalClamp102(x,v.ww-v.sw);shopCamY103=capitalClamp102(y,v.wh-v.sh);
 v.w.style.transform='translate3d('+(-shopCamX103)+'px,'+(-shopCamY103)+'px,0)';
}
function shopCamera103(stage,p,snap=false){
 const v=shopPlane103(stage);if(!v)return;
 let tx=capitalClamp102(p.x*v.ww/100-v.sw/2,v.ww-v.sw),ty=capitalClamp102(p.y*v.wh/100-v.sh*.90,v.wh-v.sh);
 let x=snap?tx:shopCamX103+(tx-shopCamX103)*.19,y=snap?ty:shopCamY103+(ty-shopCamY103)*.19;
 if(Math.abs(x-tx)<.3)x=tx;if(Math.abs(y-ty)<.3)y=ty;
 shopCamPaint103(v,x,y)
}
function shopCenter103(){let stage=$('#shopStage103');if(stage)shopCamera103(stage,shopPos103,true)}
function shopReady103(spec,key=v09LookKey(spec)){
 let n=rigOutfit(spec.outfit),cached=v09Looks.get(key),paths=Object.keys(LOOK095_META.frames).filter(k=>k.split('-')[1]===String(n)).map(k=>A+k+'.webp');
 return paths.every(p=>cached?.has(p))
}
function shopDrawHero103(stage,dir=shopDir103,frame=-1){
 const h=stage?.querySelector('#shopHero103');if(!h)return;
 let v=spriteKey(state.equipped.outfit||BASE,dir,frame),path=A+v.key+'.webp',spec=v09LookSpec(),key=v09LookKey(spec);
 if(!v09Looks.get(key)?.has(path))return false;
 rigFace100(h,v.key,v.flip);h.classList.remove('wait103');h.classList.add('ready103');
 setActor100(h,shopPos103);return true;
}
function shopStop103(){
 ++shopTicket103;if(shopRAF103)cancelAnimationFrame(shopRAF103);shopRAF103=0;
 let stage=$('#shopStage103');if(stage)shopDrawHero103(stage);
}
function shopNpcPose103(wave=false){
 const npc=$('#shopNpc103');if(!npc)return;
 npc.classList.toggle('greet103',wave);const img=npc.querySelector('img');
 if(img)img.src=assetURL(A+(wave?'shop103-npc-wave.webp':'shop103-npc-idle.webp'));
 if(shopNpcTimer103)clearTimeout(shopNpcTimer103);
 if(wave)shopNpcTimer103=setTimeout(()=>{shopNpcTimer103=0;if(page==='shop'&&shopMode103==='floor')shopNpcPose103(false)},1700)
}
function shopCatalog103(cat){
 if(!['outfit','hair','color','furniture'].includes(cat)||page!=='shop')return;
 closeModal();shopStop103();shopMode103='catalog';shopTab=cat;shopLook091??={...state.equipped};render()
}
function shopReturn103(){if(page!=='shop')return;closeModal();shopStop103();shopMode103='floor';render()}
function shopDialog103(){
 if(page!=='shop'||shopMode103!=='floor')return;
 shopNpcPose103(true);
 showModal('<section class="dialog098 shop-dialog103"><div class="dialog-title098"><h2>상점 주인 루미</h2><button class="secondary" onclick="closeModal()" aria-label="닫기">×</button></div><div class="npc-message103"><img src="'+assetURL(A+'shop103-npc-wave.webp')+'" alt="루미"><p>어서 와, 다민아! 모험에 어울리는 멋진 한벌옷이 있단다. 무엇을 찾아볼까?</p></div><div class="shop-choices103"><button class="primary" onclick="closeModal();shopFind103()">상품 둘러보기</button><button class="secondary" onclick="closeModal();openRecovery097(\'shop\')">회복 물약</button><button class="secondary" onclick="closeModal();go(\'closet\')">내 옷장</button><button class="secondary" onclick="closeModal()">다음에 또 올게요</button></div></section>');
}
function shopFind103(){
 if(page!=='shop'||shopMode103!=='floor')return;
 showModal('<section class="dialog098 shop-dialog103"><div class="dialog-title098"><h2>진열대 안내</h2><button class="secondary" onclick="closeModal()" aria-label="닫기">×</button></div><div class="shop-choices103">'+Object.entries(SHOP103).map(([id,v])=>'<button class="secondary" onclick="closeModal();shopVisit103(\''+id+'\')">'+v.icon+' '+v.name+'</button>').join('')+'</div></section>')
}
async function shopTravel103(point,callback){
 if(page!=='shop'||shopMode103!=='floor')return;
 let stage=$('#shopStage103');if(!stage)return;
 shopStop103();let ticket=shopTicket103,spec=v09LookSpec(),key=v09LookKey(spec);
 if(!shopValid103(point))return;
 try{if(!shopReady103(spec,key))await v09Prepare(spec,key)}catch(e){console.warn(e)}
 if(ticket!==shopTicket103||page!=='shop'||stage!==$('#shopStage103')||key!==v09LookKey(v09LookSpec()))return;
 if(!shopReady103(spec,key)){toast('캐릭터 원화를 준비하지 못했어요. 다시 선택해 주세요.');return}
 let route=shopRoute103(shopPos103,point),last=0,elapsed=0;
 if(!route.length){if(Math.hypot(shopPos103.x-point.x,shopPos103.y-point.y)<.12)callback?.();else toast('진열대 앞의 길을 찾아볼게요.');return}
 const h=stage.querySelector('#shopHero103');if(!h)return;
 function tick(now){
  if(ticket!==shopTicket103||page!=='shop'||shopMode103!=='floor'||!h.isConnected||stage!==$('#shopStage103'))return;
  let dt=last?Math.min(50,now-last):16;last=now;elapsed+=dt;
  if(route.length){let q=route[0];shopDir103=rigDirection((q.x-shopPos103.x)*1.5,q.y-shopPos103.y,shopDir103);Spatial100.advance(shopPos103,route,.055*dt,1.5);shopDrawHero103(stage,shopDir103,Math.floor(elapsed/110)%4);shopCamera103(stage,shopPos103)}
  if(route.length){shopRAF103=requestAnimationFrame(tick);return}
  shopRAF103=0;shopDrawHero103(stage,shopDir103,-1);shopCamera103(stage,shopPos103,true);callback?.();
 }
 shopRAF103=requestAnimationFrame(tick)
}
function shopVisit103(id){
 let v=SHOP103[id];if(!v)return;
 const point={x:v.door[0],y:v.door[1]};
 shopTravel103(point,()=>{if(id==='npc')shopDialog103();else shopCatalog103(id)})
}
function shopClick103(e){
 if(e.target.closest('button')||performance.now()<shopMute103)return;
 let plane=e.currentTarget.querySelector('.shop-plane103'),b=plane?.getBoundingClientRect();if(!b?.width||!b?.height)return;
 let p={x:(e.clientX-b.left)*100/b.width,y:(e.clientY-b.top)*100/b.height};
 let hit=Object.entries(SHOP103).find(([id,v])=>capitalInside102(p,v.hit));
 if(hit)return shopVisit103(hit[0]);
 if(shopValid103(p))shopTravel103(p)
}
function shopBind103(stage){
 if(!stage||shopMounted103===stage)return;shopMounted103=stage;shopDrag103=null;
 stage.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button'))return;shopDrag103={id:e.pointerId,x:e.clientX,y:e.clientY,ox:shopCamX103,oy:shopCamY103,drag:false}});
 stage.addEventListener('pointermove',e=>{let d=shopDrag103;if(!d||d.id!==e.pointerId)return;let dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.drag&&Math.hypot(dx,dy)<9)return;
  if(!d.drag){d.drag=true;shopStop103();try{stage.setPointerCapture(e.pointerId)}catch(_){}}
  let v=shopPlane103(stage);if(v)shopCamPaint103(v,d.ox-dx,d.oy-dy);e.preventDefault()
 },{passive:false});
 function end(e){let d=shopDrag103;if(d?.id!==e.pointerId)return;if(d.drag)shopMute103=performance.now()+250;shopDrag103=null}
 stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
 stage.addEventListener('click',e=>{if(performance.now()<shopMute103){e.preventDefault();e.stopImmediatePropagation()}},true);
}
function shopFloor103(){
 let spec=v09LookSpec(),key=v09LookKey(spec),v=spriteKey(spec.outfit,shopDir103),path=A+v.key+'.webp',ready=v09Looks.get(key)?.has(path);
 const hero=stageActor('shopHero103',[shopPos103.x,shopPos103.y]).replace('class="actor100 stage-actor ','class="'+(ready?'ready103':'wait103')+' actor100 stage-actor ');
 let bg=assetURL(A+'shop103-interior.webp'),npc=assetURL(A+'shop103-npc-idle.webp');
 return '<section id="shopStage103" class="shop-floor103" onclick="shopClick103(event)" aria-label="별빛 상점 내부"><div class="shop-plane103"><img class="shop-art103" src="'+bg+'" alt="한벌옷, 헤어, 헤어 컬러, 가구가 진열된 상점" draggable="false"><button id="shopNpc103" class="shop-npc103" onclick="shopVisit103(\'npc\')" aria-label="상점 주인 루미와 대화"><img src="'+npc+'" alt="루미" draggable="false"></button><img class="shop-counter103" src="'+bg+'" alt="" aria-hidden="true" draggable="false">'+hero+Object.entries(SHOP103).map(([id,v])=>'<button class="shop-sign103" data-cat="'+id+'" style="left:'+v.sign[0]+'%;top:'+v.sign[1]+'%" onclick="shopVisit103(\''+id+'\')" aria-label="'+v.name+'"><i>'+v.icon+'</i>'+v.name+'</button>').join('')+'</div><div class="shop-hud103"><strong>별빛 상점</strong><div class="shop-topkeys103"><button onclick="go(\'closet\')">내 옷장</button><button onclick="go(\'home\')">나가기</button></div></div><div class="shop-hint103">진열대 터치 · 밀어서 둘러보기</div><div class="shop-tools103"><button onclick="shopCenter103()">⌖ 내 위치</button><button onclick="shopFind103()">진열대 안내</button></div></section>'
}
const shopCatalogBase103=shop;
shop=function(closet=false){
 if(closet)return shopCatalogBase103(true);
 if(shopMode103==='floor')return shopFloor103();
 let html=shopCatalogBase103(false);
 return html.replace('<strong>별빛 상점</strong>','<button class="secondary shop-back103" onclick="shopReturn103()" aria-label="진열대로 돌아가기">← 진열대</button><strong>별빛 상점</strong>')
};
const shopGoBase103=go;
go=function(p){
 if(p==='shop'){shopStop103();shopMode103='floor';shopPos103={x:50,y:63.5};shopDir103='s';shopLook091=null}
 else if(page==='shop')shopStop103();
 shopGoBase103(p)
};
const shopRenderBase103=render;
render=function(){
 if(shopRAF103)shopStop103();
 shopRenderBase103();
 if(page!=='shop'||shopMode103!=='floor')return;
 const stage=$('#shopStage103');if(!stage)return;
 shopBind103(stage);shopCamera103(stage,shopPos103,true);
 const spec=v09LookSpec(),key=v09LookKey(spec);
 if(!shopDrawHero103(stage)){
  let v=spriteKey(spec.outfit,shopDir103),path=A+v.key+'.webp';
  v095Frame(spec,path).then(()=>{if(page==='shop'&&shopMode103==='floor'&&stage===$('#shopStage103')&&key===v09LookKey(v09LookSpec()))shopDrawHero103(stage)}).catch(e=>console.warn('shop appearance',e));
 }
};
window.addEventListener('resize',()=>{if(page==='shop'&&shopMode103==='floor')shopCenter103()},{passive:true});

render();

/* 107: retain the active shop catalog scroll position during same-view re-render. */
function shopView107(){return [page, page==='shop'?shopMode103:'closet',shopTab,shopTab==='furniture'?furGroup:''].join('|')}
const render107Base=render;
render=function(){
 const oldList=document.querySelector('.fit-items091'),view=shopView107(),same=oldList&&oldList.dataset.view107===view,top=same?oldList.scrollTop:0;
 render107Base();
 const list=document.querySelector('.fit-items091');
 if(list){list.dataset.view107=view;if(same)list.scrollTop=top;}
 const fit=document.querySelector('.fit-art091'),look=shopLook091||state.equipped;
 const rank=ITEMS.find(i=>i.id===state.equipped.outfit)?.rank||1,fitRank=ITEMS.find(i=>i.id===look.outfit)?.rank||1;
 const mark=(el,r)=>{if(el){el.dataset.aura107=r>=10?String(r):'';el.dataset.rank107=String(r)}};
 mark(fit,fitRank);
 for(const sel of ['#villageHero','#shopHero103','#roomHero','#roomHero091','.battle-hero'])mark(document.querySelector(sel),rank)
};
const paintShop107Base=paintShop091;
paintShop091=function(){paintShop107Base();let fit=$('#fitArt091');if(fit){let look=shopLook091||state.equipped,r=ITEMS.find(i=>i.id===look.outfit)?.rank||1;fit.dataset.aura107=r>=10?String(r):'';fit.dataset.rank107=String(r)}};
render();
