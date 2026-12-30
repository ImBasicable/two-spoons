PLAY.tdh=(t,x)=>{const P=PL_tdh;if(t.mk.host){A('vj',null,{v:sc()});return 2.6}
 if(t.ph==='come'){const c=t.gs.find(g=>g.coat);if(c){A('dcoat',null,{g:c.id});return .6}if(t.bd<0){A('dchalk');return .4}return .3}
 if(t.pl&&t.pl.st){A('dpush');return .5}
 if(t.ph==='cook'){A('dcook');return .5}
 if(t.ph==='serve'&&!t.pl){const g=t.gs.find(g=>!g.s);if(g){A('dgive',null,{g:g.id,q:sc()});return 1.6}}
 const q=t.tk[0];if(q){const a=t.gs.find(g=>g.id===q.a),b=t.gs.find(g=>g.id===q.b);A('dtalk',null,{i:q.id,k:slip()||!a||!b?choose(q.o):q.o.slice().sort((m,n)=>P.liked(a,b,n)-P.liked(a,b,m))[0]});return 1.8}
 if(t.ph==='call'&&t.p>=P.zone()[0]+(slip()?.4:.05)){A('dring');return .5}
 if(t.bd<0){A('dchalk');return .4}return .2};
PLAY.tdh.shop=(x,w)=>{A('dauto',null,{w});for(let i=1;i<PL_tdh.CH.length;i++)if(!x.got[i]&&wRank(w)>=PL_tdh.CH[i].r&&PL_tdh.CH[i].c<S.coins*.2){A('dchalk',null,{w,i});break}};
