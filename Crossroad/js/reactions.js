/* pages/reactions.html: anonymous ratings of your reasoning */
if(boot({tab:'reactions'})){
  const label={Yes:'Understood',Partly:'Partly',No:'Not yet'};
  const render=()=>{
    S.seen=S.inbox.length;save();updateBadge();
    const items=S.inbox.slice().reverse();
    $('#list').innerHTML=items.length?items.map(r=>`<div class="box">
      <div class="mini r-title">${esc(STATEMENTS.find(x=>x.id===r.id).text)}</div>
      <div class="quote clamp r-quote">${esc(r.my)}</div>
      <div class="r-foot">
        <span class="r-stars">${'★'.repeat(r.stars)}<span>${'★'.repeat(5-r.stars)}</span></span>
        <span class="chip ${r.understood==='No'?'no':'yes'}">${label[r.understood]}</span>
      </div></div>`).join(''):'<div class="empty">No reactions yet.</div>';
  };
  document.addEventListener('inbox',render);
  $('#rs').onclick=resetDemo;
  render();
}
