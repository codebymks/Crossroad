/* pages/swap.html: read the answer from the other side, rate it, or report it */
if(boot({tab:'play',step:'swap',needsCur:true})){
  const s=stmt(),o=opp(S.cur.vote);          // the bot takes the opposite side of your swipe
  const text=REASONS[s.id][o];
  let r=null,u=null,reported=false;
  const paint=()=>{
    $('#oChip').textContent=o==='yes'?'yes':'no';
    $('#quote').textContent=reported?'This answer is hidden. Thanks for reporting it.':text;
    $('#quote').classList.toggle('long',!reported&&text.length>280);
    $('#rate').hidden=reported;
    $('#rep').hidden=reported;
    document.querySelectorAll('[data-r]').forEach(b=>{
      const n=+b.dataset.r;
      b.classList.toggle('on',n===0?r===0:(r!==null&&n<=r));
    });
    document.querySelectorAll('[data-u]').forEach(b=>b.classList.toggle('on',b.dataset.u===u));
    $('#nx').disabled=!reported&&(r===null||!u);
  };
  document.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{r=+b.dataset.r;paint()});
  document.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{u=b.dataset.u;paint()});
  $('#nx').onclick=()=>{
    if(!reported)S.answers[s.id].rated={stars:r,understood:u};
    save();go('bridge');
  };

  $('#rep').onclick=()=>{$('#sheet').hidden=false};
  $('#cx').onclick=()=>{$('#sheet').hidden=true};
  document.querySelectorAll('#sheet .opt:not(#cx)').forEach(b=>b.onclick=()=>{
    S.reports++;save();
    $('#sheet').hidden=true;reported=true;paint();
  });
  paint();
}
