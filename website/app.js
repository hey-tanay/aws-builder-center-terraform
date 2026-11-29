(function(){
  var KEY="bc-badges-v2",T=21,store=null,state=[];
  var E=["🚀","🧠","🔥","⭐","🛠️","📝","🏆","💡","🎯","🌟","🧩","⚡","🎨","🔭","🧪","🪄","🦄","🌈","🎲","📣","🎟️"];
  var C=["--coral","--sun","--mint","--sky","--grape"];
  try{store=window.localStorage}catch(e){}
  try{state=JSON.parse((store&&store.getItem(KEY))||"[]")}catch(e){state=[]}
  if(!Array.isArray(state))state=[];
  var $=function(id){return document.getElementById(id)},dlg=$("voucher");

  function mood(k){
    if(k===0)return "Empty sheet. Slap on your first sticker!";
    if(k<7)return "Nice start. Keep them coming!";
    if(k<14)return "You're on a roll.";
    if(k<21)return "So close. The voucher is waving at you!";
    return "Legend! Every sticker is on.";
  }
  function confetti(host){
    var cols=["#FF5C7A","#FFD23F","#2EE6A6","#38BDF8","#6C3BFF"];
    for(var i=0;i<50;i++){
      var s=document.createElement("i");s.className="cf";
      s.style.cssText="left:"+Math.random()*100+"%;background:"+cols[i%5]+";--dx:"+(Math.random()*180-90)+"px;--d:"+(1.4+Math.random()*1.3)+"s;animation-delay:"+(Math.random()*.4)+"s";
      host.appendChild(s);(function(n){setTimeout(function(){n.remove()},3300)})(s);
    }
  }
  function render(){
    var k=state.length,pct=(k/T*100)+"%",done=k===T;
    $("count").textContent=k+" of "+T+" badges";
    $("left").textContent=done?"All stuck!":(T-k)+" to go";
    $("fill").style.width=pct;$("m-fill").style.width=pct;
    $("m-count").textContent=k+" / "+T;
    $("bar").setAttribute("aria-valuenow",k);
    $("mood").textContent=mood(k);
    dlg.classList.toggle("done",done);
    $("v-title").textContent=done?"You got all 21!":"21 badges. One free certification voucher.";
    $("v-sub").textContent=done?"Head to Builder Center now and claim your free certification voucher.":"Finish the Builder Center badge task and AWS covers the cost of a certification exam.";
  }

  var board=$("board");
  for(var n=1;n<=T;n++)(function(n){
    var b=document.createElement("button"),on=state.indexOf(n)>-1;
    b.type="button";b.className="stk land";b.style.setProperty("--i",n);
    b.style.setProperty("--c","var("+C[n%5]+")");
    b.style.setProperty("--r",((n*37)%9-4)+"deg");
    b.setAttribute("aria-label","Badge "+n);
    b.setAttribute("aria-pressed",on);
    b.textContent=on?E[n-1]:n;
    b.addEventListener("click",function(){
      var i=state.indexOf(n);
      if(i>-1)state.splice(i,1);else state.push(n);
      var now=i<0;
      b.classList.remove("land");
      b.setAttribute("aria-pressed",now);b.textContent=now?E[n-1]:n;
      try{store&&store.setItem(KEY,JSON.stringify(state))}catch(e){}
      render();
      if(state.length===T){if(!dlg.open)dlg.showModal();confetti(dlg)}
    });
    board.appendChild(b);
  })(n);
  render();

  document.querySelectorAll("[data-open]").forEach(function(el){el.addEventListener("click",function(){dlg.showModal()})});
  dlg.querySelectorAll("[data-close]").forEach(function(el){el.addEventListener("click",function(){dlg.close()})});
  dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
  var seen=false;try{seen=sessionStorage.getItem("bc-seen")}catch(e){}
  if(!seen&&state.length<T)setTimeout(function(){
    if(!dlg.open){dlg.showModal();try{sessionStorage.setItem("bc-seen","1")}catch(e){}}
  },2500);

  /* wishes */
  var box=$("wishes"),bgs=["--sun","--mint","--sky","--coral","--white"],count=0;
  function addWish(text,votes,first){
    var d=document.createElement("div"),on=false,p=document.createElement("p"),v=document.createElement("button");
    d.className="wish";d.style.setProperty("--bg","var("+bgs[count++%5]+")");
    d.style.setProperty("--r",((count*53)%7-3)+"deg");
    p.textContent=text;
    v.type="button";v.className="vote";v.setAttribute("aria-pressed","false");
    v.setAttribute("aria-label","Back this wish: "+text);
    function paint(){v.innerHTML="<i>⭐</i> "+(votes+(on?1:0))+(on?" backed":" back it")}
    paint();
    v.addEventListener("click",function(){on=!on;v.setAttribute("aria-pressed",on);paint()});
    d.appendChild(p);d.appendChild(v);
    first?box.insertBefore(d,box.firstChild):box.appendChild(d);
  }
  [["Show estimated monthly cost before I deploy a template",128],["A beginner path for every associate certification",96],["One-click cleanup for forgotten demo resources",211],["Dark mode for the documentation",74]].forEach(function(w){addWish(w[0],w[1])});
  function stick(){
    var i=$("wish-in"),t=i.value.trim();
    if(!t){i.focus();return}
    addWish(t,0,true);i.value="";
  }
  $("wish-add").addEventListener("click",stick);
  $("wish-in").addEventListener("keydown",function(e){if(e.key==="Enter")stick()});
})();
