{const Q=PL_boba;PLAY.boba=(t,x)=>{const m=t.mk.host;if(m){A('vj',null,{v:sc()});return 2.6}const to=Q.tolP(),slip=()=>Math.random()>SKILL;
 for(let i=0;i<t.pots.length;i++){const p=t.pots[i];if(p&&p.v>=1&&!(slip()&&p.v<1.2)){A('obpot',null,{i});return .5}if(p&&p.v<1-to&&p.s>.7&&!slip()){A('obpot',null,{i});return .4}}
 const e=t.pots.findIndex(p=>!p);if(e>=0&&x.board.some(Q.isP)&&t.pl.n<6&&!t.pots.some(Boolean)){A('obpot',null,{i:e});return .5}
 const l=t.gs.slice().sort((a,b)=>a.pat-b.pat),g=l.find(g=>!g.busy&&!Q.lack(g,t));if(g){A('obgo',null,{g:g.id});return .7}
 const b=l.find(g=>!g.busy&&Q.lack(g,t)==='tea');if(b){A('obtea',null,{i:Q.items[b.o.d].t});return .7}
 const i=Q.teaB(x).sort((a,b)=>(t.tea[a]||{n:0}).n-(t.tea[b]||{n:0}).n)[0];if((t.tea[i]||{n:0}).n<4){A('obtea',null,{i});return .7}return .4};
PLAY.boba.shop=(x,w)=>{const l=Object.keys(Q.items).filter(Q.know).sort((a,b)=>Q.items[b].v-Q.items[a].v),nw=l.filter(k=>!x.made[k]);for(const k of[...nw.slice(0,2),...l.slice(0,2)])if(!x.board.includes(k))A('obboard',null,{w,k});if(Q.day()!==x.sl)A('obsleeve',null,{w,i:Q.day()})}}
