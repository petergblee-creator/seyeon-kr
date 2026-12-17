(function(){
  if(window.__mascot)return;window.__mascot=1;
  var C={"id": "kr", "name": "까치 「까꾸」", "aria": "까치 도우미 까꾸 — 누르면 세금 한마디", "bub": "#fff7d6", "accent": "#2f7fd6", "peek": "🐦", "wingOrigin": "54px 66px", "tailOrigin": "34px 80px", "svg": "<svg viewBox=\"0 0 120 120\" width=\"100%\" height=\"100%\"><g class=\"tail\"><path d=\"M30 78 L4 98 L10 104 L36 86Z\" fill=\"#1d2a52\"/><path d=\"M8 100 L4 98 L10 104Z\" fill=\"#3fb5c9\"/></g>\n<ellipse cx=\"60\" cy=\"76\" rx=\"30\" ry=\"26\" fill=\"#1d2a52\"/><ellipse cx=\"66\" cy=\"82\" rx=\"18\" ry=\"17\" fill=\"#fff\"/>\n<g class=\"wing\"><path d=\"M40 66 Q30 84 48 96 Q58 82 54 66Z\" fill=\"#2f7fd6\"/><path d=\"M44 74 Q40 86 50 92\" stroke=\"#8fe3f0\" stroke-width=\"3\" fill=\"none\"/></g>\n<circle cx=\"72\" cy=\"44\" r=\"22\" fill=\"#1d2a52\"/><circle cx=\"79\" cy=\"42\" r=\"7\" fill=\"#fff\"/><circle class=\"eye\" cx=\"80\" cy=\"42\" r=\"4\" fill=\"#1b1f27\"/><circle cx=\"81.5\" cy=\"40.5\" r=\"1.4\" fill=\"#fff\"/>\n<path d=\"M92 46 L110 50 L92 54Z\" fill=\"#f5a524\"/><circle cx=\"84\" cy=\"54\" r=\"4\" fill=\"#ff8fa3\" opacity=\".7\"/>\n<path d=\"M66 24 Q70 12 78 18\" stroke=\"#1d2a52\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>\n<path d=\"M56 100 l-3 10 M66 100 l3 10\" stroke=\"#f5a524\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<g class=\"spark\"><circle cx=\"102\" cy=\"22\" r=\"9\" fill=\"#ffd43b\" stroke=\"#f08c00\" stroke-width=\"2\"/><text x=\"102\" y=\"26.5\" font-size=\"11\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#a35a00\">₩</text></g></svg>", "tips": ["까치가 반가운 소식 물어왔어요! 원천세는 매달 10일까지예요.", "기한이 주말·공휴일이면 다음 영업일로 밀려요.", "부가세 2기 확정신고는 1월 25일까지예요. 영수증 미리 모아 두세요!", "3만 원 넘는 지출은 카드·세금계산서로! 증빙 없으면 2% 더 내요.", "개인 통장과 사업 통장, 따로 쓰면 장부가 훨씬 편해져요.", "궁금한 건 카카오톡 darou98로 편하게 물어보세요. 까까!", "직원이 20명 이하면 원천세를 반년에 한 번 낼 수도 있어요."], "mt": {"1": ["1월엔 부가세 2기 확정신고! 1월 25일까지예요.", "연말정산 자료, 1월에 미리 모아 두면 2월이 편해요."], "2": ["면세 개인사업자는 2월 10일까지 사업장현황신고!", "연말정산은 2월 급여에서 정산해요."], "3": ["12월 결산법인은 법인세 신고가 3월 31일까지예요.", "지급명세서 제출은 3월 10일까지!"], "4": ["부가세 1기 예정신고·납부는 4월 25일까지예요.", "3월 결산법인 중간 점검, 4월이 좋아요."], "5": ["5월은 종합소득세의 달! 5월 31일까지 신고해요.", "개인사업자 장부, 5월 전에 한 번 정리!"], "6": ["성실신고 대상이면 종합소득세가 6월 30일까지예요.", "상반기 마감, 거래처 잔액 맞춰 보기!"], "7": ["부가세 1기 확정신고는 7월 25일까지!", "반기별 원천세는 7월 10일에 함께 내요."], "8": ["12월 결산법인 법인세 중간예납은 8월 31일까지예요.", "여름휴가 전에 8월 기한 먼저 챙겨요!"], "9": ["9월은 비교적 한가해요. 하반기 절세 점검 타이밍!", "추석 연휴엔 기한이 뒤로 밀릴 수 있어요."], "10": ["부가세 2기 예정신고는 10월 25일까지예요.", "연말까지 석 달! 절세 준비 시작해요."], "11": ["종합소득세 중간예납 고지분은 11월 30일까지!", "연말 전 대표님 급여·상여 계획 세우기!"], "12": ["종합부동산세는 12월 15일까지예요.", "원천세 반기별 납부 신청은 12월 31일까지!"]}};var MT=(C.mt&&C.mt[new Date().getMonth()+1])||[];C.tips=MT.concat(C.tips);
  try{if(localStorage.getItem('mascotOff_'+C.id)==='1'&&!/[?&]mascot/.test(location.search)){addPeek();return;}}catch(e){}
  var css='#msc{position:fixed;left:14px;bottom:66px;z-index:9990;display:flex;align-items:flex-end;gap:6px;font-family:\"Noto Sans KR\",\"Apple SD Gothic Neo\",\"Malgun Gothic\",system-ui,sans-serif;pointer-events:none}'+
  '#msc .mb{pointer-events:auto;width:78px;height:78px;cursor:pointer;animation:mscBob 2.6s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(0,0,0,.18));-webkit-tap-highlight-color:transparent}'+
  '#msc .mb:hover{animation:mscHop .5s ease-in-out 2}'+
  '#msc .bub{pointer-events:auto;position:relative;max-width:210px;background:'+C.bub+';color:#1b1f27;border-radius:14px;padding:8px 26px 8px 11px;font-size:13px;line-height:1.4;box-shadow:0 3px 10px rgba(0,0,0,.15);margin-bottom:40px;opacity:0;transform:translateY(6px) scale(.96);transition:all .35s}'+
  '#msc .bub.on{opacity:1;transform:none}'+
  '#msc .bub:before{content:"";position:absolute;left:-7px;bottom:12px;border:7px solid transparent;border-right-color:'+C.bub+';border-left:0}'+
  '#msc .bub b{display:block;font-size:11px;color:'+C.accent+';margin-bottom:2px}'+
  '#msc .x{position:absolute;top:3px;right:6px;border:0;background:none;font-size:14px;color:#888;cursor:pointer;padding:2px}'+
  '#msc .wing{transform-origin:'+C.wingOrigin+';animation:mscFlap 1.3s ease-in-out infinite}'+
  '#msc .tail{transform-origin:'+C.tailOrigin+';animation:mscWag .5s ease-in-out infinite alternate}'+
  '#msc .eye{animation:mscBlink 4.2s infinite;transform-origin:center;transform-box:fill-box}'+
  '#msc .spark{animation:mscSpark 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}'+
  '@keyframes mscBob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}'+
  '@keyframes mscHop{0%,100%{transform:translateY(0)}40%{transform:translateY(-16px) rotate(-6deg)}}'+
  '@keyframes mscFlap{0%,100%{transform:rotate(0)}50%{transform:rotate(-16deg)}}'+
  '@keyframes mscWag{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}'+
  '@keyframes mscBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}'+
  '@keyframes mscSpark{0%,100%{transform:scale(.6) rotate(0);opacity:.5}50%{transform:scale(1.15) rotate(45deg);opacity:1}}'+
  '@media (max-width:600px){#msc .mb{width:60px;height:60px}#msc .bub{max-width:170px;font-size:12px;margin-bottom:30px}}'+
  '@media (prefers-reduced-motion:reduce){#msc *{animation:none!important}}'+
  '@media print{#msc,#mscPeek{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var w=document.createElement('div');w.id='msc';w.setAttribute('aria-live','polite');
  w.innerHTML='<div class="mb" role="button" tabindex="0" aria-label="'+C.aria+'">'+C.svg+'</div><div class="bub"><button class="x" aria-label="close">×</button><b>'+C.name+'</b><span class="t"></span></div>';
  document.body.appendChild(w);
  var b=w.querySelector('.bub'),t=w.querySelector('.t'),i=MT.length?0:Math.floor(Math.random()*C.tips.length),timer;
  function show(){t.textContent=C.tips[i%C.tips.length];i++;b.classList.add('on');clearTimeout(timer);timer=setTimeout(function(){b.classList.remove('on')},7000)}
  setTimeout(show,1800);setInterval(show,16000);
  w.querySelector('.mb').addEventListener('click',show);
  w.querySelector('.mb').addEventListener('keydown',function(e){if(e.key==='Enter')show()});
  w.querySelector('.x').addEventListener('click',function(){w.remove();try{localStorage.setItem('mascotOff_'+C.id,'1')}catch(e){}addPeek()});
  function addPeek(){var p=document.createElement('button');p.id='mscPeek';p.textContent=C.peek;p.title=C.aria;
    p.style.cssText='position:fixed;left:10px;bottom:62px;z-index:9990;border:0;border-radius:50%;width:34px;height:34px;background:'+C.bub+';box-shadow:0 2px 6px rgba(0,0,0,.2);font-size:18px;cursor:pointer';
    p.onclick=function(){try{localStorage.removeItem('mascotOff_'+C.id)}catch(e){}location.reload()};
    (document.body||document.documentElement).appendChild(p);}
})();
