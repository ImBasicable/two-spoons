PLAY.cafe=(t,x)=>{const I=PL_cafe.items;if(t.mk.host){A('vj',null,{v:sc()});return 2.4}
 if(t.ff){A('cfood');return .7}
 let i=t.w.findIndex(w=>w.b>.7);if(i>=0){A('cstir',null,{w:i});return .8}
 i=t.w.findIndex(w=>w.n<=1);if(i>=0){A('cfill',null,{w:i});return .5}
 if(t.dt.length&&t.cl<3){A('ctray',null,{i:t.dt[0].i});return .55}
 const g=t.gs[0];if(g){const k=g.o.findIndex(o=>o.q<0);if(k<0){A('csrv',null,{g:g.id});return .8}const o=g.o[k],w=t.w.findIndex(w=>w.n>0&&(o.k?w.k===o.k:I[w.k].ty===o.ty)&&(slip()||!PL_cafe.no(g,w.k)));if(w>=0){A('cput',null,{g:g.id,o:k,w,q:sc()});return 1.9}if(!o.k){A('csafe',null,{g:g.id,o:k});return .9}const f=t.w.findIndex(w=>w.k===o.k);A('cfill',null,{w:f});return .5}
 if(t.sp.length){A('cmop',null,{i:t.sp[0].i});return .35}if(t.dt.length){A('ctray',null,{i:t.dt[0].i});return .5}
 i=t.w.findIndex(w=>w.b>.4);if(i>=0){A('cstir',null,{w:i});return .8}if(t.q<=0&&t.bt>4&&!t.gs.length){A('cbell');return .8}return .3};
PLAY.cafe.shop=(x,w)=>{for(let d=0;d<5;d++)if(Math.random()<.3)A('cauto',null,{w,d});for(const[L,c]of[[PL_cafe.TR,'t'],[PL_cafe.BE,'b']])for(let i=1;i<L.length;i++)if(!x.got[c+i]&&wRank(w)>=L[i].r&&L[i].c<S.coins*.2){A('cdes',null,{w,k:c+i});break}};
