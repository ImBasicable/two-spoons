let HL=null;
PLAY.hotel=(t,x)=>{const P=PL_hotel,m=t.mk.host,l=t.lf,sp=P.SP();if(HL&&l.d){A('lift',null,{d:0});HL=null;return .35}
 if(m){A('vj',null,{v:sc()});return m.js[m.s.length]==='hotel_find'?2.4:2.6}
 const ride=f=>{const d=f-l.y;if(Math.abs(d)<.03)return .3;const s=SKILL>.8?.07:.3,T=Math.max(.05,Math.abs(d)/sp+(Math.random()-.5)*s);A('lift',null,{d:Math.sign(d)});HL=1;return T},f=P.at(t);
 if(Math.abs(l.v)>.06)return .2;const go=t.tr.map(q=>t.gs.find(g=>g.id===q.g)).filter(Boolean).filter(g=>!g.busy);
 if(f<0)return ride(Math.round(l.y));
 if(f>0){const g=go.find(g=>P.floorOf(g)===f);if(g){A('hgo',null,{g:g.id});return .6}const s=Object.keys(t.ms).find(s=>!t.ms[s].b&&1+Math.floor(s/4)===f);if(s){A('htidy',null,{s:+s});return .6}if(go.length)return ride(P.floorOf(go.slice().sort((a,b)=>Math.abs(P.floorOf(a)-l.y)-Math.abs(P.floorOf(b)-l.y))[0]));return ride(0)}
 const lid=t.tr.find(q=>!q.lid&&!q.od);if(lid){A('hlid',null,{g:lid.g});return .3}if(t.ct.length&&t.tr.length<P.CAP()){A('hload',null,{g:t.ct[0].g});return .4}
 const c=t.gs.filter(g=>P.where(t,g)==='cook').sort((a,b)=>a.pat-b.pat)[0],urgent=go.some(g=>g.pat<.45);if(c&&t.tr.length<P.CAP()&&!urgent){A('vs',null,{g:c.id});return .7}
 if(go.length)return ride(P.floorOf(go.slice().sort((a,b)=>a.pat-b.pat)[0]));const s=Object.keys(t.ms).find(s=>!t.ms[s].b);if(s)return ride(1+Math.floor(s/4));return .4};
PLAY.hotel.shop=x=>{PL_hotel.themes.forEach((q,i)=>{if(i&&!x.th[i]&&q.rank<=wRank('hotel')&&S.coins>q.p*4){A('hrt',null,{w:'hotel',i});for(let f=1;f<=PL_hotel.NF();f++)A('hset',null,{w:'hotel',f,i})}})};
