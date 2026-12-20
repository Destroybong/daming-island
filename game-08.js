/* V0.7 — proportion-preserving pen exercises, ample no-keyboard practice.
   This is a directional path checker, not free-form handwriting OCR. */
const P=(...xy)=>Array.from({length:xy.length/2},(_,i)=>[xy[2*i],xy[2*i+1]]);
const loop=(cx,cy,rx,ry,start=-90,sweep=-360,n=36)=>Array.from({length:n+1},(_,i)=>{let a=(start+sweep*i/n)*Math.PI/180;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
const STROKES={
 'ㄱ':[P(0,0,100,0,100,100)], 'ㄴ':[P(0,0,0,100,100,100)],
 'ㄷ':[P(0,0,100,0),P(0,0,0,100,100,100)],
 'ㄹ':[P(0,0,100,0,100,50),P(0,50,100,50),P(0,50,0,100,100,100)],
 'ㅁ':[P(0,0,0,100),P(0,0,100,0,100,100),P(0,100,100,100)],
 'ㅂ':[P(0,0,0,100),P(100,0,100,100),P(0,47,100,47),P(0,100,100,100)],
 'ㅅ':[P(50,0,39,42,0,100),P(46,36,70,72,100,100)],
 'ㅇ':[loop(50,50,50,50)], 
 'ㅈ':[P(0,0,100,0,68,27,42,56,0,100),P(59,40,77,72,100,100)],
 'ㅊ':[P(31,0,69,0),P(0,29,100,29,68,49,40,74,0,100),P(60,56,78,80,100,100)],
 'ㅋ':[P(0,0,100,0,100,100),P(0,48,100,48)],
 'ㅌ':[P(0,0,100,0),P(0,46,100,46),P(0,0,0,100,100,100)],
 'ㅍ':[P(0,0,100,0),P(25,0,25,100),P(75,0,75,100),P(0,100,100,100)],
 'ㅎ':[P(29,0,71,0),P(0,24,100,24),loop(50,66,33,34)],
 'ㅏ':[P(38,0,38,100),P(38,50,83,50)], 'ㅑ':[P(38,0,38,100),P(38,35,83,35),P(38,65,83,65)],
 'ㅓ':[P(17,50,62,50),P(62,0,62,100)], 'ㅕ':[P(17,35,62,35),P(17,65,62,65),P(62,0,62,100)],
 'ㅗ':[P(50,20,50,65),P(0,65,100,65)], 'ㅛ':[P(33,20,33,65),P(67,20,67,65),P(0,65,100,65)],
 'ㅜ':[P(0,35,100,35),P(50,35,50,80)], 'ㅠ':[P(0,35,100,35),P(33,35,33,80),P(67,35,67,80)],
 'ㅡ':[P(0,50,100,50)], 'ㅣ':[P(50,0,50,100)],
 '0':[loop(50,50,32,50)], '1':[P(50,0,50,100)],
 '2':[P(18,21,28,7,49,0,70,6,82,20,80,35,66,51,40,72,18,100,84,100)],
 '3':[P(19,8,42,0,67,5,79,20,73,34,49,48,70,54,84,70,81,87,66,98,40,100,18,92)],
 '4':[P(55,0,15,65,86,65),P(65,20,65,100)],
 '5':[P(25,0,19,42,34,37,47,37,62,41,75,51,82,65,80,80,71,91,57,98,40,100,25,97,18,91),P(25,0,80,0)],
 '6':[P(77,5,53,3,30,20,18,48,18,72,27,92,49,100,72,91,83,72,79,53,62,42,41,43,23,56)],
 '7':[P(15,0,85,0,42,100)],
 '8':[P(76,12,70,5,50,0,29,5,19,17,26,34,50,49,74,63,83,82,71,96,50,100,29,96,17,82,26,63,50,49,74,34,81,17,76,12)],
 '9':[loop(50,27,32,27,0,-360,32),P(82,27,81,50,75,71,62,88,42,100)],
 '<':[P(85,17,15,50,85,83)], '>':[P(15,17,85,50,15,83)], '=':[P(10,33,90,33),P(10,67,90,67)]
};
const FINAL_JAMO=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const JPAIR={'ㄲ':'ㄱㄱ','ㄸ':'ㄷㄷ','ㅃ':'ㅂㅂ','ㅆ':'ㅅㅅ','ㅉ':'ㅈㅈ','ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
const VPAIR={'ㅐ':['ㅏ','ㅣ'],'ㅒ':['ㅑ','ㅣ'],'ㅔ':['ㅓ','ㅣ'],'ㅖ':['ㅕ','ㅣ']};
const VMIX={'ㅘ':['ㅗ','ㅏ'],'ㅙ':['ㅗ','ㅐ'],'ㅚ':['ㅗ','ㅣ'],'ㅝ':['ㅜ','ㅓ'],'ㅞ':['ㅜ','ㅔ'],'ㅟ':['ㅜ','ㅣ'],'ㅢ':['ㅡ','ㅣ']};
// Fit an ink shape by its actual bounding box, not by independently stretching
// its original x/y coordinates. A circle stays circular and a digit stays slim.
function inkBounds(paths){
 let pts=paths.flat(),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 return {x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)};
}
function fitInk(paths,x,y,w,h,aspect=null,ax=.5,ay=.5){
 if(!paths.length)return [];
 let b=inkBounds(paths),aw=b.w,ah=b.h;
 if(aw<.001)return paths.map(st=>st.map(p=>[x+w*ax,y+(p[1]-b.y)*h/Math.max(ah,1)]));
 if(ah<.001)return paths.map(st=>st.map(p=>[x+(p[0]-b.x)*w/aw,y+h*ay]));
 let ratio=aspect??(aw/ah),tw=Math.min(w,h*ratio),th=tw/ratio;
 return paths.map(st=>st.map(p=>[x+(w-tw)*ax+(p[0]-b.x)*tw/aw,y+(h-th)*ay+(p[1]-b.y)*th/ah]));
}
const JASPECT={'ㄱ':1.08,'ㄴ':1.08,'ㄷ':1.05,'ㄹ':1.01,'ㅁ':1,'ㅂ':.9,'ㅅ':1.03,'ㅇ':1,'ㅈ':1.08,'ㅊ':1.03,'ㅋ':1,'ㅌ':1.08,'ㅍ':1.18,'ㅎ':.96,'ㅏ':.48,'ㅑ':.48,'ㅓ':.48,'ㅕ':.48,'ㅗ':1.94,'ㅛ':1.94,'ㅜ':1.94,'ㅠ':1.94,'0':.63,'2':.68,'3':.65,'4':.68,'5':.66,'6':.65,'7':.65,'8':.64,'9':.65,'<':1,'>':1,'=':1.6};
function jamoPaths(c,x,y,w,h,ax=.5,ay=.5){
 if(STROKES[c])return fitInk(STROKES[c],x,y,w,h,JASPECT[c]??null,ax,ay);
 if(JPAIR[c]){
  let [a,b]=JPAIR[c],h2=Math.min(h,w*.48);
  let gap=Math.max(7,w*.16),yy=y+(h-h2)*ay,each=(w-gap)/2;
  return [...jamoPaths(a,x,yy,each,h2),...jamoPaths(b,x+each+gap,yy,each,h2)];
 }
 if(VPAIR[c]){
  // The stem and its extra vertical stroke share a common top and bottom.
  // The first component already contains the short horizontal stroke(s).
  let [a,b]=VPAIR[c],hh=Math.min(h,w/.68),yy=y+(h-hh)*ay,ww=hh*.68,xx=x+(w-ww)*ax;
  return [...jamoPaths(a,xx,yy,ww*.64,hh,0,.5),...jamoPaths(b,xx+ww*.82,yy,ww*.18,hh)];
 }
 if(VMIX[c]){
  let [a,b]=VMIX[c],hh=Math.min(h,w/1.04),ww=hh*1.04,xx=x+(w-ww)*ax,yy=y+(h-hh)*ay;
  return [...jamoPaths(a,xx,yy+hh*.50,ww*.54,hh*.50, .5,1),...jamoPaths(b,xx+ww*.66,yy,ww*.34,hh)];
 }
 return [];
}
function rawGlyphPaths(c){
 if(STROKES[c]||JPAIR[c]||VPAIR[c]||VMIX[c]){
  if(/^[0-9]$/.test(c))return jamoPaths(c,22,13,56,74);
  if(c==='ㅡ')return jamoPaths(c,15,18,70,64);
  if(c==='ㅣ')return jamoPaths(c,18,15,64,70);
  if(JPAIR[c])return jamoPaths(c,12,18,76,64);
  if(VPAIR[c]||VMIX[c])return jamoPaths(c,13,13,74,74);
  if(['ㅏ','ㅑ','ㅓ','ㅕ','ㅗ','ㅛ','ㅜ','ㅠ'].includes(c))return jamoPaths(c,14,14,72,72);
  return jamoPaths(c,18,18,64,64);
 }
 let v=c.charCodeAt(0)-44032;if(v<0||v>=11172)return [];
 let a=INIT[Math.floor(v/588)],b=MED[Math.floor(v/28)%21],z=FINAL_JAMO[v%28],paths=[];
 // A syllable occupies one square. The top block changes with the vowel
 // orientation; the bottom reserve is large enough for real 받침 practice.
 let y=z?8:11,topH=z?51:77, bottomY=73;
 if(VMIX[b]){
  let [b1,b2]=VMIX[b],rightW=VPAIR[b2]?34:24,rightX=91-rightW,leftW=rightX-19;
  paths.push(...jamoPaths(a,9,y,leftW,topH*.53,.5,.5));
  paths.push(...jamoPaths(b1,8,y+topH*.70,leftW+2,topH*.30,.5,.5));
  paths.push(...jamoPaths(b2,rightX,y,rightW,topH,.5,.5));
 }else if(['ㅗ','ㅛ','ㅜ','ㅠ','ㅡ'].includes(b)){
  paths.push(...jamoPaths(a,20,y,60,topH*.55,.5,.5));
  paths.push(...jamoPaths(b,11,y+topH*.72,78,topH*.28,.5,.5));
 }else{
  let rightW=VPAIR[b]?35:25,rightX=90-rightW,leftW=rightX-19;
  paths.push(...jamoPaths(a,9,y+topH*.10,leftW,topH*.79,.5,.5));
  paths.push(...jamoPaths(b,rightX,y,rightW,topH,.5,.5));
 }
 if(z){
  let bottomW=JPAIR[z]?76:53;
  paths.push(...jamoPaths(z,(100-bottomW)/2,bottomY,bottomW,19,.5,.5));
 }
 return paths;
}
function glyphPaths(c){return rawGlyphPaths(c).map(st=>st.map(([x,y])=>[50+(x-50)*.88,50+(y-50)*.88]))}
function writeable(t){return typeof t==='string'&&[...t].length>0&&[...t].length<=3&&[...t].every(c=>glyphPaths(c).length>0)}
function writingWord(q,s,l){
 if(s==='m'){
  if(l===4)return pick(['<','>','=']);
  if(l===15)return pick(['3','4']);
  let n=String(q.answer).match(/\d{1,3}/)?.[0];return n||String(rand(10));
 }
 if(l===1)return pick(CON);
 if(l===2)return pick(VOW);
 if(l===5)return pick(EXTRA_CON);
 if(l===6)return pick(['애','얘','게','예','과','돼','외','워','웨','귀','의','희','위']);
 if(l===8||l===9)return pick(l===8?BATCHIM.slice(0,6):BATCHIM.slice(6))[0];
 if(l===10)return pick(DOUBLE)[0];
 if([14,16,19].includes(l))return pick(SENTS)[0].split(' ').map(x=>x.replace(/[^가-힣]/g,'')).find(writeable)||'학교';
 let a=String(q.answer).split(/\s+/).map(x=>x.replace(/[^가-힣ㄱ-ㅣ]/g,'')).find(writeable);
 return a||pick(WORDS.filter(w=>writeable(w[1])))[1];
}
function writingQuestion(s,l){
 let source=l===20?pick(range(17,19)):l,base=make(s,source),target=writingWord(base,s,source);
 if(!writeable(target))target=s==='m'?'5':'나';
 return {subject:s,level:l,sourceLevel:source,text:target,answer:target,options:[],prompt:'번호와 화살표를 따라 한 획씩 써요.',type:'trace',id:s+':'+l+':trace:'+target};
}
// Every child-facing question is either touch selection (with optional sound)
// or handwriting. Convert even unfinished/review questions created in older versions.
function noKeyboard(q){
 if(q.type==='trace')return q;
 if(q.type!=='type'&&Array.isArray(q.options)&&q.options.includes(q.answer)&&q.options.length>=2)return q;
 let a=String(q.answer),pool=[];
 if(Array.isArray(q.options))pool.push(...q.options);
 if(/^\d+$/.test(a)){let n=Number(a);pool.push(...[n-2,n-1,n+1,n+2,n+3].filter(x=>x>=0).map(String))}
 else if(q.subject==='k'){
  if(a.includes(' '))pool.push(...SENTS.map(x=>x[0]),...SENTS.map(x=>x[2]));
  else if(CON.includes(a)||EXTRA_CON.includes(a))pool.push(...CON,...EXTRA_CON);
  else if(VOW.includes(a)||CV.includes(a))pool.push(...VOW,...CV);
  else{
   let similar=SPELL.find(x=>x[1]===a);if(similar)pool.push(...similar[2]);
   // Make plausible alternatives by changing ending consonant; then add known words.
   let i=a.length-1,v=a.charCodeAt(i)-44032;
   if(v>=0&&v<11172){let b=v-v%28;for(let z of [0,1,4,7,8,16,17,19,21,22])if(z!==v%28)pool.push(a.slice(0,i)+String.fromCharCode(44032+b+z))}
   pool.push(...WORDS.map(x=>x[1]));
  }
 }else pool.push(...['A','B','같아요','세모','네모','동그라미']);
 let text=String(q.text).replace(/듣고 써요\./g,'듣고 골라요.').replace(/입력해요\.?/g,'골라요.');
 let prompt=q.speak?'소리를 듣고 알맞은 답을 골라요.':String(q.prompt||'알맞은 답을 골라요.').replace(/ · (숫자를|답을) 입력해요\./g,'').replace(/입력해요/g,'골라요');
 return {...q,answer:a,text,prompt,type:'choice',options:choices(a,pool),id:q.id};
}
function selectionQuestion(s,l){return noKeyboard(make(s,l))}
function typesForLevel(s,l){return s==='m'?'고르기 · 숫자/기호 손글씨':([12,16].includes(l)?'듣고 고르기 · 손글씨':'고르기 · 듣기(해당 단원) · 손글씨')}
const DAILY_LOAD={10:{k:10,m:10,r:4},15:{k:14,m:14,r:8},20:{k:19,m:19,r:10},30:{k:24,m:24,r:12}};
function dailyCount(s){return (DAILY_LOAD[Number(state.settings.minutes)]||DAILY_LOAD[15])[s]||0}
function loadTotal(n=state.settings.minutes){let p=DAILY_LOAD[n]||DAILY_LOAD[15];return p.k+p.m+p.r}
function writingCount(n,s){return s==='r'?Math.max(1,Math.round(n*.18)):Math.max(2,Math.round(n*.22))}
function questionWithNewId(factory,seen){
 let q=factory(),tries=0;
 while(seen.has(q.id)&&tries++<28)q=factory();
 seen.add(q.id);return q;
}
function existingQuestion(pool,seen){
 if(!pool.length)return null;
 return pool.find(q=>!seen.has(q.id))||null;
}
function buildDaily(s){
 let n=dailyCount(s),out=[],seen=new Set(),w=writingCount(n,s);
 let history=Object.values(state.review||{}).filter(x=>x?.q&&['k','m'].includes(x.q.subject));
 // Review: include both subjects even if only one has review history.
 if(s==='r'){
  let due=history.sort((a,b)=>Number(b.due<=datekey())-Number(a.due<=datekey())||(b.wrong||0)-(a.wrong||0)||String(a.due).localeCompare(String(b.due)));
  let first=rand(2)?'k':'m';
  for(let i=0;i<n;i++){
   let sub=i%2===0?first:(first==='k'?'m':'k'),lv=state.levels[sub],isPen=i<w;
   let pool=due.filter(x=>x.q.subject===sub&&x.q.level<=lv&&(isPen?x.q.type==='trace':x.q.type!=='trace')).map(x=>noKeyboard(x.q));
   let old=existingQuestion(pool,seen),q=old||questionWithNewId(()=>isPen?writingQuestion(sub,lv):selectionQuestion(sub,lv),seen);
   seen.add(q.id);out.push({...q,options:shuffled(q.options||[])});
  }
  return shuffled(out);
 }
 let lv=state.levels[s],prev=history.filter(x=>x.q.subject===s&&x.q.level<lv).sort((a,b)=>Number(b.due<=datekey())-Number(a.due<=datekey())||(b.wrong||0)-(a.wrong||0)||String(a.due).localeCompare(String(b.due)));
 let reviewN=lv>1?Math.min(n-w-2,Math.floor(n*Number(state.settings.review||60)/100)):0;
 let currentN=n-reviewN,curWrites=Math.min(w,currentN-1),prevWrites=w-curWrites;
 for(let i=0;i<currentN;i++)out.push(questionWithNewId(()=>i<curWrites?writingQuestion(s,lv):selectionQuestion(s,lv),seen));
 for(let i=0;i<reviewN;i++){
  let isPen=i<prevWrites;
  let pool=prev.filter(x=>isPen?x.q.type==='trace':x.q.type!=='trace').map(x=>noKeyboard(x.q));
  let q=existingQuestion(pool,seen)||questionWithNewId(()=>{let pl=pick(range(1,lv-1));return isPen?writingQuestion(s,pl):selectionQuestion(s,pl)},seen);
  seen.add(q.id);out.push({...q,options:shuffled(q.options||[])});
 }
 return shuffled(out);
}
const oldStartPreview06=startPreview,oldTowerQuestions06=towerQuestions,oldStart07=start;
makeSession=function(s){
 return {s,questions:buildDaily(s),index:0,first:[],wrong:0,started:Date.now(),seconds:0,attempt:0,answer:null,correct:false,paused:false,practiceSchema:7};
};
// Preserve already completed answers and upgrade only unanswered old prompts.
// An old active daily quest is extended once; completed daily quests remain completed.
function upgradeSession07(S){
 if(!S||!Array.isArray(S.questions))return;
 for(let i=S.index;i<S.questions.length;i++){
  let q=S.questions[i];
  if(i===S.index&&S.correct)continue;
  if(q.type==='type'){
   S.questions[i]=noKeyboard(q);
   if(i===S.index){S.answer=null;S.hint=null}
  }
 }
 if(!S.practiceSchema&&['r','k','m'].includes(S.s)){
  let n=dailyCount(S.s),extra=buildDaily(S.s),seen=new Set(S.questions.map(q=>q.id)),need=Math.max(0,n-S.questions.length);
  let available=extra.filter(q=>!seen.has(q.id)),pens=available.filter(q=>q.type==='trace'),other=available.filter(q=>q.type!=='trace');
  let want=Math.max(0,writingCount(n,S.s)-S.questions.filter(q=>q.type==='trace').length),add=pens.slice(0,Math.min(need,want));
  add.push(...other.slice(0,need-add.length));if(add.length<need)add.push(...available.filter(q=>!add.includes(q)).slice(0,need-add.length));
  if(add.length<need){
   let sub=S.s==='r'?'k':S.s,lv=state.levels[sub];
   while(add.length<need)add.push(selectionQuestion(sub,lv));
  }
  S.questions.push(...shuffled(add));S.practiceSchema=7;
 }
}
start=function(s){
 let saved=state.sessions[datekey()+s];if(saved)upgradeSession07(saved);
 oldStart07(s);
};
startPreview=function(s,l){
 oldStartPreview06(s,l);
 if(!session||session.s!=='p'||session.previewSubject!==s||session.previewLevel!==l)return;
 session.questions=[selectionQuestion(s,l),writingQuestion(s,l),selectionQuestion(s,l)];session.practiceSchema=7;render();
};
towerQuestions=function(f){
 let qs=oldTowerQuestions06(f).map(noKeyboard);if(!qs.length)return qs;
 let lv=towerLevel(f),current=qs.map((q,i)=>q.level===lv?i:-1).filter(i=>i>=0);
 // Keep one guided handwriting exercise per floor and remove every legacy keyboard problem.
 if(!qs.some(q=>q.type==='trace')){
  let i=pick(current),q=qs[i];qs[i]=writingQuestion(q.subject,lv);
 }
 return qs;
};
const oldCurriculumRoom06=curriculumRoom;
curriculumRoom=function(){
 let h=oldCurriculumRoom06();
 // Show the available practice formats beside the existing topic description.
 for(const s of ['k','m'])for(let i=0;i<20;i++){
  let t=esc(UNIT_TYPES[s][i]);
  h=h.replace('<small>'+t+'</small>','<small>'+t+'</small><small class="practice-types">'+typesForLevel(s,i+1)+'</small>');
 }
 return h;
};

function lengthPath(p){let n=0;for(let i=1;i<p.length;i++)n+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return n}
function dist2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function atDist(p,d){for(let i=1;i<p.length;i++){let len=dist2(p[i-1],p[i]);if(d<=len){let t=len?d/len:0;return [p[i-1][0]+(p[i][0]-p[i-1][0])*t,p[i-1][1]+(p[i][1]-p[i-1][1])*t]}d-=len}return p[p.length-1]}
function samplePath(p,step=2){let n=lengthPath(p),count=Math.max(2,Math.ceil(n/step));return Array.from({length:count+1},(_,i)=>atDist(p,n*i/count))}
function validateStroke(expected,actual){
 if(!Array.isArray(actual)||actual.length<2||actual.some(p=>!Number.isFinite(p[0])||!Number.isFinite(p[1])))return false;
 let len=lengthPath(expected),draw=lengthPath(actual),tol=Math.max(6.5,Math.min(12,len*.29)),endTol=Math.max(6.2,Math.min(13,len*.37));
 if(draw<len*.48||draw>len*2.6||dist2(expected[0],actual[0])>endTol||dist2(expected.at(-1),actual.at(-1))>endTol)return false;
 let e=samplePath(expected,1.5),a=samplePath(actual,1.5),pos=0,bad=0,maxJump=Math.ceil(tol/1.5)+4;
 for(let p of a){let best=Infinity,bi=pos;for(let j=Math.max(0,pos-3);j<=Math.min(e.length-1,pos+maxJump);j++){let d=dist2(p,e[j]);if(d<best){best=d;bi=j}}if(best>tol)bad++;else pos=Math.max(pos,bi)}
 if(bad>a.length*.28||pos<e.length-1-Math.max(2,Math.floor(endTol/2.5)))return false;
 // Compare direction at several fractions. Allows a child's shaky stroke but not a reversed stroke.
 let same=0,reverse=0;for(let f of [.15,.35,.65,.85]){let p=atDist(actual,draw*f);same+=dist2(p,atDist(expected,len*f));reverse+=dist2(p,atDist(expected,len*(1-f)))}
 if(reverse+Math.max(2,len*.08)<same)return false;
 let start=expected[0],end=expected.at(-1);if(dist2(start,end)>5){let v=[end[0]-start[0],end[1]-start[1]],w=[actual.at(-1)[0]-actual[0][0],actual.at(-1)[1]-actual[0][1]];if(v[0]*w[0]+v[1]*w[1]<=0)return false}
 return true;
}
let pen=null,autoNextTimer=0,demoFrame=0;
function penQuestion(){return page==='quiz'&&session&&session.questions[session.index]?.type==='trace'?session.questions[session.index]:null}
function currentPen(q){
 if(!pen||pen.S!==session||pen.index!==session.index){pen={S:session,index:session.index,chars:[...q.answer],char:0,stroke:0,accepted:[],live:[],pointer:null,error:'',anim:null,canvas:null}}
 return pen;
}
function writingMarkup(q,correct){
 let t=currentPen(q);
 return '<section class="writing-pad"><div class="writing-word" aria-label="쓸 글자">'+t.chars.map((c,i)=>'<span class="'+(i<t.char?'written':i===t.char?'writing-current':'')+'">'+esc(c)+'</span>').join('')+'</div><div class="writing-status"><strong id="writingStep">획순 연습</strong><span id="writingChar"></span></div><canvas id="writingCanvas" width="600" height="600" aria-label="손가락으로 글자를 따라 쓰는 쓰기 칸"></canvas><div id="writingMessage" class="writing-message" role="status">보라색 시작점부터 화살표 방향으로 써요.</div><div class="writing-tools"><button class="secondary" '+(correct?'disabled':'')+' onclick="playStroke()">▶ 획순 보기</button><button class="secondary" '+(correct?'disabled':'')+' onclick="resetPen()">↺ 다시 쓰기</button></div></section>';
}
function lineOn(ctx,path,color,width,dash=[]){if(path.length<2)return;ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.setLineDash(dash);ctx.moveTo(...path[0]);for(let p of path.slice(1))ctx.lineTo(...p);ctx.stroke();ctx.setLineDash([])}
function paintPen(){
 let t=pen;if(!t||!t.canvas)return;let ctx=t.canvas.getContext('2d');if(!ctx)return;
 ctx.setTransform(t.canvas.width/100,0,0,t.canvas.height/100,0,0);ctx.clearRect(0,0,100,100);
 lineOn(ctx,P(50,4,50,96),'#e2dbeb',.35,[2,2]);lineOn(ctx,P(4,50,96,50),'#e2dbeb',.35,[2,2]);
 let c=t.chars[Math.min(t.char,t.chars.length-1)],strokes=glyphPaths(c),active=strokes[t.stroke];
 // Wider rounded tracing lane, preserving all original stroke centerlines.
 let lane=/^[가-힣]$/.test(c)?(glyphPaths(c).length>=7?4.2:5.0):7.2, ink=lane*.78;
 for(let path of strokes)lineOn(ctx,path,'#e0d9eb',lane);
 for(let path of t.accepted)lineOn(ctx,path,'#4c8f77',ink);
 if(active&&!session.correct){
  lineOn(ctx,active,'#d6c5ef',lane);
  lineOn(ctx,active,'#8b6bc7',1.35,[2.2,1.4]);
  let a=active[0],len=lengthPath(active);
  function arrowAt(f,size){let d=len*f,e=atDist(active,d),p=atDist(active,Math.max(0,d-Math.min(3,len*.18))),angle=Math.atan2(e[1]-p[1],e[0]-p[0]);lineOn(ctx,[[e[0]-size*Math.cos(angle-.65),e[1]-size*Math.sin(angle-.65)],e,[e[0]-size*Math.cos(angle+.65),e[1]-size*Math.sin(angle+.65)]],'#8464bf',1.05)}
  if(len>35){arrowAt(.38,1.7);if(len>72)arrowAt(.70,1.7)}
  arrowAt(len>4?.96:1,2.2);
  ctx.beginPath();ctx.fillStyle='#7656b7';ctx.arc(a[0],a[1],2.4,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 2.8px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(t.stroke+1),a[0],a[1]+.1);
  if(t.anim!==null){let pts=samplePath(active,1.5),cnt=Math.max(2,Math.ceil(pts.length*t.anim));lineOn(ctx,pts.slice(0,cnt),'#7656b7',ink);let d=pts[Math.min(pts.length-1,cnt-1)];ctx.beginPath();ctx.fillStyle='#f5bb54';ctx.arc(d[0],d[1],2.2,0,Math.PI*2);ctx.fill()}
 }
 lineOn(ctx,t.live,'#6340a1',ink);
 let step=document.getElementById('writingStep'),ch=document.getElementById('writingChar'),msg=document.getElementById('writingMessage');
 if(step)step.textContent=session.correct?'✓ 쓰기 완료':'획 '+(t.stroke+1)+' / '+strokes.length;
 if(ch)ch.textContent='글자 '+Math.min(t.char+1,t.chars.length)+' / '+t.chars.length;
 if(msg){msg.textContent=session.correct?'멋지게 썼어요!':t.error||'보라색 시작점부터 화살표 방향으로 써요.';msg.className='writing-message'+(t.error?' writing-error':'')}
}
function stopStrokeDemo(){if(demoFrame&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(demoFrame);demoFrame=0;if(pen)pen.anim=null}
function playStroke(){
 if(!penQuestion()||session.correct)return;stopStrokeDemo();let t=pen,started=null;const tick=now=>{
  if(pen!==t||!penQuestion()||session.correct)return;if(started===null)started=now;t.anim=Math.min(1,(now-started)/1000);paintPen();if(t.anim<1)demoFrame=requestAnimationFrame(tick);else{demoFrame=0;t.anim=null;paintPen()}
 };if(typeof requestAnimationFrame==='function')demoFrame=requestAnimationFrame(tick);
}
function resetPen(){if(!penQuestion()||session.correct)return;stopStrokeDemo();pen.stroke=0;pen.accepted=[];pen.live=[];pen.error='';pen.pointer=null;paintPen()}
function markPenError(){
 if(session.attempt===0)session.first[session.index]=false;session.attempt++;session.wrong++;
 sessionSave();
}
const oldCheck06=check;
function acceptPenStroke(actual){
 const q=penQuestion(),t=pen;
 if(!q||!t||session.correct||t.S!==session||(typeof canAnswer097==='function'&&!canAnswer097()))return false;
 let strokes=glyphPaths(t.chars[t.char]),target=strokes[t.stroke];
 if(!target||!validateStroke(target,actual)){markPenError();t.error='괜찮아요! 시작점과 방향을 보고 같은 획을 다시 써요.';t.live=[];if(typeof hitPlayer097==='function'&&hitPlayer097(session,true)){sessionSave();render()}else paintPen();return false}
 t.accepted.push(samplePath(actual,1.5));t.stroke++;t.live=[];t.error='';
 if(t.stroke===strokes.length){
  if(t.char===t.chars.length-1){oldCheck06(q.answer);return true}
  t.char++;t.stroke=0;t.accepted=[];render();paintPen();
 }else paintPen();
 return true;
}
function connectPen(){
 let q=penQuestion();if(!q)return;let t=currentPen(q),c=document.getElementById('writingCanvas');if(!c||typeof c.getContext!=='function')return;t.canvas=c;paintPen();if(session.correct)return;
 const xy=e=>{let r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
 c.addEventListener('pointerdown',e=>{if(t.pointer!==null||session.correct||e.button>0)return;e.preventDefault();stopStrokeDemo();t.pointer=e.pointerId;t.error='';t.live=[xy(e)];try{c.setPointerCapture(e.pointerId)}catch(_){}paintPen()});
 c.addEventListener('pointermove',e=>{if(t.pointer!==e.pointerId)return;e.preventDefault();let events=e.getCoalescedEvents?.()||[];for(let ev of events.length?events:[e]){let p=xy(ev);if(dist2(p,t.live.at(-1))>.35)t.live.push(p)}paintPen()});
 c.addEventListener('pointerup',e=>{if(t.pointer!==e.pointerId)return;e.preventDefault();t.live.push(xy(e));let actual=t.live.slice();t.pointer=null;acceptPenStroke(actual)});
 c.addEventListener('pointercancel',e=>{if(t.pointer!==e.pointerId)return;t.pointer=null;t.live=[];paintPen()});
}
check=function(raw){if(penQuestion())return;oldCheck06(raw)};
const oldQuest07=quest,oldHome07=home,oldParent07=parent;
quest=function(s,icon,desc){
 let h=oldQuest07(s,icon,desc),active=state.sessions[datekey()+s],count=active?.questions?.length||dailyCount(s);
 let total=day()[s]?(state.history.filter(x=>x.date===datekey()&&x.subject===s).at(-1)?.total||count):Math.max(count,dailyCount(s));
 return h.replace('</p></div>',' · '+total+'문제</p></div>');
};
home=function(){
 let h=oldHome07(),total=['r','k','m'].reduce((n,s)=>{let active=state.sessions[datekey()+s];let finished=day()[s]?state.history.filter(x=>x.date===datekey()&&x.subject===s).at(-1)?.total:0;return n+(finished||Math.max(dailyCount(s),active?.questions?.length||0))},0);
 return h.replace(' · 약 '+state.settings.minutes+'분',' · '+total+'문제').replace('<span>오늘의 학습</span>','<span>오늘의 학습 · 목표 '+state.settings.minutes+'분</span>');
};
parent=function(){
 let h=oldParent07();
 if(parentTab==='settings'&&admin){
  for(let n of [10,15,20,30])h=h.replace('>'+n+'분</option>','>'+n+'분 목표 · '+loadTotal(n)+'문제</option>');
  h=h.replace('학습 시간은 문제 수에 반영됩니다.','하루 문제 수는 한글·수학·복습 전체 기준입니다. 실제 소요 시간은 아이의 풀이 속도에 따라 달라집니다.');
 }
 return h;
};
const oldRender06=render;
render=function(){
 clearTimeout(autoNextTimer);stopStrokeDemo();
 if(page==='quiz'&&session)upgradeSession07(session);
 if(!penQuestion()||pen?.S!==session||pen?.index!==session?.index)pen=null;
 oldRender06();
 if(page==='quiz'&&session){
  if(penQuestion())connectPen();
  if(session.correct){let S=session,i=S.index;autoNextTimer=setTimeout(()=>{if(page==='quiz'&&session===S&&S.index===i&&S.correct){next()}},i+1===S.questions.length?1150:850)}
 }
};
render();

// E3: directly inspect individual glyphs without modifying learning history or rewards.
const STROKE_LAB_CHARS=[...CON,...EXTRA_CON,...VOW,...CV,...'0123456789<>=',...'리을읽꽃햇값'];
function strokeLabMarkup(){return '<section class="panel stack section stroke-lab"><h2>✍️ 획순 확인실</h2><p class="muted">원하는 글자나 숫자를 골라 획순을 확인해요. 진도와 보상에 반영되지 않아요.</p><div class="stroke-lab-grid">'+[...new Set(STROKE_LAB_CHARS)].filter(writeable).map(c=>'<button class="secondary" onclick="startGlyphPreview(\''+esc(c)+'\')" aria-label="'+esc(c)+' 획순">'+esc(c)+'</button>').join('')+'</div></section>'}
let strokeLabBack='test',lastStrokeGlyph='ㄹ';
function startGlyphPreview(c){
 if(!canPreview()||!writeable(c))return;strokeLabBack=admin?'parent':'test';lastStrokeGlyph=c;const subject=/^[0-9<>=]$/.test(c)?'m':'k';
 stopWalking();session={s:'p',strokeLab:true,previewSubject:subject,previewLevel:1,questions:[{subject,level:1,text:c,answer:c,options:[],prompt:'번호와 화살표를 따라 한 획씩 써요.',type:'trace',id:'glyph:'+c}],index:0,first:[],wrong:0,started:Date.now(),last:Date.now(),seconds:0,attempt:0,answer:null,correct:false};page='quiz';render();window.scrollTo(0,0)
}
function returnStrokeLab(){session=null;page=strokeLabBack;render();window.scrollTo(0,0)}
const penLabExit=exitPreview;exitPreview=function(){if(session?.strokeLab)return returnStrokeLab();penLabExit()};
const penLabFinish=finishPreview;finishPreview=function(){if(!session?.strokeLab)return penLabFinish();session=null;page='result';app.innerHTML=inlineAssets(shell('<section class="panel stack center quizwrap"><h1>잘 썼어요! ⭐</h1><p>'+esc(lastStrokeGlyph)+' · 획순 체험 완료</p><button class="primary" onclick="startGlyphPreview(\''+esc(lastStrokeGlyph)+'\')">다시 연습</button><button class="secondary" onclick="returnStrokeLab()">다른 글자 선택</button></section>'))};
const penLabTest=testPanel;testPanel=function(){return penLabTest()+(demoMode?strokeLabMarkup():'')};
const penLabParent=parent;parent=function(){return penLabParent()+(admin&&parentTab==='summary'?strokeLabMarkup():'')};
