{
const T=["監督式學習", "過擬合", "召回率 vs 精確率", "分群", "特徵縮放", "幻覺", "風險分級"],root=document.body.dataset.root,qi=+document.body.dataset.q;
let S;try{S=JSON.parse(localStorage.getItem('aiq')||'{}')}catch(e){S={}}
S.r=S.r||{};S.days=S.days||[];
const save=()=>{try{localStorage.setItem('aiq',JSON.stringify(S))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const streak=()=>{let n=0,d=new Date();for(;;){const k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(S.days.includes(k)){n++;d.setDate(d.getDate()-1)}else break}return n};
const stops=[...document.querySelectorAll('.stop')];
stops.forEach((s,k)=>{const r=S.r[k];if(r)s.classList.add(r.ok?'ok':'no')});
const fill=document.getElementById('fill');
const done=Object.keys(S.r).length;fill.style.width=(qi>=0?qi/6:Math.min(done,7)/7)*100+'%';
const box=document.querySelector('.qwrap');
if(box){const a=+box.dataset.a,opts=[...box.querySelectorAll('.opt')],ans=document.getElementById('ans');
 const show=(p)=>{opts.forEach((b,i)=>{b.disabled=true;if(i===a)b.classList.add('right');else if(i===p)b.classList.add('wrong')});
  document.getElementById('hint').textContent=p===a?'答對了！':'差一點，看看詳解。';ans.hidden=false;box.classList.add('open')};
 if(S.r[qi])show(S.r[qi].p);
 opts.forEach((b,i)=>b.addEventListener('click',()=>{S.r[qi]={p:i,ok:i===a,t:Date.now()};const k=today();if(!S.days.includes(k))S.days.push(k);save();
  stops[qi].classList.add(i===a?'ok':'no');show(i)}));}
const $=id=>document.getElementById(id);
if($('sDone')){const v=Object.values(S.r);$('sDone').textContent=v.length;$('sRight').textContent=v.filter(x=>x.ok).length;$('sStreak').textContent=streak();
 const w=Object.entries(S.r).filter(([k,x])=>!x.ok);
 if(w.length){$('wrong').innerHTML='';w.forEach(([k])=>{const li=document.createElement('li'),l=document.createElement('a');l.href='q'+(+k+1)+'.html';l.textContent='第 '+(+k+1)+' 題・'+T[k];li.append(l);$('wrong').append(li)})}
 const next=[0,1,2,3,4,5,6].find(k=>!S.r[k]);if(next!==undefined&&done){$('go').href='q'+(next+1)+'.html';$('go').textContent='繼續第 '+(next+1)+' 題 →'}}
}