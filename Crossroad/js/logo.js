/* ---------- LOGO: the Dannebrog cross as a crossroad, people arriving from below and from the right ---------- */
const LOGO=(()=>{
 // Three-quarter view: the Dannebrog (red field, white cross) lies as a slab, seen from the side and slightly above.
 // White bars = roads. People stand upright and are drawn in side profile.
 const A=.779,B=.45,OX=95,OY=8,T=7;
 const P=(gx,gy)=>[A*(gx-gy)+OX,B*(gx+gy)+OY];
 const pt=a=>a.map(n=>n.toFixed(1)).join(',');
 // Black silhouettes. The car has a clear front (long hood, headlight) at +x and a short boxy rear at -x.
 const car='<path d="M-9.4 -2.4 V-5.4 Q-9.4 -6.4 -8 -6.6 L-5.6 -6.9 L-4.4 -10.5 H.6 L4.2 -6.9 L8 -6.2 Q9.6 -5.8 9.6 -4.2 V-2.4 Z" fill="url(#cb)"/><path d="M-5 -7.2 L-4.1 -9.9 H-1.2 V-7.2Z M-.4 -7.2 V-9.9 H.4 L3.4 -7.2Z" fill="#aab2b9"/><rect x="-9.5" y="-3.5" width="19.1" height="1.1" fill="#000" opacity=".6"/><rect x="8.6" y="-5.6" width="1.2" height="1.3" rx=".4" fill="#e9e9e9"/><circle cx="-5.5" cy="-2.3" r="2.5" fill="#050505"/><circle cx="-5.5" cy="-2.3" r="1.2" fill="#9aa0a6"/><circle cx="5.5" cy="-2.3" r="2.5" fill="#050505"/><circle cx="5.5" cy="-2.3" r="1.2" fill="#9aa0a6"/>';
 const walk=()=>'<g stroke="#111" stroke-linecap="round" fill="none"><path d="M0 -7.5 L-2.8 0 M0 -7.5 L2.6 -.4" stroke-width="2"/><path d="M0 -7.8 L0 -13" stroke-width="3.2"/><path d="M0 -12 L2.6 -8.6" stroke-width="1.8"/></g><circle cx=".4" cy="-15.6" r="2.4" fill="#111"/>';
 const bike=()=>'<g fill="none" stroke="#111" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="-6" cy="-4.2" r="4"/><circle cx="6" cy="-4.2" r="4"/><path d="M-6 -4.2 L-3 -9 H4 L6 -4.2 M-1 -4.2 L-3 -9 M-1 -4.2 L4 -9"/></g><path d="M-3 -9.6 L1.8 -14 L4.2 -10.2" stroke="#111" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-.6 -4.6 L1.4 -8.6" stroke="#111" stroke-width="2" stroke-linecap="round"/><circle cx="2.8" cy="-16.3" r="2.3" fill="#111"/>';
 // [shape, flag x, flag y, size, road] - everyone is on the centre line of a white stripe, heading towards the middle.
 // 'v' = vertical stripe (coming from below, heading up-right) · 'h' = horizontal stripe (coming from the right, heading up-left)
 const people=[[walk(),55,78,.85,'v'],[bike(),55,102,.85,'v'],[walk(),73,56,.85,'h'],[bike(),92,56,.85,'h'],[car,126,56,2,'h']]
   .map(f=>({f,p:P(f[1],f[2]),d:f[1]+f[2]})).sort((a,b)=>a.d-b.d)
   .map(({f,p})=>{
     const face=f[4]==='v'?1:-1, k=f[3], a=face*.866*k, b=a*(f[4]==='v'?-.577:.577);
     return `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) matrix(${a.toFixed(3)} ${b.toFixed(3)} 0 ${k} 0 0)"><g>${f[0]}</g></g>`}).join('');
 const c=[P(0,0),P(150,0),P(150,112),P(0,112)];
 const face=(a,b)=>`<polygon points="${pt(a)} ${pt(b)} ${pt([b[0],b[1]+T])} ${pt([a[0],a[1]+T])}" fill="#111"/>`;
 return `<svg viewBox="0 0 220 138" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Crossroad">
 <defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset="1" stop-color="#050505"/></linearGradient><linearGradient id="pg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#555"/><stop offset=".55" stop-color="#0a0a0a"/><stop offset="1" stop-color="#000"/></linearGradient><radialGradient id="hg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#666"/><stop offset=".6" stop-color="#0a0a0a"/><stop offset="1" stop-color="#000"/></radialGradient></defs>
 ${face(c[3],c[2])}${face(c[2],c[1])}
 <g transform="matrix(${A} ${B} ${-A} ${B} ${OX} ${OY})">
  <rect width="150" height="112" fill="#e2001a"/>
  <rect x="44" width="22" height="112" fill="#fff"/><rect y="45" width="150" height="22" fill="#fff"/>
  <rect x="1" y="1" width="148" height="110" fill="none" stroke="#111" stroke-width="2" vector-effect="non-scaling-stroke"/>
 </g>
 ${people}
</svg>`;
})();
