
(function(){
  // Keep each independently measured head anchor.
  // 2) 전투와 문제풀이가 한 화면에 함께 보이도록 퀴즈 레이아웃을 유지한다.
  const _render095a=render;
  render=function(){
    _render095a();
    if(page==='quiz'){
      const wrap=document.querySelector('.quizwrap');
      if(wrap){
        wrap.style.overflow='hidden';
        const panel=wrap.querySelector('.quiz-overlay091');
        if(panel){ panel.scrollTop=0; }
      }
      window.scrollTo(0,0);
    }
  };
  setTimeout(()=>{ try{render()}catch(e){console.warn(e)} },0);
})();
