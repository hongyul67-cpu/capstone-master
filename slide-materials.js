/* 교실에서 띄운 원고를 그대로 쓰고, 별도 팀 사례는 응용으로 구분한다. */
(() => {
  const root='https://hongyul67-cpu.github.io/capstone-master/';
  const units=['team-start','proposal','design-review','prototype-test','ai-evidence','final-share'];
  const weekOf=[1,1,1,1,2,2,3,3,4,5,6,6,7,7,8,9,10,11,12,13,14,14,15,14,17,1];
  const names=["팀 구성표와 세 역할 분담표", "문제 후보와 개인 기여 파일", "역할·일정이 있는 기획서 초안", "한 쪽 기획서와 개인 발표 기록", "회로·기구 설계도와 검토 의견", "최종 설계도·부품 목록·시험 기준", "초기 제작 사진·동작 기록", "조건별 수정 이력", "부분 시연과 중간 점검표", "시제품 최종 시험표와 개선 기록", "제안 검토·채택 판단표", "발표 개요와 AI 활용 장", "수정 발표 파일과 리허설 시간표", "발표 문답과 동료 평가표", "최종 산출물과 개인 포트폴리오", "재현 확인서와 보완 포트폴리오", "시제품 인계서와 후속 과제 목록"];
  const pictures={
    2:[['주제 선정','팀 계획','과정 기록','결과 설명'],['재료 대조','역할 분담','문제와 해결','발표와 근거']],
    5:[['장비명','수량','상태','사용 가능 시각'],['센서·모듈','몇 개?','정상인가?','언제부터?'],['3D프린터','몇 대?','점검했나?','예약했나?']],
    9:[['팀 발표','청중 질문','기획서 수정'],['3분','2분','확인할 점 반영']],
    12:[['설계도','부품 목록표','검토 기록'],['회로·기구','기호와 수량','의견과 선택 이유'],['교사 확인','보유량 대조','발표 근거']],
    14:[['관찰','질문','확인'],['서보가 불규칙함','전원 또는 코드?','조건 하나씩 비교'],['식별 정보 제거','역할·맥락·지시·형식','결과 기록']],
    26:[['주차 진행판','팀과 역할','AI 활용 로그','발표 평가'],['산출물 체크','주제와 분담','과정과 근거','동료 의견']]
  };
  function chart(rows){
    const width=760/rows[0].length;
    return '<svg viewBox="0 0 768 '+(rows.length*60+8)+'" role="img" aria-label="'+rows.flat().join(' · ')+'" xmlns="http://www.w3.org/2000/svg">'+rows.map((r,y)=>r.map((t,x)=>{
      const ink=y?'#173947':'white', fill=y?(y===1?'#e2f4f4':'#fff0cc'):'#185269';
      return '<rect x="'+(x*width+4)+'" y="'+(4+y*60)+'" width="'+(width-4)+'" height="56" rx="6" fill="'+fill+'"/><text x="'+((x+.5)*width+2)+'" y="'+(40+y*60)+'" font-size="20" font-weight="700" fill="'+ink+'" text-anchor="middle">'+t+'</text>';
    }).join('')).join('')+'</svg>';
  }
  window.LESSON.forEach((s,i)=>{
    const num=i+1,w=weekOf[i],m=w<=2?0:w<=4?1:w<=6?2:w<=10?3:w<=12?4:5;
    const id=String(w).padStart(2,'0');
    if(pictures[num])s.svg=chart(pictures[num]);
    s.materialId='capstone-'+num;
    const url=units[m]+'.html?w='+w;
    const paths=[
      [names[w-1],'handout/w'+id+'.html'],
      ['교사 시범과 짝 실습','handout/class-w'+id+'.html#practice'],
      ['단계별 설명 화면',url+'#slides'],['문항 직접 선택',url+'#practice'],
      ['프로젝트 파일 과제',url+'#assignment'],['보충 설명','handout/m'+(m+1)+'-plus.html'],
      ['학교 프로젝트 진행판','']
    ];
    if(num===23||num===25)paths.push(['재현 기록 · 확장 활동','final-share.html?w=16#slides'],['인계 기록 · 확장 활동','final-share.html?w=17#slides']);
    s.materials=paths.map(([label,path])=>({label:'응용 · '+label,url:root+path}));
  });
  const q=new URLSearchParams(location.search);
  if(q.has('bp-slide')||q.has('bp-sheet'))document.getElementById('openBoard').click();
})();