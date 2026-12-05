/* ---------- the crescent at the seeker's place: when the new month's hilal can be seen after sunset (Odeh's criterion, naked eye),
   from low-precision positions of the sun and the moon (Meeus ch. 25 and 47, main terms). ---------- */
const HL_R=Math.PI/180,hlSin=d=>Math.sin(d*HL_R),hlCos=d=>Math.cos(d*HL_R),hlN=d=>((d%360)+360)%360;
function hlJD(ms){return ms/864e5+2440587.5}
function hlSun(jd){const T=(jd-2451545)/36525,L0=hlN(280.46646+36000.76983*T),M=hlN(357.52911+35999.05029*T),
  C=(1.914602-0.004817*T)*hlSin(M)+(0.019993-0.000101*T)*hlSin(2*M)+0.000289*hlSin(3*M),Om=125.04-1934.136*T,lon=hlN(L0+C-0.00569-0.00478*hlSin(Om));
  return {lon,lat:0,dist:149598000*(1.000001018*(1-0.016708634*0.016708634)/(1+0.016708634*hlCos(M+C)))}}
function hlMoon(jd){const T=(jd-2451545)/36525,Lp=hlN(218.3164477+481267.88123421*T),D=hlN(297.8501921+445267.1114034*T),M=hlN(357.5291092+35999.0502909*T),
  Mp=hlN(134.9633964+477198.8675055*T),F=hlN(93.272095+483202.0175233*T),E=1-0.002516*T;
  const LR=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],
   [2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],
   [0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],
   [4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],
   [2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056]];
  const B=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200]];
  let sl=0,sr=0,sb=0;for(const [d,m,mp,f,l,r] of LR){const e=Math.abs(m)===1?E:Math.abs(m)===2?E*E:1,a=d*D+m*M+mp*Mp+f*F;sl+=l*e*hlSin(a);sr+=r*e*hlCos(a)}
  for(const [d,m,mp,f,b] of B){const e=Math.abs(m)===1?E:1;sb+=b*e*hlSin(d*D+m*M+mp*Mp+f*F)}
  const A1=119.75+131.849*T,A2=53.09+479264.29*T,A3=313.45+481266.484*T;sl+=3958*hlSin(A1)+1962*hlSin(Lp-F)+318*hlSin(A2);sb+=-2235*hlSin(Lp)+382*hlSin(A3)+175*hlSin(A1-F)+175*hlSin(A1+F)+127*hlSin(Lp-Mp)-115*hlSin(Lp+Mp);
  return {lon:hlN(Lp+sl/1e6),lat:sb/1e6,dist:385000.56+sr/1000}}
/* ecliptic → local horizon (geocentric altitude/azimuth) */
function hlHor(o,jd,lat,lng){const T=(jd-2451545)/36525,eps=23.439291-0.0130042*T,ra=Math.atan2(hlSin(o.lon)*hlCos(eps)-Math.tan(o.lat*HL_R)*hlSin(eps),hlCos(o.lon))/HL_R,
  dec=Math.asin(hlSin(o.lat)*hlCos(eps)+hlCos(o.lat)*hlSin(eps)*hlSin(o.lon))/HL_R,gmst=hlN(280.46061837+360.98564736629*(jd-2451545)),H=gmst+lng-ra,
  alt=Math.asin(hlSin(lat)*hlSin(dec)+hlCos(lat)*hlCos(dec)*hlCos(H))/HL_R,az=hlN(Math.atan2(hlSin(H),hlCos(H)*hlSin(lat)-Math.tan(dec*HL_R)*hlCos(lat))/HL_R+180);return {alt,az}}
/* the sunset (UTC ms) of local date D at (lat,lng) */
function hlSunset(D,lat,lng){let t=Date.parse(D+'T12:00:00Z')-lng/15*36e5+5*36e5;for(let k=0;k<6;k++){const s=hlHor(hlSun(hlJD(t)),hlJD(t),lat,lng).alt,s2=hlHor(hlSun(hlJD(t+6e4)),hlJD(t+6e4),lat,lng).alt;t+=((-0.833-s)/(s2-s))*6e4}return t}
/* the evening of date D: has the conjunction passed, and can the crescent be seen? (Odeh 2004: V = ARCV − f(W); ≥5.65 naked eye) */
function hlEve(D,lat,lng){const ts=hlSunset(D,lat,lng),jd=hlJD(ts),S=hlSun(jd),M=hlMoon(jd),el=hlN(M.lon-S.lon);if(el>180)return {after:false};
  const moonTopo=t=>{const j=hlJD(t),m=hlMoon(j),h=hlHor(m,j,lat,lng),hp=Math.asin(6378.14/m.dist)/HL_R;return {h,alt:h.alt-hp*hlCos(h.alt),m}};
  let lag=0;for(let t=ts;t<ts+4*36e5;t+=12e4){if(moonTopo(t).alt<-0.833+0.27){lag=(t-ts)/6e4;break}}
  if(lag<=0)return {after:true,vis:false,lag:0};
  const tb=ts+lag*4/9*6e4,j=hlJD(tb),mt=moonTopo(tb),sh=hlHor(hlSun(j),j,lat,lng),s=hlSun(j),
    arcl=Math.acos(hlSin(s.lat)*hlSin(mt.m.lat)+hlCos(s.lat)*hlCos(mt.m.lat)*hlCos(mt.m.lon-s.lon))/HL_R,
    sd=0.27245*(Math.asin(6378.14/mt.m.dist)/HL_R)*60*(1+hlSin(mt.alt)*hlSin(Math.asin(6378.14/mt.m.dist)/HL_R)),W=sd*(1-hlCos(arcl)),
    arcv=mt.alt-sh.alt,V=arcv-(-0.1018*W**3+0.7319*W**2-6.3226*W+7.1651);
  return {after:true,vis:V>=5.65,V,lag,arcv,W,arcl}}
/* the first day of the month whose Umm al-Qura start is uq, at (lat,lng): the day after the first evening the crescent is seen;
   if it is not seen on the first evening after the conjunction, the month before is completed to thirty days */
function hlStart(uq,lat,lng){let d=addDays(uq,-3);for(let i=0;i<6;i++,d=addDays(d,1)){const e=hlEve(d,lat,lng);if(!e.after)continue;return addDays(d,e.vis?1:2)}return uq}
