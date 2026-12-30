PLAY.fast=(t,x)=>{const P=PL_fast,I=P.items;if(t.mk.host){A('vj',null,{v:sc()});return 2.4}
 const b=t.bk.findIndex(b=>b&&b.t>=P.fryT()+(slip()?P.gold()+1:.3));if(b>=0){A('flift',null,{b});return .5}
 const r=t.gs.find(g=>g.ph==='make'&&g.o.every(o=>o.q>=0));if(r){A('fbag',null,{g:r.id,q:sc(),toy:slip()?-1:r.toy});return 2}
 const f=t.bk.indexOf(0);if(f>=0)for(const g of t.gs)for(let i=0;i<g.o.length;i++)if(g.o[i].in&&g.o[i].q<0&&I[g.o[i].k].st==='f'&&!t.bk.some(z=>z&&z.g===g.id&&z.o===i)){A('ffry',null,{b:f,g:g.id,o:i});return .5}
 const s=t.gs.find(g=>g.ph==='say');if(s&&(t.gs[0]===s||Math.random()<.5)){if(s.ln.some(w=>!w[1])&&!s.ag&&Math.random()<.4){A('fagain',null,{g:s.id});return 1.2}const o=s.o.find(o=>!o.in);A('ftap',null,{g:s.id,k:slip()?choose(t.mn):o.f?t.mn.find(k=>I[k].f===o.f):o.k});return .9}
 for(const g of t.gs)for(let i=0;i<g.o.length;i++){const o=g.o[i];if(!o.in||o.q>=0)continue;const k=I[o.k];if(k.st==='b'){A('fput',null,{g:g.id,o:i,q:sc()});return 1.2+k.ly.length*.45}if(k.st==='d'){A('fput',null,{g:g.id,o:i,q:sc()});return 1.6}if(k.st==='c'){A('fcold',null,{g:g.id,o:i});return .4}}
 return .2};
PLAY.fast.shop=(x,w)=>{A('ftoy',null,{w,p:'b',i:3})};
