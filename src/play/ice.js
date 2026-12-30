{const Y=PL_ice;PLAY.ice=(t,x)=>{const m=t.mk.host;if(m){A('vj',null,{v:sc()});return 2.7}
 const b=t.bn.find(b=>b.fz>0);if(b){A('irub',null,{i:b.i});return .4}if(t.tp>.6+(1-SKILL)*.3){A('icool');return .3}
 const n={};for(const g of t.gs)if(!g.busy)for(const k of g.o.so?[g.o.so]:g.o.l)n[k]=(n[k]||0)+1;const g=t.gs.slice().sort((a,b)=>a.pat-b.pat).find(g=>!g.busy&&!Y.lack(g.o,t));if(g){A('igo',null,{g:g.id});return .7}
 const k=x.board.find(k=>(n[k]||0)>(t.tb[k]||{n:0}).n);if(k){A('ichurn',null,{id:k});return .7}
 if(t.lb===undefined||t.t-t.lb>70){const l=Object.keys(Y.items).filter(k=>Y.items[k].rank<=wRank('ice')&&!Y.known(k));t.lb=t.t;if(l.length){const q=Y.items[choose(l)];A('ilab',null,{b:q.b,k:q.k2,k2:q.k});return 6}}
 const e=x.board.slice().sort((a,b)=>(t.tb[a]||{n:0}).n-(t.tb[b]||{n:0}).n)[0];if((t.tb[e]||{n:0}).n<4){A('ichurn',null,{id:e});return .7}if(t.tp>.35){A('icool');return .3}return .4};
PLAY.ice.shop=(x,w)=>{const l=Object.keys(Y.items).filter(Y.known).sort((a,b)=>Y.items[b].v-Y.items[a].v);for(const k of l.slice(0,3))if(!x.board.includes(k))A('iboard',null,{w,k})}}
