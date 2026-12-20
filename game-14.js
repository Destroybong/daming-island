/* V0.9 original question generators. Existing unit IDs remain; later math units expand instead of moving progress. */
const m09Base=makeM,k09Base=makeK;
const M09_NAMES=['숫자 익히기','개수 세기','10까지의 수','크기 비교','20까지의 수','가르기와 모으기','덧셈 하','뺄셈 하','50까지의 수','100까지의 수','덧셈·뺄셈 하중','덧셈·뺄셈 중','덧셈·뺄셈 중상','덧셈·뺄셈 상','곱셈 하·하중','곱셈 중·중상','나눗셈 하·하중','나눗셈 중·중상','사칙연산 상','사칙연산 최상 종합 학습'];
MUNITS.splice(0,20,...M09_NAMES);goals.m=MUNITS;UNIT_TYPES.m.splice(0,20,...M09_NAMES.map((x,i)=>i<6?UNIT_TYPES.m[i]:x+' · 손글씨와 선택'));
const K09_TEXT=[
 ['다민이는 비가 올 것 같아 창문을 닫았어요. 잠시 후 빗방울이 떨어졌어요.','다민이가 창문을 닫은 까닭은?','비가 들어올까 봐',['햇빛을 보려고','창문을 닦으려고','새를 부르려고']],
 ['민호는 친구에게 빌린 책을 다 읽었어요. 내일 학교에서 돌려주기로 했어요.','민호가 내일 해야 할 일은?','책을 돌려주기',['새 책 사기','책을 숨기기','친구 책을 버리기']],
 ['서랍에는 빨간 연필 두 자루와 파란 연필 한 자루가 있었어요. 동생은 좋아하는 색인 파란색을 골랐어요.','동생이 고른 연필 색은?','파란색',['빨간색','노란색','초록색']],
 ['유나는 식물에 물을 주지 않은 날 잎이 축 처진 것을 보았어요. 그 뒤로 흙을 살피며 물을 주었어요.','이 글에서 알 수 있는 것은?','식물은 적절한 물이 필요해요',['물을 주면 안 돼요','잎은 늘 축 처져요','흙이 없으면 더 잘 자라요']],
 ['지우는 비가 그친 뒤 운동장에 나갔어요. 웅덩이를 피해 뛰다가 신발이 젖었어요.','일어난 순서가 맞는 것은?','비가 그침 → 운동장에 감 → 신발이 젖음',['운동장에 감 → 비가 그침 → 신발이 젖음','신발이 젖음 → 비가 그침 → 운동장에 감','비가 그침 → 신발이 젖음 → 운동장에 감']],
 ['아이는 할머니의 무거운 가방을 보았어요. 가방을 함께 들고 천천히 걸었어요.','아이가 한 행동에서 느껴지는 마음은?','도와드리고 싶은 마음',['화가 난 마음','혼자 있고 싶은 마음','가방을 잃고 싶은 마음']],
 ['오늘은 바람이 차갑게 불었어요. 세라는 모자를 쓰고 장갑을 챙겼어요.','세라가 장갑을 챙긴 까닭은?','손이 추울까 봐',['책을 읽으려고','비를 맞으려고','운동장을 청소하려고']],
 ['수호자는 다리에 놓인 상자를 치웠어요. 친구들이 안전하게 지나갈 수 있었어요.','수호자가 한 일의 결과는?','친구들이 안전하게 지나갔어요',['다리가 부러졌어요','친구들이 길을 잃었어요','상자가 더 많아졌어요']],
 ['다민이는 도서관에 가서 좋아하는 동물 책을 골랐어요. 책을 다 읽고 제자리에 놓았어요.','다민이가 지킨 약속은?','책을 제자리에 놓기',['책을 집어 던지기','책을 찢기','친구의 책 숨기기']],
 ['하늘은 흐렸지만 오후에는 해가 나왔어요. 친구들은 기다렸다가 밖에서 놀았어요.','친구들은 언제 밖에서 놀았나요?','해가 나온 뒤',['해가 나오기 전','밤이 된 뒤','비가 가장 많이 올 때']],
 ['지민이는 친구가 만든 종이꽃을 실수로 밟았어요. 바로 미안하다고 말하고 새 꽃을 함께 만들었어요.','지민이가 한 행동은?','잘못을 사과하고 도왔어요',['친구를 탓했어요','모른 척했어요','종이꽃을 숨겼어요']],
 ['별빛 왕국의 북쪽 문은 아침에만 열리고 남쪽 문은 저녁에만 열려요. 다민이는 아침에 왕국에 왔어요.','다민이가 들어갈 수 있는 문은?','북쪽 문',['남쪽 문','두 문 모두','들어갈 수 없어요']]
];
const K09_SPELL=[
 ['내일 꼭 □ 만나자.','다시',['다씨','다시이','다쉬']],['아침에 일찍 □.','일어났어요',['이러났어요','일어낫어요','일어낳어요']],['동생이 웃는 모습이 □.','예뻐요',['예뻐오','예뼈요','애뻐요']],
 ['가방을 책상 위에 □.','놓았어요',['노았어요','놓앗어요','놋았어요']],['약속을 □ 것이 중요해요.','지키는',['지끼는','지킨는','지키눈']],['비가 □ 우산을 써요.','오면',['오몐','오명','오먄']],
 ['친구가 집에 □.','왔어요',['와써요','왓어요','왛어요']],['책을 □ 새 이야기를 알았어요.','읽어서',['일거서','익어서','일어서']],['편지를 □.','썼어요',['썻어요','써써요','쎴어요']]
];
const K09_ORDER=[
 ['할머니께 □.','안녕하세요',['안녕','잘 가','야']],['선생님께서 책을 □.','읽으세요',['읽어','읽자','읽니']],['할아버지께서 식사를 □.','하세요',['해','한다','하자']],
 ['친구에게 부탁할 때 알맞은 말은?','도와줄래?',['빨리 해!','내 거야!','저리 가!']],['나보다 어른에게 감사할 때 알맞은 말은?','감사합니다',['고맙다','고마워','그래']]
];
function m09Num(text,ans,prompt,family,extra=[]){let p=[ans+1,ans-1,ans+10,ans-10,ans+2,ans-2,ans+100,ans-100,...extra].filter(a=>a>=0&&a!==ans);return {...q(text,ans,p,prompt),family}}
function m09Calc(a,b,op,family,prompt){let ans=op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b;return m09Num(a+' '+op+' '+b+' = ?',ans,prompt,family,[a,b])}
function m09Mult(max=9,min=2){let a=min+rand(max-min+1),b=2+rand(8);if(rand(3)===0)return m09Num(a+'개씩 '+b+'묶음이면 모두 몇 개?',a*b,'묶음의 수와 곱셈을 연결해요.','mult',[a+b,a*b+a,a*b-a]);return m09Calc(a,b,'×','mult','곱셈을 해요.')}
function m09Carry(digits=2){let a=digits===3?100+rand(800):10+rand(80),b=digits===3?100+rand(800):10+rand(85);a=a-a%10+5+rand(5);b=b-b%10+(10-a%10)+rand(a%10);return m09Calc(a,b,'+','carry','받아올림을 생각해요.')}
function m09Borrow(digits=2){let a=digits===3?200+rand(700):20+rand(70),b=digits===3?10+rand(100):2+rand(a-10);a=a-a%10+rand(5);b=b-b%10+a%10+1+rand(9-a%10);if(b>=a)b=10+a%10+1;return m09Calc(a,b,'−','borrow','받아내림을 생각해요.')}
// 6 difficulty bands for each operation; division always yields nonnegative whole numbers.
const MATH093_LEVELS=['하','하중','중','중상','상','최상'];
function math093(op,d,word=false){
 d=Math.max(1,Math.min(6,d));let a,b,ans,range=(lo,hi)=>lo+rand(hi-lo+1);
 if(op==='+'||op==='−'){
  let bounds=[[1,9,1,9],[5,19,1,9],[10,49,1,9],[20,99,10,79],[100,499,10,99],[100,799,100,199]][d-1];
  a=range(bounds[0],bounds[1]);b=range(bounds[2],bounds[3]);if(op==='−'&&a<b)[a,b]=[b,a];ans=op==='+'?a+b:a-b;
 }else{
  let bounds=[[2,3,2,3],[2,3,4,6],[2,5,3,9],[4,9,4,9],[10,19,2,5],[20,39,2,9]][d-1];
  a=range(bounds[0],bounds[1]);b=range(bounds[2],bounds[3]);ans=a*b;if(op==='÷'){let n=ans;ans=a;a=n}
 }
 let family=op==='+'?'add':op==='−'?'sub':op==='×'?'mult':'division',label=MATH093_LEVELS[d-1];
 if(word){let text=op==='+'?'별 '+a+'개에 '+b+'개를 더 받았어요. 모두 몇 개?':op==='−'?'별 '+a+'개 중 '+b+'개를 주었어요. 몇 개 남았나요?':op==='×'?a+'개씩 '+b+'묶음이면 모두 몇 개?':'쿠키 '+a+'개를 '+b+'명에게 똑같이 나누면 한 명에 몇 개?';return {...m09Num(text,ans,'같은 연산을 문장 속에서 찾아요.',family,[a,b]),difficulty:d,operation:op}}
 return {...m09Calc(a,b,op,family,label+' · '+({'+':'덧셈','−':'뺄셈','×':'곱셈','÷':'나눗셈'}[op])),difficulty:d,operation:op}
}
const math093Unit={7:[['+'],1],8:[['−'],1],11:[['+','−'],2],12:[['+','−'],3],13:[['+','−'],4],14:[['+','−'],5],15:[['×'],2],16:[['×'],4],17:[['÷'],2],18:[['÷'],4],19:[['+','−','×','÷'],5],20:[['+','−','×','÷'],6]};
makeM=function(l){if(l<=6||l===9||l===10)return m09Base(l);let [ops,d]=math093Unit[l]||math093Unit[20];if([15,16,17,18].includes(l)&&rand(2))d--;return math093(pick(ops),d,l>=13&&rand(4)===0)};
function makeM09Top(kind=rand(4)){return math093(['+','−','×','÷'][kind%4],6,rand(3)===0)}
function mathAllowed093(q){if(!q||q.subject!=='m')return true;let t=[q.text,q.answer,q.prompt,...(q.options||[])].join(' ');return !/분수|분모|분자|소수점|음수|[0-9]\s*\/\s*[0-9]|[0-9]\.[0-9]|[0-9]\s*(?:cm|m\b|시간|분 뒤)|[0-9]\s*[+−×÷-]\s*[0-9]+\s*[+−×÷-]/.test(t)&&!/^top-(?:fraction|measure|sum|mult|div)$/.test(q.family||'')&&!['measure','time','time-multi','multi','geometry','pattern','fraction'].includes(q.family)}
function sanitizeMathSession093(S){if(!S?.questions)return;for(let i=S.index||0;i<S.questions.length;i++){let q=S.questions[i];if(i===(S.index||0)&&S.correct)continue;if(!mathAllowed093(q)){let lv=Math.max(1,Math.min(20,Number(q.level)||1));S.questions[i]=selectionQuestion('m',lv);if(i===(S.index||0)){S.answer=null;S.hint=null}}}}
const originalNoKeyboard093=noKeyboard;noKeyboard=function(q){if(!mathAllowed093(q))return originalNoKeyboard093(make('m',Math.max(1,Math.min(20,q.level||1))));return originalNoKeyboard093(q)};
const upgrade093=upgradeSession07;upgradeSession07=function(S){sanitizeMathSession093(S);upgrade093(S)};
makeK=function(l){
 if(l<=10)return k09Base(l);
 if(l===11||l===15){let a=pick([...SPELL,...K09_SPELL]);return q(a[0],a[1],a[2],'문장의 뜻을 생각하며 바르게 써요.',{family:'spelling'})}
 if(l===13||l===18){let a=pick(l===13?K09_TEXT.slice(0,6):K09_TEXT);return q(a[0]+'\n'+a[1],a[2],a[3],l===13?'문장을 읽고 답해요.':'내용을 읽고 이유와 결과를 생각해요.',{family:'reading'})}
 if(l===16&&rand(2)){let a=pick(K09_ORDER);return q(a[0],a[1],a[2],'상대에게 알맞은 말을 골라요.',{family:'honorific'})}
 if(l===19&&rand(2)){let a=pick(K09_ORDER);return q(a[0],a[1],a[2],'상황에 어울리는 표현을 골라요.',{family:'expression'})}
 if(l===20)return k09Top(rand(4));
 return k09Base(l)
};
function k09Top(kind=rand(4)){let a;if(kind===0){a=pick(K09_TEXT);return q(a[0]+'\n'+a[1],a[2],a[3],'내용과 앞뒤 관계를 생각해요.',{family:'top-reading'})}if(kind===1){a=pick(K09_SPELL);return q(a[0],a[1],a[2],'문맥에 맞는 표기를 골라요.',{family:'top-spelling'})}if(kind===2){a=pick(K09_ORDER);return q(a[0],a[1],a[2],'상황과 상대를 생각해요.',{family:'top-expression'})}return k09Base(14)}
/* Preserve the 200 floors/20 levels gate. Every high-floor math question is complex;
   old review of unrelated low difficulty never dominates the encounter. */
