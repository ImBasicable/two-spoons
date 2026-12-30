// ---------- the restaurant: everything you can find, hire, buy and wear there ----------
// table places: x, y, chairs. They open in this order.
const HSPOT=[[430,322,4],[250,480,2],[610,480,2],[790,322,4],[430,480,4],[250,322,2],[610,322,6],[790,480,4]];
const PASS=[126,374],DOOR=[902,374];
// upgrades: [name, about, prices, effect text]
const growth=(a,k,n)=>Array.from({length:n},(_,i)=>{const v=a*k**i,r=v<1000?10:v<20000?100:1000;return Math.round(v/r)*r});
const HUPS={
 tables:['More tables','Room for more groups',growth(180,2.9,5),l=>3+l+' tables'],
 tray:['Bigger tray','Carry more dishes in one trip',growth(120,3.1,6),l=>2+l+' dishes at once'],
 shoes:['Soft shoes','You two walk faster',growth(90,1.75,12),l=>'+'+l*7+'% speed'],
 candles:['Candlelight','Guests in the restaurant wait longer',growth(140,1.8,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience'],
 plates2:['Good cutlery','Guests eat faster, so tables free up',growth(110,1.9,8),l=>(7*.92**l).toFixed(1)+' seconds to eat'],
 sponge:['Magic sponge','Tables are cleaned faster',growth(80,1.9,8),l=>(1.3*.86**l).toFixed(1)+' seconds to clean'],
 pad:['Quick notepad','Orders are written down faster',growth(80,2.1,5),l=>(1*.8**l).toFixed(1)+' seconds an order'],
 warm:['Warm pass','Finished dishes can wait longer at the kitchen window',growth(200,2.1,7),l=>l?l*12+'% slower while waiting':'Normal waiting'],
 lobby:['Waiting corner','More groups can wait by the door',growth(400,4,3),l=>2+l+' groups at the door'],
 shift:['Staff room','More staff can work on the same night',growth(500,3.3,6),l=>1+l+' on duty'],
 chain:['Good rhythm','Doing the same job in a row pays more',growth(250,2,10),l=>'Chain bonus ×'+(1+l*.25).toFixed(2)],
 bill:['Fancy bill plate','Groups leave more on the table',growth(300,1.75,16),l=>'+'+l*10+'% table money'],
 luck:['Guest book','Special groups visit more often',growth(350,2,10),l=>'+'+l*4+'% special groups'],
 stage:['Little stage','Happy groups leave golden spoons more often',growth(900,2.2,9),l=>1+l+'% per happy group']};
// ---- staff: [name, kind, colour, job, what they say, price, currency] ----
const JOBS={run:'Carries food',note:'Takes orders',mop:'Cleans tables',host:'Seats guests',cheer:'Entertains',cook:'Cooks orders',all:'Does everything'};
const STAFF={
 momo:['Momo','cat','#ffd0a0','run','“I have never dropped a soup. Today.”',0,'c'],
 poppy:['Poppy','bunny','#ffc0d0','note','“And for the small bear?”',600,'c'],
 sudsy:['Sudsy','frog','#8fd8b0','mop','“A clean table is a happy table.”',900,'c'],
 archie:['Archie','bear','#c8a078','host','“Right this way, mind the plant.”',1500,'c'],
 fizz:['Fizz','cat','#a8c8f0','run','“Fast? I invented the hallway.”',4000,'c'],
 melody:['Melody','bunny','#d8b8f0','cheer','“This one is called Soup in B minor.”',25,'s'],
 dot:['Dot','mouse','#e8d0c0','note','“I write small so I can write more.”',9000,'c'],
 pudge:['Pudge','panda','#fffaf4','run','“Slow is smooth. Smooth is dinner.”',16000,'c'],
 bubbles:['Bubbles','mouse','#b8d8f0','mop','“Is that a stain? Hello, stain.”',24000,'c'],
 duke:['Duke','bear','#8a7a90','host','“Table for two? For you, always.”',38000,'c'],
 jazz:['Jazz','frog','#d8c060','cheer','“Croak, but make it smooth.”',60,'s'],
 comet:['Comet','bunny','#fff0a8','run','“Was that a guest or a blur?”',65000,'c'],
 quill:['Quill','cat','#8fa0c8','note','“I remember your order from last spring.”',95000,'c'],
 misty:['Misty','panda','#d0e8f0','mop','“I clean up before you spill.”',140000,'c'],
 maestro:['Maestro','bear','#e8b0a0','cheer','“From the top, with feeling.”',140,'s'],
 olive:['Olive','mouse','#c8d890','cook','“Tiny hat, enormous flavour.”',3000,'c'],
 waffle:['Waffle','bear','#e8c890','run','“Coming through! Hot! So hot!”',30000,'c'],
 pepper:['Pepper','cat','#e8a090','cook','“If it is not on fire, it is not finished.”',45000,'c'],
 belle:['Belle','bunny','#ffe0f0','host','“I saved you the good chairs.”',70000,'c'],
 squeak:['Squeak','mouse','#d8d0e8','mop','“Crumbs fear me.”',110000,'c'],
 truffle:['Truffle','panda','#e8dcd0','cook','“I smelled this order yesterday.”',160000,'c'],
 ziggy:['Ziggy','frog','#a8d8c8','note','“Got it. Got it. Got it. Soup?”',210000,'c'],
 saffron:['Saffron','bunny','#ffc880','cook','“Three stars? I only counted five.”',90,'s'],
 grand:['Grandma Plum','mouse','#c8b0d8','all','“Sit. Eat. I will do the rest.”',400000,'c']};
const STAFF_MAX=30,staffCost=l=>Math.round(220*1.33**l/10)*10;
// ---- groups of guests: [name, sizes, line, table money, rank needed, traits] ----
const GROUPS=[
 ['Hungry friends',[2,3,4],'Whatever smells like that, please.',1,0,''],['On their own',[1],'Just me and my thoughts. And dessert.',1,0,''],['Two on a date',[2],'We do not know where to look.',1.3,0,'together love'],['A small family',[3,4],'He only eats round things.',1.1,0,'spill'],['Old friends',[2,3],'We have not changed. The chairs have.',1.1,1,'slow'],
 ['Birthday party',[4,5,6],'Shh! It is a surprise!',1.6,2,'together sweet party'],['Office lunch',[3,4],'We have eleven minutes.',1.3,3,'fast'],['Book club',[3,4],'Nobody read it. Again.',1.15,4,'slow drink'],['Twins',[2],'The same. / The same.',1.4,5,'same'],['Hikers',[2,3,4],'We walked nine hours for this.',1.2,6,'big'],
 ['First date, nervous',[2],'I like your... chair.',1.5,7,'together love fast'],['Football team',[5,6],'We lost. We are eating about it.',1.4,8,'big'],['Quiet painters',[1,2],'May we draw the soup?',1.3,9,'slow art'],['Kids after school',[3,4],'Do you have anything blue?',1.1,10,'spill sweet'],['Night-shift nurses',[2,3],'Is it breakfast? We think it is breakfast.',1.4,11,'drink'],
 ['Choir practice',[4,5,6],'Dooo. Reee. Meee-nu.',1.35,12,'party'],['Food photographers',[2],'Nobody eat yet. NOBODY EAT YET.',1.7,14,'art together'],['Grandma’s day out',[2,3,4],'You are all too thin.',1.5,15,'slow'],['Spice daredevils',[2,3],'Make it hurt.',1.5,16,'hot'],['The tea circle',[3,4],'Pinkies up, ladies.',1.4,18,'drink slow'],
 ['Wedding planners',[2,3],'Four hundred guests. Kidding. Three.',1.6,20,'fast'],['Travelling circus',[4,5,6],'The bear is with us.',1.7,22,'party spill'],['Rival chefs',[2],'We are only here to... eat.',2,24,'critic'],['Lost tourists',[2,3,4],'Is this the museum?',1.4,26,'weird'],['Pen pals',[2],'You look exactly like your handwriting.',1.6,28,'love together'],
 ['Midnight astronomers',[2,3],'The stars said noodles.',1.6,30,'slow drink'],['Game night crew',[4,5],'Loser pays. It is always Bog.',1.5,33,'big party'],['Royal cousins',[2,3],'We are here in secret. Bow later.',2.4,36,'vip'],['Movie crew',[4,5,6],'And... EAT!',1.8,40,'fast big'],['Golden anniversary',[2],'Fifty years. Same table, please.',2.5,45,'love together slow'],
 ['Pirate reunion',[4,5,6],'Arrr you serving fish?',2,50,'party drink spill'],['Famous band',[4],'No photos. Okay, one photo.',2.6,56,'vip'],['Ghost tour',[3,4],'One of us is not with us.',2.2,62,'weird'],['Chess masters',[2],'I shall take the soup. Check.',2.1,70,'slow same'],['The mayor',[1,2],'The whole town talks about this place.',3,80,'vip critic'],['Two spoons',[2],'We heard this place was made for two.',4,95,'love together vip']];
const TRAIT={together:'Serve them all together',love:'In love',slow:'They take their time',fast:'In a hurry',same:'They want the same dish',spill:'Things will be spilled',party:'Party! Cheers up the room',sweet:'Sweet tooth',drink:'Thirsty',hot:'Want it spicy',weird:'Want something strange',big:'Very hungry',vip:'Very important',critic:'Hard to please',art:'Love pretty food'};
// ---- little things that happen on the floor: [name, coins] ----
const MISHAPS={spill:['Mop the spill',4],napkin:['Pick up the napkin',3],lamp:['Fix the lamp',6],kitten:['Pet the kitten',5],balloon:['Catch the balloon',6],flowers:['Water the flowers',4],coin:['Pick up a lost coin',12],song:['Change the record',5]};
// ---- decoration sets: name, little picture, wall ×2, trim, floor ×2, wood, cloth, accent, wall pattern, floor pattern ----
const THEMES=[
 ['Market cosy','cherry','#ffd9b8','#ffc8a0','#c97a5a','#e0a878','#d09468','#a8683f','#fffaf0','#ff8573',0,0],['Mint morning','mint','#d8f5e4','#b8ebd0','#5fae90','#f4ead8','#e0d4bc','#8a6a4a','#ffffff','#5fc4a0',1,1],['Strawberry milk','strawberry','#ffe0e8','#ffc8d6','#e8748f','#fff0f0','#ffd8dc','#c97a7a','#fff6f8','#ff5f7f',2,1],['Lemon grove','lemon','#fff6c8','#ffe98f','#d8a030','#e8d8a8','#d0bc80','#a87a38','#fffde8','#ffc52e',3,2],
 ['Rainy window','blueberry','#c8d8f0','#a8bee0','#5f78a8','#b8a8b8','#a090a4','#5a4a68','#eef4ff','#6f98d8',4,0],['Garden party','basil','#e0f0c0','#c4e09a','#6a9a4a','#d8c8a0','#c0ac80','#7a5a38','#fbfff0','#7fc05a',5,3],['Peach sunset','peach','#ffd8c0','#ffb89a','#e07858','#d8987a','#c08060','#8a4a38','#fff2e8','#ff8a5a',1,2],['Seaside','shrimp','#c8eef4','#9ad8e8','#4a98b0','#f0dcb0','#e0c890','#b08a58','#ffffff','#ff9070',6,0],
 ['Honey hive','honey','#ffe8a8','#ffd470','#c88a28','#e8b860','#d09c40','#8a5a20','#fff8e0','#f5a020',7,4],['Lavender hour','grape','#e4d4f8','#ccb4f0','#8a6ab8','#d0c0d8','#b8a4c4','#6a4a78','#f8f2ff','#a57ae0',2,2],['Noodle alley','nori','#ffb0a0','#f08878','#a83a3a','#6a4a4a','#5a3c40','#4a2a30','#fff0dc','#e8483a',8,5],['Snow lodge','rosemary','#eef4fa','#d4e2f0','#8a9ab8','#c89a70','#b0845a','#7a4a30','#ffffff','#d84a4a',9,0],
 ['Cherry blossom','petal','#ffe8f0','#ffd0e0','#d87a9a','#c8a088','#b08a72','#7a4a4a','#fff8fa','#ff9fc0',5,6],['Retro diner','pickle','#c8f0f0','#a0e0e0','#d8485a','#ffffff','#3a3a48','#a8b0c0','#ffe0e0','#f0506a',0,1],['Pumpkin night','pumpkin','#8a5a88','#6a4270','#f08a2a','#6a4838','#583a30','#3a2430','#ffc88a','#ff8a1c',3,0],['Matcha house','pleaf','#e4ecc8','#ccd8a4','#7a8a4a','#d8c898','#c8b680','#6a5a3a','#f8faec','#8aa84a',8,6],
 ['Candy shop','gummy','#ffd8f4','#d8e0ff','#ff7fc0','#fff0fa','#ffd0ec','#e88ac0','#ffffff','#7fd0ff',0,1],['Midnight stars','star','#3a3a68','#2a2a50','#ffd86a','#4a4468','#3c3658','#28223c','#6a68a8','#ffe07a',4,5],['Terracotta','chili','#f0b890','#e09870','#a04a2a','#c87850','#b06640','#6a3420','#fff0e0','#d8482a',7,2],['Orchard','orange','#fff0d0','#ffe0a8','#7a9a4a','#c8a068','#b08a54','#6a4a2a','#fffcf0','#ff8a1c',5,0],
 ['Coral reef','octopus','#80d8d8','#58c0c8','#ff7f6a','#e8d8b8','#d4c098','#5a8a98','#f0ffff','#ff6f7f',6,4],['Tea ceremony','lychee','#f4e8d8','#e8d8c0','#8a5a4a','#d0c080','#c0ae6a','#4a3028','#ffffff','#c84a4a',1,6],['Ice palace','jelly','#d8f4ff','#b0e4fa','#6ab0d8','#e8f8ff','#c8e8f8','#88b8d8','#ffffff','#5ac8f0',9,3],['Vineyard','fig','#e8d0d8','#d4b0c0','#6a2a4a','#a87858','#946648','#5a3028','#fff4f8','#8a2a5a',2,0],
 ['Jungle canteen','mango','#a8d898','#80c078','#2a6a4a','#a88858','#947448','#5a4028','#f8ffe8','#ffb02e',5,3],['Bakery morning','biscuit','#fff0d8','#ffe0b8','#c8844a','#e8c898','#d8b480','#a86a38','#ffffff','#e89a4a',7,0],['Moon rabbit','mochi','#c8c0e8','#a8a0d8','#f0e0a0','#8a80a8','#786e98','#4a4068','#f8f4ff','#ffe9a0',4,6],['Carnival','popcorn','#ffe0a0','#ff9080','#4a88c8','#f0d0a0','#e0b888','#a84a3a','#fffaf0','#ffc52e',0,1],
 ['Library','walnut2','#a8886a','#8f7054','#4a3020','#8a5a3a','#784c30','#4a2a1c','#f0e0c8','#3f7a5a',3,2],['Rose garden','raspberry','#ffd8dc','#ffb8c4','#a83a5a','#d8c8b8','#c4b0a0','#7a4a48','#fff6f6','#e0405f',5,3],['Desert caravan','cinnamon','#f8d8a0','#f0c078','#a0522a','#e8c890','#d8b478','#8a4a28','#fff4dc','#2a9a98',7,4],['Aurora','kiwi','#486a88','#345474','#8af0c0','#5a6a80','#4a586c','#2c3a50','#d8fff0','#a88af0',4,5],
 ['Opera house','pom','#a83a4a','#8a2838','#ffd070','#7a3a38','#682e30','#4a1c20','#fff0d8','#ffc83e',2,5],['Koi pond','salmon','#d0ece4','#b0dcd4','#e8683a','#a8b8a8','#94a494','#4a5a50','#ffffff','#ff7a3a',6,3],['Steam workshop','anise','#c8a888','#b09070','#6a4a2a','#8a7a6a','#786858','#4a3828','#f4e8d0','#d8983a',8,4],['Cloud nine','marshmallow','#e8f0ff','#d4e0ff','#a8b8f0','#ffffff','#e8ecff','#b8c0e8','#ffffff','#ffb8d8',6,7],
 ['Dragon feast','reaper','#d8403a','#b82c30','#ffd050','#6a3030','#582628','#3a1818','#fff0c8','#ffb02e',8,5],['Crystal cave','pearl','#9a80c8','#7a62b0','#c8f0ff','#6a5a90','#5a4c80','#3a2c60','#f0e8ff','#8ae8ff',4,4],['Golden age','gold','#fff4d0','#ffe6a0','#d8a030','#3a3440','#2c2834','#5a4020','#fffdf4','#ffc52e',1,5],['Two spoons','cherry','#ffe4ea','#ffd0dc','#e8a030','#e8c0a8','#d8a890','#8a4a48','#fffafc','#ff6f8f',3,7]];
THEMES[28][1]='nuts';
const HSLOTS={wall:['Wallpaper',3],floor:['Floor',3],table:['Tables',2.2],chair:['Chairs',1.8],cloth:['Tablecloths',1.2],center:['Centrepieces',1],lamp:['Lamps',1.6],rug:['Rugs',1.3],window:['Windows',2],door:['Front door',2],pass:['Kitchen window',2],plant:['Plants',1],uniform:['Staff outfits',1.4],tray:['Trays',.8]};
const HKEYS=Object.keys(HSLOTS),themeRank=i=>i<4?0:Math.round((i-3)*2.6);
const hPrice=(slot,i)=>{if(!i)return 0;const v=70*1.215**i*HSLOTS[slot][1];return Math.round(v/(v<1000?10:v<20000?100:1000))*(v<1000?10:v<20000?100:1000)};
const shinePrice=(slot,i)=>Math.max(400,hPrice(slot,i)*3);
// ---- big pieces that stand on the floor: [name, price, currency, rank] ----
const SHOWS={none:['Nothing',0,'c',0],fern:['Big fern',300,'c',0],gramo:['Gramophone',900,'c',2],shelf:['Bookshelf',1600,'c',4],globe:['Old globe',2600,'c',6],aqua:['Aquarium',5000,'c',8],harp:['Harp',8000,'c',11],stove:['Pot-bellied stove',12000,'c',14],clock:['Grandfather clock',18000,'c',17],juke:['Jukebox',40,'s',20],cake:['Giant cake',28000,'c',23],piano:['Grand piano',42000,'c',26],fountain:['Fountain',60000,'c',30],armor:['Suit of armour',85000,'c',34],swing:['Flower swing',80,'s',38],bear:['Huge teddy',120000,'c',42],carousel:['Tiny carousel',170000,'c',47],scope:['Telescope',230000,'c',52],tree:['Lantern tree',320000,'c',58],dragon:['Paper dragon',150,'s',64],whale:['Floating whale',450000,'c',70],rocket:['Rocket',620000,'c',77],moon:['Fallen moon',850000,'c',85],spoons:['Golden spoons',300,'s',95]};
// ---- things to wear: [name, price, currency, rank] ----
const HATS={none:['No hat',0,'c',0],chef:['Chef hat',0,'c',0],beret:['Beret',150,'c',0],straw:['Straw hat',260,'c',1],bowtop:['Big bow',420,'c',2],flowerc:['Flower crown',700,'c',3],party:['Party hat',1000,'c',5],sprout:['Little sprout',1500,'c',7],beanie:['Bobble hat',2200,'c',9],catears:['Spare cat ears',3200,'c',11],bunnyh:['Bunny hood',4600,'c',13],frogh:['Frog hood',6500,'c',15],top:['Top hat',9000,'c',18],pirate:['Pirate hat',12500,'c',21],wizard:['Wizard hat',17000,'c',24],shroom:['Mushroom cap',23000,'c',27],pan:['Frying pan',20,'s',10],egg:['Fried egg',31000,'c',30],sushih:['Sushi',42000,'c',33],pizzah:['Slice of pizza',56000,'c',36],cakeh:['Birthday cake',75000,'c',40],halo:['Halo',50,'s',44],horns:['Tiny horns',50,'s',44],antler:['Antlers',98000,'c',48],moonh:['Crescent moon',130000,'c',53],starh:['Star crown',170000,'c',58],ufo:['Small spaceship',220000,'c',64],rain:['Own raincloud',290000,'c',70],crownh:['Royal crown',380000,'c',78],gemh:['Crown of spoons',200,'s',88]};
const FITS={none:['Just fur',0,'c',0],apron:['Apron',0,'c',0],scarf:['Scarf',120,'c',0],bow:['Bow tie',300,'c',1],vest:['Waiter vest',900,'c',4],stripes:['Striped jumper',2400,'c',8],overall:['Dungarees',5200,'c',12],kimono:['Kimono',11000,'c',17],raincoat:['Raincoat',19000,'c',22],tux:['Tuxedo',34000,'c',28],dress:['Frilly dress',34000,'c',28],hawaii:['Holiday shirt',58000,'c',35],space:['Space suit',110000,'c',45],cape:['Hero cape',180000,'c',55],royal:['Royal robe',320000,'c',70],starry:['Night sky robe',160,'s',80]};
const TRAILS={none:['No trail',0,'c',0],hearts:['Hearts',800,'c',3],stars:['Stars',2500,'c',8],petals:['Petals',7000,'c',14],bubbles:['Bubbles',16000,'c',22],notes:['Music notes',38000,'c',32],snow:['Snowflakes',80000,'c',44],sparks:['Sparks',160000,'c',58],rainbow:['Rainbow',120,'s',72]};
const BODIES=['cat','bunny','frog','bear','panda','mouse'],FURS=['#ffab5e','#fff0dc','#f7c6d2','#dcb8ec','#a3b0d4','#8ed68c','#7fcfc0','#c9a68c','#8f7a86','#6f6a86','#ffd86a','#ff9f8a','#b7e0f0','#ffffff'];
const WEARS={hat:HATS,fit:FITS,trail:TRAILS};
// ---- tonight in the restaurant: [name, about, effects] ----
const HNIGHTS=[['A normal evening','Just good food and warm light.',{}],['Live music','Everybody is in a better mood.',{pat:.8}],['Family evening','Bigger groups, more spills.',{big:1},'spill'],['Date night','Couples everywhere.',{tip:1.1},'love'],['Two-for-one','Twice as many drinks.',{like:'drink'}],['Critics’ dinner','They all brought notebooks.',{tip:1.4,mad:.1},'critic'],['Wedding evening','One very long table of happiness.',{tip:1.2},'party'],['Silent supper','Nobody talks. Guests wait longer.',{pat:.7,xp:1.1}],['Dessert first','Because why not.',{like:'sweet'}],['Hot night','The chillies are winning.',{like:'hot'}],['Speed dining','They eat fast and leave fast.',{gap:.75,tip:1.1}],['Mystery menu','The strange dishes are popular.',{like:'weird'}],['Charity dinner','Coins are lower, spoons are likelier.',{tip:.85,spoon:.05}],['Royal visit','Shine the cutlery.',{tip:1.3},'vip'],['Reunion','Old friends, long stories.',{pat:.85},'slow'],['Full moon','Everyone is a little odd.',{mad:.15,xp:1.2}],['Art evening','Pretty sauces please people more.',{tip:1.15},'art'],['Staff party','Your staff walk faster tonight.',{staff:1.3}],['Open windows','A soft breeze, and flying napkins.',{pat:.9,mess:2}],['The long table','Six at a time.',{crowd:2},'big'],['Rain outside','Everybody comes in at once.',{gap:.8,crowd:2}],['Tasting menu','Tiny bites, huge bills.',{tip:1.25,mad:.05}],['Kitten evening','They walked in. They live here now.',{mess:1.5,pat:.85}],['Grand opening','Again. It worked last time.',{crowd:3,tip:1.1}]];

// ---- rooms: [name, about, price, rank, free set, what it does, traits that love it, open air] ----
const ROOMS=[
 ['Dining room','Where it all began, right next to the kitchen.',0,0,'Market cosy','Food is always close',[],0],
 ['Garden terrace','Roses, fairy lights and one very polite bee.',5000,5,'Garden party','Guests wait 20% longer',['party','spill'],1],
 ['Cosy loft','Up the creaky stairs, under the old beams.',18000,14,'Library','Guests order seconds more often',['slow','drink'],0],
 ['Candle cellar','Stone arches, old barrels, a hundred candles.',60000,24,'Opera house','+20% table money',['love','critic'],0],
 ['Rooftop','The whole city under your table.',200000,36,'Midnight stars','+50% restaurant XP',['vip','big'],1],
 ['River boat','Dinner drifts past the lanterns.',700000,50,'Coral reef','Guests eat 30% faster',['fast','weird'],1],
 ['Treehouse','Built around a tree that was here first.',1500000,64,'Jungle canteen','Happy groups leave more golden spoons',['sweet','together'],0],
 ['Moon dome','Table for two, 384,000 km from home.',3200000,80,'Moon rabbit','+40% table money',['hot','same','art'],1]];
const ROOM_SLOTS=r=>r?HKEYS.filter(s=>!['door','pass','uniform','tray'].includes(s)&&!(ROOMS[r][7]&&s==='window')):HKEYS;
const ROOM_DEF=ROOMS.map(r=>Math.max(0,THEMES.findIndex(t=>t[0]===r[4])));
const roomUp=(r,k,l)=>{const v=k==='tb'?ROOMS[r][2]*.12*1.7**l:Math.max(300,ROOMS[r][2]*.05)*1.6**l;return Math.round(v/100)*100},ROOM_TB=5,ROOM_LV=10;
