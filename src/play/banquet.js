PLAY.banquet=(t,x)=>{const P=PL_banquet,f=t.f,m=t.mk.host;if(m){A('vj',null,{v:sc()});return m.x?2.6:2.1}if(!f)return .3;
 for(let i=0;i<6;i++){const p=t.po[i];if(!p)continue;if(P.want(p)>=0&&!slip()){A('bstir',null,{i});return .5}if(p.t>=p.T+(1-SKILL)*Math.random()*6){A('btake',null,{i});return .6}}
 if(f.ph==='cook'){const k=f.m[f.i],nd=t.gs.filter(g=>g.sv<=f.i&&!t.ru.some(r=>r.g===g.id));if(nd.length&&(t.ru.length||P.stock(t,k)>=nd.length)){const g=nd.sort((a,b)=>P.walk(b.seat)-P.walk(a.seat))[0],mx0=Math.max(0,...t.ru.map(r=>r.t));if(!t.ru.length||mx0<=P.walk(g.seat)+.12+(1-SKILL)*(Math.random()*4-1))if(P.stock(t,k)>0){A('bgo',null,{g:g.id});return .02}if(t.ru.length)return .02}}
 if(VEN.banquet.free(t)>0){const k=f.m.find((k,i)=>i>=f.i&&i<=f.i+1&&P.stock(t,k)+P.batches(t,k)*(4+vup('batch'))<(i===f.i?P.need(t):t.gs.length));if(k){A('vs',null,{id:k});return .7}}
 if(f.ph==='eat'&&t.toast){A('btoast');return .6}if(f.ph==='eat'&&t.dance){A('bdance');return .6}
 if(t.ck.length<f.ti){A('bdrop',null,{v:P.topX(t.ck)*.7+(Math.random()-.5)*(.25+(1-SKILL)*1.3)});return 2.2}
 if(f.ph==='cake'){A('bcake');return 1}if(f.ph==='eat'){A('bfeast');return .6}return .3};
PLAY.banquet.shop=(x,w)=>{const P=PL_banquet;for(let i=P.con.length-1;i>=0;i--)if(P.con[i].rank<=wRank(w)&&x.bk.length<P.deskN()&&!x.bk.some(b=>b.c===i)&&Math.random()<.4)A('bqbook',null,{w,c:i});x.bk.forEach((b,i)=>A('bqth',null,{w,i,v:P.con[b.c].th}))};
