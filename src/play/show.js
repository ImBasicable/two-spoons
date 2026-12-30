PLAY.show=(t,x)=>{const P=PL_show,m=t.mk.host,r=t.r;if(t.cam&&!slip()){A('scam',null,{i:t.cam.i});return .7}if(m){A('vj',null,{v:m.wh?choose([100,92,84,76,68,60]):sc()});return m.wh?3:m.carry?3.6:2.3}
 if(t.sb.host){A('sfix');return .3}const f=t.gs.filter(g=>!g.busy&&(g.ty!=='bite'||t.sm>0)).sort((a,b)=>a.pat-b.pat)[0];
 if(r&&r.ph==='taste'&&!r.sc.host.ca&&P.plates(t,'host').length){A('scarry');return .5}
 if(f&&(!r||r.ph!=='cook'||f.pat<.62)){A('sfan',null,{g:f.id});return .6}if(t.spin&&(!r||r.ph==='cook'&&r.tm>9)){A('swheel');return .6}
 if(r&&r.ph==='cook'&&r.tm>7){const v=k=>P.match(t,k)*.6+P.liking(t,k).reduce((a,b)=>a+b,0)*.5+Math.random()*.4;A('vs',null,{id:r.op.slice().sort((a,b)=>v(b)-v(a))[0]});return .7}if(f){A('sfan',null,{g:f.id});return .6}return .3};
