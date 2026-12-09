/* pages/reveal.html: the collective result, grouped (never individual answers) */
if(boot({tab:'play',step:'reveal',needsCur:true})){
  const s=stmt(),v=S.cur.vote,u=S.user,a=AGG[s.id];
  const clamp=n=>Math.max(3,Math.min(97,n));
  const mineAge=AGES.indexOf(u.age),mineReg=REGIONS.indexOf(u.region),mineGen=GENDERS.indexOf(u.gender);
  const row=(lb,p,me)=>`<div class="row ${me?'me':''}"><div class="lb">${lb}${me?' (you)':''}</div><div class="bar"><i style="width:${p}%"></i></div><div class="v">${p}%</div></div>`;

  $('#rStmt').textContent=s.text;
  $('#split').innerHTML=`<div class="y" style="width:${a.b}%">Yes ${a.b}%</div><div class="n" style="width:${100-a.b}%">No ${100-a.b}%</div>`;
  if(mineAge>=0){
    const yes=clamp(a.b+a.a[mineAge]);
    $('#rLine').innerHTML=`<b>${v==='yes'?yes:100-yes}%</b> of your age group said the same.`;
    $('#rLine').hidden=false;
  }
  $('#rAge').innerHTML=AGES.map((x,i)=>row(x,clamp(a.b+a.a[i]),i===mineAge)).join('');
  $('#rGen').innerHTML=GENDERS.map((x,i)=>row(x,clamp(a.b+a.g[i]),i===mineGen)).join('');
  $('#rReg').innerHTML=REGIONS.map((x,i)=>row(x,clamp(a.b+a.r[i]),i===mineReg)).join('');

  const last=S.idx+1>=STATEMENTS.length;
  $('#nx').textContent=last?'Finish':'Next statement';
  $('#nx').onclick=()=>{S.idx++;S.cur=null;save();go(last?'done':'swipe')};
}
