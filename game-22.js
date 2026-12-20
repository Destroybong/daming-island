Object.assign(window.__DaminAssets,{"assets/monster098-2-0.webp":__DaminReleaseData[2064],"assets/arena098-2.webp":__DaminReleaseData[2065],"assets/monster098-5-1.webp":__DaminReleaseData[2066],"assets/arena098-7.webp":__DaminReleaseData[2067],"assets/arena098-8.webp":__DaminReleaseData[2068],"assets/monster098-4-0.webp":__DaminReleaseData[2069],"assets/monster098-0-0.webp":__DaminReleaseData[2070],"assets/monster098-4-1.webp":__DaminReleaseData[2071],"assets/monster098-0-2.webp":__DaminReleaseData[2072],"assets/arena098-5.webp":__DaminReleaseData[2073],"assets/monster098-1-1.webp":__DaminReleaseData[2074],"assets/monster098-3-0.webp":__DaminReleaseData[2075],"assets/monster098-1-2.webp":__DaminReleaseData[2076],"assets/arena098-0.webp":__DaminReleaseData[2077],"assets/town098-wide.webp":__DaminReleaseData[2078],"assets/monster098-1-0.webp":__DaminReleaseData[2079],"assets/monster098-3-1.webp":__DaminReleaseData[2080],"assets/monster098-2-2.webp":__DaminReleaseData[2081],"assets/arena098-6.webp":__DaminReleaseData[2082],"assets/monster098-5-0.webp":__DaminReleaseData[2083],"assets/town098-portrait.webp":__DaminReleaseData[2084],"assets/arena098-3.webp":__DaminReleaseData[2085],"assets/monster098-2-1.webp":__DaminReleaseData[2086],"assets/arena098-1.webp":__DaminReleaseData[2087],"assets/monster098-4-2.webp":__DaminReleaseData[2088],"assets/monster098-3-2.webp":__DaminReleaseData[2089],"assets/monster098-5-2.webp":__DaminReleaseData[2090],"assets/monster098-0-1.webp":__DaminReleaseData[2091],"assets/arena098-9.webp":__DaminReleaseData[2092]});
/* V0.9.8 – full-screen village, learning path, aligned tower and pose assets. */
const map098={wide:{world:[16,42.5,15,24.5],shop:[90,44.5,87,27.5],pet:[23,83,18,65],room:[84,80,85,64],heal:[48,43,48,25]},portrait:{world:[16,42.5,15,24.5],shop:[90,44.5,87,27.5],pet:[23,83,18,65],room:[84,80,85,64],heal:[48,43,48,25]}};
const names098={world:'모험 학교',shop:'별빛 상점',pet:'펫 공원',room:'우리 집',heal:'회복소'},icons098={world:'✦',shop:'✧',pet:'♧',room:'⌂',heal:'♥'};
function landscape098(){return matchMedia('(orientation:landscape)').matches}
function coords098(){return map098[landscape098()?'wide':'portrait']}
function visitDestination(id){let dest=coords098()[id];if(!dest||mapBusy||page!=='home')return;moveStage('village',[[dest[0],dest[1]]],()=>{if(page!=='home')return;if(id==='heal')openRecovery097('clinic');else go(id)})}
function villageClick(e){if(e.target.closest('button')||mapBusy)return;let r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;let entry=Object.entries(coords098()).find(([id,v])=>Math.abs(x-v[2])<11&&Math.abs(y-v[3])<10);if(entry)return visitDestination(entry[0]);if(y>29)moveStage('village',[[Math.max(10,Math.min(90,x)),Math.max(30,Math.min(93,y))]])}
function home098(){let d=day(),count=['k','m','r'].filter(s=>d[s]).length;return '<section class="village-map village098"><div id="villageStage" class="stage" onclick="villageClick(event)" aria-label="별빛 마을"><picture><source media="(orientation:landscape)" srcset="'+assetURL(A+'capital102.webp')+'"><img class="stage-bg" src="'+assetURL(A+'capital102.webp')+'" alt="학교와 상점, 공원, 집, 회복소가 있는 별빛 마을" draggable="false"></picture>'+stageActor('villageHero',mapPos)+stageActor('villagePet',stageExtraPet(mapPos),'pet')+Object.keys(names098).map(id=>'<button class="sign098 sign098-'+id+'" onclick="visitDestination(\''+id+'\')" aria-label="'+names098[id]+'"><i>'+icons098[id]+'</i><span>'+names098[id]+'</span></button>').join('')+'<div class="town-tools098"><button onclick="openQuest098()" class="town-tool098"><span>📜</span><b>퀘스트</b><small>'+count+'/3</small></button><button onclick="openBag098()" class="town-tool098"><span>🎒</span><b>가방</b></button></div></div></section>'}
home=home098;
function dialog098(title,body){closeRecovery097();showModal('<section class="dialog098"><div class="dialog-title098"><h2>'+title+'</h2><button class="secondary" onclick="closeModal()" aria-label="닫기">×</button></div>'+body+'</section>')}
function openQuest098(){let count=['r','k','m'].filter(s=>day()[s]).length;dialog098('오늘의 퀘스트 · '+count+'/3','<div class="quest-list">'+quest('r','🔮')+quest('k','가')+quest('m','123')+'</div><p class="quest-bonus098">전체 첫 완료 보너스: 별 '+state.settings.reward+' · 경험치 50'+(day().bonus?' · 획득 완료':'')+'</p>'+(state.special.some(q=>q.status!=='approved')?specialList(false):''))}
function openBag098(){dialog098('가방','<div class="hp-total097">체력 <b class="hp-value097">'+hpText097()+'</b>'+hpBar097()+'</div>'+Object.entries(REC097).map(([id,p])=>'<div class="recover-row097"><div><strong>'+p.name+'</strong><small>체력 '+p.percent+'% · '+ '<b class="hp-stock097-'+id+'">'+health097()[id]+'</b>개</small></div><button class="primary" onclick="usePotion097(\''+id+'\',\'bag\')">사용</button></div>').join('')+'<button class="secondary" onclick="closeModal();go(\'shop\')">상점</button>')}
function profile098(){dialog098('다민이 · 레벨 '+level(),'<div class="profile098"><img src="'+outfitImage()+'" alt="다민이"><div><h3>'+rank()+'</h3><p>체력 <b class="hp-value097">'+hpText097()+'</b></p>'+hpBar097()+'<p>경험치 '+state.xp%300+' / 300</p>'+bar(state.xp%300/3)+'<p>한글 레벨 '+state.levels.k+' · 수학 레벨 '+state.levels.m+'</p><button class="primary" onclick="closeModal();go(\'closet\')">꾸미기</button></div></div>')}
const shell098Base=shell;
shell=function(c){let h=shell098Base(c),hud='<header class="top hud098"><button class="hud-face098" onclick="profile098()" aria-label="다민이 정보"><img src="'+outfitImage()+'" alt=""></button><button class="hud-info098" onclick="profile098()"><strong>다민이 <span>레벨 '+level()+'</span></strong><span class="hud-gauge098"><small>체력</small>'+hpBar097()+'<small class="hp-value097">'+hpText097()+'</small></span><span class="hud-gauge098"><small>경험치</small>'+bar(state.xp%300/3)+'<small>'+state.xp%300+'/300</small></span></button><div class="hud-currency098"><span>★ '+state.stars+'</span><span class="gold-balance">골드 '+state.gold+'</span></div><button class="hud-pet098" onclick="go(\'pet\')" aria-label="펫"><img src="'+petPic()+'" alt=""></button><button class="gear" onclick="openParent()" aria-label="설정">⚙</button></header>';return h.replace(/<header class="top">[\s\S]*?<\/header>/,hud).replaceAll('V0.9.7','V0.9.8')}
const go098Base=go;go=function(p){closeModal();go098Base(p)}
function ko098(t){return t.replace(/\bHP\b/g,'체력').replace(/\b(?:EXP|XP)\b/g,'경험치').replace(/\bLV\.\s*/g,'레벨 ').replace(/\bCOMBO!?/g,'연속 정답').replace(/🪙\s*/g,'골드 ').replace(/골드 골드/g,'골드').replace(/안녕,? 다민이!?\s*👋?/g,'')}
function localize098(root){if(!root)return;let walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;while(n=walker.nextNode()){if(n.parentElement?.closest('script,style,textarea,input'))continue;let s=ko098(n.nodeValue);if(s!==n.nodeValue)n.nodeValue=s}}
const toast098Base=toast;toast=function(s){return toast098Base(ko098(String(s)))};
const render098Base=render;render=function(){render098Base();localize098(app);if(page==='home')updateTown098();mountMonster098()};
function updateTown098(){let stage=$('#villageStage');if(!stage)return;for(let [id,v] of Object.entries(coords098())){let b=stage.querySelector('.sign098-'+id);if(b){b.style.left=v[2]+'%';b.style.top=v[3]+'%'}}}
matchMedia('(orientation: landscape)').addEventListener?.('change',()=>{if(page==='home'){stopWalking();mapPos=[50,82];render()}});
/* 5 concrete practice steps per unit, 100 per subject. */
const K098=[
['ㄱ·ㄴ·ㄷ','ㄹ·ㅁ·ㅂ','ㅅ·ㅇ·ㅈ','ㅊ·ㅋ·ㅌ·ㅍ·ㅎ','자음 종합'],
['ㅏ·ㅑ·ㅓ·ㅕ','ㅗ·ㅛ·ㅜ·ㅠ','ㅡ·ㅣ','모음 듣고 구별','모음 종합'],
['ㄱ~ㄷ + 모음','ㄹ~ㅂ + 모음','ㅅ~ㅈ + 모음','ㅊ~ㅎ + 모음','글자 조합 종합'],
['두 글자 낱말','세 글자 낱말','그림 보고 읽기','소리 듣고 고르기','낱말 쓰기'],
['ㄲ·ㄸ','ㅃ·ㅆ','ㅉ','기본 자음과 비교','쌍자음 글자 쓰기'],
['ㅐ·ㅔ·ㅒ·ㅖ','ㅘ·ㅙ·ㅚ','ㅝ·ㅞ·ㅟ','ㅢ와 ㅣ','복합 모음 낱말'],
['동물','과일과 음식','자연','생활 물건','그림 낱말 복습'],
['ㄱ·ㄴ','ㄹ·ㅁ','ㅂ·ㅇ','받침 듣기','기본 받침 쓰기'],
['ㅅ·ㅈ·ㅊ','ㅋ·ㅌ·ㅍ','ㄷ·ㅎ','받침 구별','받침 종합'],
['ㄺ·ㄵ','ㄻ·ㄼ','ㄶ·ㅀ','ㅄ','겹받침 종합'],
['끝소리 구별','같이와 가치','이/히 구별','받침 맞춤법','문장 속 구별'],
['두 글자 듣기','세 글자 듣기','첫소리 듣기','받침 듣기','듣고 손글씨'],
['누가','무엇을','어디서·언제','내용 이해','문장 확인'],
['낱말 사이','조사 붙여 쓰기','짧은 문장','긴 문장','띄어쓰기 종합'],
['받침 단어','문장 표기','비슷한 소리','맞춤법 선택','문장 복습'],
['짧은 문장 듣기','행동 듣기','장소 듣기','상황과 높임말','문장 듣기 종합'],
['크기·길이 반대말','속도·거리 반대말','온도·밝기','뜻 비슷한 낱말','어휘 종합'],
['누가 무엇을 했나요','일어난 일','이유 찾기','결과 찾기','이야기 종합'],
['낱말 순서','주어와 행동','자연스러운 표현','상황에 맞는 말','문장 종합'],
['맞춤법 복습','띄어쓰기 복습','어휘 복습','독해 복습','한글 종합']];
const M098=[
['0~2','3~4','5~6','7~9','숫자 종합'],['1~3개','4~5개','6~7개','8~10개','개수 종합'],['0~4 순서','5~7 순서','8~10 순서','앞뒤 숫자','10까지 복습'],['작다','크다','같다','비교 기호','크기 종합'],['11~13','14~16','17~20','빈칸 채우기','20까지 종합'],['5 가르기','6~7 가르기','8~9 가르기','10 만들기','모으기 종합'],['합이 5 이하','합이 10 이하','0 더하기','그림 덧셈','기초 덧셈 종합'],['5 이하 빼기','10 이하 빼기','0 빼기','문장 뺄셈','기초 뺄셈 종합'],['21~30','31~40','41~50','앞뒤 순서','50까지 종합'],['십의 자리','일의 자리','51~70','71~100','100까지 종합'],['덧셈 하중','뺄셈 하중','십 만들기','문장 연산','혼합 복습'],['덧셈 중','뺄셈 중','십 단위 더하기','십 단위 빼기','중급 연산 종합'],['두 자리 덧셈','두 자리 뺄셈','받아올림','받아내림','중상 연산 종합'],['세 자리 덧셈','세 자리 뺄셈','받아올림 연습','받아내림 연습','상급 연산 종합'],['2단','3단','4단 기초','묶음 세기','곱셈 하~하중'],['4~5단','6~7단','8~9단','문장 곱셈','곱셈 중~중상'],['2명씩 나누기','3명씩 나누기','같은 묶음','곱셈과 나눗셈','나눗셈 하~하중'],['4~5로 나누기','6~7로 나누기','8~9로 나누기','문장 나눗셈','나눗셈 중~중상'],['덧셈 상','뺄셈 상','곱셈 상','나눗셈 상','사칙연산 상'],['덧셈 최상','뺄셈 최상','곱셈 최상','나눗셈 최상','사칙연산 종합']];
const subNames098={k:K098,m:M098};
function subState098(s,l){state.sub098??={k:{},m:{}};state.sub098[s]??={};let a=state.sub098[s][l];if(!Array.isArray(a)||a.length!==5)a=state.sub098[s][l]=Array(5).fill(l<state.levels[s]?2:0);return a}
function subIndex098(s,l){let a=subState098(s,l),i=a.findIndex(x=>x<2);return i<0?4:i}
function subAll098(s,l){return subState098(s,l).every(x=>x>=2)}
function wrapQ098(v,s,l,i){return {...v,subject:s,level:l,sourceLevel:l,sub098:i,id:s+':'+l+':'+i+':'+v.text+':'+v.answer}}
function trace098(s,l,i,t){return wrapQ098({text:t,answer:t,options:[],prompt:'번호와 화살표를 따라 한 획씩 써요.',type:'trace'},s,l,i)}
const syll098=(a,b)=>String.fromCharCode(44032+(INIT.indexOf(a)*21+MED.indexOf(b))*28);
function korean098(l,i,pen=false){
 let t,v,pool,a,b,n;const group=(arr,groups)=>groups[i]||arr;
 if(l===1){pool=group(CON,[CON.slice(0,3),CON.slice(3,6),CON.slice(6,9),CON.slice(9)]);t=pick(pool);let j=CON.indexOf(t);v=q(CN[j]+'을 찾아요.',t,CON,'자음 이름과 모양을 연결해요.',{speak:CN[j]})}
 else if(l===2){pool=group(VOW,[VOW.slice(0,4),VOW.slice(4,8),VOW.slice(8),VOW]);t=pick(pool);v=q(VN[VOW.indexOf(t)]+' 소리의 모음은?',t,VOW,'모음의 소리를 듣고 찾아요.',{speak:VN[VOW.indexOf(t)]})}
 else if(l===3){a=pick(group(CON,[CON.slice(0,3),CON.slice(3,6),CON.slice(6,9),CON.slice(9)]));b=pick(VOW);t=syll098(a,b);v=q(a+' + '+b+' = ?',t,CON.map(c=>syll098(c,b)),'자음과 모음을 합쳐요.')}
 else if(l===4||l===7||l===12){let list=l===4?WORDS.filter(w=>[...w[1]].every(c=>(c.charCodeAt(0)-44032)%28===0)):WORDS;if(l===4||l===12){if(i===0)list=list.filter(w=>w[1].length===2);if(i===1)list=list.filter(w=>w[1].length===3)}if(l===7){let groups=[[2,3,4,8,11,13,15,16,23,24,26,29,30,31,35],[1,5,10,14,15,21,27,32,33,34],[0,7,18,19,20],[6,12,17,22,25,28]];if(i<4)list=groups[i].map(j=>WORDS[j]).filter(Boolean)}if(!list.length)list=WORDS;let w=pick(list);t=w[1];v=q(l===12||i===3&&l===4?'소리를 듣고 낱말을 골라요.':w[0],t,WORDS.map(w=>w[1]),'알맞은 낱말을 골라요.',l===12||i===3&&l===4?{speak:t,fallback:w[0]}:{})}
 else if(l===5){pool=group(['ㄲ','ㄸ','ㅃ','ㅆ','ㅉ'],[['ㄲ','ㄸ'],['ㅃ','ㅆ'],['ㅉ']]);a=pick(pool);b=pick(VOW);t=syll098(a,b);v=q(t+'의 첫 자음은?',a,INIT,'쌍자음을 구별해요.')}
 else if(l===6){pool=group(CV,[CV.slice(0,4),CV.slice(4,7),CV.slice(7,10),['ㅢ','ㅟ']]);b=pick(pool);a=pick(['ㄱ','ㄴ','ㄷ','ㅁ','ㅅ','ㅇ','ㅈ','ㅎ']);t=syll098(a,b);v=q(a+' + '+b+' = ?',t,CV.map(c=>syll098(a,c)),'자음과 복합 모음을 합쳐요.')}
 else if(l>=8&&l<=10){let list=l===8?BATCHIM.slice(0,6):l===9?BATCHIM.slice(6):DOUBLE;let groups=l===8?[['ㄱ','ㄴ'],['ㄹ','ㅁ'],['ㅂ','ㅇ']]:l===9?[['ㅅ','ㅈ','ㅊ'],['ㅋ','ㅌ','ㅍ'],['ㄷ','ㅎ']]:[['ㄺ','ㄵ'],['ㄻ','ㄼ'],['ㄶ','ㅀ'],['ㅄ']];if(groups[i])list=list.filter(w=>groups[i].includes(w[1]));let w=pick(list);t=w[0];v=q(t+'의 첫 글자 받침은?',w[1],l===10?DOUBLE.map(w=>w[1]):CON,'받침을 찾아요.',i===3&&l===8?{speak:t}:{})}
 else if(l===11||l===15){let groups=[SPELL.slice(0,8),[SPELL[2],SPELL[3],SPELL[5],SPELL[12]],[SPELL[7],SPELL[8],SPELL[9],K09_SPELL[2],K09_SPELL[5]],[SPELL[10],SPELL[11],K09_SPELL[1],K09_SPELL[3],K09_SPELL[6],K09_SPELL[8]],[...SPELL,...K09_SPELL]];let w=pick(groups[i]);v=q(w[0],w[1],w[2],'문장에 어울리는 올바른 표기를 찾아요.');t=w[1]}
 else if(l===14){let list=i===0?SENTS.slice(0,2):i===1?[SENTS[0],SENTS[4],SENTS[6]]:i===2?SENTS.slice(0,3):i===3?SENTS.slice(3):SENTS;let w=pick(list);v=q('바르게 띄어 쓴 문장은?',w[0],[w[0].replaceAll(' ',''),w[0].replace(' ','').replace(/(.{1})/,'$1 '),w[0].replace(/(.{2})/g,'$1 ')],'낱말 사이는 띄고 조사는 앞말에 붙여요.');t=w[0].split(' ')[0]}
 else if(l===18){let list=i===0?[STORIES[0],STORIES[3],K09_TEXT[2],K09_TEXT[8]]:i===1?[K09_TEXT[1],K09_TEXT[4],K09_TEXT[10]]:i===2?[K09_TEXT[0],K09_TEXT[6],K09_TEXT[5]]:i===3?[K09_TEXT[3],K09_TEXT[7],K09_TEXT[9]]:[...STORIES,...K09_TEXT];let w=pick(list);v=q(w[0]+'\n'+w[1],w[2],w[3],'이야기를 읽고 답을 찾아요.');t=w[2].split(' ')[0]}
 else if(l===19){if(i>=3){let w=pick(i===3?K09_ORDER:K09_ORDER.concat([['친구에게 미안할 때?','미안해',['싫어','안녕','그래']]]));v=q(w[0],w[1],w[2],'상황에 맞는 표현을 골라요.');t=w[1]}else{let w=pick(SENTS),parts=w[0].split(' ');v=q(i===0?'낱말 순서를 맞춰요.':i===1?'누가 무엇을 하는지 자연스러운 문장은?':'뜻이 자연스러운 문장은?',w[0],[parts.slice().reverse().join(' '),parts[0]+' '+parts.slice(2).join(' ')+' '+parts[1],parts[0]+' '+parts[0]],'자연스러운 문장을 골라요.');t=parts[0]}}
 else if(l===17){let list=i===0?OPP.slice(1,4):i===1?OPP.slice(4,8):i===2?[OPP[0],OPP[6]]:OPP;if(i===3){let pairs=[['즐겁다','기쁘다'],['예쁘다','아름답다'],['빠르다','재빠르다']];let w=pick(pairs);v=q(w[0]+'와 뜻이 비슷한 말은?',w[1],pairs.map(p=>p[1]),'뜻이 비슷한 낱말을 골라요.');t=w[1]}else{let w=pick(list);t=w[1];v=q(w[0]+'의 반대말은?',t,OPP.map(w=>w[1]),'뜻이 반대인 말을 찾아요.')}}
 else if(l===20){let source=[15,14,17,18,pick([11,13,15,17,18,19])][i];return wrapQ098(korean098(source,rand(5),pen), 'k',l,i)}
 else{v=makeK(l);t=String(v.answer).split(/\s+/).map(x=>x.replace(/[^가-힣]/g,'')).find(writeable)||'학교';if((l===13||l===16)&&i<4){let set=i===2?[SENTS[0],SENTS[3],SENTS[4]]:i===1?[SENTS[1],SENTS[2],SENTS[6]]:i===3?SENTS.slice(3):SENTS;if(i===3&&l===16){let w=pick(K09_ORDER);v=q(w[0],w[1],w[2],'상황에 맞는 말을 골라요.');t=w[1];return pen?trace098('k',l,i,writeable(t)?t:'인사'):wrapQ098(v,'k',l,i)}let w=pick(set);v=l===16?q('문장을 듣고 골라요.',w[0],SENTS.map(x=>x[0]),'문장을 듣고 골라요.',{speak:w[0],fallback:w[0]}):q(w[0]+'\n'+w[1],w[2],w[3],'문장을 읽고 답해요.');t=w[2].split(' ')[0]}}
 return pen?trace098('k',l,i,writeable(t)?t:'학교'):wrapQ098(v,'k',l,i);
}
function math098(l,i,pen=false){let v,a,b,n,op,ans,lim=(x,y)=>x+rand(y-x+1),calc=(a,b,op)=>m09Calc(a,b,op,({'+':'add','−':'sub','×':'mult','÷':'division'})[op],'알맞은 답을 골라요.');if(l===1){let p=[[0,2],[3,4],[5,6],[7,9],[0,9]][i];n=lim(...p);v=q(['영','일','이','삼','사','오','육','칠','팔','구'][n]+'에 알맞은 숫자?',n,range(0,9),'숫자를 읽어요.')}
 else if(l===2){let p=[[1,3],[4,5],[6,7],[8,10],[1,10]][i];n=lim(...p);v=numeric(Array(n).fill(pick(['🍎','⭐','🌷'])).join(' '),n,'몇 개일까요?')}
 else if(l===3||l===5||l===9){let p=l===3?[[0,4],[5,7],[8,10],[0,10],[0,10]]:l===5?[[11,13],[14,16],[17,20],[11,20],[11,20]]:[[21,30],[31,40],[41,50],[21,50],[21,50]];let [lo,hi]=p[i];n=lim(lo+1,hi-1);v=numeric((n-1)+' , □ , '+(n+1),n,'빠진 수를 찾아요.')}
 else if(l===4){a=rand(10);b=rand(10);if(i===0){a=rand(7);b=a+1+rand(9-a)}if(i===1){b=rand(7);a=b+1+rand(9-b)}if(i===2)b=a;v=q(a+' □ '+b,a>b?'>':a<b?'<':'=',['>','<','='],'수를 비교해요.')}
 else if(l===6){a=i===0?5:i===1?lim(6,7):i===2?lim(8,9):i===3?10:lim(5,10);b=rand(a+1);v=numeric(a+' = '+b+' + □',a-b,'가르기와 모으기')}
 else if(l===7||l===8){a=lim(1,i===0?5:10);b=i===2?0:rand(a+1);if(l===7){b=i===2?0:rand((i===0?5:10)-a+1);v=i===3?numeric('별 '+a+'개와 '+b+'개를 모으면?',a+b,'모두 몇 개?'):calc(a,b,'+')}else v=i===3?numeric('별 '+a+'개 중 '+b+'개를 주면?',a-b,'몇 개 남나요?'):calc(a,b,'−')}
 else if(l===10){a=lim(i===2?51:i===3?71:10,i===2?70:i===3?99:99);v=i===0?q(a+'의 십의 자리?',Math.floor(a/10),range(0,9),'십의 자리를 찾아요.'):i===1?q(a+'의 일의 자리?',a%10,range(0,9),'일의 자리를 찾아요.'):numeric((a-1)+' , □ , '+(a+1),a,'빠진 수를 찾아요.')}
 else if(l>=15&&l<=18){let mul=l<=16;let factor=l===15?[2,3,4,2,3][i]:l===16?[lim(4,5),lim(6,7),lim(8,9),lim(4,9),lim(4,9)][i]:l===17?[2,3,lim(2,4),lim(2,4),lim(2,4)][i]:[lim(4,5),lim(6,7),lim(8,9),lim(4,9),lim(4,9)][i];b=lim(1,l===15||l===17?6:9);a=factor;ans=mul?a*b:b;v=i===3?numeric(mul?a+'개씩 '+b+'묶음이면?':(a*b)+'개를 '+a+'명에게 나누면?',ans,'문장을 읽고 계산해요.',{operation:mul?'×':'÷'}):calc(mul?a:a*b,mul?b:a,mul?'×':'÷');v.operation=mul?'×':'÷';v.difficulty=l===15||l===17?2:4}
 else{let [ops,d]=math093Unit[l]||math093Unit[20];op=ops[Math.min(i,ops.length-1)]||pick(ops);if(i===4||l===11&&i===3)op=pick(ops);if(l===11&&i===2){a=lim(11,19);b=10-a%10;v=calc(a,b,'+');v.operation='+';v.difficulty=d}else if(l===12&&(i===2||i===3)){a=lim(2,4)*10;b=10;v=calc(a,b,i===2?'+':'−');v.operation=i===2?'+':'−';v.difficulty=d}else if((l===13||l===14)&&(i===2||i===3)){let digits=l===13?2:3;a=digits===2?20+rand(60):100+rand(400);if(i===2){a=a-a%10+6+rand(3);b=10-a%10+rand(4);if(l===14)b+=20;v=calc(a,b,'+');v.operation='+'}else{a=a-a%10+rand(3);b=a%10+1+rand(5)+(l===14?20:0);v=calc(a,b,'−');v.operation='−'}v.difficulty=d}else v=math093(op,d,i===3&&l===11||i===4&&rand(3)===0)}
 if(pen){let t=String(v.answer);return trace098('m',l,i,writeable(t)?t:String(rand(10)))}return wrapQ098(v,'m',l,i)}
