// ---------- runs after every place has added its food ----------
{const l=STICK.find(q=>q[0]==='recipes')[2],g0=STICK.find(q=>q[0]==='gilded')[2];l[l.length-1]=MENUS.length;g0[g0.length-1]=MENUS.length}
WKEYS.sort((a,b)=>MODES[a][1]-MODES[b][1]);
// two upgrades every hands-on place shares: a prep cook who starts a job for you, and a warm tray that keeps an extra perfect portion
for(const w of WKEYS)if(!['take','farm','fac'].includes(w)&&WD[w]){WD[w].ups.prep9=['Prep cook','Sometimes the first step of a job is already done',growth(450,2,10),l=>l?l*6+'% of longer jobs':'Nobody yet','onion'];WD[w].ups.hold9=['Holding tray','A perfect job can leave an extra portion, ready the next time you make the same thing',growth(600,2.1,10),l=>l?l*4+'% chance, keeps '+(1+Math.floor(l/3)):'No tray yet','s:'+Object.keys(WD[w].slots)[0]]}
WD.fac.ups.boss9=['Line manager','Looks at your contracts and restocks what is missing',growth(1200,2.2,10),l=>l?'One crate every '+(46-l*3)+' seconds':'Nobody yet'];
