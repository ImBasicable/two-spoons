PLAY.haunt=(t,x)=>{const P=PL_haunt,m=t.mk.host,O=t.ov;if(m){A('vj',null,{v:sc()});return 2.2}if(t.rn[0]){A('hcat',null,{i:t.rn[0].i});return .75+(1-SKILL)*.8}
 if(O.m){A('hmood',null,{k:slip()?1+rnd(3):O.m});return .7}const s=O.s.find(s=>s.t>=s.T+(1-SKILL)*Math.random()*12);if(s){A('hout',null,{g:s.g});return .6}
 const r=t.gs.find(g=>g.st===4&&!g.hid);if(r){A('hserve',null,{g:r.id});return .6}const v=t.gs.find(g=>g.po>=0&&!g.hid&&t.vi.some(q=>q.k===g.po));if(v){A('hpot',null,{g:v.id});return .6}
 const p=t.gs.find(g=>g.st===2&&(P.fam[P.items[g.k].f][2]!=='oven'||O.s.length<P.ovenN()));if(p){A('hput',null,{g:p.id});return .6}if(t.cu[0]){A('hcut',null,{i:t.cu[0].i});return .6}const c=t.cd.findIndex(v=>v<.1);if(c>=0){A('hlit',null,{i:c});return .5}
 const g=t.gs.filter(g=>!g.st).sort((a,b)=>a.pat-b.pat)[0];if(g&&t.gs.filter(q=>q.st===1).length<P.actN()){A('vs',null,{g:g.id});return .6}A('hstir',null,{v:P.potions[t.ca.k].seq[t.ca.i]*(slip()?-1.6:1.6)});return .45};
