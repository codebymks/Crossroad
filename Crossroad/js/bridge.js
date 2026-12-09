/* pages/bridge.html: a real DR article about the topic */
if(boot({tab:'play',step:'bridge',needsCur:true})){
  const p=BRIDGE[stmt().id];
  $('#bType').textContent=LABEL[p.t];
  $('#bTitle').textContent=p.title;
  $('#bLen').textContent=p.len;
  $('#open').href=p.url;
  $('#nx').onclick=()=>go('reveal');
}