/* 1.0.3: curriculum-aware problem variety. Existing lesson / reward / save IDs kept. */
const wordsExtra103=[
 ['🎹','피아노'],['📻','라디오'],['📷','카메라'],['🌈','무지개'],['🍅','토마토'],['🍠','고구마'],['🎲','주사위'],['🍝','파스타'],['🎸','기타'],['🧀','치즈'],['🥒','오이'],['🍑','복숭아'],['🥝','키위'],['🧢','모자'],['🐋','고래'],['🕷️','거미'],['🦢','고니'],['🦓','얼룩말'],['🐬','돌고래'],['🦒','기린'],['🐢','거북이'],['🦜','앵무새'],['🦉','부엉이'],['🦩','홍학'],['🥔','감자'],['🍐','배'],['🧅','양파'],['🍒','체리'],['🍍','파인애플'],['🌻','해바라기'],['🍄','버섯'],['🌧️','비'],['❄️','눈'],['☁️','구름'],['🍃','잎'],['🧦','양말'],['🪥','칫솔'],['🪑','의자'],['🧸','인형'],['🧤','장갑'],['🖍️','크레파스'],['🕯️','초'],['🔑','열쇠'],['🧹','빗자루'],['🍯','꿀'],['🍬','사탕'],['🧁','컵케이크'],['🍙','주먹밥'],['🥚','달걀'],['🥦','브로콜리']
];
const wordPool103=[...WORDS,...wordsExtra103].filter((w,i,a)=>a.findIndex(x=>x[0]===w[0]||x[1]===w[1])===i);
const finalJamo103=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const cparts103=c=>{let x=c.charCodeAt(0)-44032;return x>=0&&x<11172?[INIT[Math.floor(x/588)],MED[Math.floor(x/28)%21],finalJamo103[x%28]]:['','','']};
const batchWords103={
 ㄱ:['책','국','떡','목','약','벽','복숭아','박수','독서','식사','색종이'],
 ㄴ:['산','문','손','눈','돈','신발','은행','연필','잔','편지'],
 ㄹ:['달','물','길','별','솔','불','돌','말','발','팔'],
 ㅁ:['곰','밤','꿈','봄','점','솜','잠','감','김','몸'],
 ㅂ:['집','밥','입','컵','답','갑옷','접다','잡다','업다','랍스터'],
 ㅇ:['강','방','공','종','빵','왕','창','풍선','양','송이'],
 ㅅ:['옷','빗','못','낫','웃음','벗다','솟다','빗자루'],
 ㅈ:['낮','빚','찾다','잊다','젖다','꽂다','맞다','낮잠'],
 ㅊ:['꽃','빛','숯','낯','쫓다','꽃잎','빛나다','꽃병'],
 ㅋ:['부엌','동녘','서녘','새벽녘','저녁녘'],
 ㅌ:['밭','끝','솥','겉','팥','밭길','끝말','솥밥'],
 ㅍ:['숲','앞','잎','덮다','깊다','높다','갚다','잎사귀'],
 ㄷ:['닫다','듣다','걷다','얻다','묻다','믿다','굳다','받다'],
 ㅎ:['좋다','놓다','넣다','닿다','낳다','쌓다','찧다'],
 ㄺ:['읽다','닭','흙','맑다','밝다','굵다','붉다','늙다','긁다'],
 ㄵ:['앉다','얹다','앉아요','앉아서','얹어요'],
 ㄻ:['삶','젊다','닮다','삶다','옮기다','굶다'],
 ㄼ:['넓다','밟다','얇다','넓어요','얇아요'],
 ㄶ:['많다','않다','괜찮다','많아요','않아요'],
 ㅀ:['싫다','잃다','끓다','앓다','싫어요'],
 ㅄ:['값','없다','값표','없어요','값이','없이','값어치']
};
const batchGroups103={8:[['ㄱ','ㄴ'],['ㄹ','ㅁ'],['ㅂ','ㅇ'],['ㄱ','ㄴ','ㄹ','ㅁ','ㅂ','ㅇ'],['ㄱ','ㄴ','ㄹ','ㅁ','ㅂ','ㅇ']],9:[['ㅅ','ㅈ','ㅊ'],['ㅋ','ㅌ','ㅍ'],['ㄷ','ㅎ'],['ㅅ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㄷ','ㅎ'],['ㅅ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㄷ','ㅎ']],10:[['ㄺ','ㄵ'],['ㄻ','ㄼ'],['ㄶ','ㅀ'],['ㅄ'],['ㄺ','ㄵ','ㄻ','ㄼ','ㄶ','ㅀ','ㅄ']]};
const batchEntries103=Object.entries(batchWords103).flatMap(([b,words])=>words.map(w=>({w,b,c:[...w].find(c=>cparts103(c)[2]===b)})).filter(x=>x.c));
const wordTags103=[
 ['강아지','고양이','나비','사자','토끼','오리','곰','개미','코끼리','사슴','벌','여우','원숭이','고래','거미','고니','얼룩말','돌고래','기린','거북이','앵무새','부엉이','홍학'],
 ['사과','포도','우유','딸기','수박','바나나','밥','빵','옥수수','당근','레몬','토마토','고구마','치즈','오이','복숭아','키위','감자','배','양파','체리','꿀','사탕','주먹밥','달걀','파스타'],
 ['나무','바다','꽃','달','해','무지개','해바라기','버섯','비','눈','구름','잎'],
 ['기차','우산','집','책','자동차','풍선','피아노','라디오','카메라','주사위','기타','모자','양말','칫솔','의자','인형','장갑','크레파스','초','열쇠','빗자루']
];
const name103=['다민이','민수','지민이','유나','서준이','하린이','별이','도윤이','수아','지우'];
const subject103=n=>n+(cparts103([...n].at(-1))[2]?'은':'는');
const subjectWho103=n=>n+(cparts103([...n].at(-1))[2]?'이':'가');
const times103=['아침에','점심에','오후에','저녁에'];
const acts103=[
 {obj:'책',part:'책을',act:'책을 읽었어요',places:['집','도서관','교실']},
 {obj:'그림',part:'그림을',act:'그림을 그렸어요',places:['집','교실','공원']},
 {obj:'사과',part:'사과를',act:'사과를 먹었어요',places:['집','공원','교실']},
 {obj:'물',part:'물을',act:'물을 마셨어요',places:['집','공원','교실']},
 {obj:'꽃',part:'꽃을',act:'꽃을 보았어요',places:['정원','공원','꽃밭']},
 {obj:'공',part:'공을',act:'공을 찼어요',places:['운동장','공원','마당']},
 {obj:'편지',part:'편지를',act:'편지를 썼어요',places:['집','교실','도서관']},
 {obj:'노래',part:'노래를',act:'노래를 불렀어요',places:['집','교실','공원']},
 {obj:'종이',part:'종이를',act:'종이를 접었어요',places:['집','교실','도서관']},
 {obj:'모자',part:'모자를',act:'모자를 썼어요',places:['집','공원','운동장']},
 {obj:'토끼',part:'토끼를',act:'토끼를 보았어요',places:['동물원','공원','정원']},
 {obj:'가방',part:'가방을',act:'가방을 정리했어요',places:['집','교실']},
 {obj:'별',part:'별을',act:'별을 세었어요',places:['집','마당','공원']}
];
function sentence103(){
 let name=pick(name103),a=pick(acts103),time=pick(times103),loc=pick(a.places);
 return {name,a,time,loc,text:subject103(name)+' '+time+' '+loc+'에서 '+a.act+'.'}
}
const honor103=[...K09_ORDER,
 ['선생님을 아침에 만났어요. 뭐라고 인사할까요?','안녕하세요',['잘 자','미안해','싫어요']],
 ['친구가 도와줬어요. 고마운 마음을 어떻게 전할까요?','고마워',['싫어','미안해','저리 가']],
 ['친구의 발을 실수로 밟았어요.','미안해',['잘 자','고마워','안녕']],
 ['친구와 헤어질 때 하는 인사는?','안녕, 잘 가!',['고맙습니다','어서 드세요','미안해']],
 ['할머니가 음식을 주셨어요.','잘 먹겠습니다',['잘 먹어','먹자','싫어요']],
 ['밤에 잠자리에 드는 가족에게 하는 인사는?','안녕히 주무세요',['잘 먹겠습니다','반갑습니다','어서 오세요']],
 ['아픈 친구에게 알맞은 말은?','빨리 나아!',['잘 먹어','안녕히 가세요','반갑습니다']],
 ['친구가 시험을 잘 봤어요.','축하해!',['실례합니다','미안해','안녕히 주무세요']],
 ['친구를 처음 만났어요.','반가워!',['잘 자','미안해','잘 먹어']]
];
const similarSpell103=[
 ['책을 □ 읽어요.','같이',['가치','갇이','갓이']],['동생과 □ 걸어요.','같이',['가치','갇이','갓이']],['우리 모두 □ 춤춰요.','같이',['가치','갇이','갓이']],['소중한 물건의 □를 알아요.','가치',['같이','갇이','가찌']],['약속을 지키는 일은 □가 있어요.','가치',['같이','갇이','가찌']],['친구의 친절에는 큰 □가 있어요.','가치',['같이','갇이','가찌']],
 ['아빠와 □ 책을 읽어요.','같이',['가치','갇이','가찌']],['엄마와 □ 산책해요.','같이',['가치','갇이','가찌']],['친구들과 □ 노래해요.','같이',['가치','갇이','가찌']],['사람마다 소중하게 여기는 □가 달라요.','가치',['같이','갇이','가찌']],['정직함은 중요한 □예요.','가치',['같이','갇이','가찌']],['시간의 □를 알아요.','가치',['같이','갇이','가찌']],

 ['방을 □ 청소해요.','깨끗이',['깨끗히','깨끄시','깨끗이이']],['버스에서 □ 말해요.','조용히',['조용이','조용희','조용해이']],['길을 □ 걸어요.','천천히',['천천이','천천희','천천해이']],['숙제를 □ 확인해요.','꼼꼼히',['꼼꼼이','꼼꼼희','꼼꼬미이']],['물을 □ 마셔요.','조금씩',['조금식','조금씩이','조금싯']],['책을 □ 읽어요.','열심히',['열심이','열심희','열씸이']],['친구와 □ 앉아요.','가까이',['가까히','갓가이','가까희']],['숨을 □ 쉬어요.','깊이',['깊히','기피이','깁이']],['하늘로 □ 뛰어요.','높이',['높히','노피이','놉이']],['마음을 □ 말해요.','솔직히',['솔직이','솔직희','솔지키이']]
];
const moreSpell103=[
 ['□에 물을 줘요.','꽃',['꼿','꼬','꼳']],['아픈 □을 치료해요.','손',['솜','송','솟']],['밤에 □이 떠요.','달',['닷','다','담']],['숲에서 □을 봤어요.','곰',['곰이','공','곱']],['나무 아래에 □이 있어요.','잎',['잎이','입','잇']],['책을 가방 안에 □.','넣어요',['너어요','넛어요','널어요']],['친구에게 □을 주어요.','선물',['선묻','선문','선물으']],['문을 □.','닫아요',['다다요','닫아오','닷아요']],['하늘을 □.','봐요',['보아요오','봣요','봐오']],['아침에 손을 □.','씻어요',['시서요','씻어오','씻요']],['고양이가 창가에 □.','앉아요',['안자요','앉아오','않아요']],['오늘 편지를 □.','써요',['서요','쎄요','써오']],['모두 □ 지내요.','행복하게',['행복하개','행보카개','행복하께']],['나무가 아주 □.','높아요',['노파요','높아오','놉아요']],['바닥을 □.','닦아요',['다까요','닦아오','닭아요']],['바람이 아주 □.','불어요',['부러요','불어오','불요']]
];
const oppGroup103=[
 [['크다','작다'],['길다','짧다'],['높다','낮다'],['넓다','좁다'],['두껍다','얇다'],['무겁다','가볍다'],['굵다','가늘다']],
 [['빠르다','느리다'],['가깝다','멀다'],['많다','적다'],['앞','뒤'],['위','아래'],['오른쪽','왼쪽'],['들어가다','나오다']],
 [['뜨겁다','차갑다'],['밝다','어둡다'],['따뜻하다','차갑다'],['맑다','흐리다'],['덥다','춥다'],['젖다','마르다']],
 [['즐겁다','기쁘다'],['예쁘다','아름답다'],['빠르다','재빠르다'],['고맙다','감사하다'],['용감하다','씩씩하다'],['조용하다','고요하다'],['슬프다','서럽다'],['튼튼하다','건강하다']]
];
function traceText103(t,backup){
 t=String(t||'').replace(/[^가-힣ㄱ-ㅣ0-9<>=]/g,'');
 if(writeable(t))return t;
 let target=[...t].filter(c=>writeable(c));if(target.length)return target.slice(0,Math.min(2,target.length)).join('');
 let words=String(backup||'').split(/\s+/).map(x=>x.replace(/[^가-힣ㄱ-ㅣ0-9<>=]/g,'')).filter(writeable);
 if(words.length)return pick(words);
 return [...t].filter(c=>writeable(c)).slice(0,1).join('')||'가';
}
function korean103(l,i,pen=false,phase=0){
 let v,t,w,a,b,pool,mode=phase===1?pick([0,3]):phase===2?pick([1,2]):rand(4);
 const out=(x,y)=>pen?trace098('k',l,i,traceText103(y,x?.text)):wrapQ098(x,'k',l,i);
 if(l===1||l===2){
  let sy=l===1?CON:VOW, nm=l===1?CN:VN,groups=l===1?[sy.slice(0,3),sy.slice(3,6),sy.slice(6,9),sy.slice(9),sy]:[sy.slice(0,4),sy.slice(4,8),sy.slice(8),sy,sy];
  let targetGroup=groups[i];t=pick(targetGroup);let n=nm[sy.indexOf(t)],kind=l===1?'자음':'모음';
  if(l===1&&phase===1&&!pen)mode=pick([0,3,4]);
  if(l===1&&phase===2&&!pen)mode=pick([1,2,5]);
  if(l===2&&phase===2&&!pen)mode=pick([1,2,5]);
  if(mode===4&&l===1&&targetGroup.length>=3){let ix=targetGroup.indexOf(t),first=Math.max(0,Math.min(targetGroup.length-3,ix-1)),part=targetGroup.slice(first,first+3);v=q(part.map(c=>c===t?'□':c).join('  '),t,sy,'자음 순서에서 빠진 글자를 찾아요.');return out(v,t)}
  if(mode===5&&l===1){let words=wordPool103.filter(x=>x[1]&&cparts103(x[1][0])[0]===t);if(words.length){let word=pick(words);return out(q(word[0]+' '+word[1]+'의 첫 자음은?',t,sy,'낱말의 첫소리를 생각해요.',{speak:word[1],fallback:word[1]}),t)}mode=2}
  if(mode===5&&l===2){let syll=syll098('ㅇ',t);return out(q(syll+'와 같은 소리가 나는 모음은?',t,sy,'모음 소리를 들어요.',{speak:syll,fallback:syll}),t)}
  if(l===2&&!phase&&rand(3)===0&&!pen){let c=syll098(pick(CON),t);return out(q('‘'+c+'’ 속 모음을 골라요.',t,VOW,'글자에서 모음을 찾아요.'),t)}
  if(mode===0)v=q('‘'+n+'’'+(l===1?' 자음':' 소리의 모음')+'을 찾아요.',t,sy,kind+' 이름을 읽어요.',{speak:n});
  else if(mode===1)v=q(t+'의 이름(소리)은?',n,nm,kind+' 이름을 골라요.');
  else if(mode===2)v=q('소리를 듣고 '+kind+'을 골라요.',t,sy,'소리 듣기 버튼을 눌러요.',{speak:n,fallback:t});
  else v=q('보기의 '+t+'와 같은 글자는?',t,sy,'글자 모양을 구별해요.');
  return out(v,t)
 }
 if(l===3||l===5||l===6){
  if(l===3){a=pick([CON.slice(0,3),CON.slice(3,6),CON.slice(6,9),CON.slice(9),CON][i]);b=pick(VOW)}
  else if(l===5){a=pick([['ㄲ','ㄸ'],['ㅃ','ㅆ'],['ㅉ'],EXTRA_CON,EXTRA_CON][i]);b=pick(VOW)}
  else{b=pick([CV.slice(0,4),CV.slice(4,7),CV.slice(7,10),['ㅢ','ㅟ','ㅣ'],CV][i]);a=pick(CON)}
  t=syll098(a,b);
  if(mode===0)v=q(a+' + '+b+' = ?',t,INIT.map(c=>syll098(c,b)).concat((l===6?CV:VOW).map(c=>syll098(a,c))),'자음과 모음을 합쳐요.');
  else if(mode===1&&l!==6)v=q(t+'의 첫 자음은?',a,INIT,'글자의 첫 자음을 찾아요.');
  else if(mode===1)v=q(t+'에 들어 있는 모음은?',b,[...VOW,...CV],'모음의 모양을 살펴요.');
  else if(mode===2)v=q(a+'과 '+b+'를 합한 소리를 듣고 골라요.',t,INIT.map(c=>syll098(c,b)),'글자의 소리를 구별해요.',{speak:t,fallback:t});
  else v=q('‘'+t+'’와 같은 글자를 골라요.',t,(l===6?CV:VOW).map(c=>syll098(a,c)),'글자 모양을 찾아요.');
  return out(v,t)
 }
 if([4,7,12].includes(l)){
  pool=wordPool103.filter(x=>writeable(x[1]));
  if(l===4){pool=pool.filter(x=>[...x[1]].every(c=>!cparts103(c)[2]));if(i===0||i===1)pool=pool.filter(x=>x[1].length===i+2)}
  if(l===7&&i<4)pool=pool.filter(x=>wordTags103[i].includes(x[1]));
  if(l===12&&(i===0||i===1))pool=pool.filter(x=>x[1].length===i+2);
  if(l===12&&i===3)pool=pool.filter(x=>[...x[1]].some(c=>cparts103(c)[2]));
  w=pick(pool.length?pool:wordPool103.filter(x=>writeable(x[1])));t=w[1];
  if(l===12&&i===2){a=cparts103(t[0])[0];v=q('낱말을 듣고 첫 자음을 골라요.',a,INIT,'첫소리를 생각해요.',{speak:t,fallback:w[0]})}
  else if(l===12&&i===3){let c=[...t].find(c=>cparts103(c)[2]);v=q('‘'+t+'’의 ‘'+c+'’에 있는 받침은?',cparts103(c)[2],finalJamo103.slice(1),'낱말의 받침을 살펴요.',{speak:t})}
  else if(l===12||l===4&&i===3||mode===2)v=q('소리를 듣고 낱말을 골라요.',t,pool.map(x=>x[1]),'알맞은 낱말을 골라요.',{speak:t,fallback:w[0]});
  else if(mode===1)v=q('‘'+t+'’에 알맞은 그림은?',w[0],pool.map(x=>x[0]),'글자를 읽고 그림을 골라요.');
  else v=q(w[0],t,pool.map(x=>x[1]),'그림에 알맞은 낱말을 골라요.');
  return out(v,t)
 }
 if(l>=8&&l<=10){
  const groups=batchGroups103[l][i],all=batchGroups103[l][4];
  let entries=batchEntries103.filter(x=>groups.includes(x.b)),e=pick(entries);t=e.w;
  let others=batchEntries103.filter(x=>all.includes(x.b)&&x.b!==e.b&&![...x.w].some(c=>cparts103(c)[2]===e.b));
  if((phase===2&&!pen)||(!phase&&(mode===1||mode===3)))v=q('받침 ‘'+e.b+'’이 들어 있는 낱말은?',t,others.map(x=>x.w),'받침을 잘 살펴요.');
  else v=q('‘'+t+'’의 ‘'+e.c+'’ 받침은?',e.b,l===10?batchGroups103[10][4]:CON,'글자의 받침을 골라요.',i===3?{speak:t}:{});
  return out(v,writeable(t)?t:e.c)
 }
 if(l===11||l===15){
  let all=[...SPELL,...K09_SPELL,...moreSpell103],g=l===11&&i===1?similarSpell103.slice(0,12):l===11&&i===2?similarSpell103.slice(12):[...all,...similarSpell103];
  w=pick(g);return out(q(w[0],w[1],w[2],'문장에 알맞은 표기를 골라요.'),w[1])
 }
 if([13,14,16,19].includes(l)){
  let x=sentence103(),kind=i===4?rand(4):i,acts=acts103.map(a=>a.act+'.'),locs=[...new Set(acts103.flatMap(a=>a.places))],names=name103;
  if((l===16||l===19)&&kind===3){w=pick(honor103);return out(q(w[0],w[1],w[2],'상황에 알맞은 말을 골라요.'),traceText103(w[1],w[0]))}
  if(l===14){let parts=x.text.split(' '),wrong=[x.text.replaceAll(' ',''),x.text.replace(' ',''),x.text.replace('에서',' 에서'),parts.slice(0,-1).join(' ')+parts.at(-1)];return out(q('바르게 띄어 쓴 문장은?',x.text,wrong,'낱말 사이를 띄고 조사는 앞말에 붙여요.'),x.a.obj)}
  if(l===19){let parts=[subject103(x.name),x.a.part,x.a.act.split(' ').slice(1).join(' ')+'.'],correct=parts.join(' '),wrong=[parts[0]+' '+parts[0]+' '+parts[2],parts[1]+' '+parts[1]+' '+parts[2],parts[0]+' '+parts[2]+' '+parts[2]];return out(q('‘누가 + 무엇을 + 행동’ 순서로 알맞은 문장은?',correct,wrong,'자연스러운 문장을 만들어 봐요.'),x.a.obj)}
  let speak=l===16?{speak:x.text,fallback:x.text}:{},head=l===16?'문장을 듣고 답을 골라요.\n':x.text+'\n';
  if(kind===0&&l===16){v=q('들리는 문장을 골라요.',x.text,Array.from({length:7},()=>sentence103().text),'문장을 잘 들어요.',speak);return out(v,x.a.obj)}
  if(kind===0)v=q(head+'누가 행동했나요?',x.name,names,'주인공을 찾아요.',speak);
  else if(kind===1)v=q(head+'무엇을 '+x.a.act.split(' ').slice(1).join(' ').replace('어요','나요')+'?',x.a.obj,acts103.map(a=>a.obj),'행동의 대상을 찾아요.',speak);
  else if(kind===2){let time=mode===0;v=q(head+(time?'언제 했나요?':'어디에서 했나요?'),time?x.time:x.loc,time?times103:locs,'장소나 시간을 찾아요.',speak)}
  else v=q(head+'무엇을 했나요?',x.a.act+'.',acts,'문장의 내용을 생각해요.',speak);
  return out(v,x.a.obj)
 }
 if(l===17){
  let k=i===4?rand(4):i,p=pick(oppGroup103[k]),rev=rand(2),x=p[rev],y=p[1-rev],other=oppGroup103.flatMap((group,j)=>j===k?[]:group.flat()).filter(z=>z!==x&&z!==y);return out(q('‘'+x+'’와 뜻이 '+(k===3?'비슷한':'반대인')+' 말은?',y,other,'낱말의 뜻을 생각해요.'),writeable(y)?y:x)
 }
 if(l===18){
  let name=pick(name103),friend=pick(name103.filter(n=>n!==name)),stories=[
   ['비가 와서','우산을 펼쳤어요','비를 맞지 않았어요','우산',['가방','신발','책']],
   ['목이 말라서','물을 마셨어요','목이 시원해졌어요','물',['사과','꽃','모자']],
   ['배가 고파서','바나나를 먹었어요','배가 든든해졌어요','바나나',['책','모자','신발']],
   ['방이 어두워서','불을 켰어요','방이 밝아졌어요','불',['물','공','가방']],
   ['꽃이 시들어서','물을 주었어요','꽃이 다시 싱싱해졌어요','꽃',['모자','책','신발']],
   ['바람이 차가워서','장갑을 꼈어요','손이 따뜻해졌어요','장갑',['우산','책','공']],
   ['책이 흩어져서','책을 정리했어요','책상이 깨끗해졌어요','책',['공','물','옷']],
   ['길에 쓰레기가 있어서','쓰레기를 주웠어요','길이 깨끗해졌어요','길',['별','물','밥']],
   ['친구가 슬퍼해서','친구를 위로했어요','친구가 웃었어요','친구',['책','공','모자']]
  ],z=pick(stories),kind=i===4?rand(4):i,story=subject103(name)+' '+z[0]+' '+z[1]+'. '+z[2]+'. '+subject103(friend)+' 옆에서 지켜봤어요.';
  if(kind===0)v=q(story+'\n누가 행동했나요?',name,name103,'이야기의 주인공을 찾아요.');
  else if(kind===1)v=q(story+'\n무슨 일을 했나요?',z[1],stories.map(x=>x[1]),'일어난 일을 생각해요.');
  else if(kind===2)v=q(story+'\n왜 그렇게 했나요?',z[0],stories.map(x=>x[0]),'행동의 까닭을 찾아요.');
  else v=q(story+'\n어떤 일이 생겼나요?',z[2],stories.map(x=>x[2]),'일어난 결과를 생각해요.');
  return out(v,z[3])
 }
 if(l===20)return wrapQ098(korean103([15,14,17,18,pick([11,13,15,17,18,19])][i],rand(5),pen,phase),'k',l,i);
 return korean098(l,i,pen)
}
const numNames103=['영','일','이','삼','사','오','육','칠','팔','구'],native103=['없음','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'];
const icons103=['🍎','⭐','🌷','🐟','🍓','🍀','🐝','⚽','🦋','🌙','💎','🧁'];
function compare103(l,i,pen=false,want){
 const rel=['<','>','='].includes(want)?want:pick(['<','>','=']);let a,b;
 if(rel==='=')a=b=rand(11);
 else{let lo=rand(10),hi=lo+1+rand(10-lo);[a,b]=rel==='<'?[lo,hi]:[hi,lo]}
 if(pen)return trace098('m',l,i,rel);
 return wrapQ098({...q(a+' □ '+b,rel,['<','>','='],'두 수를 비교해요. 알맞은 기호는?'),family:'compare'},'m',l,i);
}
function math103(l,i,pen=false,want,phase=0){
 let v,a,b,n,lo,hi,mode=phase===1?pick([0,4]):phase===2?pick([1,2,3]):rand(5),lim=(x,y)=>x+rand(y-x+1),calc=(a,b,op)=>m09Calc(a,b,op,({'+':'add','−':'sub','×':'mult','÷':'division'})[op],'알맞은 답을 골라요.');
 const out=(qv,target=qv.answer)=>pen?trace098('m',l,i,writeable(String(target))?String(target):String(rand(10))):wrapQ098(qv,'m',l,i);
 if(l===1){
  if(phase===1)mode=pick([0,3,4]);else if(phase===2)mode=pick([1,2,5,6,7]);
  [lo,hi]=[[0,2],[3,4],[5,6],[7,9],[0,9]][i];n=lim(lo,hi);
  if(mode===0)v=q(numNames103[n]+'에 알맞은 숫자?',n,range(0,9),'숫자의 이름을 읽어요.');
  else if(mode===1)v=q(n+'의 이름은?',numNames103[n],numNames103,'숫자를 소리 내어 읽어요.');
  else if(mode===2)v=q('소리를 듣고 숫자를 골라요.',n,range(0,9),'숫자의 소리를 들어요.',{speak:numNames103[n],fallback:String(n)});
  else if(mode===3)v=q(native103[n]+'에 알맞은 숫자?',n,range(0,9),'수를 읽어요.');
  else if(mode===5){let icon=pick(['●','◆','★','■','♥']),count=x=>x?icon.repeat(x):'빈 바구니';v=q(n+'개인 묶음을 골라요.',count(n),range(0,9).map(count),'숫자와 개수를 연결해요.')}
  else if(mode===6)v=q(n+'개를 나타내는 말은?',native103[n],native103,'수를 읽어요.');
  else if(mode===7)v=q('소리를 듣고 개수에 알맞은 숫자를 골라요.',n,range(0,9),'수의 소리를 들어요.',{speak:native103[n],fallback:String(n)});
  else v=numeric(n?Array(n).fill(pick(icons103)).join(' '):'빈 바구니 🧺',n,'몇 개일까요?');
  return out(v,n)
 }
 if(l===2){[lo,hi]=[[1,3],[4,5],[6,7],[8,10],[1,10]][i];n=lim(lo,hi);
  if(phase===2&&!pen){let icon=pick(['●','◆','★','■','♥']),count=x=>icon.repeat(x),alts=range(1,10).filter(x=>x!==n);return out(q(n+'개인 묶음을 골라요.',count(n),alts.map(count),'숫자와 물건의 개수를 연결해요.'),n)}
  return out(numeric(Array(n).fill(pick(icons103)).join(' '),n,'몇 개일까요?'),n)}
 if([3,5,9,10].includes(l)&&!(l===10&&i<2)){
  [lo,hi]=(l===3?[[0,4],[5,7],[8,10],[0,10],[0,10]]:l===5?[[11,13],[14,16],[17,20],[11,20],[11,20]]:l===9?[[21,30],[31,40],[41,50],[21,50],[21,50]]:[[51,70],[71,100],[51,70],[71,100],[10,100]])[i];
  n=lim(lo,hi);let patterns=[];
  if(n<hi)patterns.push((n+1)+'의 바로 앞 수는?',(n+1)+'보다 1 작은 수는?');
  if(n>lo)patterns.push((n-1)+'의 바로 뒤 수는?',(n-1)+'보다 1 큰 수는?');
  if(n+2<=hi)patterns.push('□ , '+(n+1)+' , '+(n+2),(n+2)+' , '+(n+1)+' , □');
  if(n-2>=lo)patterns.push((n-2)+' , '+(n-1)+' , □','□ , '+(n-1)+' , '+(n-2));
  if(n>lo&&n<hi)patterns.push((n-1)+' , □ , '+(n+1),(n+1)+' , □ , '+(n-1));
  let ascending=patterns.filter(p=>p.includes('바로')||p.includes(' , ')&&(()=>{let ns=p.match(/\d+/g).map(Number);return ns[0]<ns[1]})()),other=patterns.filter(p=>!ascending.includes(p));
  v=numeric(pick(phase===1&&ascending.length?ascending:phase===2&&other.length?other:patterns),n,'수의 순서를 생각해요.');
  return out(v,n)
 }
 if(l===4)return compare103(l,i,pen,want)
 if(l===6){
  a=i===0?5:i===1?lim(6,7):i===2?lim(8,9):i===3?10:lim(5,10);b=lim(0,a);
  if(mode===0)v=numeric(a+' = '+b+' + □',a-b,'가르기와 모으기');
  else if(mode===1)v=numeric(a+' = □ + '+b,a-b,'빈칸에 알맞은 수는?');
  else if(mode===2)v=numeric(b+' + □ = '+a,a-b,'두 수를 모아요.');
  else if(mode===3)v=numeric('별 '+a+'개 중 '+b+'개를 한 바구니에 넣으면 다른 바구니는 몇 개?',a-b,'수를 갈라요.');
  else v=numeric(b+' + '+(a-b)+' = □',a,'두 수를 모아요.');
  return out(v)
 }
 if(l===7||l===8){
  let top=i===0?5:10;a=lim(0,top);b=i===2?0:lim(0,l===7?top-a:a);
  if(l===7&&i===2&&mode===1)[a,b]=[b,a];
  let ans=l===7?a+b:a-b,op=l===7?'+':'−';
  if(i===3||mode===3){let item=pick(['별','사과','꽃','쿠키','연필']);v=numeric(l===7?item+' '+a+'개와 '+b+'개를 모으면?':item+' '+a+'개 중 '+b+'개를 주면?',ans,l===7?'모두 몇 개?':'몇 개 남나요?')}
  else if(mode===1&&i!==2)v=numeric(l===7?a+' + □ = '+ans:a+' − □ = '+ans,b,'빈칸을 찾아요.');
  else v=calc(a,b,op);return out(v)
 }
 if(l===11&&i===2){
  let total=pick([10,20]);a=total-lim(1,9);b=total-a;
  v=mode===0?calc(a,b,'+'):mode===1?numeric('□ + '+b+' = '+total,a,'십을 만들어요.'):numeric(a+' + □ = '+total,b,'십을 만들어요.');
  return out(v)
 }
 if(l===12&&(i===2||i===3)){
  a=lim(1,8)*10;b=lim(1,i===2?9-a/10:a/10)*10;let op=i===2?'+':'−';return out(phase===2&&!pen?numeric(a+' '+op+' □ = '+(i===2?a+b:a-b),b,'십 몇 개를 더하거나 빼는지 생각해요.'):calc(a,b,op))
 }
 if(l>=15&&l<=18){
  if(phase===1)mode=pick([0,2,4]);
  let mul=l<=16,group=l===15?[[2],[3],[4],[2,3,4],[2,3,4]]:l===16?[[4,5],[6,7],[8,9],[4,5,6,7,8,9],[4,5,6,7,8,9]]:l===17?[[2],[3],[2,3,4],[2,3,4],[2,3,4]]:[[4,5],[6,7],[8,9],[4,5,6,7,8,9],[4,5,6,7,8,9]];
  a=pick(group[i]);b=lim(1,9);let product=a*b;
  if(l===17&&i===3&&mode===2)mul=true;
  if(i===3||mode===3)v=numeric(mul?a+'개씩 '+b+'묶음이면 모두 몇 개?':product+'개를 '+a+'명에게 똑같이 나누면?',mul?product:b,'묶음의 수를 생각해요.');
  else if(mode===1)v=numeric(mul?a+' × □ = '+product:product+' ÷ □ = '+b,mul?b:a,'빈칸의 수를 찾아요.');
  else if(mul&&mode===2)v=calc(b,a,'×');
  else v=calc(mul?a:product,mul?b:a,mul?'×':'÷');
  v.operation=mul?'×':'÷';v.difficulty=l===15||l===17?2:4;return out(v)
 }
 let base=math098(l,i,pen);
 if(phase===2&&!pen){
  let eq=base.text.match(/^(\d+) ([+−×÷]) (\d+) = \?$/);
  if(eq){let [,a,op,b]=eq,answer=base.answer;if(Number(b)>0||op==='+'||op==='−'){let left=rand(2)===0;return wrapQ098({...base,...numeric(left?'□ '+op+' '+b+' = '+answer:a+' '+op+' □ = '+answer,Number(left?a:b),'빈칸의 수를 찾아요.')},'m',l,i)}}
  if(l===10&&i<2&&/^\d+의/.test(base.text)){let target=Number(base.text.match(/^\d+/)[0]),val=i===0?Math.floor(target/10):target%10,opts=range(10,99).filter(n=>(i===0?Math.floor(n/10):n%10)!==val);return out(q((i===0?'십':'일')+'의 자리 숫자가 '+val+'인 수는?',target,opts,'자리 값을 찾아요.'),target)}
 }
 return base;
}
function subQuestion098(s,l,i,pen=false,want,phase=0){return s==='k'?korean103(l,i,pen,phase):math103(l,i,pen,want,phase)}
function sig103(q){return [q.subject,q.type==='trace'?'trace':'choice',q.text,q.answer,q.speak||''].join('|')}
function bag103(n){let bag=[],last=-1;return()=>{if(!bag.length){bag=shuffled(range(0,n-1));if(n>1&&bag[0]===last)[bag[0],bag[1]]=[bag[1],bag[0]]}return last=bag.shift()}}
function balanceOptions103(out){let bags={};return out.map(q=>{if(q.type==='trace')return q;let a=String(q.answer),opts=shuffled([...new Set((q.options||[]).map(String))].filter(x=>x!==a));let n=opts.length+1;if(n<2)return q;bags[n]??=bag103(n);opts.splice(bags[n](),0,a);return {...q,options:opts}})}
function chooseVariety103(spec,used,counts,recent,rel){
 let best=null,bestScore=Infinity;
 for(let n=0;n<40;n++){
  let phase=spec.phase||0,preferred=!phase||spec.pen||n<24,variant=preferred?phase:0;
  let q=subQuestion098(spec.s,spec.l,spec.i,spec.pen,rel,variant),key=sig103(q),a=q.subject+'|'+q.answer;
  if(!q.answer||q.answer==='undefined'||!q.text||(q.type!=='trace'&&(!q.options?.includes(String(q.answer))||new Set(q.options).size<2)))continue;
  let score=(used.get(key)||0)*10000+(counts.get(a)||0)*20+(recent.has(key)?(spec.pen?24:350):0)+(preferred?0:45)+Math.random()*3;
  if(score<bestScore){best=q;bestScore=score;if(score<1)break}
 }
 if(!best)best=subQuestion098(spec.s,spec.l,spec.i,spec.pen,rel,spec.phase||0);
 return best
}
function arrange103(items,prev=null){
 let source=shuffled(items),out=[];
 while(source.length){
  let last=out.at(-1)||prev,frequency=new Map();for(let q of source){let a=String(q.answer);frequency.set(a,(frequency.get(a)||0)+1)}
  let eligible=source.map((q,i)=>({q,i})).filter(x=>!last||String(x.q.answer)!==String(last.answer));
  if(!eligible.length)eligible=source.map((q,i)=>({q,i})).filter(x=>!last||sig103(x.q)!==sig103(last));
  if(!eligible.length)eligible=source.map((q,i)=>({q,i}));
  let high=Math.max(...eligible.map(x=>frequency.get(String(x.q.answer))));
  let k=pick(eligible.filter(x=>frequency.get(String(x.q.answer))===high)).i;out.push(source.splice(k,1)[0])
 }
 return out
}
function variedQuestions103(specs,prefix=[],recentList=[]){
 let used=new Map(),counts=new Map(),recent=new Set(recentList),relBags={choice:bag103(3),trace:bag103(3)},out=[];
 const remember=q=>{let key=sig103(q),a=q.subject+'|'+q.answer;used.set(key,(used.get(key)||0)+1);counts.set(a,(counts.get(a)||0)+1)};
 prefix.forEach(remember);
 for(let spec of specs){
  let rel=spec.s==='m'&&spec.l===4?['<','>','='][relBags[spec.pen?'trace':'choice']()]:undefined;
  let q=spec.exact&&!used.has(sig103(spec.exact))&&!(spec.s==='m'&&spec.l===4)?{...spec.exact}:chooseVariety103(spec,used,counts,recent,rel);
  if(spec.role)q.practiceRole=spec.role;
  if(spec.tower){q.towerTier=spec.l;q.towerDifficulty=q.difficulty||0}
  remember(q);out.push(q)
 }
 return balanceOptions103(arrange103(out,prefix.at(-1)))
}
function lessonSpecs103(s,l,i,n,phase=0){let w=Math.max(1,Math.floor(n*.2)),r=l>1?Math.min(2,n-1):0;return Array.from({length:n},(_,j)=>j>=n-r?{s,l:l-1,i:rand(5),pen:false,role:'review'}:{s,l,i,pen:j<w,role:'current',phase})}
function reviewSpecs103(S){
 return S.questions.map(q=>{let s=q.subject,l=Math.max(1,Math.min(state.levels[s]||1,q.level||1)),i=Number.isInteger(q.sub098)?q.sub098:l===state.levels[s]?subIndex098(s,l):rand(5);let known=state.review?.[q.id];let exact=known&&known.wrong>0&&q.type!=='trace'&&q.answer&&q.options?.includes(q.answer)&&!(s==='k'&&l>=8&&l<=10)?q:null;return {s,l,i,pen:q.type==='trace',exact}})
}
function resumeVariety103(S){
 if(!S||S.schema103||!Array.isArray(S.questions)||!['k','m','r','t'].includes(S.s))return;
 let from=Math.min(S.questions.length,S.index+(S.correct||S.attempt>0?1:0));let prefix=S.questions.slice(0,from);
 let specs=S.questions.slice(from).map(q=>{
  let s=q.subject||S.s,l=q.level||state.levels[s]||1,i=Number.isInteger(q.sub098)?q.sub098:S.sub098?.i??subIndex098(s,l);
  return {s,l,i,pen:q.type==='trace',role:q.practiceRole,tower:S.s==='t'}
 });
 S.questions=prefix.concat(variedQuestions103(specs,prefix,state.questionRecent103?.[S.s]||[]));S.schema103=true;
 if(S.s==='t')S.schema098=true;
 if(from===S.index){S.answer=null;S.hint=null}
}

