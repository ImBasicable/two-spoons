// ---------- airplane: meals of twenty kitchens, routes with stamps, and parts to paint the plane ----------
const PL_plane={};
{
MODES.plane=['Airplane',72,'Dinner above the clouds. Hold on to your tray.'];WKEYS.push('plane');
tour('plane',`
2|skycasserole|Row twelve casserole|Fiji|pie|oven|#e8b060|Cheese sauce#ffc84a,Tomato#d8432a+Truffle cream#e0cfa0,Mustard#e8b830|potato cheese onion peas+bacon mushroom leek|Comes in foil. Foil is part of the fun.
8|bitterballen|Bitterballen|Aruba|balls|fryer|#c8823a|Mustard#e8b830,Mayo#fbf6e4+Pickle cream#c8d88a,Chili#d8301f|beefroll onion scallion pickle+cheese mushroom potato|Hot inside. Really hot. You were told.
17|clouddumpling|Cloud dumplings|Mongolia|dumpling|hob|#fffaf4|Clear broth#f0e8d0,Ginger soy#6a3a20+Chili oil#d8301f,Sesame#d8b880|lambroll scallion ginger garlic+mushroom carrot cbean|Picked fresh from the window seat.
30|koobideh|Saffron rice and grilled lamb|Iran|friedrice|grill|#ffd070|Saffron butter#ffc02e,Sumac#a82a48+Yoghurt#fdfaf2,Pomegranate#c81e50|lambroll tomato onion butter+pom basil lemon|One grilled tomato, looking important.
44|bakso|Bouncy meatball soup|Indonesia|ramen|hob|#f0d8a0|Clear broth#f0dca8,Sweet soy#4a2414+Chili#d8301f,Lime#c8e06a|meatball scallion bokchoy crisp+egg tofu cbean|A good one bounces off the tray table.
62|kaiserschmarrn|Emperor’s torn pancake|Austria|pancake|grill|#ffd890|Plum jam#7a2a58,Sugar snow#ffffff+Vanilla#fff0c8,Apple#e8d070|butter raspberry nuts apple+cherry whip vanilla|Turbulence made it. An emperor liked it.
88|runwaycake|Landing strip cake|New Zealand|cheesecake|oven|#6a4a3a|Dark glaze#3a1c10,White line#fffaf0+Caramel#d08a3a,Berry#b83058|cocoa whip strawberry cookie+gold honeycomb kiwi|Please keep your fork fastened until it stops.`,'kaiserschmarrn runwaycake');
tourD('plane',`
4|cloudmilk|Cloud milk|Fiji|milk|*|#f4faff|Coconut#fffaf0,Vanilla#fff0c8+Blueberry#8a90e8,Honey#f0a828|coconut whip+star blueberry|Scooped out of the window. Do not tell the captain.
24|tomatofizz|High altitude tomato|Austria|tall|*|#d8402a|Tomato#d8402a,Lemon#ffe45a+Celery#a8c878,Chili#d8301f|celery lemon+olive basil|Nobody knows why it tastes better up here.
54|jetlagtea|Jet lag tea|Iran|teaglass|kettle|#b8541e|Black tea#a8481a,Honey#f0a828+Saffron#ffb82e,Rose#f0a0b4|honey lemon+petal cinnamon|It is breakfast somewhere. It is bedtime somewhere else.`);
// region: [name, first rank, 11 meals: name|ingredient|colour|shape]. Shapes: r rice n noodles s stew d dumplings p pastry g grilled w roll l salad c cake b balls e flat k skewers
const F={
classic:['Cabin classics',0,'Chicken or Pasta: Chicken|chicken|#e8a040|g;Chicken or Pasta: Pasta|tomato|#e8583a|n;Tiny Omelette|egg|#ffd050|e;Mashed Potato Cloud|potato|#ffe49a|r;Peas in Formation|peas|#7ac84a|l;Window Seat Lasagne|cheese|#f0943a|p;Aisle Beef Stew|carrot|#a8502a|s;Foil Surprise|mushroom|#d8a860|s;Upgrade Salmon|salmon|#ff8a60|g;Captain’s Crumble|apple|#e0a850|c;First Class Everything|gold|#ffc83a|g'],
italy:['Italy',0,'Cacio e Pepe|cheese|#ffe08a|n;Lasagne Bolognese|tomato|#d8502e|p;Arancini|rice|#f0983a|b;Saltimbocca|ham|#e89080|g;Gnocchi al Pesto|basil|#98c050|b;Parmigiana|aubergine|#c8482a|p;Osso Buco|carrot|#b8602a|s;Tortellini in Brodo|egg|#ffdc80|d;Porchetta|rosemary|#d8843a|g;Cannoli|cocoa|#f0b868|w;Truffle Tagliolini|truffle|#f0d080|n'],
isles:['Rain and pies',2,'Shepherd’s Pie|potato|#f0b860|p;Bangers and Mash|sausage|#c8703a|g;Cornish Pasty|turnip|#e8a448|p;Irish Stew|lambroll|#c8803a|s;Coronation Chicken|grape|#f8c43a|l;Toad in the Hole|sausage|#f0ac48|p;Welsh Rarebit|cheese|#f8a42e|e;Cullen Skink|leek|#ffe4a8|s;Beef Wellington Slice|mushroom|#c86a2e|p;Sticky Toffee Pudding|honey|#9a4a1a|c;Colcannon|spinach|#c0dc80|r'],
france:['Bistro France',5,'Coq au Vin|chicken|#8a2434|s;Quiche Lorraine|bacon|#ffd060|p;Cassoulet|beans|#e08838|s;Salade Niçoise|tuna|#a8d050|l;Croque Madame|egg|#f8b84a|e;Bouillabaisse|mussel|#f07028|s;Duck Confit|duckm|#b85a22|g;Boeuf Bourguignon|onion|#7a2424|s;Crêpe Suzette|orange|#ffaa30|e;Blanquette de Veau|mushroom|#ffe4b0|s;Sole Meunière|lemon|#ffd880|g'],
iberia:['Iberia',8,'Paella Valenciana|shrimp|#f8b020|r;Tortilla Española|potato|#ffcc48|e;Bacalhau à Brás|olive|#ffdc78|r;Croquetas|ham|#e8983a|b;Gazpacho|tomato|#f04a24|s;Caldo Verde|chorizo|#80b848|s;Pulpo a la Gallega|octopus|#e05a58|g;Patatas Bravas|chili|#f07028|b;Arroz de Marisco|clam|#f0601c|r;Leitão|orange|#e07c2c|g;Crema Catalana|cinnamon|#ffc848|c'],
nordic:['Nordic lights',12,'Köttbullar|meatball|#b05c2c|b;Gravlax Plate|salmon|#ff8458|l;Karjalanpiirakka|rice|#d8984a|p;Fårikål|napa|#d8d070|s;Plokkfiskur|potato|#ffe0a0|s;Stegt Flæsk|bacon|#e07a44|g;Janssons Temptation|herring|#f8bc50|p;Lohikeitto|leek|#ffd8a8|s;Reindeer Stew|cranberry|#94302a|s;Æbleskiver|apple|#f0a848|b;Prinsesstårta|star|#a8e070|c'],
aegean:['Aegean',16,'Moussaka|aubergine|#e08a44|p;Souvlaki|bellpep|#d07030|k;Spanakopita|spinach|#d8b040|p;Dolmades|grape|#74a03c|w;Pastitsio|cinnamon|#f0ac58|p;Kleftiko|lambroll|#c06030|g;Horiatiki|feta|#e85a3c|l;Avgolemono|lemon|#ffe470|s;Gemista|tomato|#f04c2a|r;Stifado|onion|#983820|s;Loukoumades|honey|#f8a830|b'],
levant:['Levant',20,'Maqluba|cauli|#f0ac40|r;Musakhan|onion|#d05c5c|e;Shish Taouk|garlic|#f8ac44|k;Kibbeh|wheat|#b0602c|b;Fattoush|radish|#98d050|l;Mansaf|nuts|#ffe0a8|r;Mujaddara|beans|#b87c38|r;İskender|tomato|#d85030|g;Manti in Yoghurt|mint|#ffe8c8|d;Makdous|walnut|#74305c|g;Maamoul|pstar|#f0c070|c'],
japan:['Japan',25,'Katsu Curry|carrot|#d08428|r;Unagi Don|eel|#8a4418|r;Oden|radish|#f0bc68|s;Chicken Nanban|scallion|#f8b840|g;Soba Set|nori|#9a7450|n;Gyudon|onion|#b0602c|r;Tempura Bento|shrimp|#ffbe58|g;Omurice|egg|#ffd028|e;Nikujaga|potato|#d8983c|s;Miso Black Cod|ginger|#e09a48|g;Matcha Roll Cake|pleaf|#98cc48|c'],
mexico:['Mexico',30,'Enchiladas Verdes|salsa|#80b838|w;Mole Poblano|sesame|#682a14|g;Cochinita Pibil|orange|#f0682c|g;Pozole Rojo|corn|#e04a24|s;Chiles en Nogada|pom|#80c850|g;Tamales|corn|#ffd460|w;Chilaquiles|avocado|#f09c28|l;Sopa de Lima|lime|#f0dc78|s;Camarones a la Diabla|shrimp|#f03c14|g;Birria|chili|#b43018|s;Flan|egg|#f8ac34|c'],
india:['India',35,'Butter Chicken|butter|#f88428|s;Palak Paneer|paneer|#58a040|s;Hyderabadi Biryani|mint|#f8bc34|r;Chana Masala|chickpea|#d87428|s;Malai Kofta|nuts|#ffb850|b;Rogan Josh|lambroll|#c03018|s;Masala Dosa|potato|#f0a038|w;Fish Moilee|coconut|#ffd860|s;Aloo Gobi|cauli|#f8bc2c|l;Dal Makhani|beans|#88421c|s;Gulab Jamun|petal|#b85420|b'],
china:['China',40,'Mapo Tofu|tofu|#e04020|s;Kung Pao Chicken|peanut|#d05c1c|b;Sweet and Sour Pork|pineapple|#f85c28|b;Dan Dan Noodles|chili|#e0581c|n;Twice-cooked Pork|bellpep|#c04424|g;Yangzhou Fried Rice|shrimp|#ffd878|r;Red-braised Pork|anise|#982c14|g;Tomato and Egg|tomato|#ff8c34|e;Lion’s Head|napa|#e8a060|b;Steamed Seabass|scallion|#ffe8c0|g;Eight Treasure Rice|cherry|#ffd8a8|c'],
north:['North America',45,'Mac and Cheese|cheese|#ffb824|n;Pot Roast|carrot|#98481c|g;Jambalaya|sausage|#e45c20|r;Chicken Pot Pie|peas|#f0ac44|p;Tourtière|cinnamon|#d8883c|p;Clam Chowder|clam|#ffe8b8|s;Biscuits and Gravy|biscuit|#f0c480|e;Brisket Plate|brisket|#74301a|g;Three Sisters Stew|pumpkin|#f8982c|s;Wild Rice Soup|mushroom|#d8a868|s;Pecan Pie|walnut|#b46020|c'],
seasia:['Southeast Asia',50,'Green Curry|basil|#98d060|s;Nasi Lemak|coconut|#ffe8b8|r;Beef Rendang|coconut|#883c14|s;Bún Chả|meatball|#e09844|n;Chicken Adobo|garlic|#984c1c|g;Hainan Chicken Rice|cucumber|#ffe0a0|r;Pad See Ew|broccoli|#b4602c|n;Fish Amok|pleaf|#ffbc3c|s;Gado-gado|peanut|#e09c3c|l;Laap|mint|#d08038|l;Mango Sticky Rice|mango|#ffb818|c'],
sahara:['North Africa',56,'Lamb and Prune Tagine|plum|#b44c18|s;Seven Vegetable Couscous|carrot|#f8c450|r;Koshary Tray|chickpea|#d87024|r;Bastilla|nuts|#f8c468|p;Harira|celery|#e46424|s;Molokhia|okra|#4c8834|s;Brik with Egg|egg|#f0a838|p;Zaalouk|aubergine|#b8402c|l;Shakshuka Tray|bellpep|#ec441c|e;Kefta Mkaouara|meatball|#d4401c|b;Basbousa|coconut|#f8ac34|c'],
korea:['Korea',62,'Bulgogi|beefroll|#984818|g;Bibimbap Tray|egg|#f89c30|r;Kimchi Jjigae|kimchi|#ec4020|s;Japchae|glassn|#d09448|n;Dakgalbi|chili|#f05018|g;Samgyetang|ginger|#ffe8b0|s;Galbijjim|ribs|#883418|s;Haemul Pajeon|scallion|#f0b840|e;Naengmyeon|cucumber|#e0c890|n;Bossam|napa|#f4b088|g;Hotteok|cinnamon|#e08c30|c'],
andes:['Andes and pampas',68,'Lomo Saltado|onion|#b44c18|g;Ají de Gallina|walnut|#ffbc2c|s;Causa Limeña|avocado|#ffd028|c;Pastel de Choclo|corn|#f8b830|p;Asado Plate|beefroll|#983818|g;Moqueca|shrimp|#f88424|s;Ajiaco|potato|#f4d878|s;Humitas|corn|#f8dc58|w;Quinoa Stew|pumpkin|#f0a838|s;Milanesa Napolitana|tomato|#e47024|g;Suspiro Limeño|whip|#f4b860|c'],
savanna:['South of the Sahara',74,'Jollof Rice|tomato|#ec5018|r;Yassa Poulet|lemon|#f0ac30|g;Doro Wat|egg|#b02c14|s;Mafe|peanut|#d47424|s;Bobotie|banana|#f0a830|p;Nyama Choma|onion|#984818|g;Waakye|beans|#984428|r;Efo Riro|spinach|#4c942c|s;Kapenta and Sadza|tomato|#e0b878|r;Pilau ya Pwani|cinnamon|#d48434|r;Malva Pudding|vanilla|#e07c20|c'],
steppe:['Steppe and forest',80,'Pelmeni|celery|#ffe4b0|d;Chicken Kyiv|butter|#f09c2c|g;Beef Stroganoff|mushroom|#dca868|s;Khinkali|onion|#ffe4bc|d;Golubtsy|napa|#c0cc58|w;Plov|carrot|#f8a428|r;Lagman|bellpep|#e45c20|n;Olivier Salad|peas|#ffe890|l;Solyanka|olive|#d44818|s;Chakhokhbili|garlic|#e45020|s;Medovik|honeycomb|#f0a030|c'],
pacific:['Pacific',88,'Hangi Tray|taro|#d08c48|g;Kālua Pig|bacon|#e08050|g;Poisson Cru|coconut|#ffd8c0|l;Lamb and Kūmara|potato|#d46c2c|g;Barramundi|lemon|#ffe0a0|g;Loco Moco|egg|#b45c1c|r;Palusami|spinach|#60a040|w;Chicken Kelaguen|lime|#f0dc88|l;Meat Pie and Sauce|tomato|#d47c20|p;Pavlova Slice|kiwi|#fff0e0|c;Golden Sunrise Roast|gold|#ffb824|g']};
const IT=PL_plane.items={},fk=Object.keys(F);fk.forEach((f,fi)=>F[f][2].split(';').forEach((q,i)=>{const[n,k,c,s]=q.split('|'),rank=Math.round(F[f][1]+(fi<2&&i<4?0:i*2.3));IT[f+i]={f,n,k,c,s,rank,v:Math.round((30+rank*2.25+rank**2*.018)*10)/10}}));PL_plane.fams=F;
// routes: from|to|region|rank|bumps 0-3|little fact
PL_plane.routes=`Milan|Naples|italy|0|0|In Naples, people fold a whole pizza twice and eat it like a book.
Edinburgh|Cork|isles|2|1|The rain is included in the ticket price.
Bologna|Venice|italy|3|0|In Venice the bus is a boat, and so is the ambulance.
Brussels|Paris|france|5|0|There are more bakeries than traffic jams. Only just.
Cork|London|isles|6|1|You will see one red bus, then nothing, then three red buses.
Porto|Lisbon|iberia|8|0|The trams climb hills that make taxis sigh.
Paris|Lyon|france|9|0|Small restaurants here are called bouchons, which also means corks.
Rome|Palermo|italy|10|1|Breakfast can be ice cream in a bun. Nobody will stop you.
Madrid|Seville|iberia|11|0|Orange trees line the streets, but the fruit is far too bitter to steal.
Oslo|Bergen|nordic|12|1|Bring an umbrella. Then bring a spare for the umbrella.
London|Belfast|isles|13|2|The stew is thicker than the fog.
Lyon|Marseille|france|14|1|The sea turns five blues before lunch. We counted.
Stockholm|Helsinki|nordic|15|0|There are saunas everywhere. Say yes to at least one.
Lisbon|Madeira|iberia|16|3|Part of the runway stands on pillars beside the sea.
Athens|Santorini|aegean|17|1|Cats have the best views and know it.
Copenhagen|Reykjavik|nordic|18|2|The hot water smells a little of eggs. That is the volcano saying hello.
Sofia|Athens|aegean|19|0|An old marble hill looks down on everybody’s laundry.
Istanbul|Beirut|levant|20|1|Breakfast has eleven bowls. The table never has enough room.
Athens|Crete|aegean|22|1|Somebody will offer you a second lunch. Accept it.
Beirut|Amman|levant|23|0|The city is built on hills, so every shortcut is a staircase.
Osaka|Tokyo|japan|25|0|Trains say sorry when they are a minute late. Planes blush.
Ankara|Istanbul|levant|26|1|You can have breakfast on one continent and tea on the next.
Tromsø|Svalbard|nordic|27|2|In summer the sun forgets to go to bed for months.
Tokyo|Sapporo|japan|28|1|Every winter whole castles are built out of snow, for fun.
Kyoto|Okinawa|japan|30|1|The islands are closer to coral than to skyscrapers.
Mexico City|Oaxaca|mexico|31|1|There are many kinds of mole, and an aunt behind each one.
Cancún|Mérida|mexico|33|0|The swimming holes here are caves that lost their roof.
Delhi|Jaipur|india|35|0|A whole old town wears pink, and it suits it.
Oaxaca|Tijuana|mexico|36|1|Long enough for two films and a nap in between.
Mumbai|Kochi|india|38|1|The fishing nets are as tall as houses and bow to the sea.
Bodrum|Rhodes|aegean|39|0|So short that the seat belt sign never quite goes out.
Beijing|Chengdu|china|40|1|Tea houses, spicy pots and extremely relaxed pandas.
Kolkata|Darjeeling|india|42|2|A very small train climbs up to where the tea grows.
Shanghai|Xi’an|china|43|0|One noodle here is as wide as a belt. One is often enough.
Boston|New Orleans|north|45|1|The music starts before the suitcase arrives.
Guilin|Hong Kong|china|46|2|The hills look like somebody dropped a box of green cones.
Montreal|Quebec City|north|47|1|In winter people build a hotel out of ice. The pillows are normal.
Chicago|Denver|north|49|2|The city sits so high that cake recipes need new numbers.
Bangkok|Chiang Mai|seasia|50|0|Once a year the sky fills with paper lanterns.
Hanoi|Da Nang|seasia|52|1|There is a bridge shaped like a dragon. On weekends it breathes fire.
Vancouver|Whitehorse|north|53|2|More trees than people, and the trees are politer.
Singapore|Jakarta|seasia|54|1|Two cities, one argument about who has the better satay.
Tunis|Marrakesh|sahara|56|1|In the evening the main square turns into one very long dinner.
Manila|Cebu|seasia|57|1|More than seven thousand islands. Pick a favourite, we dare you.
Cairo|Luxor|sahara|58|0|You follow one river the whole way. It is hard to get lost.
Algiers|Fez|sahara|60|1|Many streets are too narrow for anything wider than a donkey.
Seoul|Busan|korea|62|0|A hillside of painted houses looks out over the harbour.
Seoul|Jeju|korea|64|1|One of the busiest hops in the world, mostly for tangerines.
Aswan|Khartoum|sahara|65|2|Two great rivers meet here, and for a while you can see both colours.
Busan|Gangneung|korea|66|0|A beach town that takes its coffee very seriously.
Lima|Cusco|andes|68|2|Walk slowly on day one. The air is on a diet.
Santiago|Mendoza|andes|70|3|A few minutes of mountains, then hours of talking about them.
Bogotá|Cartagena|andes|72|1|From sweater to sandals in ninety minutes.
Dakar|Accra|savanna|74|1|Ask who makes the best jollof. Then sit down, it takes a while.
Nairobi|Zanzibar|savanna|76|1|The island is known for cloves. Bring a big nose.
Addis Ababa|Lalibela|savanna|78|2|Churches were carved downwards, out of solid rock.
Tbilisi|Batumi|steppe|80|1|The bread is boat-shaped and carries a cargo of cheese.
Cape Town|Windhoek|savanna|81|2|The desert walks right up to the sea and gets its feet wet.
Almaty|Tashkent|steppe|83|1|The apple may well have started its career in these hills.
Buenos Aires|Ushuaia|andes|84|3|One of the last stops before penguins.
Warsaw|Kyiv|steppe|85|0|Someone’s grandmother has packed you dumplings for the way.
Samarkand|Bukhara|steppe|87|0|The domes are so blue that the sky checks twice.
Auckland|Queenstown|pacific|88|3|Mountains on both sides. The pilots smile the whole way.
Honolulu|Hilo|pacific|91|1|One of the few places where the land is still being made.
Sydney|Hobart|pacific|94|2|Very small penguins come ashore after dark. Be quiet.
Papeete|Bora Bora|pacific|98|1|The airport is on its own little island. You leave it by boat.
Suva|Apia|pacific|103|1|Mind the calendar here. Tomorrow lives next door.
Cloud City|The Moon Café|classic|110|3|This one is not on any map. Bring a coat.`.split('\n').map(q=>{const[a,b,r,k,m,s]=q.split('|');return{a,b,r,k:+k,m:+m,s}});
// painting the plane: kinds b body, s stripes, t tail picture, f face
PL_plane.parts=[...`Cloud white#fffaf4;Butter#ffe48a;Peach#ffb48a;Rose#ff9ab8;Berry#d85a8a;Lilac#c0a0f0;Sky#8ac8f8;Ocean#3a88c8;Mint#8ae0c0;Leaf#7ac06a;Olive#a8b058;Cocoa#8a5a44;Night#3a3a6a;Gold#ffc83e`.split(';').map((q,i)=>({t:'b',n:q.split('#')[0],c:'#'+q.split('#')[1],rank:i*7})),
 ...'Plain,One ribbon,Two ribbons,Waves,Dots,Checks,Zigzag,Scales,Clouds,Flames,Stars,Rainbow'.split(',').map((n,i)=>({t:'s',n,rank:i*8+(i?1:0)})),
 ...'cherry,lemon,star,strawberry,avocado,mushroom,carrot,cheese,melon,pretzel,shrimp,egg,pineapple,cookie,lobster,gold'.split(',').map((k,i)=>({t:'t',n:ART[k][0]+' tail',k,rank:i*6+(i?2:0)})),
 ...'Happy,Sleepy,Cool shades,Moustache,Blushing,Shark grin,Kitten,Monocle'.split(',').map((n,i)=>({t:'f',n,rank:i*12+(i?4:0)}))].map((p,i)=>({...p,i,p:p.rank?Math.round(400*1.055**p.rank*(1+p.rank/12)/50)*50:0}));
PL_plane.sides=[['Cheese cube','cheese'],['Grapes','grape'],['Cookie','cookie'],['Side salad','lettuce'],['Crackers','biscuit'],['Banana','banana'],['Strawberries','strawberry'],['Nuts','nuts'],['Pretzels','pretzel']];
PL_plane.cups=[['Water','#a8e0f8'],['Orange juice','#ffa82e'],['Tomato juice','#e04a2e'],['Coffee','#6a3a20'],['Apple juice','#f0d860'],['Berry juice','#8a3a98']];
// little wishes: [what they say, what helps]
PL_plane.wish={cold:['Brr! My toes!','Blanket'],neck:['My neck is a pretzel.','Pillow'],bored:['Are we there yet?','Headphones'],ears:['Pop! My ears!','Sweets'],spill:['Oops. All over me.','Napkins'],fear:['Should the wing wobble?','Teddy'],dark:['I cannot see page 40.','Reading light']};
PL_plane.kind={norm:['Passenger','',0],sleep:['Sleeper','Roll past slowly',2],kid:['Junior pilot','Loves everything, tips well',5],fear:['Nervous flyer','Hates bumps, pays more for calm',9],chat:['Chatty one','Eats slowly, tips well',14],wing:['Off-duty pilot','Wants a perfect tray',20],twin:['Hungry twin','Eats two meals',28]};
WD.plane={name:'Airplane',ranks:['Paper plane','Trolley pusher','Seat belt checker','Cloud counter','Tray tamer','Smooth pourer','Time zone hopper','Purser of the peas','Sky chef','Captain of dinner','Queen of the clouds'],
 jobs:{oven:'Runs the little ovens',carry:'Carries trays by hand',tidy:'Collects empty trays',call:'Answers call lights',calm:'Smiles at everybody'},
 ups:{ovens:['More ovens','More meals heat at the same time',growth(500,2.7,4),l=>2+l+' ovens','s:oven'],rack:['Taller trolley','More hot meals fit on the trolley',growth(260,2,7),l=>2+l+' meals on board','s:trolley'],seats4:['More rows','More hungry passengers at once',growth(380,2.3,7),l=>4+l+' passengers','s:seat'],wheels3:['Oiled wheels','The trolley rolls faster',growth(220,1.85,12),l=>'+'+l*8+'% speed','s:trolley'],
  grip:['Sticky mats','Trays slide less when it shakes',growth(240,1.9,10),l=>l?l*6+'% less sliding':'Slippery','s:tray'],quiet:['Whisper wheels','Sleepers stay asleep',growth(200,1.9,8),l=>l?l*9+'% less noise':'Squeaky','lavender'],menu2:['Better menu','Every meal is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','salmon'],sweet:['Little extras','A perfect tray pays more',growth(260,1.85,12),l=>'+'+(10+l*2)+'% for perfect trays','cookie'],
  jug:['Steady jugs','Pouring is easier',growth(240,1.85,10),l=>'+'+l*7+'% easier','s:cup'],panel:['Call panel','Answered calls tip more',growth(280,1.9,12),l=>'+'+(l*12)+'% call tips','star'],pilot:['Better weather radar','Shorter turbulence',growth(320,2,8),l=>l?l*7+'% less shaking':'Bumpy','s:window'],wind2:['Fresh air','Passengers get hungry faster',growth(260,1.9,10),l=>'+'+l*6+'% passengers','mint'],
  towel:['Warm towels','Passengers wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','s:blanket'],landing:['Soft landing gear','A smooth landing pays more',growth(400,2,10),l=>(100+l*20)+'% landing bonus','marshmallow'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Longer flights','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','pearl']},
 staff:crewList('plane',`Aisle Ann|bunny|#ffc8d8|carry|Knees in, elbows in, dreams out.
Ding|mouse|#ffe0a0|call|Somebody pressed me? I mean, the button?
Foil Phil|bear|#d0d4e0|oven|Shiny side out. Always shiny side out.
Crumb|frog|#b8e0a0|tidy|I will take that. And that. Are you done with that?
Nimbus|panda|#e8f0ff|calm|It is only air doing push-ups.
Warmy|cat|#ffc090|oven|Four minutes to warm. One second to love.
Zigzag|frog|#a0d8e0|carry|I was a waiter on a boat. This is easier.
Purr Longhaul|cat|#c8b8e8|calm|Shhh. Row nine is dreaming about cheese.
Tally Ho|mouse|#d8c0a0|tidy|Forty trays out, forty-one back. I have questions.
Bellamy|bunny|#a8d8c8|call|Blanket? Pillow? Existential comfort?
Sky Mum|bear|#ffb8a8|carry|You have not touched your peas, dear.
Turbo Lence|cat|#b8c8d8|oven|I set the timer by the bumps.
Altitude Al|panda|#d8e8c0|tidy|I collect trays and postcards.
Star Atlas|bunny|#c8c8ff|call|I know every seat by its squeak.
Cirrus|frog|#e0f4ff|calm|Look left. That cloud is a duck.
Captain Marrow|bear|#f0c870|carry|I can fly it with my eyes shut. I will not. But I can.`),
 slots:slotList('seat:Seats:2.2,trolley:Trolleys:2.6,tray:Trays:1.4,cup:Cups and jugs:1,oven:Galley ovens:2.2,window:Window blinds:1.5,blanket:Blankets and pillows:1.1,lamp:Reading lights:1.3,locker:Overhead lockers:1.8,wall:Cabin walls:2.4,floor:Aisle carpets:2,apron:Crew uniforms:1.5')};
STICK.push(['steady','Sliding trays saved',[10,60,250,800,2500]],['naps','Sleepers left in peace',[5,30,120,400,1200]],['softland','Smooth landings',[1,10,40,120,300]]);
}
