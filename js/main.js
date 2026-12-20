/* 1분 종로뉴스: 새 회차는 이 배열 맨 위에 추가합니다. (영상은 video/, 표지는 img/news/) */
var NEWS=[
 {ep:1, date:"2026-12-20", title:"보령약국골목상인회 574명 정책 건의문",
  video:"video/news-01.mp4", poster:"img/news/news-01.jpg",
  summary:"종로의 골목상권을 살릴 정책 건의문을 상인 574명이 함께 냈습니다. 핵심은 두 가지입니다.",
  points:["광장시장 북2문 횡단보도 신설: 보령약국 앞과 끊어진 보행 동선 연결","옛 정신여고 부지 활용: 서울시 매입 후 역사박물관과 청년 K-패션 창업 거점 조성"],
  source:"진정인 574명 (종로일보 2026.12.19)"}
];

var LAWS=[
 ["2022-09-30","국가보훈대상자 예우 및 지원 조례 일부개정","복지·돌봄","ok",""],
 ["2022-09-30","도시계획 조례 일부개정","도시·환경","mod",""],
 ["2022-11-15","지역건설산업 활성화 지원 조례 폐지","지역경제","ok",""],
 ["2023-03-09","자치회관 설치 및 운영 조례 일부개정","주민자치·행정","ok",""],
 ["2023-04-01","자립준비청년 자립지원에 관한 조례","복지·돌봄","no","위원회 미상정"],
 ["2023-05-04","골목형상점가 활성화 지원 조례 일부개정","지역경제","ok",""],
 ["2023-11-02","이웃건강활동가 운영 및 지원에 관한 조례","복지·돌봄","ok",""],
 ["2023-11-17","중소기업협동조합 육성 및 지원 조례","지역경제","ok",""],
 ["2024-04-17","통반설치 조례 일부개정","주민자치·행정","ok",""],
 ["2024-08-26","어린이 통학로 교통안전을 위한 조례","아이·보육","ok","제정"],
 ["2024-08-29","종로구의회 공무원 복무 조례 일부개정","의회 운영","ok",""],
 ["2024-11-14","디지털성범죄 방지 및 피해 지원에 관한 조례","복지·돌봄","ok","제정"],
 ["2025-02-28","종로구의회 국내외 교류협력에 관한 조례","의회 운영","ok","제정"],
 ["2025-05-23","1회용품 사용 줄이기 조례","도시·환경","ok","제정"],
 ["2025-05-23","주차장 설치 및 관리 조례 일부개정","아이·보육","ok","공공보육시설 전용주차구획 (제14조의3)"],
 ["2025-08-19","종로구의회 의정자문위원 운영 조례 폐지","의회 운영","ok",""],
 ["2025-09-02","가사근로자의 고용개선 및 지원에 관한 조례","복지·돌봄","mod","제정"],
 ["2025-10-10","골목형상점가 활성화 지원에 관한 조례 일부개정","지역경제","ok",""],
 ["2025-10-10","어르신 등 교통비 지원에 관한 조례 일부개정","복지·돌봄","ok",""]
];
var LABEL={ok:"원안 가결",mod:"수정 가결",no:"미상정"};
var CATS=["전체"].concat(["아이·보육","복지·돌봄","지역경제","도시·환경","주민자치·행정","의회 운영"]);
var cat="전체", q="";

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

