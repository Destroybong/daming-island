/* Shared motion vocabulary: route transitions, reactive battle surfaces and actual pose frames. */
const game09Shell=shell;
let game09LastPage='';
shell=function(content){
 let h=game09Shell(content),changed=game09LastPage!==page;game09LastPage=page;
 return h.replace('<main class="main">','<main class="main v09-page v09-'+esc(page)+(changed?' v09-enter':'')+'">')
  .replace('V0.8E4','V0.9').replace('엔진 테스트 E4','학습 모험');
};
const game09Battle=battleScene;
battleScene=function(S,q){
 let h=game09Battle(S,q),n=rigOutfit(state.equipped.outfit),path=A+(S.correct?'act-'+n+'-reach-3':'dir-'+n+'-se')+'.webp',lv=S.s==='t'?towerLevel(S.floor):q.level||1,theme=Math.min(5,Math.floor((lv-1)/4)),hit=S.correct,miss=S.attempt&&!hit;
 h=h.replace('class="battle-arena ','class="battle-arena v09-arena v09-biome-'+theme+' ')
   .replace('src="'+outfitImage()+'" alt="다민이"','src="'+assetURL(path)+'" alt="다민이"')
   .replace('<div class="battle-label">','<div class="v09-atmosphere" aria-hidden="true"></div><div class="battle-label">')
   .replace('<div class="battle-enemy">','<div class="battle-enemy"><span class="v09-monshadow"></span>')
   .replace('<span class="battle-name">','<span class="v09-playerhalo"></span>'+(hit?'<div class="v09-burst" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>':'')+(miss?'<span class="v09-tryagain">다시 도전!</span>':'')+'<span class="battle-name">');
 return h;
};
const game09Item=itemCard;
itemCard=function(i,closet=false){
 let h=game09Item(i,closet);
 if(i.cat==='accessory'&&state.equipped.accessory===i.id)h=h.replace('</div>','<button class="v09-remove secondary" onclick="remove09Accessory()">착용 해제</button></div>');
 return h
};
function remove09Accessory(){if(!allowFree())return;state.equipped.accessory=null;save();render();toast('장식을 벗었어요.')}
render();
