/* V0.9.5 room contact atlas. Coordinates are normalized on the original sprite
   (top-left = 0,0), not the viewport or the actor's bounding box.
   footprint: [left,top,right,bottom]; contact: seat pelvis or hand target.
   All 75 inventory identities resolve to explicitly selected artwork profiles. */
const ROOM_CONTACT094=Object.create(null);
const roomProfile094=(mode,foot,contact,approach,face=1)=>({mode,foot,contact,approach,face});
const baseContacts094=[
 roomProfile094('bed',[.04,.65,.94,.99],[.59,.60],[.84,1.14],-1),
 roomProfile094('reach',[.06,.76,.94,.99],[.84,.53],[1.13,1.13],-1),
 roomProfile094('reach',[.25,.78,.75,.99],[.70,.68],[1.10,1.13],-1),
 roomProfile094('seat',[.07,.68,.93,.98],[.41,.67],[.38,1.19],1),
 roomProfile094('reach',[.17,.79,.83,.99],[.75,.64],[1.12,1.14],-1),
 roomProfile094('reach',[.26,.82,.74,.99],[.52,.56],[1.15,1.12],-1),
 roomProfile094('floor',null,[.50,.52],[.50,.98],1),
 roomProfile094('seat',[.06,.67,.95,.99],[.37,.74],[.38,1.16],1)
];
for(let i=0;i<8;i++){ROOM_CONTACT094['furn'+i]=baseContacts094[i];for(let j=0;j<5;j++)ROOM_CONTACT094['fv'+i+'_'+j]=baseContacts094[i]}
const extras094=[
 ['seat',[.08,.74,.92,.98],[.48,.72],[.50,1.20],1],
 ['seat',[.08,.70,.92,.98],[.50,.73],[.50,1.20],1],
 ['seat',[.05,.70,.95,.98],[.47,.72],[.50,1.20],1],
 ['reach',[.10,.58,.90,.99],[.86,.40],[1.10,1.18],-1], // table, never sit on tabletop
 ['reach',[.08,.60,.92,.99],[.83,.35],[1.13,1.16],-1],
 ['reach',[.22,.86,.78,.99],[.50,.48],[1.12,1.14],-1],
 ['reach',[.25,.85,.75,.99],[.49,.49],[1.12,1.14],-1],
 ['reach',[.07,.84,.93,.99],[.84,.58],[1.12,1.13],-1],
 ['reach',[.07,.83,.93,.99],[.84,.55],[1.12,1.13],-1],
 ['reach',[.07,.84,.93,.99],[.81,.52],[1.12,1.13],-1],
 ['reach',[.15,.70,.85,.99],[.81,.50],[1.12,1.16],-1], // easel, stand
 ['reach',[.09,.79,.91,.99],[.75,.60],[1.15,1.15],-1],
 ['reach',[.20,.85,.80,.99],[.74,.54],[1.16,1.15],-1],
 ['reach',[.05,.80,.95,.99],[.83,.51],[1.13,1.16],-1],
 ['reach',[.09,.81,.91,.99],[.80,.57],[1.13,1.16],-1],
 ['reach',[.07,.84,.93,.99],[.85,.51],[1.12,1.14],-1],
 ['reach',[.07,.84,.93,.99],[.85,.51],[1.12,1.14],-1],
 ['reach',[.22,.76,.78,.99],[.66,.65],[1.14,1.13],-1],
 ['reach',[.22,.78,.78,.99],[.68,.64],[1.13,1.13],-1],
 ['reach',[.05,.84,.95,.99],[.84,.55],[1.12,1.14],-1],
 ['petbed',[.05,.55,.95,.98],[.50,.66],[.50,1.25],1],
 ['petcare',[.05,.56,.95,.99],[.50,.54],[.50,1.25],1],
 ['petcare',[.10,.76,.90,.99],[.50,.63],[.50,1.20],1],
 ['pethouse',[.09,.66,.91,.99],[.50,.89],[.50,1.17],1]
];
extras094.forEach((p,i)=>ROOM_CONTACT094['fx'+i]=roomProfile094(...p));
ROOM_CONTACT094['room092-chair']=roomProfile094('seat',[.08,.72,.92,.99],[.50,.68],[.50,1.18],1);
ROOM_CONTACT094['room092-table']=roomProfile094('reach',[.14,.63,.86,.99],[.83,.44],[1.14,1.18],-1);
ROOM_CONTACT094['room092-lamp']=roomProfile094('reach',[.25,.85,.75,.99],[.52,.43],[1.14,1.14],-1);
const ROOM_FIXED094={
 book091:roomProfile094('reach',[.04,.80,.96,.99],[.84,.55],[1.10,1.14],-1),
 'pet-house092':roomProfile094('pethouse',[.10,.68,.92,.99],[.57,.82],[.57,1.15],1),
 'pet-bed092':roomProfile094('petbed',[.04,.53,.96,.99],[.50,.69],[.50,1.22],1)
};
function contactPoint094(o,u,v){return{x:o.x+(u-.5)*o.w*(o.flip?-1:1),y:o.y+(v-1)*o.h}}
function contactShape094(o){
 const p=roomProfile108(o,ROOM_CONTACT094[o.it?.id]||ROOM_FIXED094[o.id]);if(!p)throw Error('Missing room profile '+(o.it?.id||o.id));
 const at=(q)=>contactPoint094(o,...q), use=at(p.contact), approach=at(p.approach);
 let block=null;if(p.foot){let a=at(p.foot.slice(0,2)),b=at(p.foot.slice(2));block={id:o.it?.id||o.id,x:(a.x+b.x)/2,y:(a.y+b.y)/2,w:Math.abs(a.x-b.x)/2+12,h:Math.abs(a.y-b.y)/2+12}}
 let face=p.face*(o.flip?-1:1);let handApproach={x:use.x-face*39,y:use.y+62};
 return {mode:p.mode,use,approach,block,face,
   candidates:[...(p.mode==='reach'?[handApproach]:[]),approach,at([p.approach[0],1.24]),at([.5,1.22]),at([-.17,1.10]),at([1.17,1.10]),at([-.16,.92]),at([1.16,.92])]}
}
function contactEntryClear094(a,b,obs,id){
 const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/5));
 for(let i=1;i<=n;i++){let x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;
  if(obs.some(o=>o.id!==id&&Math.abs(x-o.x)<o.w&&Math.abs(y-o.y)<o.h))return false}
 return true;
}
function contactTarget094(from,c,obs){
 const valid=c.candidates.filter(p=>eFloor(p.x,p.y)&&!eBlocked(p.x,p.y,obs));
 // Keep calibrated point first; alternatives are only for furniture near the edge or another item.
 for(const p of valid){if(['seat','floor','petbed','pethouse','bed'].includes(c.mode)&&!contactEntryClear094(p,c.use,obs,c.block?.id))continue;let route=ePath(from,p,obs,undefined,true);if(route.length)return {p,route}}
 return null;
}
function contactPhase094(t,exitAt=Infinity){
 const end=Math.min(2400,exitAt),elapsed=Math.max(0,t);
 if(elapsed<Math.min(580,end))return{phase:'enter',q:R_EASE(elapsed/580)};
 const q0=R_EASE(Math.min(1,end/580));
 if(elapsed<end)return{phase:'use',q:1};
 if(elapsed<end+580)return{phase:'exit',q:q0*(1-R_EASE((elapsed-end)/580))};
 return{phase:'idle',q:0};
}
