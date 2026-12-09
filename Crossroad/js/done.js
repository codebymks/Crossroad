/* pages/done.html: score after the last statement */
if(boot({tab:'play',step:'done'})){
  const rated=Object.values(S.answers).filter(a=>a.rated);
  const understood=rated.filter(a=>a.rated.understood!=='No').length;
  $('#score').textContent=understood+'/'+rated.length;
  $('#gi').onclick=()=>go('reactions');
  $('#rs').onclick=resetDemo;
}
