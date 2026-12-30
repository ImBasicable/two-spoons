// ---------- tea and boba: cook the pearls, steep the tea, shake it to the beat ----------
const PL_boba={items:{}};
{MODES.boba=['Tea and boba',132,'Fat pearls, good tea, one loud pop'];WKEYS.push('boba');
tour('boba',`
1|taiyakibites|Pineapple pillow cakes|Taiwan|pie|oven|#ffd880|Pineapple jam#f8b820,Honey butter#ffd05a+Mango#ffac38,Brown sugar#8a4a1c|pineapple egg butter cheese+cherry walnut gold|A small pillow with a sunny inside.
5|eggpuffs|Bubble egg waffle|Hong Kong|waffle|grill|#f0b84a|Vanilla cream#fff0c8,Chocolate#5a2e18+Matcha#8aa84a,Strawberry#f0607a|strawberry egg cookie banana+mochi blueberry gold|Pop off one bubble at a time. Nobody shares.
12|teaeggsnack|Marbled tea eggs|China|eggs|hob|#b8743a|Dark tea#6a3418,Soy and star anise#4a2418+Chili oil#e0401c,Honey soy#a8602a|scallion sesame anise cinnamon+garlic chili gold|Cracked on purpose. That is the pretty part.
20|taroballbowl|Taro ball bowl|Taiwan|sundae|hob|#c8a8e8|Brown sugar#7a3c14,Coconut milk#fff8ec+Red bean#7a2a28,Ginger syrup#e8b050|tapioca mochi jelly beans+taro coconut gold|Chewy, chewier, chewiest.
30|salteggbun|Runny custard bun|Hong Kong|dumpling|hob|#fff0d0|Golden custard#ffb820,Black sesame#4a4044+Taro#b898e0,Matcha#8aa84a|egg butter sesame coconut+honey nuts gold|Careful. The middle is lava and it is proud of it.
46|creamroll|Tea leaf cream roll|Japan|cheesecake|oven|#c0d880|Whipped cream#fffaf0,Matcha#8aa84a+Red bean#7a2a28,Mango#ffac38|strawberry pleaf beans whip+kiwi mochi gold|Rolled up like a very soft carpet.
64|goldtoastbox|Honey toast tower|Taiwan|cookie|oven|#f0b050|Honey#f0a020,Condensed milk#fff4e0+Caramel#c8782a,Chocolate#5a2e18|icecream strawberry butter banana+mango mochi gold|A whole loaf, dressed for a party.`,'taiyakibites eggpuffs taroballbowl salteggbun creamroll goldtoastbox');
tourD('boba',`
2|winterteaglass|Rainy day oolong|Taiwan|teaglass|kettle|#d08a3a|Oolong#c87a2a,Honey#f0b03a+Ginger#e8c050,Plum#8a3a5a|petal ginger+anise gold|Made for looking out of windows.
16|grapejellytea|Peeled grape cooler|China|tall|shaker*|#a878d8|Grape#8a4ac0,Jasmine#e8e0a0+Lychee#ffe0e8,Lime#c8e06a|grape jelly+mint lychee|Somebody peeled every single grape. Be nice.
38|tigersugarmug|Midnight tiger latte|Malaysia|mason|shaker*|#e8c8a0|Burnt sugar#5a2408,Fresh milk#fffaf0+Black tea#8a4418,Cocoa#5a2e18|tapioca whip+cookie gold|Stripes first. Stir later.`);
// teas: name, colour, right heat, how long
const T=PL_boba.T=`Morning black|#a8481c|95|3.2
Jasmine moon|#e0c860|80|2.6
Roasted oolong|#b86a28|90|3
Milk oolong|#d8a84a|85|2.9
Garden green|#a8c04a|75|2.3
Stone ground matcha|#7aa83a|70|2
Smoky pine|#7a3418|95|3.5
White peony|#f0d890|75|3.4
Red clay|#c84a20|95|3.6
Hibiscus bloom|#d82848|95|3
Blue pea flower|#4a6ae0|90|2.8
Chamomile field|#f4cc48|90|3.6
Mint terrace|#8ac880|85|2.4
Rose garden|#e87890|85|2.7
Ginger root|#e8b048|100|3.8
Lemongrass|#d8d868|95|3
Spiced milk tea|#b86c34|100|3.7
Toasted rice green|#c0b048|80|2.4
Osmanthus gold|#f0b838|80|2.8
Lavender dusk|#a888d8|85|2.7
Aged cellar cake|#5a2414|100|4
Buckwheat|#c88a38|95|3.4
Lychee black|#c05838|90|2.9
Butterfly night|#5a4ac0|90|3
Orange peel|#e8803a|95|3.2
Cocoa husk|#7c4020|95|3.6
Snow bud|#e8e0a8|70|3.2
Barley toast|#a86828|100|3.4
Persimmon leaf|#d8783a|85|2.6
Sea fog green|#88b868|70|2.2
Honey black|#c86820|90|3
Star anise|#94481c|100|3.6
Pear blossom|#e4dc88|80|2.5
Cherry stem|#c83848|85|2.8
Moonlight white|#ecd8a0|75|3.8
Volcano oolong|#a44420|95|2.4
Cloud mountain|#b8cc70|75|2.7
Coconut black|#a86040|90|3.1
Royal amber|#d88a20|90|3.3
Dragon pearl|#98a840|80|3.6
Midnight velvet|#48202c|95|3.8
First spring leaf|#a8d058|70|1.9`.split('\n').map(q=>{const[n,c,h,s]=q.split('|');return{n,c,h:+h,s:+s}});
// toppings: name, kind (p pearls that have to be cooked, o popping, c cubes, u pudding, f foam, i a thing), colour, picture
const X=PL_boba.X=`Brown sugar pearls|p|#5a2408
Honey pearls|p|#e08a18
Snow pearls|p|#f8ead8
Strawberry pearls|p|#f0506a
Matcha pearls|p|#6a9a30
Taro pearls|p|#a070d0
Sesame pearls|p|#3c343c
Mango pearls|p|#ff9e1e
Rose pearls|p|#f088a4
Blue pea pearls|p|#4a74e8
Pumpkin pearls|p|#e87820
Golden pearls|p|#ffc020
Popping lychee|o|#ffd8e0
Popping mango|o|#ffa820
Popping passion|o|#ffc830
Popping blueberry|o|#5a5ad8
Popping cherry|o|#e82848
Popping kiwi|o|#98d040
Popping peach|o|#ffa078
Popping yoghurt|o|#fff4ec
Grass jelly|c|#3a2a28
Coffee jelly|c|#5c3018
Coconut jelly|c|#fff4e4
Aloe cubes|c|#c8e8b0
Lychee jelly|c|#ffc8d4
Rainbow jelly|c|#ff7ac0
Amber jelly|c|#e8981c
Lavender jelly|c|#b090f0
Mint jelly|c|#58d0a0
Watermelon jelly|c|#ff5868
Egg pudding|u|#ffcc48
Caramel pudding|u|#d8822c
Chocolate pudding|u|#6a3418
Taro pudding|u|#b48ae0
Cheese foam|f|#fff0c0
Salted cream|f|#fffaf0
Cocoa cream|f|#c89870
Matcha cloud|f|#b8d880
Cookie crumbs|i|#c98a4a|cookie
Red beans|i|#8a3028|beans
Marshmallows|i|#fff0f4|marshmallow
Gold leaf|i|#ffd24e|gold`.split('\n').map(q=>{const[n,k,c,i]=q.split('|');return{n,k,c,i}});
// families: name, cup, rank, teas, toppings, milky, drinks
const F={
milkt:['House milk teas','cup',0,[0,2,3],[0,1,2],1,'House Milk Tea|vanilla|#d8a070;Roasted Milk Tea|hazelnut|#c08850;Silky Oolong Milk|honey|#e0b880;Extra Creamy|whip|#ecc8a0;Toffee Milk Tea|butter|#d09048;Malt and Cream|wheat|#dcb070;Black Sesame Milk|sesame|#9c8c8c;Almond Milk Tea|nuts|#e4c098;Biscuit Milk Tea|biscuit|#d8a868;Half and Half|cbean|#b88058;Grandma’s Tin|cookie|#cc9860;Golden House Special|gold|#ecb050'],
fruitt:['Fruit teas','dome',1,[1,4,24],[12,13,18],0,'Lemon Window|lemon|#ffe050;Peach Porch Tea|peach|#ffa870;Mango Morning|mango|#ffb028;Strawberry Sip|strawberry|#ff6a78;Orange Slice Swing|orange|#ff9a30;Green Apple Tea|apple|#b8dc58;Kiwi Splash|kiwi|#98cc48;Pineapple Post|pineapple|#ffd038;Pear and Petal|pear|#e0dc78;Grape Skylight|grape|#a070d0;Berry Basket Tea|raspberry|#e84870;Golden Orchard|gold|#ffb838'],
brown:['Brown sugar stripes','cup',4,[0,30],[0,2,11],2,'Tiger Milk|honey|#f0d0a0;Slow Syrup Latte|butter|#e8bc80;Burnt Sugar Cloud|marshmallow|#f4dcb8;Caramel Stripes|vanilla|#e8b068;Midnight Stripes|cocoa|#b07848;Ginger Stripes|ginger|#e8bc70;Oat and Syrup|wheat|#e4c490;Toffee Zebra|nuts|#dca868;Maple Stripes|walnut|#d89850;Cinnamon Tiger|cinnamon|#d89868;Smoky Tiger|anise|#b87848;Golden Tiger|gold|#f0b848'],
slush:['Slush and snow','dome',8,[1,9],[13,14,29],0,'Watermelon Snow|melon|#ff6070;Mango Blizzard|mango|#ffac20;Lime Frost|lime|#b8e050;Berry Avalanche|blueberry|#8068d8;Peach Sleet|peach|#ffac80;Passion Hail|passion|#ffbc28;Lychee Flurry|lychee|#ffd4dc;Pineapple Ice Cap|pineapple|#ffdc48;Cherry Icicle|cherry|#e83850;Cotton Candy Drift|cotton|#ffb8e8;Dragonfruit Storm|dragonfruit|#f04898;Golden Glacier|gold|#ffc840'],
green:['Green and grassy','glass',12,[4,5,17],[4,39,23],1,'Matcha Meadow|pleaf|#98c050;Toasted Rice Latte|rice|#c8b868;Matcha Strawberry|strawberry|#c8b878;Green Honey|honey|#b8c848;Matcha Mango|mango|#d0c040;Pistachio Leaf|nuts|#a8c070;Cucumber Green|cucumber|#b0dc88;Matcha Cocoa|cocoa|#88884a;Coconut Matcha|coconut|#b8d490;White Chocolate Green|vanilla|#ccd898;Lime Leaf Green|lime|#a8d048;Golden Bamboo|gold|#c8c838'],
flower:['Flower teas','jar',16,[13,19,11],[8,27,30],0,'Rose Letter|petal|#f490a8;Lavender Nap|lavender|#b498e8;Chamomile Pillow|sunflower|#f8d050;Violet Hour|blackberry|#a070c8;Honey Blossom|honey|#f8bc40;Peach Blossom|peach|#ffb0a0;Lychee Rose|lychee|#ffc0d0;Orange Blossom|orange|#ffac58;Berry Bouquet|raspberry|#f06088;Pear Petals|pear|#e8d888;Mint Bouquet|mint|#a0d8a0;Golden Bloom Tea|gold|#ffc450'],
taroy:['Taro and roots','cup',20,[1,37],[5,33,2],1,'Purple Cloud|taro|#b890e0;Taro Coconut|coconut|#ccb0ec;Taro Biscuit|cookie|#b494cc;Sweet Potato Hug|pumpkin|#f0944c;Taro Mochi|mochi|#ccaaf0;Ginger Root Milk|ginger|#ecc078;Taro Matcha|pleaf|#a8a498;Carrot Cream|carrot|#f8a858;Taro Berry|blueberry|#9878d8;Pumpkin Porch Milk|cinnamon|#e89840;Taro Honey|honey|#ccacb8;Golden Root|gold|#e8ac60'],
sparkle:['Sparkling teas','glass',25,[9,1,15],[16,17,15],0,'Cherry Fizz|cherry|#f04058;Lemon Sparkle|lemon|#ffe860;Lychee Pop|lychee|#ffd0dc;Grape Bubbles|grape|#9058c8;Kiwi Fizz|kiwi|#a0d850;Hibiscus Spark|petal|#e83860;Peach Prosit|peach|#ffb488;Starfruit Soda Tea|starfruit|#f4e050;Ginger Rocket|ginger|#e8c050;Blueberry Bang|blueberry|#6868e0;Mint Thunder|mint|#70d8b0;Golden Fizz|gold|#ffcc38'],
cheesy:['Foam hats','glass',30,[3,18,8],[34,35,37],3,'Cloud on Oolong|cheese|#c88838;Strawberry Under Foam|strawberry|#f05868;Grape Under Foam|grape|#8c50b8;Matcha Under Foam|pleaf|#7cac40;Mango Under Foam|mango|#ffa420;Cocoa Under Foam|cocoa|#7c4424;Peach Under Foam|peach|#ff9c70;Plum Under Foam|plum|#a03c70;Salted Cliff|crisp|#c07030;Basil Under Foam|basil|#98b84c;Lemon Under Foam|lemon|#f8d840;Golden Hat|gold|#e8a028'],
yogs:['Yoghurt drinks','bottle',35,[7,32],[19,12,25],1,'Yoghurt Orange|orange|#ffc078;Yoghurt Berry|raspberry|#f48ca4;Yoghurt Mango|mango|#ffcc70;Yoghurt Grape|grape|#b898e0;Yoghurt Kiwi|kiwi|#c4e08c;Yoghurt Honey|honey|#f8d88c;Yoghurt Peach|peach|#ffc4a4;Yoghurt Fig|fig|#cc88a4;Yoghurt Rice|rice|#f4e4c8;Yoghurt Lychee|lychee|#ffdce0;Yoghurt Passion|passion|#ffd060;Golden Yoghurt|gold|#ffd880'],
coco:['Chocolate corner','jar',40,[25,0],[32,21,40],1,'Cocoa Bubble|cocoa|#8c5030;Mint Cocoa Bubble|mint|#8ca880;Hazelnut Cocoa|hazelnut|#a06840;Cocoa Orange|orange|#b06030;Cocoa Raspberry|raspberry|#a03c48;Cocoa Banana|banana|#c89858;Malt Cocoa|wheat|#a87048;Chili Cocoa Tea|chili|#8c3420;Peanut Cocoa|peanut|#b07840;Cookie Cocoa|cookie|#986040;White Cocoa|vanilla|#f0d8b0;Golden Cocoa|gold|#b87828'],
coffeet:['Coffee meets tea','cup',45,[16,6],[21,36,31],1,'Two Beans Dance|cbean|#a06c40;Iced Coffee Milk|vanilla|#c8986c;Smoky Mocha|cocoa|#7c4828;Cinnamon Commuter|cinnamon|#b47c4c;Coconut Coffee|coconut|#c8a888;Hazelnut Express|hazelnut|#b07848;Orange Coffee|orange|#c87434;Sesame Coffee|sesame|#887468;Honey Coffee|honey|#cc8c3c;Chai Coffee|anise|#a86838;Marshmallow Mocha|marshmallow|#d0a888;Golden Commuter|gold|#c89038'],
tropict:['Beach hut','nut',50,[37,15],[22,14,7],1,'Coconut Hammock Tea|coconut|#fff0d8;Mango Coconut|mango|#ffc858;Pineapple Shore|pineapple|#ffe068;Banana Boat Tea|banana|#f8e08c;Papaya Pier|melon|#ff9058;Passion Paddle|passion|#ffc040;Lychee Lagoon Tea|lychee|#ffe0e4;Lime Hut|lime|#c8e870;Starfruit Shell|starfruit|#f4e468;Dragon Beach|dragonfruit|#f468a4;Avocado Palm|avocado|#b8d078;Golden Shore|gold|#ffd050'],
garden2:['Kitchen garden','jar',55,[12,28],[28,23,24],0,'Basil Lemon Tea|basil|#c8d850;Cucumber Mint|cucumber|#a8e09c;Carrot Orange|carrot|#ff9838;Tomato Plum|tomato|#e84c3c;Rosemary Pear|rosemary|#d4d888;Shiso Lime|shiso|#98c878;Beet and Berry|beet|#b82c60;Apple Celery|celery|#c0dc80;Ginger Turmeric Glow|ginger|#f0b030;Sunflower Honey|sunflower|#f8c844;Pumpkin Spice Patch|pumpkin|#e88830;Golden Garden|gold|#e0c040'],
hot:['Hot mugs','mug',60,[14,31,21],[38,20,1],1,'Ginger Blanket|ginger|#e0a850;Hot Honey Milk|honey|#f0c078;Cinnamon Fireplace|cinnamon|#c07c48;Apple Pie Mug|apple|#dca050;Hot Taro|taro|#b894d8;Orange Clove|orange|#e08c40;Hot Plum|plum|#a04864;Walnut Mug|walnut|#b88858;Hot Sesame|sesame|#948078;Pear and Honey|pear|#e4c878;Hot Berry|raspberry|#c84860;Golden Mug|gold|#e0a030'],
night:['Night market','cup',65,[23,10],[9,3,10],0,'Neon Blueberry|blueberry|#6868f0;Lantern Plum|plum|#c04880;Fire Dragon|dragonfruit|#f04890;Electric Lime|lime|#a8e840;Moon Cotton|cotton|#d8b8ff;Popping Alley|popcandy|#ff70c8;Midnight Grape|grape|#7040b8;Star Stall|star|#ffd850;Arcade Cherry|cherry|#f03858;Glow Kiwi|kiwi|#90e060;Gummy Street|gummy|#ff8080;Golden Lantern|gold|#ffb830'],
dessert:['Cake in a cup','jar',70,[33,16],[30,38,34],1,'Cheesecake Sip|cheese|#fff0b8;Strawberry Shortcake Tea|strawberry|#ffa0a8;Banana Pudding|banana|#f8e090;Apple Crumble Tea|apple|#e4c078;Red Velvet Sip|raspberry|#d85868;Waffle Milk|wafer|#e0b068;Peach Cobbler Cup|peach|#ffb888;Popcorn Milk|popcorn|#ffeca8;Pretzel Caramel|pretzel|#c88c48;Birthday Milk|sprinkle|#ffe0ec;Pecan Pie Cup|nuts|#c08848;Golden Dessert|gold|#f4c050'],
brave:['Brave cups','bottle',75,[20,35],[6,16,29],0,'Chili Mango Tea|chili|#ff8820;Pickle Lime Tea|pickle|#b8d450;Durian Dare Milk|durian|#f4e47c;Salted Egg Tea|egg|#ffc848;Seaweed Breeze|nori|#58886c;Reaper Berry|reaper|#d81c30;Truffle Milk Tea|truffle|#a88c78;Blue Cheese Pear Tea|bluecheese|#d8dcc8;Kimchi Plum|kimchi|#e04c3c;Garlic Honey|garlic|#f0d8a0;Olive Leaf|olive|#98a450;Golden Dare|gold|#f0a020'],
sky:['Sky and sea','dome',81,[26,29],[25,9,26],0,'Sunrise Layers|orange|#ff8c50;Ocean Floor|blueberry|#3888d8;Cloud Nine|cotton|#e0e8ff;Aurora Cup|mint|#68d8b8;Rain on Leaves|cucumber|#90c8a8;Comet Lemon|lemon|#fff068;Pink Horizon|lychee|#ffa8c0;Deep Kelp|shiso|#3c8868;Thunder Grape|grape|#6048a8;Desert Moon|fig|#d88858;Snow Peak|coconut|#f4f8ff;Golden Hour Tea|gold|#ffb048'],
royal:['Royal teas','teapot',87,[34,38,39,40,41,36,22,27],[41,11,35],3,'The Emperor’s Secret|petal|#d88838;Dragon Pearl Milk|lychee|#c8b468;Queen of Roses|raspberry|#e86888;The Thousand Leaf|pleaf|#8cac38;Black Velvet Throne|blackberry|#582838;Moon Palace|pear|#f0e0a8;Amber Crown|honey|#e09020;Silk Road|cinnamon|#c07038;The Quiet Mountain|anise|#a87840;Phoenix Feather|passion|#f86c28;Jade Slipper|kiwi|#80b850;The Golden Teapot|gold|#ffbc20']};
const I=PL_boba.items,l=[];Object.keys(F).forEach((f,fi)=>F[f][6].split(';').forEach((q,i)=>{const[n,k,c]=q.split('|');l.push({f,n,k,c,i,rank:Math.round(F[f][2]+(i<3&&!fi?0:i*(2+fi*.04)))})}));const cnt={};l.forEach(q=>{const j=cnt[q.f]||0,D=F[q.f];cnt[q.f]=j+1;I[q.f+j]={id:q.f+j,...q,t:D[3][j%D[3].length],x:D[4][j%D[4].length],m:D[5],v:Math.round((10+q.rank*.75+q.rank**2*.006)*10)/10}});
PL_boba.F=F;for(const k in I){const p=I[k];for(const[L,q]of[[T,p.t],[X,p.x]])L[q].rank=Math.min(L[q].rank===undefined?999:L[q].rank,p.rank)}
PL_boba.TO=T.map((_,i)=>i).sort((a,b)=>T[a].rank-T[b].rank);PL_boba.XO=X.map((_,i)=>i).sort((a,b)=>X[a].rank-X[b].rank);
PL_boba.SU=['no sugar','25% sugar','50% sugar','75% sugar','full sugar'];PL_boba.IC=['no ice','less ice','normal ice','extra ice'];
// cup sleeves: name, two colours, pattern, rank
PL_boba.S=`Plain kraft|#d8a870|#a8703c|line|0
Peach stripes|#ffb090|#fff4e8|line|0
Minty dots|#7ad8b8|#fffaf0|dot|2
Strawberry field|#ff8a9a|#e03a50|heart|5
Lemon check|#ffe060|#ff9a3a|check|8
Rainy blue|#8ac0f0|#fffaf0|drop|12
Lavender wave|#b8a0f0|#6a4ab8|wave|16
Panda paws|#f8f4f0|#3a343c|paw|20
Starry night|#3a3a80|#ffe070|star|25
Watermelon|#ff6a78|#3a9a50|seed|30
Autumn leaves|#e8a050|#b84a20|leaf|35
Pink clouds|#ffc0d8|#ffffff|cloud|40
Zebra syrup|#fff0dc|#5a2c14|wave|45
Fish pond|#5ac0c8|#ff9a4a|fish|50
Chess club|#fffaf0|#5a3352|check|55
Love letter|#fff0f0|#e84a68|heart|60
Jungle|#5aa858|#f8e060|leaf|65
Confetti|#ffffff|#ff5aa0|conf|70
Lightning|#5a4ab8|#fff060|bolt|75
Honeycomb|#ffc030|#c87a10|hex|80
Koi silk|#f4e8d8|#f0502a|fish|85
Galaxy|#2a1a50|#c080ff|star|91
Dragon scales|#c8382c|#ffc830|scale|97
Pure gold|#ffd040|#fff4b8|line|104`.split('\n').map(q=>{const[n,c,d,p,r]=q.split('|');return{n,c,d,p,rank:+r}});
// regulars with a stamp card: name, animal, colour, favourite family, what they say when the card is full
PL_boba.P=`Mister Nap|bear|#e8b888|milkt|I finally feel awake. Good night.
Lin the courier|bunny|#ffd0d8|fruitt|Ten cups, ten shortcuts.
Old Tomo|cat|#d8d0c8|milkt|My wife says I live here now.
Pip and pocket|mouse|#f0e0a0|brown|The pocket is a hamster. Say hello.
Captain Hazel|frog|#a8d8a0|slush|The sea is cold. This is colder.
Nurse Mei|panda|#f8f4f8|green|Best part of a double shift.
Professor Dot|cat|#c8c0f0|flower|My research is complete. More research!
Bao the builder|bear|#c89868|taroy|I built a shelf for my cups.
DJ Bubbles|frog|#90d8e8|sparkle|That shake had rhythm.
Aunt Rosa|bunny|#ffb8b0|cheesy|A foam moustache suits me.
Tiny Tilda|mouse|#d8f0c0|yogs|I grew one centimetre!
Detective Mo|cat|#a89888|coco|The clue was cocoa.
Yuna the violinist|panda|#ffe8f0|coffeet|I play faster now. Much faster.
Surfer Kai|bear|#ffd8a0|tropict|Totally worth the sand.
Granny Thyme|bunny|#c8e0b0|garden2|My tomatoes send their love.
Postmaster Oak|bear|#a88060|hot|Rain, snow, tea.
Neon Nora|cat|#f0a0f0|night|Glow with me!
Chef Dumpling|panda|#fff4d8|dessert|I taste a tiny bit of genius.
Dare Devil Dan|frog|#f09070|brave|I cannot feel my face. Again!
Pilot Skye|bunny|#c0e0ff|sky|Smooth landing, every sip.
The Quiet Lady|cat|#f8f0e8|royal|She nods. That is everything.
Twins Ivo and Ava|mouse|#ffc8a0|fruitt|We share. We do not. We share.
Sleepy Sloane|panda|#d8e8d8|brown|Is it Tuesday? It tastes like Tuesday.
Mayor Plum|bear|#c8a0d0|royal|I declare a boba holiday.`.split('\n').map((q,i)=>{const[n,a,c,f,s]=q.split('|');return{n,a,c,f,s,rank:i<3?i+2:Math.max(F[f][2],i*3)}});
PL_boba.G={norm:['Guest','',0],kid:['Tiny guest','Wants you to pop the straw',1],card:['Regular','Collects stamps',2],master:['Tea master','Pays double when the tea is perfect',4],chew:['Pearl hunter','Pays double when the topping is fresh',7],two:['Best friends','The same drink twice',10],rushy:['Late for the bus','No time at all, good tip',14]};
PL_boba.E={spill6:['A pearl rolls away','Catch that pearl',10],cat6:['A cat sits on the lids','Offer a warmer spot',9],photo6:['Somebody films the shake','Shake it bigger',14],leak:['A lid leaks','Press it again',10],strawx:['The straw box fell over','Pick them up',11],drum:['A drummer taps the counter','Tap along',12],bus6:['A bus full of thirsty people','Wave them in',18],steam6:['The kettle whistles a song','Whistle back',13]};
WD.boba={name:'Tea and boba',ranks:['Straw puller','Pearl counter','Leaf watcher','Steam reader','Shaker star','Lid whisperer','Tea poet','Pearl captain','Keeper of the kettle','Lord of ten thousand bubbles','The tea immortal'],
 jobs:{tea:'Steeps the teas',pearl:'Watches the pearls',shake:'Makes the drinks',greet:'Chats with the queue',calm:'Pours free water'},
 ups:{board:['Longer menu','More drinks at once',growth(320,2.1,6),l=>4+l+' drinks','s:sign'],pots:['More pearl pots','Cook more at once',growth(500,3.2,2),l=>2+l+' pots','s:pot'],ladle:['Bigger ladle','More portions from every pot',growth(300,2,8),l=>7+l*2+' portions','tapioca'],timer:['Pearl timer','A wider moment of perfect chew',growth(260,1.85,10),l=>'+'+l*8+'% time','star'],syrup:['Warm syrup bath','Pearls stay soft longer',growth(240,1.85,10),l=>45+l*8+' seconds','honey'],kettle:['Better kettle','Brewing is easier, and gives more cups',growth(320,1.95,10),l=>8+l+' cups','s:kettle'],arms:['Strong arms','Shaking and sealing are easier',growth(260,1.85,12),l=>'+'+l*4+'% easier','s:shaker'],leaf:['Hand picked leaves','Every drink is worth more',growth(280,1.75,20),l=>'+'+l*4+'% money','pleaf'],
  tops:['Topping tray','Toppings pay more',growth(300,1.95,12),l=>'+'+(4+l*2)+'%','jelly'],ink:['Stamp ink','Full stamp cards give more',growth(340,2,8),l=>'+'+l*15+'% gift','petal'],queue:['Longer queue','More guests at the counter',growth(300,2.2,4),l=>4+l+' guests','s:cat'],door:['Neon arrow','Guests arrive faster',growth(260,1.9,10),l=>'+'+l*8+'% guests','bolt'],water6:['Free water','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','umbrella'],beat:['Loud speakers','Perfect shakes fill the party meter more',growth(280,1.9,8),l=>'+'+l*20+'% party','popcandy'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','lemon']},
 staff:crewList('boba',`Tapi Oka|bunny|#ffe0c8|pearl|Chewy, never chalky. That is my whole life.
Uncle Steep|bear|#d8b898|tea|Do not rush a leaf. Leaves remember.
Shaky Shay|frog|#b0e8c8|shake|I was shaking before it was cool.
Lychee|cat|#ffd0dc|greet|Nice hat! You next? Nice hat too!
Drizzle|mouse|#c8d8f8|calm|Water for everybody. Slowly.
Pearl E. Gates|panda|#f8f4fc|pearl|Eighteen minutes. I count in my sleep.
Oolonga|cat|#d8a868|tea|Second steep is the honest one.
Captain Cup|bear|#a8d0f0|shake|All hands on lids!
Jasmine Jo|bunny|#f4f8d0|tea|Eighty degrees. Not eighty one.
Bubbles McGee|frog|#ffc0a0|greet|Every guest is a song with a straw.
Fay the Fetcher|mouse|#e8c8a0|pearl|One rolled off. I am going after it.
Matcha Mia|cat|#c0dc90|shake|Here we go again.
Sleeve Stefan|panda|#fff0d8|shake|A cold cup needs a warm jacket.
Steamy Sue|bear|#e8d0f0|tea|I hear the kettle in C major.
Lady Lid|bunny|#f8c8f0|calm|Sealed, signed, delivered.
Pop Larkin|mouse|#d0f0f0|greet|Straw goes in, joy comes out.`),
 slots:slotList('pot:Pearl pots:2.2,kettle:Kettles:2,shaker:Shakers:1.4,seal:Sealing machines:2.6,cat:Lucky charms:1.6,counter:Counters:2.4,curtain:Curtains:1.3,lamp:Lamps:1.4,sign:Tea signs:1.4,wall:Walls:2.4,floor:Floors:2,apron:Aprons:1.5')};
STICK.push(['bobas','Drinks handed over',[1,50,400,2000,8000,30000]],['pearls','Pots of perfect pearls',[1,15,80,400,1500]],['steeps','Teas steeped just right',[1,20,100,500,2000]],['shakes','Shakes on the beat',[1,25,150,800,3000]],['pops','Straws popped cleanly',[1,20,120,600,2500]],['stamps','Stamp cards filled',[1,5,20,60,150]]);
}