function renderCats(){
  var h=CATS.map(function(c){return '<button type="button" class="chip" aria-pressed="'+(c===cat)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
  var el=document.getElementById("cats"); el.innerHTML=h;
}
function renderRows(){
  var rows=LAWS.filter(function(r){
    return (cat==="전체"||r[2]===cat) && (!q||r[1].indexOf(q)>-1);
  });
  rows=rows.slice().sort(function(a,b){return a[0]<b[0]?1:a[0]>b[0]?-1:0});
  document.getElementById("cnt").textContent=rows.length+"건";
  var tb=document.getElementById("rows");
  if(!rows.length){tb.innerHTML='<tr><td colspan="4" class="empty">조건에 맞는 조례가 없습니다.</td></tr>';return}
  tb.innerHTML=rows.map(function(r){
    return '<tr><td class="d tnum">'+r[0].replace(/-/g,".")+'</td><td>'+esc(r[1])+(r[4]?'<span class="note">'+esc(r[4])+'</span>':'')+'</td><td>'+esc(r[2])+'</td><td><span class="pill '+r[3]+'">'+LABEL[r[3]]+'</span></td></tr>';
  }).join("");
}
var CC={"복지·돌봄":"var(--c1)","지역경제":"var(--c2)","의회 운영":"var(--c3)","아이·보육":"var(--c4)","도시·환경":"var(--c5)","주민자치·행정":"var(--c6)"};
var LANES=["복지·돌봄","지역경제","의회 운영","아이·보육","도시·환경","주민자치·행정"];
function renderBars(){
  var a={},p={};
  LAWS.forEach(function(r){var k=r[0].slice(0,4); a[k]=(a[k]||0)+1; if(r[3]!=="no")p[k]=(p[k]||0)+1});
  var keys=Object.keys(a).sort(), max=Math.max.apply(null,keys.map(function(k){return a[k]})), H=104;
  document.getElementById("bars").innerHTML=keys.map(function(k){
    var pv=p[k]||0;
    return '<div class="gy"><div class="gpair">'+
      '<div class="gcol a"><b>'+a[k]+'</b><i data-tip="'+k+'년 접수 '+a[k]+'건" tabindex="0" style="height:'+Math.round(a[k]/max*H)+'px"></i></div>'+
      '<div class="gcol p"><b>'+pv+'</b><i data-tip="'+k+'년 본회의 통과 '+pv+'건" tabindex="0" style="height:'+Math.max(Math.round(pv/max*H),3)+'px"></i></div>'+
      '</div><span>'+k+'</span></div>';
  }).join("");
}
function renderTimeline(){
  var X0=150,X1=880,D0=Date.UTC(2022,6,1),D1=Date.UTC(2026,5,30),top=52,gap=34,svg=document.getElementById("tl");
  var xs=function(d){var p=d.split("-");return X0+(Date.UTC(+p[0],+p[1]-1,+p[2])-D0)/(D1-D0)*(X1-X0)};
  var h='';
  [["2023-01-01","2023"],["2024-01-01","2024"],["2025-01-01","2025"],["2026-01-01","2026"]].forEach(function(y){
    var x=xs(y[0]); h+='<line x1="'+x+'" x2="'+x+'" y1="30" y2="'+(top+gap*5+18)+'" style="stroke:var(--line)" stroke-dasharray="3 4"/><text x="'+x+'" y="20" text-anchor="middle">'+y[1]+'</text>';
  });
  h+='<text x="'+X0+'" y="20" text-anchor="start">2022.7</text><text x="'+X1+'" y="20" text-anchor="end">2026.6</text>';
  LANES.forEach(function(l,i){
    var y=top+i*gap, n=LAWS.filter(function(r){return r[2]===l}).length;
    h+='<line x1="'+X0+'" x2="'+X1+'" y1="'+y+'" y2="'+y+'" style="stroke:var(--line)"/><text class="lane" x="0" y="'+(y+4)+'">'+l+' <tspan style="fill:var(--muted);font-weight:400">'+n+'</tspan></text>';
  });
  LAWS.forEach(function(r){
    var y=top+LANES.indexOf(r[2])*gap, x=xs(r[0]), c=CC[r[2]], tip=r[0].replace(/-/g,".")+" · "+r[1]+" · "+LABEL[r[3]];
    if(r[3]==="no") h+='<circle cx="'+x+'" cy="'+y+'" r="7" style="fill:var(--surface);stroke:'+c+';stroke-width:3" data-tip="'+esc(tip)+'" tabindex="0"/>';
    else h+='<circle cx="'+x+'" cy="'+y+'" r="7" style="fill:'+c+';stroke:var(--surface);stroke-width:2" data-tip="'+esc(tip)+'" tabindex="0"/>';
  });
  svg.innerHTML=h;
}
function renderAtt(){
  var D=[["본회의",98.7,"74/75일"],["상임위원회",100,"75/75회"],["운영위원회",96.1,"49/51회"],["특별위원회",100,"18/18회"]];
  document.getElementById("att").innerHTML=D.map(function(d){
    return '<div class="att-row"><span>'+d[0]+'</span><div class="att-track"><div class="att-fill" style="width:'+d[1]+'%" data-tip="'+d[0]+' 출석 '+d[2]+'" tabindex="0"></div></div><span class="att-val">'+d[1]+'%<small>'+d[2]+'</small></span></div>';
  }).join("");
}
function renderDots(){
  var G=[["부설주차장 없음",12,"var(--c2)","단독건물 · 부설주차장 없음"],["부설주차장 있음",8,"var(--c1)","단독건물 · 부설주차장 있음"],["아파트 단지·복합건물",9,"var(--muted)","아파트 단지 내 또는 복합건물"]];
  var h='<div style="font-size:13px;color:var(--muted)">단독건물 20곳</div>';
  G.forEach(function(g,i){
    if(i===2) h+='<div style="font-size:13px;color:var(--muted);margin-top:14px">그 외</div>';
    var d=''; for(var k=0;k<g[1];k++) d+='<span class="dot" style="background:'+g[2]+'" data-tip="'+g[3]+'" tabindex="0"></span>';
    h+='<div class="dgrp"><span><b>'+g[0]+'</b> '+g[1]+'곳</span><div class="dots">'+d+'</div></div>';
  });
  document.getElementById("dots").innerHTML=h;
}
/* tooltip */
(function(){
  var tip=document.getElementById("tip");
  function show(el){
    tip.textContent=el.getAttribute("data-tip"); tip.hidden=false;
    var r=el.getBoundingClientRect(), w=tip.offsetWidth, x=r.left+r.width/2;
    x=Math.max(w/2+8,Math.min(window.innerWidth-w/2-8,x));
    tip.style.left=x+"px"; tip.style.top=Math.max(r.top-8,tip.offsetHeight+8)+"px";
  }
  function hide(){tip.hidden=true}
  document.addEventListener("mouseover",function(e){var t=e.target.closest&&e.target.closest("[data-tip]"); if(t)show(t)});
  document.addEventListener("mouseout",function(e){var t=e.target.closest&&e.target.closest("[data-tip]"); if(t)hide()});
  document.addEventListener("focusin",function(e){var t=e.target.closest&&e.target.closest("[data-tip]"); if(t)show(t)});
  document.addEventListener("focusout",hide);
  window.addEventListener("scroll",hide,{passive:true});
})();
document.getElementById("cats").addEventListener("click",function(e){
  var b=e.target.closest("button"); if(!b)return; cat=b.getAttribute("data-c"); renderCats(); renderRows();
});
document.getElementById("q").addEventListener("input",function(e){q=e.target.value.trim(); renderRows()});
renderCats(); renderRows(); renderBars(); renderTimeline(); renderAtt(); renderDots();

/* 동별 성과: t = 확보 / 추진 만 표기 (자료에 명시된 경우) */
var DONG={
 "평창동":[
  ["서울시 '공공기관 참여 모아타운 대상지'로 구기동 선정","추진"],
  ["평창동 산복도로 상단 지구단위계획 수립","추진"],
  ["구기동 등산로 환경개선 사업 예산(2025, 종로구)","확보"],
  ["구기·평창 고도지구 규제 완화",""],
  ["평창동 자율방범대 초소 재설치",""],
  ["글로리아타운 앞 보도 신설",""],
  ["평창문화로(서울예고 통학로) 지중화사업","추진"]],
 "부암동":[
  ["신영동 공영주차장 및 주민편의시설 내 공유부엌을 갖춘 다목적 커뮤니티공간 조성",""],
  ["홍제천 유지용수 개선 사업 예산(2025, 서울시)","확보"],
  ["소림사 일대 도시가스 공급",""],
  ["인왕산 안골마을 일대 소화전 설치",""],
  ["부암어린이집 공공보육시설 전용주차구획 설치",""],
  ["홍지 취락지구 도시가스 공급","추진"],
  ["세검정초등학교 일대 육교 정비",""],
  ["세검정 스마트쉼터 조성",""],
  ["세검3교 보행자통로 설치 예산(2026, 서울시)","확보"],
  ["상명대부속여고 교육예산(2026, 서울시)","확보"]],
 "삼청동":[
  ["삼청동 20-13 일대 옹벽 철거 및 보행환경 개선",""],
  ["삼청동 주민자치센터 헬스장 기구 교체",""],
  ["삼청공원 다목적 운동장 정비",""],
  ["삼청동 동청사 및 주민자치회관 환경개선 예산(2026, 종로구)","확보"],
  ["북촌 보행환경개선 예산(2026, 서울시)","확보"]],
 "가회동":[
  ["안국역 엘리베이터 설치 기본구상 용역비(2025, 서울시)","확보"],
  ["동 청사 개선 예산(2026, 종로구)","확보"],
  ["북촌로 일대 과속방지턱 정비 및 신규 설치",""],
  ["창덕궁4길 45-15 인근 도로 정비",""]]
};
var cur="평창동";
function renderDong(){
  document.getElementById("dtabs").innerHTML=Object.keys(DONG).map(function(d){
    return '<button type="button" role="tab" class="chip" aria-pressed="'+(d===cur)+'" data-d="'+d+'">'+d+'</button>';
  }).join("");
  document.getElementById("dlist").innerHTML=DONG[cur].map(function(it){
    return '<li>'+(it[1]?'<span class="t'+(it[1]==="추진"?' p':'')+'">'+it[1]+'</span>':'')+'<span>'+esc(it[0])+'</span></li>';
  }).join("");
}
document.getElementById("dtabs").addEventListener("click",function(e){
  var b=e.target.closest("button"); if(!b)return; cur=b.getAttribute("data-d"); renderDong();
});
renderDong();

/* 1분 뉴스 */
(function(){
  if(!NEWS.length)return;
  var vid=document.getElementById("nvid"), now=document.getElementById("nnow"), list=document.getElementById("nlist");
  function fmt(d){var p=d.split("-");return p[0]+". "+(+p[1])+". "+(+p[2])+"."}
  function show(i,play){
    var n=NEWS[i];
    vid.poster=n.poster; vid.src=n.video;
    vid.setAttribute("aria-label","1분 종로뉴스 "+n.ep+"회: "+n.title);
    now.innerHTML='<span class="ep">EP.'+n.ep+' · '+fmt(n.date)+'</span><h3>'+esc(n.title)+'</h3><p>'+esc(n.summary)+'</p>'+
      (n.points&&n.points.length?'<ul>'+n.points.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul>':'')+
      (n.source?'<p class="src">출처: '+esc(n.source)+'</p>':'');
    [].forEach.call(list.querySelectorAll("button"),function(b){b.setAttribute("aria-current",String(+b.dataset.i===i))});
    if(play)vid.play().catch(function(){});
  }
  list.innerHTML=NEWS.map(function(n,i){
    return '<li><button type="button" data-i="'+i+'"><span class="n">EP.'+n.ep+'</span><span>'+esc(n.title)+'</span><span class="d">'+fmt(n.date)+'</span></button></li>';
  }).join("");
  list.addEventListener("click",function(e){var b=e.target.closest("button");if(b)show(+b.dataset.i,true)});
  show(0,false);
})();
