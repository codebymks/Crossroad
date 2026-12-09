/* pages/swipe.html: swipe right for Yes, left for No */
if(boot({tab:'play',step:'swipe'})){
  if(S.idx>=STATEMENTS.length){go('done')}
  else{
    S.cur=null;save();
    const s=stmt(),nx=STATEMENTS[S.idx+1];
    const card=$('#top');
    $('#stmt').textContent=s.text;
    if(!nx)$('#back').remove();

    let x0=null,dx=0;
    const stY=card.querySelector('.stamp.y'),stN=card.querySelector('.stamp.n');
    const move=()=>{card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;stY.style.opacity=Math.max(0,dx/90);stN.style.opacity=Math.max(0,-dx/90)};
    const fly=v=>{
      card.style.transition='transform .3s,opacity .3s';
      card.style.transform=`translateX(${v==='yes'?500:-500}px) rotate(${v==='yes'?25:-25}deg)`;card.style.opacity=0;
      setTimeout(()=>{S.cur={vote:v};save();go('why')},230);
    };
    card.onpointerdown=e=>{x0=e.clientX;card.setPointerCapture(e.pointerId);card.style.transition='none'};
    card.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;move()};
    card.onpointerup=()=>{if(x0===null)return;x0=null;card.style.transition='transform .25s';
      if(dx>90)fly('yes');else if(dx<-90)fly('no');else{dx=0;move()}};
    $('#by').onclick=()=>{dx=1;fly('yes')};
    $('#bn').onclick=()=>{dx=-1;fly('no')};
  }
}