function subFinish098(S){if(!S?.sub098||!['k','m'].includes(S.s))return;let {l,i}=S.sub098;if(l!==state.levels[S.s])return;let items=S.questions.map((q,n)=>({q,ok:S.first[n]})).filter(x=>x.q.sub098===i&&x.q.level===l&&x.q.practiceRole!=='review');let score=Math.round(items.filter(x=>x.ok).length*100/Math.max(1,items.length));if(items.length&&score>=state.settings.pass){let a=subState098(S.s,l);a[i]=Math.min(2,a[i]+1)}}
const session098Base=makeSession;
makeSession=function(s){
 let S=session098Base(s),n=S.questions.length;
 let specs;if(['k','m'].includes(s)){let l=state.levels[s],i=subIndex098(s,l);let phase=subState098(s,l)[i]>=1?2:1;specs=lessonSpecs103(s,l,i,n,phase);S.sub098={l,i};S.practiceRound104=phase}else if(s==='r')specs=reviewSpecs103(S);else return S;
 state.questionRecent103??={};let recent=state.questionRecent103[s]||[];
 S.questions=variedQuestions103(specs,[],recent);S.schema103=true;
 state.questionRecent103[s]=[...recent,...S.questions.map(sig103)].slice(-64);
 return S
};
const upgrade103Base=upgradeSession07;upgradeSession07=function(S){upgrade103Base(S);resumeVariety103(S)};
const finish098Base=finish;finish=function(){subFinish098(session);finish098Base();localize098(app)};
function learnedLevel(s){let l=Math.max(1,Math.min(20,Number(state.levels[s])||1));if(l===20&&subAll098(s,l)){let a=state.progress[s]['20']||[],r=a.slice(-state.settings.days);if(r.length>=state.settings.days&&r.every(x=>x.score>=state.settings.pass))return 20}return l-1}
function lesson098(s,l,i){let sample=subQuestion098(s,l,i,false);let expl=s==='k'?(l===3||l===5||l===6?'자음과 모음을 모으면 한 글자가 돼요.':l>=8&&l<=10?'글자의 아래에 있는 자음을 받침이라고 해요.':'글자와 소리를 보고 뜻을 연결해요.'):(l>=7&&l<=8||l>=11?'더하기는 모으기, 빼기는 덜어내기, 곱하기는 같은 수의 묶음, 나누기는 똑같이 나누기예요.':'수를 직접 세고 비교해 봐요.');dialog098(subNames098[s][l-1][i],'<p>'+expl+'</p><div class="lesson-example098"><small>예제</small><strong>'+esc(sample.text)+'</strong><span>정답: '+esc(sample.answer)+'</span></div><p>연습 완료 '+subState098(s,l)[i]+'/2회</p><button class="primary full" onclick="beginLesson098(\''+s+'\')">학습 시작</button>')}
const start098Base=start;function beginLesson098(s){closeModal();start098Base(s)}
start=function(s){closeModal();if(!['k','m'].includes(s)||state.sessions[datekey()+s])return start098Base(s);if(!requireHP097(s))return;let l=state.levels[s];lesson098(s,l,subIndex098(s,l))}
let selected098=null;
function pickUnit098(l){selected098=Number(l);render()}
const curriculum098Base=curriculumRoom;curriculumRoom=function(){let z=ZONES[curriculumZone],from=z[3],to=ZONES[curriculumZone+1]?ZONES[curriculumZone+1][3]-1:20,l=selected098>=from&&selected098<=to?selected098:from;return '<section class="curr098"><div class="curr-head098"><button class="secondary" onclick="curriculumBackNow()">←</button><strong>'+z[0]+' 학습실</strong><select onchange="selectCurriculumZone(this.value)">'+ZONES.map((x,i)=>'<option value="'+i+'" '+(i===curriculumZone?'selected':'')+'>'+x[0]+'</option>').join('')+'</select></div><div class="curr-tabs098">'+range(from,to).map(n=>'<button class="'+(n===l?'primary':'secondary')+'" onclick="pickUnit098('+n+')">레벨 '+n+'</button>').join('')+'</div><div class="curr-grid098">'+['k','m'].map(s=>'<section><h3>'+names[s]+' · '+goals[s][l-1]+'</h3>'+subNames098[s][l-1].map((t,i)=>{let a=subState098(s,l),preview=canPreview(),active=l===state.levels[s]&&i===subIndex098(s,l);return '<div class="subrow098"><span>'+ (i+1)+'. '+t+'</span><small>'+a[i]+'/2</small>'+(preview?'<button class="secondary" onclick="previewSub098(\''+s+'\','+l+','+i+')">체험</button>':active?'<button class="primary" onclick="start(\''+s+'\')">학습</button>':'')+'</div>'}).join('')+'</section>').join('')+'</div><small>시험의 탑 '+((l-1)*25+1)+'~'+l*25+'층 · 한글과 수학 모두 숙달하면 개방</small></section>'}
function previewSpecs103(s,l,i){let specs=[{s,l,i,pen:false},{s,l,i,pen:true},{s,l,i,pen:false}];if(s==='m'&&l===4)specs.push({s,l,i,pen:false});return specs}
function previewSub098(s,l,i){if(!canPreview())return;startPreview(s,l);if(session?.s!=='p')return;session.questions=variedQuestions103(previewSpecs103(s,l,i));render()}
towerQuestions=function(f){
 if(!Number.isInteger(f)||f<1||f>500||(!demoMode&&towerLevel(f)>towerLearned()))return [];
 let l=towerLevel(f),n=towerQuestionCount(f),first=rand(2)?'k':'m',specs=Array.from({length:n},(_,j)=>{let s=j%2===0?first:first==='k'?'m':'k';return {s,l,i:(f+j)%5,pen:s==='k'&&j===2,tower:true}});
 return variedQuestions103(specs)
};
const startTower098Base=startTower;startTower=function(f){
 let old=state.sessions[datekey()+'t'];if(old?.floor===f&&towerCanEnter(f)){resumeVariety103(old);save()}
 startTower098Base(f);let cur=state.sessions[datekey()+'t'];if(cur&&cur.floor===f){cur.schema098=true;cur.schema103=true;save()}
};
/* Actual directional combat sprites: idle, attack, hit. */
const battle098Base=battleScene;
battleScene=function(S,q){let h=battle098Base(S,q),m=battleMonster(S,q),t=S.s==='t'?Math.min(9,Math.floor((S.floor-1)/50)):Math.min(9,Math.floor(((q.level||1)-1)/2)),bg=t===4?'arena.webp':'arena098-'+t+'.webp';return h.replace(A+'arena.webp',A+bg).replace(A+'monster-'+m.i+'.webp',A+'monster098-'+m.i+'-0.webp').replace('class="battle-arena ','class="battle-arena arena098 tier098-'+t+' ')}
function mountMonster098(){if(page!=='quiz'||!session)return;let S=session,im=document.querySelector('.battle-enemy img'),q=S.questions[S.index];if(!im||!q)return;let id=battleMonster(S,q).i,idx=S.index;let set=n=>{if(im.isConnected&&session===S&&S.index===idx)im.src=assetURL(A+'monster098-'+id+'-'+n+'.webp')};if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;if(S.correct){combatTimers096.push(setTimeout(()=>set(2),290));if(!im.closest('.defeated'))combatTimers096.push(setTimeout(()=>set(0),660))}else if(S.attempt){combatTimers096.push(setTimeout(()=>set(1),70),setTimeout(()=>set(0),510))}}
if(typeof MutationObserver!=='undefined'){let observer098=new MutationObserver(rs=>{for(let r of rs){if(r.type==='characterData'){let n=r.target,txt=ko098(n.nodeValue);if(txt!==n.nodeValue)n.nodeValue=txt}else for(let n of r.addedNodes){if(n.nodeType===1)localize098(n);else if(n.nodeType===3){let t=ko098(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t}}}});observer098.observe(document.body,{childList:true,subtree:true,characterData:true})}

