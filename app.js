{
const API='https://script.google.com/macros/s/AKfycbxGdN8ZzOzAFzaiSlfl1hj5qqR6JCdfAYMs1MOCBknVAIoiJFm_ukmWcBC2UBR9yt1H/exec';
const T=["監督式學習","過擬合","召回率 vs 精確率","分群","特徵縮放","幻覺","風險分級"],qi=+document.body.dataset.q;
let S;try{S=JSON.parse(localStorage.getItem('aiq')||'{}')}catch(e){S={}}
S.r=S.r||{};S.days=S.days||[];
const ymd=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
if(!S.uid)S.uid=(self.crypto&&crypto.randomUUID)?crypto.randomUUID():'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
if(!S.first)S.first=ymd(new Date());
const qs=new URLSearchParams(location.search).get('src');
if(qs)S.src=qs.slice(0,40);else if(!S.src){try{const h=document.referrer?new URL(document.referrer).hostname:'';S.src=h&&h!==location.hostname?h:'direct'}catch(e){S.src='direct'}}
const save=()=>{try{localStorage.setItem('aiq',JSON.stringify(S))}catch(e){}};save();
const send=(q,p,ok)=>{try{fetch(API,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:JSON.stringify({uid:S.uid,q,p,ok,src:S.src,first:S.first})})}catch(e){}};
const streak=()=>{let n=0,d=new Date();while(S.days.includes(ymd(d))){n++;d.setDate(d.getDate()-1)}return n};
const stops=[...document.querySelectorAll('.stop')];
stops.forEach((s,k)=>{const r=S.r[k];if(r)s.classList.add(r.ok?'ok':'no')});
const done=Object.keys(S.r).length;document.getElementById('fill').style.width=(qi>=0?qi/6:Math.min(done,7)/7)*100+'%';
const box=document.querySelector('.qwrap');
if(box){const a=+box.dataset.a,opts=[...box.querySelectorAll('.opt')],ans=document.getElementById('ans');
 const show=p=>{opts.forEach((b,i)=>{b.disabled=true;if(i===a)b.classList.add('right');else if(i===p)b.classList.add('wrong')});
  document.getElementById('hint').textContent=p===a?'答對了！':'差一點，看看詳解。';ans.hidden=false;box.classList.add('open')};
 if(S.r[qi])show(S.r[qi].p);
 opts.forEach((b,i)=>b.addEventListener('click',()=>{const ok=i===a;S.r[qi]={p:i,ok,t:Date.now()};const k=ymd(new Date());if(!S.days.includes(k))S.days.push(k);save();
  send(qi+1,i,ok);stops[qi].classList.add(ok?'ok':'no');show(i)}));}
const $=id=>document.getElementById(id);
if($('sDone')){const v=Object.values(S.r);$('sDone').textContent=v.length;$('sRight').textContent=v.filter(x=>x.ok).length;$('sStreak').textContent=streak();
 const w=Object.entries(S.r).filter(([k,x])=>!x.ok);
 if(w.length){$('wrong').innerHTML='';w.forEach(([k])=>{const li=document.createElement('li'),l=document.createElement('a');l.href='q'+(+k+1)+'.html';l.textContent='第 '+(+k+1)+' 題・'+T[k];li.append(l);$('wrong').append(li)})}
 const next=[0,1,2,3,4,5,6].find(k=>!S.r[k]);if(next!==undefined&&done){$('go').href='q'+(next+1)+'.html';$('go').textContent='繼續第 '+(next+1)+' 題 →'}}
const f=document.querySelector('footer');if(f)f.textContent='原創練習題，依 iPAS AI 應用規劃師初級科目範圍出題，非官方試題。作答會以匿名代碼記錄（不含姓名、Email 等個資），用來改善題目。';
}