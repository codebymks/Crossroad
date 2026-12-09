/* index.html: the sign-up form */
if(boot({chrome:false,needsUser:false})){
  const fill=(id,list)=>{$(id).insertAdjacentHTML('beforeend',list.map(x=>`<option>${x}</option>`).join(''))};
  fill('#gen',GENDERS);fill('#age',AGES);fill('#reg',REGIONS);
  $('#go').onclick=()=>{
    const f={em:$('#em').value.trim(),gen:$('#gen').value,age:$('#age').value,reg:$('#reg').value,c1:$('#c1').checked};
    let bad=false;
    const mark=(id,ok)=>{$(id).style.outline=ok?'':'2px solid var(--red)';if(!ok)bad=true};
    mark('#em',/.+@.+\..+/.test(f.em));mark('#gen',!!f.gen);mark('#age',!!f.age);mark('#reg',!!f.reg);
    $('.chk').style.color=f.c1?'':'var(--red)';if(!f.c1)bad=true;
    if(bad)return;
    S.user={email:f.em,consentMap:true,gender:f.gen,age:f.age,region:f.reg,consentNotify:true};
    save();go('swipe');
  };
}
