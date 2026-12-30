// ---------- food truck: dishes, places to park, kitchen pieces for the packing puzzle, stickers and paint ----------
const PL_truck={};
{
MODES.truck=['Food truck',102,'Park it, pack it, honk it. The queue is the party.'];WKEYS.push('truck');
tour('truck',`
2|smashstack|Tailgate smash stack|USA|cutlet|grill|#c8702e|Truck sauce#f0905a,Cheddar#ffb83a+Barbecue#7a2c14,Mustard#e8b830|cheese pickle onion bacon+jalapeno egg lettuce|Pressed flat, stacked high, gone fast.
9|elotecup|Street corn cup|Mexico|friedrice|grill|#ffd84a|Lime crema#f0f0c0,Chili#d8301f+Butter#ffe07a,Hot honey#e8891c|corn queso chili lime+avocado bacon cotton|Corn, but wearing its best clothes.`.replace('avocado bacon cotton','avocado bacon scallion')+`
19|chipbutty|Chip butty|Ireland|cubes|fryer|#f6c860|Butter#ffe07a,Brown sauce#6a3420+Vinegar#c88a4a,Curry sauce#e8a02a|potato butter pickle onion+cheese bacon egg|Chips in bread. No further questions.
33|karaagewaffle|Crispy chicken waffle|Japan|waffle|oven|#e8a848|Maple soy#a8602c,Hot honey#e8891c+Mayo#fbf6e4,Berry#b83058|chicken sesame scallion butter+chili cherry bacon|Breakfast and dinner met in the parking lot.
49|raclettebox|Raclette box|Switzerland|fries|fryer|#ffd060|Melted raclette#ffc84a,White wine#f6ecc8+Pepper#6a5a4a,Mustard#e8b830|potato cheese pickle onion+ham mushroom bacon|You can smell it two streets away. That is the plan.
67|arepaburst|Night shift arepa|Venezuela|samosa|grill|#ffd46a|Garlic crema#f6ecc8,Green sauce#7ab04a+Hot sauce#d8301f,Butter#ffe07a|queso beans avocado beefroll+plantain egg tomato|Open the pocket, close your eyes.
90|campfirecake|Campfire crumble|Canada|cupcake|oven|#b8642a|Toasted fluff#fff4e0,Chocolate#4a2418+Maple#a8602c,Raspberry#e03a68|marshmallow cookie cocoa strawberry+banana nuts gold|All of the camping, none of the tent.`,'karaagewaffle campfirecake');
tourD('truck',`
5|roadlemon|Roadside lemonade|USA|mason|press*|#ffe45a|Lemon#ffe04a,Strawberry#f0607a+Peach#ffb070,Mint#8ad0a0|lemon mint+strawberry ice|One stand, one dream, one very big jug.`.replace('strawberry ice','strawberry lime')+`
26|horncoffee|Horn and coffee|Colombia|cup|brew|#5a2e18|Dark roast#3a1c10,Panela#c87a2a+Milk#fffaf0,Cinnamon#b8642a|cinnamon cocoa+whip orange|Loud. In a mug.
58|slushsunset|Parking lot sunset|Mexico|tall|blender|#ff8a4a|Mango#ffb03a,Chili lime#e0482a+Hibiscus#c01848,Orange#ff9a2e|mango chili+lime orange|Best enjoyed sitting on a warm bonnet.`);
// family: [name, gear, first rank, 12 dishes: name|ingredient|colour]. Gear: g griddle f fryer p pot o oven c cold box
const F={
burger:['Smashed burgers','g',0,'The Parking Ticket|cheese|#b85a26;Onion Honk|onion|#a8501e;Double Lane|bacon|#b04c1c;Pickle U-Turn|pickle|#b05a24;Blue Light Special|bluecheese|#a04a22;Hot Bonnet|jalapeno|#b84818;Mushroom Exit|mushroom|#985024;Egg Beam|egg|#b8602a;Pineapple Detour|pineapple|#c06a2a;Truffle Traffic|truffle|#8a4420;Nduja Roadblock|nduja|#c04018;Gold Rim|gold|#c8702a'],
fries:['Loaded fries','f',0,'Plain Good Fries|potato|#ffc83e;Cheese Flood|cheese|#ffb428;Gravy Puddle|butter|#d8902c;Kimchi Pile-up|kimchi|#f07a34;Chili Avalanche|chili|#e8602a;Bacon Gravel|bacon|#f0a838;Garlic Storm|garlic|#ffd060;Curry Dip and Dive|carrot|#f0a020;Taco Truckload|salsa|#f0903a;Parmesan Snow|parmesan|#ffd878;Pulled Pork Heap|ribs|#c8682a;Truffle Shovel|truffle|#f0c05a'],
taco:['Tacos','g',2,'Asada at Eight|beefroll|#a84c22;Al Pastor Turn|pineapple|#e87030;Crispy Fish Wave|shrimp|#f0a848;Birria Dip|chili|#b83c1a;Carnitas Confetti|onion|#c87a3a;Mushroom Tinga|mushroom|#c8602a;Breakfast Taco|egg|#ffc030;Baja Avocado|avocado|#98c848;Chorizo Potato|chorizo|#d8501e;Cactus Kiss|cucumber|#78b040;Duck Carnitas|duckm|#b05c26;Golden Shell|gold|#ffc030'],
dog:['Hot dogs','g',5,'Mustard Lightning|sausage|#d87a34;Chili Cheese Express|cheese|#e08030;Kraut Corner|kraut|#d88a40;Onion Crunch Dog|crisp|#d8803a;Mango Slaw Dog|mango|#f0983a;Corn Relish Dog|corn|#e89a34;Bánh Mì Dog|scallion|#d07a38;Mac on a Dog|parmesan|#f0b03a;Seoul Dog|kimchi|#e06430;Blanket Dog|biscuit|#e8a850;Lobster Dog|lobster|#f07040;The Long Vehicle|gold|#e8903a'],
bowl:['Rice bowls','p',9,'Teriyaki Lights|chicken|#c87028;Spicy Tuna Lane|tuna|#e05038;Coconut Curry Cab|coconut|#f0b030;Garlic Butter Shrimp|shrimp|#f0a040;Black Bean Bowl|beans|#7a4028;Sticky Rib Bowl|ribs|#a84c20;Jollof Junction|tomato|#e85820;Kimchi Fried Rice|kimchi|#e86830;Paneer Parade|paneer|#f0a030;Bibim Bumper|egg|#f08a30;Unagi Underpass|eel|#8a4418;Golden Pilaf|gold|#ffc030'],
wrap:['Wraps and rolls','g',13,'Falafel Fender|chickpea|#c88a34;Chicken Shawarma Shift|chicken|#d88a38;Burrito Boot|beans|#d89048;Caesar in Motion|lettuce|#d8b050;Doner Diesel|lambroll|#b8602a;Halloumi Handbrake|feta|#f0b858;Rolex Roll|egg|#f0b030;Kathi Kerb|paneer|#e89030;Lamb Kofta Loop|meatball|#a85428;Crispy Duck Drive|duckm|#c0682c;Butter Chicken Bend|butter|#f08a30;The Gold Roll|gold|#ffc040'],
bird:['Fried chicken','f',17,'Classic Crunch|chicken|#d8882e;Hot Honey Wings|honey|#e88a20;Buttermilk Thigh|butter|#e09a3a;Soy Garlic Clucker|garlic|#a85a22;Lemon Pepper Box|lemon|#e8b040;Karaage Kick|ginger|#c8782c;Gochujang Glide|chili|#d8421c;Pickle Brine Bites|pickle|#d89a38;Nashwarm|reaper|#c83410;Coconut Tenders|coconut|#f0b858;Waffle Bird|waffle|#e0a040;Midas Cluck|gold|#f8b028'.replace('Bird|waffle','Bird|wafer')],
noodle:['Noodle boxes','p',22,'Pad Thai Pit Stop|peanut|#e8903a;Yakisoba Yield|scallion|#b8642a;Dan Dan Dash|chili|#e0501c;Singapore Shortcut|shrimp|#f0b830;Peanut Puddle|cucumber|#d8984a;Black Pepper Udon|beefroll|#a8602c;Laksa Lay-by|tofu|#f09030;Char Kway Go|clam|#985024;Butter Miso Ramen|corn|#f0b84a;Mushroom Lo Mein|mushroom|#b8703a;Lobster Noodles|lobster|#f07838;Golden Tangle|gold|#ffc840'],
melt:['Melted toasties','g',27,'Three Cheese Red Light|cheese|#f0a030;Ham and Honk|ham|#f0a848;Tuna Melt Mile|tuna|#e8a048;Kimchi Grilled Cheese|kimchi|#f08838;Brie and Pear|pear|#f0c060;Philly Style Skid|bellpep|#c87a34;Mac Melt|parmesan|#ffb428;Pesto Pressed|basil|#c0b040;Reuben Reverse|kraut|#d88a48;Spinach Dip Melt|spinach|#d0a848;Short Rib Melt|ribs|#b86428;Fool’s Gold Toastie|gold|#ffb828'],
pizza:['Little pizzas','o',32,'Margherita Mini|basil|#f04a24;Pepperoni Pothole|pepperoni|#f05028;White Van|garlic|#ffd890;Four Season Tyres|olive|#e8602c;Hot Salami Honey|honey|#e85a20;Potato Rosemary|rosemary|#f0c060;Barbecue Chicken|chicken|#c86028;Fig and Ham|fig|#d8804a;Corn and Chorizo|chorizo|#f07030;Egg Sunrise|egg|#f89030;Seafood Slip Road|mussel|#f06830;Gold Leaf Pie|gold|#ffb830'],
soup:['Soup cups','p',38,'Tomato Tunnel|tomato|#f04a20;Pumpkin Headlight|pumpkin|#ff9420;Clam Chowder Crossing|clam|#ffe0a0;Chicken Soup for Rain|carrot|#f8c050;French Onion Fog|onion|#b8662a;Miso Mist|tofu|#e0a048;Corn Chowder Cone|corn|#ffd040;Goulash Garage|beefroll|#c84420;Tom Yum Tow|lime|#f06028;Lentil Lift|celery|#d88a30;Borscht Boost|beet|#c0264a;Lobster Bisque|lobster|#f07a3a'],
sea:['Harbour food','f',44,'Fish and Chips Ahoy|lemon|#f0b040;Popcorn Shrimp|shrimp|#f0a040;Calamari Coins|squid|#f0b858;Crab Cake Cruise|crab|#e08a38;Oyster Po Boat|lettuce|#e0a048;Salt and Pepper Squid|chili|#e8b050;Salmon Bites|salmon|#ff8a50;Cod Tacos Too|avocado|#f0b850;Mussel Beach Fry|mussel|#e8a040;Soft Shell Showoff|roe|#e87a30;Scampi Bucket|garlic|#f0a848;Captain’s Gold|gold|#ffb830'],
smoke:['Smoke and ribs','o',51,'Sticky Rib Rack|ribs|#8a3814;Brisket at Dawn|brisket|#6a2c12;Pulled Pork Pile|slaw|#b8602c;Smoked Sausage Coil|sausage|#a84818;Burnt End Bin|honey|#7a3012;Smoked Chicken Leg|chicken|#b86224;Jackfruit Smoke|pickle|#a85a28;Maple Bacon Slab|bacon|#b84c20;Lamb Shoulder Lane|mint|#8a4420;Smoked Cheese Wheel|cheese|#f0a028;Beef Rib Dinosaur|rosemary|#74300f;Gold Rush Ribs|gold|#c87420'],
dump:['Dumpling trays','p',58,'Pork Pleats|scallion|#f0c080;Shrimp See-through|shrimp|#ffc8a0;Cheeseburger Gyoza|cheese|#e8a048;Kimchi Mandu|kimchi|#f09060;Pierogi Pickup|potato|#f0c868;Momo Motor|lambroll|#e8b070;Chicken Curry Puff|carrot|#f0b040;Soup Inside!|ginger|#f0c890;Spinach Ricotta Pillows|spinach|#c8c868;Truffle Purse|truffle|#d8b080;Chocolate Wontons|cocoa|#b87038;Coin Purse of Gold|gold|#ffc848'],
cold:['Cold bowls','c',65,'Poke Parking|tuna|#e85040;Mango Prawn Breeze|mango|#ffb030;Cobb Cabriolet|egg|#b0d050;Watermelon Feta Flip|melon|#f0604a;Soba Shade|nori|#a88050;Greek Getaway|olive|#a0c850;Falafel Fields|chickpea|#c89a40;Rainbow Roll-up|avocado|#90cc50;Burrata Bay|tomato|#f05a38;Ceviche Side Street|lime|#f0c878;Smoked Salmon Garden|salmon|#ff8c58;Gold Coast Bowl|gold|#ffc840'],
shake:['Shakes and ice','c',72,'Vanilla Overtake|vanilla|#ffe0a0;Strawberry Skid|strawberry|#ff8098;Chocolate Asphalt|cocoa|#8a4a24;Banana Split Lane|banana|#ffd860;Salted Caramel Slip|honey|#e8a040;Mint Chip Mile|mint|#8ae0b0;Blueberry Pile|blueberry|#8a80e8;Mango Lassi Loop|mango|#ffb030;Cookie Jam|cookie|#d8a060;Cherry Bump|cherry|#e84860;Peach Melba Merge|peach|#ffa870;Golden Swirl|gold|#ffd048'],
sweet:['Sweet things','f',79,'Churro Bouquet|cinnamon|#d88a34;Mini Doughnut Dozen|sprinkle|#f0a050;Funnel Cake Cloud|strawberry|#f0b858;Apple Fritter Fender|apple|#d8883a;Banana Bumper|banana|#f0b040;Fried Cookie Sandwich|cookie|#a86430;Berry Beignets|raspberry|#e8a850;Chocolate Pocket|cocoa|#8a4a20;Honey Puffs|honey|#f0a828;Pineapple Rings of Fire|pineapple|#f8b030;Matcha Mochi Fry|mochi|#a8c050;Gilded Dough|gold|#ffc030'],
legend:['Midnight legends','o',87,'The Whole Parade|popcorn|#f0a038;Lasagne in a Cone|tomato|#e85a28;Ramen Burger Bus|tamago|#d8843a;Tower of Tater|potato|#ffc040;Surf Turf and Kerb|lobster|#d8582a;Volcano Nachos|jalapeno|#f08024;Thirteen Layer Pie|berrymix|#c86a34;The Quiet Sandwich|truffle|#c08848;Moonlight Mac|bluecheese|#f0b040;Rainbow Pretzel|pretzel|#d88a3c;Dragon’s Leftovers|reaper|#d83a14;The Last Order|gold|#ffb020'.replace('berrymix','blackberry')]};
PL_truck.fams=F;const IT=PL_truck.items={};Object.keys(F).forEach((f,fi)=>F[f][3].split(';').forEach((q,i)=>{const[n,k,c]=q.split('|'),rank=Math.round(F[f][2]+(fi<2&&i<3?0:i*2.1));IT[f+i]={f,n,k,c,g:F[f][1],rank,v:Math.round((26+rank*1.95+rank**2*.0156)*10)/10}}));
// gear: [name, seconds, what you do halfway, uses]
PL_truck.gear={g:['Griddle',6.4,'Flip','gas'],f:['Fryer',6,'Shake','gas'],p:['Big pot',7.2,'Stir','gas'],o:['Little oven',8,'Turn','gas'],c:['Cold box',5,'Whip','bat']};
// kitchen pieces: name, cells, rank, price, most of them, what it does
PL_truck.piece={g:['Griddle',[[0,0],[1,0],[0,1],[1,1]],0,0,2,'Two hot spots for burgers, tacos and toasties'],f:['Fryer',[[0,0],[0,1],[1,1]],0,0,2,'Fries, chicken and doughnuts'],p:['Big pot',[[0,0],[1,0]],6,700,2,'Bowls, noodles and soup'],o:['Little oven',[[0,0],[1,0],[2,0],[1,1]],26,6000,2,'Pizza, ribs and legends. Two at once'],c:['Cold box',[[0,0],[0,1],[0,2]],52,24000,2,'Cold bowls and shakes. Runs on the battery'],
 crate:['Food crate',[[0,0]],0,0,4,'10 more portions for tonight'],gas:['Gas bottle',[[0,0],[0,1]],0,0,3,'One more bottle for the flames'],bat:['Spare battery',[[0,0],[1,0]],3,400,2,'The battery lasts a lot longer'],sauce:['Sauce rack',[[0,0],[1,0],[1,1]],8,1200,1,'Good sauce pays 8% more'],lights:['Fairy lights',[[0,0],[1,0],[2,0]],12,2000,1,'Guests wait 12% longer'],roof:['Umbrellas',[[0,0],[0,1],[1,0]],15,2600,1,'Rain, snow and sun bother nobody'],speak:['Big speaker',[[0,0],[1,0],[0,1],[1,1],[0,2]],20,4200,1,'Music draws twice as many people'],
 sign:['Neon sign',[[0,0],[1,0],[1,1],[2,1]],30,8000,1,'People arrive 10% faster'],fan:['Kitchen fan',[[1,0],[0,1],[1,1],[2,1],[1,2]],40,15000,1,'Everything cooks 12% faster'],till:['Second till',[[0,0],[1,0],[2,0],[2,1]],60,42000,1,'Every bill is 6% bigger'],gnome:['Lucky gnome',[[0,0]],75,70000,1,'He does something. 5% more money']};
// where to park: name|rank|crowd 1-5|open sky|loved food|share of the money|festival|line|picture
PL_truck.spots=`Behind the Library|0|2|0|fries|0|Night of Whispered Stories|Please chew quietly.|cookie
Bus Stop Nine|0|3|1|burger|2|Lost Umbrella Day|The bus is late. Good for us.|pickle
Duck Pond Gate|3|3|1|dog|3|Grand Duck Regatta|The ducks know what a chip is.|peas
Cinema Corner|6|4|0|fries|5|Midnight Movie Marathon|The film ends, the hunger begins.|popcorn
Laundry Lane|8|2|0|taco|1|Sock Reunion|Forty minutes until the dryer stops. Plenty of time.|cotton
Harbour Steps|11|3|1|bowl|4|Lantern Boat Night|Guard your chips. The gulls have a plan.|salmon
School Gate at Four|13|5|1|dog|5|Last Day of School|Three hundred small customers at once.|apple
Skate Bowl|15|3|1|wrap|3|Wobbly Wheel Cup|They fall, they laugh, they eat.|bolt
Hospital Night Door|17|3|0|soup|0|Thank You Nurses Night|The best people order at three in the morning.|honey
Vinyl Alley|19|3|0|taco|4|Crackle and Pop Fair|Every shop plays a different song.|pepperoni
Rooftop Car Park|22|3|1|bird|5|Falling Star Party|Closest you can park to the moon.|star
Football Field East|24|5|1|burger|7|Cup Final, Under Nines|Orange quarters are over. We are open.|orange
Old Brickworks|26|3|0|noodle|4|Hammer and Fiddle|Warm walls, loud echoes.|chili
Botanic Greenhouse|29|2|0|bowl|3|Orchid Beauty Contest|Tropical inside, whatever happens outside.|petal
Train Yard Twelve|31|4|1|melt|5|Steam Whistle Sunday|Somebody honks back here.|butter
Flower Market Dawn|33|3|1|wrap|4|Tulip Avalanche|Everybody smells better than usual.|lavender
Observatory Hill|36|2|1|soup|2|Comet Watch|Lights low, voices low, soup hot.|blueberry
Beach Road|38|5|1|bird|7|Sandcastle Congress|Sand is not a topping. Tell the wind.|coconut
Dance School Yard|40|3|0|noodle|3|Two Left Feet Gala|They count to eight, then they eat for eight.|cherry
Ferris Wheel Foot|43|5|1|sweet|8|Carnival of Lights|Serve them before the ride. Not after.|cotton
Print Shop Dock|45|2|0|melt|2|Paper Plane Derby|The news is still warm, and so are we.|nori
Tram Loop|47|3|1|pizza|4|Conductor’s Birthday|Every tram stops here for exactly one slice.|cheese
Chess Garden|49|2|1|pizza|2|Queen’s Gambol|One move an hour. Patient people.|walnut
Fishermen’s Pier|51|4|1|sea|5|Herring Kiss Festival|You bring the chips, they bring the stories.|herring
Balloon Meadow|54|4|1|sea|6|Great Balloon Morning|Shout the orders upwards.|melon
Theatre Back Door|56|3|0|dump|4|Opening Night|Kings, witches and a tree, all in one queue.|raspberry
Tech Park Plaza|58|4|1|bowl|6|Printer Repair Day|They order in complete sentences and numbered lists.|glassn
Castle Moat|60|4|1|smoke|6|Clumsy Knights Tournament|The visor makes eating difficult.|ribs
Snow Slope Car Park|63|3|1|soup|5|Wooden Sledge Race|Red noses, wet gloves, huge appetite.|marshmallow
Jazz Basement Stairs|65|3|0|smoke|4|All Blue Night|They tip in rhythm.|grape
Night Market Mouth|67|5|0|dump|8|Thousand Lanterns|Rivals to the left, rivals to the right.|lotus
Hot Spring Bend|70|3|1|cold|4|Rubber Duck Blessing|Guests in bathrobes. Do not stare.|egg
Desert Rest Stop|72|2|1|shake|2|Shooting Stars and Tyres|The next kitchen is two hundred kilometres away.|cinnamon
Film Set Three|75|4|1|cold|6|It Is a Wrap Party|Somebody shouts cut, somebody means the cake.|pretzel
Aquarium Window|77|3|0|shake|5|Jellyfish Ballet|Serve the fish. No! Serve it TO the people.|squid
Volcano Viewpoint|80|3|1|sweet|5|Lava Lamp Festival|The griddle is optional here.|reaper
Kite Cliff|83|4|1|sweet|6|Sky Full of Kites|Hold on to your napkins, and your guests.|starfruit
Royal Rose Garden|86|3|1|legend|7|Queen Bee Coronation|Crowns half price today.|petal
Airfield Fence|90|4|1|legend|6|Paper Plane World Cup|They wave when they fly over.|pineapple
Ice Rink Plaza|94|5|1|soup|7|Grandmothers on Ice|They are faster than you think.|icecream
Moon Bridge|99|4|1|legend|7|Double Moon Night|The river shows you a second truck.|pearl
Edge of the World Lay-by|108|5|1|legend|9|The Very Last Party|Turn around here. But eat first.|gold`.split('\n').map((q,i)=>{const[n,k,cr,sky,love,fee,fest,s,ic]=q.split('|');return{i,n,k:+k,cr:+cr,sky:+sky,love,fee:+fee,fest,s,ic}});
PL_truck.sky={clear:['Clear night','',1],rain:['Rain','People hurry. Soup sells best',.8],wind:['Windy','Napkins fly. Catch them',.95],heat:['Hot night','Cold things sell best',1.05],snow:['Snow','Hot things sell best',.85],fog:['Fog','Honk, or nobody finds you',.85]};
PL_truck.love={rain:['soup','noodle'],snow:['soup','smoke','dump'],heat:['cold','shake']};
// paint: 24 colours, 24 patterns
PL_truck.paint=[...'Tomato red#f0583e;Mustard#ffc23a;Teal#2ab0a0;Candy pink#ff86ac;Sky#5ab4f0;Lime#a0d048;Tangerine#ff9034;Lilac#b890f0;Cream#fff0cc;Mint#8ae0bc;Plum#8a3a78;Navy#34508a;Coral#ff7a64;Leaf#4a9a4a;Chocolate#7a4428;Rose#d84878;Ice#c0ecf8;Olive#8a9040;Copper#c8703a;Night#2a2a4a;Berry#a82a50;Bubblegum#ffa8d8;Jade#1a8a6a;Pure gold#ffc42e'.split(';').map((q,i)=>({t:'c',n:q.split('#')[0],c:'#'+q.split('#')[1],rank:i*4.6|0})),...'Plain;Two-tone;Racing stripe;Side flames;Polka dots;Checkers;Waves;Clouds;Sunrise;Zigzag;Confetti;Hearts;Bricks;Leaves;Fish scales;Stars;Tartan;Drips;Rainbow;Bubbles;Zebra;Mountains;Night city;Gold dust'.split(';').map((n,i)=>({t:'p',n,rank:i?(i*4.6|0)+1:0}))].map((p,i)=>({...p,i,p:p.rank?Math.round(500*1.052**p.rank*(1+p.rank/14)/50)*50:0}));
// stickers: one from every spot, and 18 from the shop. [name, ingredient, price, rank]
PL_truck.stick=[...PL_truck.spots.map(s=>[s.n,s.ic,0,s.k]),...'Honk if hungry|sausage;I brake for tacos|corn;Fresh today|lettuce;Big cheese|cheese;Spicy driver|chili;Baby on board|qegg;Eat dessert first|cupcakey;Powered by onions|onion;Slow food, fast truck|snail;Lucky lemon|lemon;Bee nice|honeycomb;Shrimply the best|shrimp;Berry good|strawberry;Avo good day|avocado;Donut worry|cookie;One in a melon|melon;Egg-cellent|egg;Golden driver|gold'.replace('cupcakey','cherry').split(';').map((q,i)=>[...q.split('|'),Math.round(300*1.42**i/50)*50,i*5])];
PL_truck.sauce=[['Truck sauce','#f08a4a'],['Hot red','#e0361a'],['Garlic white','#fff0cc'],['Green herb','#6aa83a'],['Honey mustard','#f0b020'],['Dark glaze','#6a2c14']];
WD.truck={name:'Food truck',ranks:['One flat tyre','Kerb climber','Window waver','Horn apprentice','Queue charmer','Parking poet','Diesel dish boss','King of the corner','Festival legend','Highway headliner','Last truck standing'],
 jobs:{cook:'Cooks at the stations',hand:'Hands food out of the window',crank:'Cranks the battery, swaps gas',call:'Offers samples, honks a little',calm:'Chats with the queue'},
 ups:{shelf:['Longer kitchen','More space to pack things',growth(700,2.6,6),l=>(5+(l+1>>1))+' by '+(4+(l>>1))+' spaces','s:counter'],hot2:['Hotter flames','Everything cooks faster',growth(260,1.85,12),l=>'+'+l*4+'% speed','chili'],gas2:['Thrifty burners','Flames use less gas',growth(220,1.9,10),l=>l?l*6+'% less gas':'Thirsty flames','reaper'],bat2:['Big battery','The battery runs down slower',growth(220,1.9,10),l=>l?l*6+'% less power':'Hungry lights','bolt'],
  horn2:['Louder horn','Honking draws more people',growth(240,1.85,12),l=>'+'+l*8+'% honk','s:horn'],price6:['Fancy menu board','Every dish is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','s:sign'],sauce3:['Squeezy bottles','Perfect sauce pays more',growth(260,1.85,12),l=>'+'+(10+l*2)+'% for perfect sauce','tomato'],mid2:['Good tongs','Halfway moves have more time',growth(240,1.9,8),l=>'+'+l*8+'% more time','sausage'],
  queue:['Longer kerb','More people in the queue',growth(380,2.3,6),l=>4+l+' guests','s:stool'],fame:['Fan page','People arrive faster',growth(260,1.9,10),l=>'+'+l*6+'% guests','star'],sample2:['Bigger samples','Samples make people happier',growth(280,1.9,10),l=>'+'+(20+l*4)+'% patience','cookie'],fest2:['Festival badge','Festivals and loved food pay more',growth(400,2,10),l=>'+'+(15+l*3)+'% for loved food','popcandy'],
  stools2:['Folding stools','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','s:stool'],tyre2:['Better tyres','Bumps hurt less, coins on the road are worth more',growth(320,2,8),l=>'+'+l*25+'% road coins','s:tyre'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>210+l*15+' seconds'.replace('210','200'),'pearl']},
 staff:crewList('truck',`Gasket|bear|#d89a6a|cook|If it sizzles, it is listening.
Beepy|mouse|#ffd84a|call|Honk means hello. Two honks means soup.
Sparkplug|frog|#a8e070|crank|I run on lemonade and spite.
Window Wanda|cat|#ffb0c8|hand|Mind the drip! Next! Mind the drip!
Kerb|panda|#e0e4f0|calm|Nice evening for a queue, isn’t it?
Hubcap|bunny|#c8d0e0|cook|Round food for round wheels.
Flipsy|cat|#ffc080|cook|Once. Only once. Trust the crust.
Dash|mouse|#a8d8ff|hand|Napkin? Napkin. Napkin!
Toll|bear|#b8a0d8|call|Free taste, no exit fee.
Amp|frog|#80e0d0|crank|Round and round and round and light!
Mirror Mira|bunny|#ffd0e8|calm|Objects in the queue are cuter than they appear.
Clutch|panda|#d8e8c0|cook|I have never dropped one. Do not look at the floor.
Overtake Olga|cat|#e08a7a|hand|Left hand sauce, right hand change.
Roadmap Ray|mouse|#f0d8a0|call|I know every corner that smells of hope.
Diesel|bear|#8a90a8|crank|She purrs if you ask nicely.
The Night Driver|cat|#5a5a8a|cook|I have parked in places that are no longer there.`),
 slots:slotList('awning:Awnings:2,lamp:String lights:1.4,counter:Counters:2.2,sign:Menu boards:1.5,tyre:Wheels:1.8,horn:Horns:1,box:Paper and boxes:1.3,stool:Folding stools:1.6,radio:Radios:1.4,wall:Streets behind:2.4,floor:Pavements:2,apron:Truck outfits:1.5')};
WD.truck.ups.late[3]=l=>200+l*15+' seconds';
STICK.push(['honks','Honks in perfect rhythm',[5,30,120,400,1200]],['samples','Guests won back from rivals',[5,30,120,400,1200]],['napkins','Napkins caught',[10,60,250,800]]);
}
