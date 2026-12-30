// ---------- the war camp: feasts, beasts and hunters of a cold, cosy, invented land ----------
const PL_war={};
{
MODES.war=['War camp',168,'Turn the great roast and feed the beast hunters.'];WKEYS.push('war');
Object.assign(ART,{haunch:['Great haunch','#b8602e'],marrow:['Marrow bone','#fff0d0'],drumbig:['Giant drumstick','#c8742c'],scalemeat:['Scaly beast meat','#d8584a'],beastegg:['Beast egg','#a8d8c0'],frosthoney:['Frost honey','#ffc85a'],embersalt:['Ember salt','#ff8a5a'],juniper:['Juniper berries','#5a5aa8']});
tour('war',`
1|warlobscouse|Longship lapskaus|Norway|stew|hob|#c8843c|Brown gravy#8a4a20,Butter#ffe07a+Mustard#e8b830,Lingonberry#c82848|potato carrot onion beefroll+peas bacon leek|Everything the ship had left, and it was the best day of the trip.
7|khorkhog|Hot stone lamb|Mongolia|stew|hob|#a85a2a|Lamb juices#c8782a,Pepper#6a4a3a+Garlic butter#f0e0a0,Chili#d8301f|lambroll potato carrot onion+garlic radish scallion|Cooked with stones from the river. You may hold a stone after. It is lucky.
15|poronkaristys|Sautéed reindeer and mash|Finland|friedrice|hob|#f8dc98|Pan butter#ffd86a,Lingonberry#c82848+Cream#fff6e4,Pepper#6a4a3a|beefroll cranberry potato pickle+bacon onion mushroom|Snow outside, butter inside.
26|eintopf|One-pot peasant stew|Germany|soup|hob|#d89a4a|Bean broth#c8842c,Smoked butter#d8a860+Mustard#e8b830,Paprika#d8502a|sausage beans carrot potato+leek bacon onion|One pot, one spoon each, no speeches.
40|mechoui|Whole roast lamb plate|Algeria|cutlet|grill|#b8602c|Cumin butter#e8b04a,Mint#8ad0a0+Harissa#c82a1a,Honey#f0a828|lambroll cinnamon mint lemon+garlic chickpea fig|The whole village turned the spit. The whole village got a crust.
62|bannockbread|Campfire bannock|Canada|pancake|grill|#e8b05a|Maple#a8602c,Butter#ffe07a+Berry jam#b83058,Honey#f0a828|blueberry butter honey raspberry+bacon walnut apple|Wrapped round a stick, waved over a fire, gone.
88|kransekake|Tower of almond rings|Norway|cupcake|oven|#f0c070|White icing#fffaf4,Almond cream#ffe8c0+Caramel#d08a3a,Berry#c02a68|nuts cherry honey petal+gold strawberry hazelnut|Eighteen rings high. Whoever takes the bottom one gets the blame.`,'bannockbread kransekake');
tourD('war',`
4|hornmead|Honey horn, no mead|Denmark|barrel|*|#f0b03a|Honey#f0a828,Lemon#ffe45a+Ginger#ecc890,Berry#c02a68|honey lemon+rosemary ginger|Drink from the wide end. We had to write this down.
32|airagfizz|Rider’s sour milk|Mongolia|clay|*|#fff4e0|Milk#fffaf0,Honey#f0a828+Vanilla#fff0c8,Berry#b83058|honey butter+blueberry cinnamon|Best served at a gallop.
74|embercider|Hot ember cider|Iceland|mug|brew|#d8742a|Apple#e8a03a,Cinnamon#b8642a+Clove#8a4a24,Orange#ff9a2e|apple cinnamon+orange anise|One sip and your ears are warm.`);
// ---- feasts: [name, shape, how it is cooked, first rank, the power it gives, dishes] ----
const F=PL_war.fam={
haunch:['Great roasts','haunch','spit',0,0,'Snoring Boar Haunch|haunch|#c8662a;Honey Mammoth Shank|frosthoney|#e08a2a;Smoky Moss Ham|ham|#c85a3a;Juniper Stag Leg|juniper|#a8482a;Garlic Thunder Thigh|garlic|#d8843a;Cherrywood Haunch|cherry|#b83a30;Peppered Tundra Leg|embersalt|#b85a30;Apple-stuffed Roast|apple|#d87a34;Beer-hall Ham without Beer|pretzel|#c8703a;Maple Mountain Roast|walnut|#c06a28;Truffle War Ham|truffle|#9a4a2c;The Chieftain’s Golden Haunch|gold|#f0a02a'],
stew:['Campfire stews','stew','pot',0,3,'Three Day Stew|beefroll|#a84a22;Rootdigger’s Pot|carrot|#d87a2a;Snowed-in Bean Pot|beans|#8a3a20;Red Beet Battle Broth|beet|#b82a4a;Lamb and Barley Hug|lambroll|#b8682e;Smoked Sausage Cauldron|sausage|#c8502a;Mushroom Fog Stew|mushroom|#a8743c;Golden Pumpkin Pot|pumpkin|#f0902a;Dumpling Snowball Stew|fishball|#d89a4a;Black Garlic Night Stew|garlic|#5a2e1e;Dragon Pepper Kettle|reaper|#d8301a;Stew of Kings and Cousins|gold|#e8982a'],
bird:['Big birds','bird','spit',4,1,'Sir Clucks-a-Lot|chicken|#e09a3a;Two-headed Turkey|drumbig|#c8782c;Lemon Lake Goose|lemon|#e0a040;Orange Dawn Duck|orange|#d8762a;Herb Hill Hen|rosemary|#d8983a;Plum Pheasant|plum|#a84a34;Crispy Cloud Quail|qegg|#e8a848;Mustard Moor Grouse|sunflower|#d8a030;Chestnut Capon|hazelnut|#b8642c;Frost Honey Swan Made of Chicken|frosthoney|#f0b04a;Ember Rooster|embersalt|#d8502a;Golden Goose, Regretfully|gold|#ffb82e'],
skewer:['Sword skewers','skewer','stone',2,1,'Practice Sword Pork|beefroll|#c8562a;Shield Maiden Shrimp|shrimp|#ff8a5a;Onion Duel|onion|#d8903c;Halloumi Halberd|paneer|#f0b84a;Pepper Spear|bellpep|#e0502a;Lamb Lance|lambroll|#b85a30;Mushroom Mace|mushroom|#b87a3c;Corn Club|corn|#f8c02e;Meatball Morning Star|meatball|#a8482a;Pineapple Pike|pineapple|#f0b02e;Scallop Rapier|scallop|#f8d8a0;The Excellent Cutlass|gold|#ffb22e'],
ribs:['Beast ribs','ribs','spit',10,0,'Ladder to Heaven Ribs|ribs|#b04a22;Sticky Beard Ribs|frosthoney|#c8602a;Applewood Ribcage|apple|#b8502c;Berry Glazed Rack|raspberry|#a82a3a;Black Pepper Bones|embersalt|#7a3420;Hot Coal Ribs|chili|#d83a1e;Maple Drip Rack|butter|#c86a2a;Smoke and Plum Ribs|plum|#8a2a38;Long Night Ribs|marrow|#a0522c;Garlic Avalanche Rack|garlic|#d08a4a;Mammoth Piano|haunch|#9a3e22;Golden Harp Ribs|gold|#f0a42e'],
pie:['Marching pies','pie','board',14,0,'Pocket Pie for Giants|beefroll|#d8903c;Leek Longship Pie|leek|#e0a84a;Fisherman’s Storm Pie|salmon|#e8a050;Venison Moon Pie|juniper|#c87a34;Cheese Cave Pie|cheese|#f0b040;Chicken Helmet Pie|chicken|#e0a040;Kidney Bean Keg Pie|beans|#c07030;Mushroom Tunnel Pie|mushroom|#c88a44;Bacon Bridge Pie|bacon|#d87a3a;Blackberry Raid Pie|blackberry|#c87840;Egg and Onion Outpost|egg|#e8b048;Pie Fit for a Saga|gold|#f8b030'],
fish:['Fjord catch','fish','stone',19,1,'Plank Salmon Saga|salmon|#f07a4a;Herring in a Blanket|herring|#c8a070;Trout with Dill Beard|scallion|#e8986a;Butter Cod Captain|butter|#f0c070;Crab Claw Clash|crab|#f0583a;Lobster in Full Armour|lobster|#e8402a;Mussel Boat|mussel|#e08a3a;Smoked Eel Oar|eel|#8a4a24;Squid with Too Many Swords|squid|#e8a080;Lemon Perch Ambush|lemon|#f0b860;Pike in Its Own Pike|cucumber|#c89050;Golden Whale-shaped Trout|gold|#ffb03a'],
flat:['Shield breads','flat','board',24,3,'Buttered Buckler|butter|#e8a84a;Onion Round Shield|onion|#d8903c;Cheese Shield Wall|cheese|#f8b02e;Seeded Sun Bread|sunflower|#e0a040;Garlic Guard|garlic|#e8b458;Potato Parapet|potato|#d89a4a;Bacon Boss Bread|bacon|#c8683a;Beet Banner Bread|beet|#c84a5a;Honey Hearth Flatbread|frosthoney|#f0a830;Wild Mushroom Targe|mushroom|#c08040;Smoked Fish Flatbread|salmon|#f08a5a;The Unbroken Loaf|gold|#ffb82e'],
sausage:['Sausage coils','sausage','stone',30,0,'Snail Coil Banger|sausage|#b84a28;Rope Bridge Sausage|bacon|#c8542e;Blood Moon Blackwurst|juniper|#5a2430;Smoked Cheese Coil|cheese|#d8742e;Fire Sneeze Sausage|chili|#d83420;Apple and Sage Lasso|apple|#c86a3a;Venison Whip|cranberry|#983428;Fennel Horn Coil|anise|#b85e34;Leek Lasso|leek|#c0683a;Onion Ring Coil|onion|#b8582c;Marching Band Mix|corn|#d06a30;The Endless Sausage|gold|#e89a2a'],
marrow:['Bones and marrow','marrow','spit',36,2,'Marrow Trumpet|marrow|#e0a45a;Giant’s Toothpick|haunch|#b8582a;Buttered Knuckle|butter|#e8a848;Parsley Snow Bones|scallion|#d8985a;Toast and Treasure|biscuit|#d88a3a;Salt Cave Shin|embersalt|#c05a34;Honeyed Kneecap|frosthoney|#e8942e;Onion Tears Bone|onion|#c87a40;Dinosaur Joke|chicken|#d0782c;Truffled Shinbone|truffle|#9a5030;Red Chili Femur|chili|#d8401e;The Lucky Golden Bone|gold|#ffb42e'],
porridge:['Warm bowls','bowl','pot',43,3,'Snowmelt Oats|butter|#f8e0a8;Lingon Sunrise Bowl|cranberry|#f8d0a8;Barley Blanket|wheat|#e0b060;Honey Bear Oats|honey|#f8c868;Cheesy Watch Porridge|cheese|#f8c040;Bacon Drift Grits|bacon|#f0c888;Pumpkin Pie Porridge|pumpkin|#f0a040;Cinnamon Snowdrift|cinnamon|#f0c890;Hazelnut Hibernation|hazelnut|#d8a060;Blue Berry Blizzard|blueberry|#d8b0c8;Egg Yolk Sunrise|egg|#ffc850;Porridge That Was Just Right|gold|#ffd060'],
smash:['Hammered meats','cutlet','stone',50,0,'Anvil Schnitzel|chicken|#e0a040;Flattened by Father|beefroll|#c8743a;Thunderclap Cutlet|lemon|#e8a848;Drumroll Escalope|mushroom|#d89040;Cheese Avalanche Cutlet|cheese|#f0a830;Ham Hammer|ham|#e08a50;Crumbed Shield|bacon|#d8943c;Garlic Boulder|garlic|#e0a850;Pickle Pounder|pickle|#d09a44;Hot Hammer|chili|#d8602a;Snow Boot Steak|juniper|#b8603a;The Golden Pancake of Beef|gold|#ffb22e'],
veg:['Garden giants','veg','stone',57,2,'Cabbage the Size of a Tent|napa|#a8c04a;Butter Leek Logs|leek|#b8c850;Charred Corn Totem|corn|#ffc02e;Stuffed Pumpkin Boulder|pumpkin|#f0862a;Ember Aubergine|aubergine|#8a4a7a;Honey Carrot Quiver|carrot|#f08430;Cheese-hat Mushrooms|mushroom|#c8904a;Beetroot Cannonballs|beet|#b8284a;Onion with a Secret|onion|#d89a50;Potato in a Cloak|potato|#d8a050;Pepper Lanterns|bellpep|#e8482a;The Golden Turnip Truce|gold|#ffb82e'],
cheese:['Melted things','cheese','board',64,3,'Half a Wheel, Melted|cheese|#ffb82e;Fire-licked Goat Cheese|feta|#f8d890;Smoke Cave Blue|bluecheese|#e0d8c0;Potato Lava Raclette|potato|#ffc040;Cheese Helmet|pretzel|#f8a830;Fondue Ford|biscuit|#ffc850;Ham Hills with Melt|ham|#f8a050;Garlic Moonpool|garlic|#ffd878;Chili Cheese Crater|chili|#f88a2e;Mushroom Melt Mine|mushroom|#e8a848;Truffle Slide|truffle|#e8c078;The Whole Golden Wheel|gold|#ffc42e'],
dump:['Bundles and dumplings','dump','pot',71,1,'Snow Boulder Dumplings|fishball|#f8d8a0;Marching Pasties|meatball|#d8943c;Berry Bombs|blueberry|#d8a8a0;Lamb Pouches|lambroll|#e8c088;Potato Pillows|potato|#f0d088;Cabbage Sleeping Bags|napa|#c0c860;Cheese Sacks|cheese|#f8c858;Smoked Fish Parcels|salmon|#f0b080;Bacon Bindles|bacon|#e0a060;Spinach Scout Rolls|spinach|#a8b858;Honey Curd Knots|honey|#f8c860;Bundle of Joy|gold|#ffc850'],
sweet:['Camp sweets','sweet','board',78,2,'Honey Hammer Cake|honey|#e8962a;Burnt-edge Marshmallow Tower|marshmallow|#f8d8a8;Skyberry Slab|blueberry|#b87a68;Apple Axe Cake|apple|#d8883a;Cinnamon Coil Loaf|cinnamon|#c8742e;Nut Avalanche|walnut|#b86a30;Snowball Doughnuts|cotton|#f0b860;Cloudberry Crown|orange|#f8a030;Cocoa Cave Cake|cocoa|#7a3c1e;Cherry Truce Tart|cherry|#c83a3a;Birch Caramel Bricks|butter|#d8842a;The Saga Ends in Cake|gold|#ffb832'],
monster:['Monster cuts','monster','spit',85,0,'Striped Snorter Steak|scalemeat|#d8543a;Cloud Lizard Tail|scalemeat|#d8763a;Seven-toed Trotter|haunch|#c85a34;Horn-in Roast|marrow|#b84a28;Moss-crusted Hump|rosemary|#a8683a;Glowing Gulper Fillet|kiwi|#e89a5a;Lava Newt Loin|embersalt|#e84a1e;Ice Yak Flank|jelly|#c86a5a;Giant Moth Drumstick|drumbig|#d89a50;Baked Beast Egg|beastegg|#f0c070;Tentacle on Toast|octopus|#d86070;The Heart of the Mountain|gold|#f0862a'],
legend:['Feasts of legend','platter','board',92,2,'Table for Forty|chicken|#d8862e;The Peace Treaty|marrow|#d87a30;Wolf Moon Platter|juniper|#a84a34;Northern Light Supper|kiwi|#c89a40;Volcano Banquet|reaper|#d84020;The Queen’s Second Dinner|cherry|#c84a38;Everything on a Shield|haunch|#c8682a;Midnight Sun Brunch|egg|#f0a83a;Ghost Ship Buffet|lobster|#d8583a;Mammoth’s Birthday|carrot|#d8823a;Songs and Gravy|truffle|#a85a2c;The Last Bite of Winter|gold|#ffb42e']};
const l=[],T=PL_war.items={};Object.keys(F).forEach((f,fi)=>F[f][5].split(';').forEach((q,i)=>{const[n,k,c]=q.split('|');l.push({f,n,k,c,b:(F[f][4]+(i%4===3?2:i%4===1?1:0))%4,rank:Math.round(F[f][3]+(i<4&&fi<2?0:i*(1.5+fi*.015)))})}));const cnt={};l.forEach(q=>{const j=cnt[q.f]=(cnt[q.f]??-1)+1,id=q.f+j;T[id]={id,...q,v:Math.round((12+q.rank*.9+q.rank**2*.0072)*10)/10}});
PL_war.pow=[['Strength','#ec5f45','fist'],['Speed','#4aa8f0','foot'],['Luck','#5fc46a','clover'],['Warmth','#ffae2e','sun']];
// ---- beasts: name|body|colour|second colour|extras|what it drops|ingredient|the power it is weak against. Eight lands with eight each ----
PL_war.lands=[['Mossy Meadow',0,'#a8d87a'],['Puddle Marsh',8,'#7ac0a0'],['Honey Woods',18,'#e8b04a'],['Whistling Cliffs',29,'#b8a8d8'],['Frost Fields',41,'#b8e0f8'],['Ember Hills',54,'#f08a5a'],['Moon Dunes',68,'#d8b8f0'],['Edge of the Map',84,'#5a5a98']];
PL_war.beasts=`Grumblehorn|boar|#a8744a|#ffe0b0|ht|Grumble ham|ham|1
Fluffback Trundler|bear|#8ac06a|#e8f8c0|m|Meadow rump|haunch|0
Peckadoodle Rex|bird|#f0b03a|#ff6a4a|u|Royal drumstick|drumbig|1
Hopping Turnip Thief|blob|#e8b0d0|#8ad05a|u|Turnip cheek|turnip|2
Snorebush|bear|#7aa85a|#c8a070|mh|Sleepy shoulder|beefroll|0
Lawnmunch|lizard|#a8d048|#fff0a0|s|Grassy tail|leek|1
Big Buttered Beetle|crab|#e8a030|#fff0b0|h|Beetle butter|butter|3
Old Daisyback|snail|#f0d0a0|#ff9ac0|m|Garden shellmeat|snail|2
Puddle Gulper|fish|#5ab8a0|#c8f0d8|e|Gulper fillet|salmon|0
Mudmoustache|boar|#8a6a58|#e8c8a8|t|Muddy bacon|bacon|3
Slurpentine|serpent|#6ab86a|#f8f090|s|Slurpy eel cut|eel|1
Croak Baron|blob|#7ac04a|#ffd84a|k|Baron’s legs|drumbig|2
Lily Crabbit|crab|#f08a7a|#a8e08a|m|Lily claw|crab|0
Bogwobble|blob|#6a9a7a|#d8f0a0|eg|Bog jelly|jelly|3
Reedstrider|bird|#8ab0c8|#f0a04a|w|Long leg|chicken|1
Thousand-tea Turtle|snail|#5a9a88|#e8c070|h|Tea-soaked steak|scalemeat|0
Honeybelly|bear|#f0b04a|#fff0b0|u|Honey belly|frosthoney|1
Acorn Admiral|boar|#b8743a|#a8c050|k|Nutty ham|hazelnut|2
Sapsnout|lizard|#c88a3a|#ffd87a|h|Maple tail|haunch|0
Waltzing Waspbear|bear|#ffc83a|#5a4050|ws|Striped sirloin|frosthoney|3
Bark Barker|boar|#8a5a3a|#8ac04a|m|Bark-crust chop|ribs|1
Mushroom Marshal|snail|#e8584a|#fff4e0|k|Marshal’s caps|mushroom|0
Lantern Moth|moth|#f8c86a|#ff8a5a|g|Moth drumstick|drumbig|2
Jam-paw Prowler|bear|#a84a6a|#ffb0c0|t|Berry flank|blackberry|1
Cliff Yodeller|bird|#c8b0e8|#ffe08a|hu|Yodel breast|chicken|0
Pebblepuff|blob|#b0a8b8|#f0e8d8|s|Rock candy fat|embersalt|3
Goatvalanche|boar|#e8e0d8|#a88ac0|h|Tumbling cheese|cheese|1
Windwhisker|serpent|#a8c8f0|#fff4f8|w|Windy fillet|scallop|2
Ledge Lobster|crab|#b85a8a|#f8c0d0|s|High claw|lobster|0
Boulderbun|snail|#a89ab8|#ffe0c0|m|Boulder bun meat|meatball|3
Sir Reginald Swoop|moth|#8a7ad0|#f0d0ff|wk|Noble wings|drumbig|1
The Echo Echo|lizard|#c0a0d8|#8ae0d8|ee|Echo tail, twice|scalemeat|2
Snowsnuffle|boar|#e8f0f8|#8ac0e8|it|Frosted ham|ham|3
Yakkety Yak|bear|#8ab0d0|#f8fcff|h|Chatty brisket|brisket|0
Icicle Ibis|bird|#b0e0f8|#5a8ad0|i|Cold cuts|duckm|3
Mitten Muncher|blob|#f0b0c0|#ffffff|u|Woolly cheek|cotton|1
Glacier Gulp|fish|#7ab8e8|#e8f8ff|is|Glacier fillet|tuna|0
Frostbeard|bear|#c8d8f0|#6a8ac8|ik|Bearded chuck|beefroll|3
Slippy Slither|serpent|#88d0e8|#f8f8ff|i|Ice noodle|squid|2
Avalanche Annie|snail|#d8e8f8|#ff8a9a|uh|Snowball steak|haunch|3
Cinder Piglet|boar|#e8583a|#ffd04a|f|Self-roasted ham|embersalt|1
Lava Newtling|lizard|#f0702a|#ffe06a|f|Molten loin|scalemeat|3
Ash Ostrich|bird|#8a6a70|#ff8a3a|f|Smoked thigh|duckm|1
Grilla|bear|#a84a3a|#ffb84a|ft|Char-marked rib|ribs|0
Pepper Popper|blob|#e83a2a|#8ad04a|fu|Popping pepper|reaper|2
Coal Clam Colossus|crab|#5a4858|#ff7a3a|g|Coal-baked clam|clam|0
Sizzlewing|moth|#ff8a4a|#ffe08a|fw|Sizzled wings|drumbig|1
Volcanosaur Junior|lizard|#b83a3a|#ffa03a|fsh|Volcano tail|haunch|3
Dune Dumpling|blob|#e8d0a0|#c89af0|g|Dune dumpling|mochi|2
Star-nosed Snorter|boar|#a88ad0|#ffe88a|gt|Starlight chop|star|1
Moonmoth Matron|moth|#c8b8f8|#fff8c0|gk|Moon cheese wing|bluecheese|0
Hourglass Hopper|bird|#e8b87a|#a87ae0|e|Timeless thigh|drumbig|1
Sand Serpentina|serpent|#e8c07a|#e87aa8|k|Desert eel|eel|2
Crescent Crab|crab|#d0a8f0|#fff0b0|gh|Crescent claw|crab|0
Sleepless Snail|snail|#8a78c0|#a8f0e0|eg|Midnight escargot|snail|3
Dream Yeti|bear|#d8b0e8|#fff0fa|gm|Dreamy tenderloin|lavender|2
Thundercalf|boar|#5a6ac0|#ffe84a|gh|Lightning ham|bolt|3
The Great Unblinking|fish|#6a4a9a|#ffd0f0|eeg|Unblinking fillet|uni|1
Kettle Dragon|lizard|#4aa89a|#ffc04a|fwh|Kettle dragon tail|scalemeat|3
Mapmaker’s Mistake|blob|#d88ab8|#8ae0f0|ewh|Whatever this is|beastegg|2
Queen of All Geese|bird|#fff4e0|#ffb02e|kw|Royal goose|gold|0
Mountain With Legs|snail|#7a7a9a|#8ac86a|mks|A slice of mountain|haunch|0
The Winter Wurm|serpent|#a8d8f8|#5a5ac8|iwk|Winter sausage|sausage|3
Grandmother Behemunch|bear|#f0a86a|#fff0c0|kthg|The legendary haunch|gold|2`.split('\n').map((q,i)=>{const[n,b,c,c2,x,p,k,w]=q.split('|'),L=Math.floor(i/8);return{n,b,c,c2,x,p,k,w:+w,L,rank:PL_war.lands[L][1]+i%8*(1+(L>4?.6:.3))|0,need:Math.round(14+i*5.5+i*i*.28)}});
// ---- hunters: name|animal|colour|helmet|the power they like|words. New ones arrive with your rank ----
PL_war.hunters=`Bjarnie Softpaw|bear|#d8a878|horns|0|“I only roar when I am hungry. So, always.”
Tuva Tinderbell|bunny|#ffd0d8|wings|1|“I caught it. It was already asleep. Still counts.”
Knut the Nibbler|mouse|#c8c0d0|pot|2|“One bite. One. One more.”
Froya Frogsdottir|frog|#a8e098|horns|3|“The marsh sends its regards and some mud.”
Ulf Ulfsen Ulf|cat|#b8b0b8|fur|0|“My father was Ulf. My mother was also Ulf.”
Sigrid Slowspoon|panda|#fff4e8|antler|3|“A warrior chews forty times.”
Pim of the Tall Hat|mouse|#f0c890|tall|2|“The hat did most of the fighting.”
Hilda Hamhand|bear|#f0b890|horns|0|“I wave hello and trees fall over.”
Snorri No-Sleep|cat|#a8a0c8|moon|1|“Night watch again. Is that gravy?”
Ingrid Quickboots|bunny|#f8f0e0|feather|1|“Already back. Forgot my axe. Bye.”
Olaf Onionheart|frog|#c8d878|pot|3|“These are happy tears.”
Runa Riddle|cat|#ffc8a0|star|2|“What has ribs and no patience? Me.”
Gorm Gravybeard|bear|#a88868|horns|0|“The beard is a second plate.”
Little Astrid|mouse|#ffe0a0|big|1|“I am nearly big enough for this helmet.”
Torben Thunderbun|bunny|#d8c0a8|antler|0|“Do not call it fluffy. It is war fur.”
Yrsa Yawn|panda|#f0e8f8|fur|3|“Wake me when it is dessert.”
Erik the Reddish|cat|#f08a5a|wings|0|“The Red was taken.”
Liv Ladle|frog|#b8e8c8|ladle|2|“I brought my own spoon. It is a shield.”
Bosse Bootstomp|bear|#c8a0a0|tall|0|“The floor started it.”
Saga Songwhisker|cat|#e8d0f0|feather|2|“Verse two hundred! Everybody!”
Halvard Halfaxe|bunny|#c0b8a8|horns|0|“The other half is in a dragon.”
Mossy Magnhild|frog|#8ab878|antler|2|“I stood still for one winter.”
Tiny Terror Tove|mouse|#ff b0c0|horns|1|“Boo.”
Ragna Raincloud|bunny|#a8c0e0|moon|3|“It always rains on me. I bring soap.”
Vidar Very Tall|panda|#e8e0d8|tall|0|“I am sitting down.”
Embla Embertail|cat|#f0a060|flame|3|“It is only a little on fire.”
Kettil Kettlehead|bear|#b8a890|pot|3|“Fits perfectly. Now it will not come off.”
Svea Snowfoot|bunny|#ffffff|fur|1|“Find me. You cannot. I am very white.”
Arne Almost|mouse|#d0b890|feather|2|“I almost caught the big one. Almost four times.”
Dagny Drumpaw|bear|#e0b8c8|wings|1|“Boom boom means more potatoes.”
Leif the Lost|frog|#d8e088|star|2|“I was looking for the sea. Nice tent.”
Gudrun Goosebane|cat|#c0c8d8|big|1|“She knows what she did. The goose, I mean.”
Hakon Honeyshield|bear|#f8c870|horns|0|“Sticky? Yes. Bees? Also yes.”
Solveig Sunhelm|bunny|#ffe890|sun|3|“I polish it every hour.”
Birger Bigchair|panda|#f0d8c0|antler|0|“I carry it everywhere. It is a good chair.”
Aslaug Appleaxe|mouse|#f08a7a|ladle|2|“One chop, four slices, no arguments.”
Fenwick Fjordfin|frog|#7ac8d0|wings|1|“I swam here. It is on a mountain. I know.”
Old Mother Mammut|bear|#a898a0|big|3|“I hunted your grandfather’s breakfast.”
Skadi Skidmark|cat|#b8e0f0|moon|1|“Brakes are for summer.”
Prince Piglet the Brave|mouse|#ffd0b0|crown|2|“Is it dark in there? I will wait outside, bravely.”
Valka of the Ninety Beasts|cat|#8a7898|flame|0|“Ninety-one. I had a snack.”
The Quiet Chieftain|bear|#f0ece8|crown|3|“…More, please.”`.replace('#ff b0c0','#ffb0c0').split('\n').map((q,i)=>{const[n,a,c,h,b,s]=q.split('|');return{n,a,c,h,b:+b,s,rank:i<6?0:Math.round((i-5)*2.6)}});
const U=(a,b,g,f,p)=>[a,b,g,f,p];
WD.war={name:'War camp',ranks:['Potato peeler of the camp','Log fetcher','Keeper of the coals','Crank turner','Drumstick captain','Stew sergeant','Roast master','Beast butcher','Feast jarl','Horn of plenty','The one they sing about'],
 jobs:{turn:'Keeps the spits turning',cook:'Cooks orders',fire:'Feeds the fire',guard:'Scares off thieves',calm:'Tells sagas'},
 ups:{spits:U('Second and third spit','More roasts over the fire',growth(900,6,2),l=>1+l+(l?' spits':' spit'),'s:spit'),logs:U('Longer benches','More hunters around the fire',growth(320,2.3,4),l=>4+l+' seats','s:log'),crank:U('Heavy crank','Roasts keep spinning for longer',growth(200,1.85,12),l=>(3+l*.6).toFixed(1)+' seconds of swing','bolt'),eye:U('A cook’s eye','The perfect second lasts longer',growth(260,1.85,12),l=>'+'+l*9+'% longer','s:torch'),
  wood:U('Dry firewood','The fire burns longer',growth(180,1.9,10),l=>'+'+l*10+'% burning time','cinnamon'),salt:U('Salt cave','Every feast is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','embersalt'),blade:U('Whetstone','Good hand work pays more',growth(280,1.9,12),l=>'+'+(6+l*2)+'% for clean work','s:board'),rune:U('Power stones','Powers from feasts last longer',growth(350,2,10),l=>14+l*2+' seconds','star'),
  drum:U('Bigger drum','A good drum song helps more',growth(240,1.9,10),l=>'+'+(12+l*2)+'% patience for everybody','s:drum'),maps:U('Hunting maps','More hunting parties at once',growth(800,3.2,4),l=>1+l+(l?' parties':' party'),'nori'),bag:U('Bigger backpacks','Hunters bring home more meat',growth(420,2.1,8),l=>'+'+l*25+'% parts','s:shield'),trap:U('Good traps','Hunts go better',growth(500,2,10),l=>'+'+l*2+'% luck on hunts','honeycomb'),
  watch:U('Watch tower','Food thieves run away sooner',growth(260,2,6),l=>l?l*12+'% braver camp':'Very easy to rob','s:banner'),furs2:U('Warm furs','Hunters wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','cotton'),lock:U('Crew tent','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'),late:U('Longer night','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star')},
 staff:crewList('war',`Spinna|mouse|#ffd8a8|turn|Round and round and round and lunch.
Potbelly Per|bear|#e0b890|cook|I taste everything. Twice. For safety.
Kindle|cat|#ffb088|fire|I only singe the edges.
Shoo|bunny|#e0d8f0|guard|I have a broom and I am not afraid of it.
Skald Skeld|frog|#b8e0c0|calm|And then the troll said… wait, where was I?
Whirl|cat|#c8d8e8|turn|My arms have not stopped since spring.
Dumpling Dag|panda|#fff0e0|cook|The secret is butter. The other secret is butter.
Ashley Ash|mouse|#c0b8b8|fire|One log for the fire, one log for my collection.
Barker|bear|#c89878|guard|Woof is a word in every language.
Auntie Tale|bunny|#ffd8e0|calm|Sit. Eat. It was a dark and gravy night.
Gearwin|frog|#a8d0a0|turn|I oiled it with bacon.
Marta Marrow|cat|#f0c8b0|cook|The bones tell me when they are done.
Flint|panda|#d8d0e0|fire|Sparks fly wherever I go.
Growl Junior|cat|#ffc870|guard|Grr. Sorry. Practising.
Hearthmother|bear|#f8e0c8|cook|There is always room for one more bowl.
The Retired Troll|frog|#98b898|turn|I used to guard a bridge. This is better. It has ribs.`),
 slots:slotList('spit:Spits:2.4,pot:Cauldrons:2.2,log:Log benches:2,board:Carving tables:1.8,shield:Shields:1.2,banner:Banners:1.1,horn:Drinking horns:.9,drum:War drums:1.6,torch:Torches:1.3,wall:Tent cloths:2.4,floor:Ground rugs:2,apron:Furs and tunics:1.5')};
STICK.push(['warperfect','Roasts pulled at the perfect second',[1,20,120,600,2500]],['warhunts','Beasts brought home',[1,15,80,300,1000]],['warraids','Food thieves chased off',[1,20,100,500]],['warsongs','Good drum songs',[1,20,100,400]],['warkinds','Different beasts met',[3,12,28,48,64]]);
}