function towerDifficulty093(f){return f<=50?0:f<=100?1:f<=175?2:f<=250?3:f<=325?4:f<=400?5:6}
towerQuestions=function(f){
 if(!Number.isInteger(f)||f<1||f>TOWER_MAX||(!demoMode&&towerLevel(f)>towerLearned()))return [];
 let lv=towerLevel(f),n=towerQuestionCount(f),d=towerDifficulty093(f),list=[],ids=new Set(),first=rand(2)?'m':'k',counts={k:0,m:0};
 for(let i=0;i<n;i++){let s=i%2===0?first:first==='m'?'k':'m',pos=counts[s]++,l=lv>1&&pos===2&&lv<20?lv-1:lv;
 let makeOne=()=>{if(s==='k'&&pos===1)return writingQuestion(s,l);if(s==='k')return selectionQuestion(s,l);
 if(!d)return selectionQuestion('m',Math.min(l,6));
 let ops=f<=175?['+','−']:f<=250?['+','−','×']:['+','−','×','÷'];
 let op=ops[(f+pos)%ops.length],od=d;if(op==='×'&&f<=250)od=Math.min(2,d);if(op==='÷')od=Math.min(d,f<=325?2:f<=400?4:6);
 let v=math093(op,od,d>=4&&rand(3)===0);return {...v,subject:s,level:l,sourceLevel:l,id:'m:'+l+':'+v.text+':'+v.answer}}
 let q=makeOne(),tries=0;while(ids.has(q.id)&&tries++<40)q=makeOne();ids.add(q.id);list.push({...q,options:shuffled(q.options||[]),towerTier:lv,towerDifficulty:d})
 }return shuffled(list)
};
/* Parent-controlled adaptive daily questions; challenge is practice, never an automatic unlock. */
function learn09Ensure(){state.adapt09??={k:[],m:[]};state.settings.adaptive??=true;state.settings.mathReady??='damin'}
function learn09Challenge(s,l){
 learn09Ensure();let h=state.adapt09[s]||[],last=h.slice(-3),high=last.length>=2&&last.slice(-2).every(x=>x.score>=85),low=last.length&&last.at(-1).score<55;
 let base=Math.min(20,l+1+(high?1:0));if(s==='m'&&state.settings.mathReady==='damin'&&l<15){
   let mode=low?0:high?2:1;let kind=rand(3);let v=kind===0?m09Calc(10+rand(6)*10+5,5,'+','readiness','십 만들기'):kind===1?m09Mult(mode===2?4:mode===0?2:3,2):mode===0?m09Calc(10+rand(70),rand(5),'+','readiness','두 자리 수에 더해요.'):m09Carry();
   let ql=kind===1?15:l<12?12:Math.min(20,l+1);return {...v,subject:s,level:ql,practiceRole:'challenge',id:s+':challenge:'+v.text+':'+v.answer}
 }
 let q=selectionQuestion(s,low?l:base);return {...q,practiceRole:'challenge'}
}
const daily09Base=buildDaily;
buildDaily=function(s){
 learn09Ensure();if(!state.settings.adaptive||s==='r')return daily09Base(s);
 const lv=state.levels[s],n=dailyCount(s),w=writingCount(n,s),challengeN=Math.max(1,Math.round(n*.2)),reviewN=lv>1?Math.min(n-w-challengeN-1,Math.round(n*.3)):0;
 const out=[],seen=new Set(),past=Object.values(state.review||{}).filter(x=>x?.q?.subject===s&&x.q.level<lv).sort((a,b)=>Number(b.due<=datekey())-Number(a.due<=datekey())||(b.wrong||0)-(a.wrong||0));
 for(let i=0;i<n-challengeN-reviewN;i++)out.push({...questionWithNewId(()=>i<w?writingQuestion(s,lv):selectionQuestion(s,lv),seen),practiceRole:'current'});
 for(let i=0;i<reviewN;i++){let old=existingQuestion(past.map(x=>noKeyboard(x.q)),seen);let q=old||questionWithNewId(()=>selectionQuestion(s,Math.max(1,lv-1-rand(Math.min(2,lv-1)))),seen);seen.add(q.id);out.push({...q,practiceRole:'review',options:shuffled(q.options||[])})}
 for(let i=0;i<challengeN;i++)out.push(questionWithNewId(()=>learn09Challenge(s,lv),seen));
 return shuffled(out)
};
const finish09Base=finish;
finish=function(){let S=session;if(S&&['k','m'].includes(S.s)&&!day()[S.s]){learn09Ensure();let items=S.questions.map((q,i)=>({q,ok:S.first[i]})).filter(x=>x.q.practiceRole==='challenge');if(items.length){let previous=state.adapt09[S.s].filter(x=>x.date!==datekey());previous.push({date:datekey(),score:Math.round(items.filter(x=>x.ok).length/items.length*100),count:items.length});state.adapt09[S.s]=previous.slice(-30)}}finish09Base()};
function setAdaptive09(k,v){if(!admin||!['adaptive','mathReady'].includes(k))return;learn09Ensure();state.settings[k]=v;save();render()}
const parent09Learn=parent;
parent=function(){learn09Ensure();let h=parent09Learn();if(admin&&parentTab==='settings')h+='<section class="panel stack section"><h2>맞춤형 학습</h2><label class="row"><input type="checkbox" '+(state.settings.adaptive?'checked':'')+' onchange="setAdaptive09(\'adaptive\',this.checked)"> 복습 30% · 현재 50% · 도전 20% (근사)</label><label class="field">수학 도전 범위<select onchange="setAdaptive09(\'mathReady\',this.value)"><option value="damin" '+(state.settings.mathReady==='damin'?'selected':'')+'>다민이 추천 · 두 자리 덧셈, 2~3단</option><option value="level" '+(state.settings.mathReady==='level'?'selected':'')+'>현재 단계 중심</option></select></label><p class="muted">기초 학습의 해금은 기존 기준을 유지해요. 도전 성과에 따라 다음 학습의 도전 난이도를 조절합니다.</p></section>';return h};
const quiz09Learn=quiz;quiz=function(){let html=quiz09Learn(),q=session?.questions?.[session.index];if(q?.practiceRole==='challenge')html=html.replace('<span class="question-kind">','<span class="v09-challenge">✦ 도전 문제</span><span class="question-kind">');return html};
learn09Ensure();

const daily093=buildDaily;buildDaily=function(s){return daily093(s).map(q=>mathAllowed093(q)?q:{...selectionQuestion('m',Math.max(1,Math.min(20,q.level||1))),practiceRole:q.practiceRole})};
