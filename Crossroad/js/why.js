/* pages/why.html: everyone writes a reason (15 to 1000 characters) */
if(boot({tab:'play',step:'why',needsCur:true})){
  const s=stmt(),v=S.cur.vote;
  $('#wStmt').textContent=s.text;
  $('#wChip').textContent=v==='yes'?'Yes':'No';
  const t=$('#why');t.focus();
  t.oninput=()=>{
    const n=t.value.trim().length;
    $('#cnt').textContent=t.value.length+' / 1000';
    $('#sub').disabled=n<15;
    $('#hintMin').style.color=n<15?'var(--mute)':'var(--ink)';
  };
  $('#sub').onclick=()=>{
    const w=t.value.trim();
    S.answers[s.id]={vote:v,why:w};
    S.cur.why=w;
    if(S.user.consentNotify){            // a stranger will rate this reasoning in a few seconds (demo)
      const r=Math.random();
      S.pending.push({id:s.id,due:Date.now()+9000+Math.random()*6000,my:w,vote:v,
        stars:Math.max(0,Math.min(5,Math.round(2.2+Math.random()*2.8))),
        understood:r<.55?'Yes':r<.85?'Partly':'No'});
    }
    save();go('swap');
  };
}
