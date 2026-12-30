(function(){
  // 価格を変えるときはここ（円・税込）
  var PRICE={mono:6700/180,other:8128/60};
  // 体重ごとの1日の粒数
  var DOSE={5:[1,2,1],10:[2,4,2],20:[4,8,2],30:[6,12,2]};
  var MSG={5:'毎日のことだから、この差は大きい。',10:'10kgの子でも、毎日の負担をおさえられます。',
    20:'少なめの量なら他社より安く、多めの量だと高くなることがあります。',30:'少なめの量なら他社より安く、多めの量だと高くなることがあります。'};
  var MAX=PRICE.mono*12;
  var $=function(i){return document.getElementById(i)};
  var yen=function(n){return Math.round(n).toLocaleString('ja-JP')};
  var btns=[].slice.call(document.querySelectorAll('.kg button'));
  function show(kg){
    var d=DOSE[kg],lo=PRICE.mono*d[0],hi=PRICE.mono*d[1],o=PRICE.other*d[2];
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.kg===String(kg)))});
    $('m-day').textContent='約'+yen(lo)+'～'+yen(hi);
    $('o-day').textContent='約'+(Math.round(o*10)/10);
    $('m-lo').style.width=lo/MAX*100+'%';$('m-hi').style.width=hi/MAX*100+'%';$('o-bar').style.width=o/MAX*100+'%';
    $('m-sub').textContent='1日'+d[0]+'～'+d[1]+'粒。30日で約'+yen(lo*30)+'～'+yen(hi*30)+'円';
    $('o-sub').textContent='1日'+d[2]+'粒。30日で'+yen(o*30)+'円';
    $('msg').textContent=MSG[kg];
  }
  btns.forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.kg)})});
  show(5);

  // 水と油のイメージ図
  var NS='http://www.w3.org/2000/svg',lab=$('lab'),L=[],R=[],timer;
  function rnd(a,b){return a+Math.random()*(b-a)}
  function fill(g,n,r0,r1,arr){for(var i=0;i<n;i++){var c=document.createElementNS(NS,'circle');c.setAttribute('r',rnd(r0,r1).toFixed(1));g.appendChild(c);arr.push(c)}}
  function put(arr,y0,y1){arr.forEach(function(c){c.style.transform='translate('+rnd(22,128).toFixed(1)+'px,'+rnd(y0,y1).toFixed(1)+'px)'})}
  fill($('dl'),26,3,5.5,L);fill($('dr'),110,1,2,R);
  put(L,52,64);put(R,54,150);
  function mix(){
    clearTimeout(timer);lab.classList.add('go');
    put(L,56,148);put(R,54,150);
    timer=setTimeout(function(){lab.classList.remove('go');put(L,52,64)},1700);
  }
  $('mix').addEventListener('click',mix);

  // 折りたたみの中へ移動するリンク
  document.querySelectorAll('[data-open]').forEach(function(a){a.addEventListener('click',function(e){
    var d=$(a.dataset.open);if(!d)return;e.preventDefault();d.open=true;d.scrollIntoView()})});

  // スマホ下部のボタン：最初の画面と「選ぶ」付近では隠す
  if('IntersectionObserver' in window){
    var seen=new Map(),st=$('stick');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){seen.set(e.target,e.isIntersecting)});
      st.classList.toggle('on',![].slice.call(seen.values()).some(Boolean))});
    [document.querySelector('.fv'),$('erabu'),document.querySelector('.last')].forEach(function(x){io.observe(x)});
    var once=new IntersectionObserver(function(es){if(es[0].isIntersecting){mix();once.disconnect()}},{threshold:.7});
    once.observe(lab);
  }
})();
