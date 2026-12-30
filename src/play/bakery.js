{const B=PL_bakery,sk=()=>(1-SKILL)*(Math.random()-.25);
PLAY.bakery=(t,x)=>{const m=t.mk.host;if(m){A('vj',null,{v:sc()});return 2.4}
 let i=t.ov.findIndex(o=>o&&o.b>=.96+sk()*1.1);if(i>=0&&B.stock(t)<B.cap()){A('kout',null,{i});return .7}
 const g=t.gs.slice().sort((a,b)=>a.pat-b.pat).find(g=>g.l.some(o=>!o.k&&B.take(o.w,t)));if(g){A('ksell',null,{g:g.id});return .7}
 i=t.rz.findIndex(p=>p&&p.v>=.95+sk()*1.1);if(i>=0&&t.wo.length<2){A('kfin',null,{i});return .6}
 const c=t.gs.find(g=>g.ck);if(c&&t.gs.every(g=>g.ck||g.pat>.35)){const w=c.ck;A('kbase',null,{i:slip()?0:w.b});A('kpaint',null,{p:'BKKVVgg'});for(let j=0;j<w.n;j++)A('kput',null,{p:String.fromCharCode(65+(slip()?rnd(24):w.k))+B.ch(12+j*8)+B.ch(20+j%3*10)});A('kput',null,{p:'MZZ'});A('kput',null,{p:'AZF'});if(!x.des.length)A('ksave');A('kdone',null,{g:c.id});return 11}
 if(!t.fed){A('kfeed');return .6}
 if(t.wr.length+t.wo.length<2&&B.stock(t)<B.cap()*.8){const n={};for(const k of x.board)n[k]=2-((t.wi[k]||{}).n||0)-[...t.rz,...t.ov,...t.wr,...t.wo].filter(p=>p&&p.k===k).length*4;for(const g of t.gs)for(const o of g.l)if(!o.k){if(n[o.w]!==undefined)n[o.w]+=1.2;else for(const k of x.board)if(o.w==='~sweet'&&B.isSweet(k)||o.w==='~bread'&&B.isBread(k)||o.w==='~warm')n[k]+=.5}const k=x.board.slice().sort((a,b)=>n[b]-n[a])[0];if(n[k]>0){A('kmk',null,{id:k});return .8}}return .4};
PLAY.bakery.shop=(x,w)=>{const op=vOpen('bakery').sort((a,b)=>B.items[b].v-B.items[a].v),nw=op.filter(k=>!x.made[k]).slice(-2);for(const k of [...nw,...op.slice(0,2)])if(!x.board.includes(k))A('kboard',null,{w,k});if(x.st.n==='Bubbles')A('kname',null,{w,v:'  Sir <b>Bub</b>  🍞 Loaf-Alot the Third'})}}
