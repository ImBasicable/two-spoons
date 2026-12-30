{const L=PL_tabletop,F=L.fam;PLAY.tabletop=(t,x)=>{const m=t.mk.host,p=t.pl.host||{x:480,y:506,q:[],h:[]};if(m){A('vj',null,{v:sc()});return 1.6}if(p.q.length)return .25;
const dumb=Math.random()>.3+SKILL*.7,dst=g=>{const[a,b]=L.stand(g.seat);return Math.hypot(a-p.x,b-p.y)/300},l=t.gs.filter(g=>L.need(g)),f=l.filter(g=>L.need(g)==='flip').sort((a,b)=>b.c-a.c)[0];
if(f&&!dumb){const w=(.52-f.c)*F[f.f][5]-dst(f);if(w<=.15){A('tgo',null,{g:f.id});return .3}if(w<.8)return .15}
const s=l.filter(g=>L.need(g)!=='flip').sort((a,b)=>(a.st==='fire'?-1:0)-(b.st==='fire'?-1:0)||a.pat-b.pat);if(s[0]){const w=s.filter(g=>g.st==='want'&&!p.h.some(h=>h[0]===g.id));if(s[0].st==='want'&&w[1]&&p.h.length<L.hands()-1){A('tpick',null,{g:w[0].id});A('tpick',null,{g:w[1].id})}A('tgo',null,{g:s[0].id});return .7}if(f&&dumb)A('tgo',null,{g:f.id});return .4};
PLAY.tabletop.shop=(x,w)=>{const o=L.open(),i=rnd(L.tables());A('tset',null,{w,i,k:choose(o)})}}
