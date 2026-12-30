// ---------- omakase: nobody orders, the chef decides. Read faces, choose every bite ----------
const PL_oma={};
{MODES.oma=['Omakase',84,'Guests order nothing. Read their faces and choose every bite.'];WKEYS.push('oma');
tour('oma',`
1|omchazuke|Midnight tea rice|Japan|friedrice|hob|#e8d890|Green tea#a8c86a,Soy#6a3a20+Sesame#d8b070,Ginger#ecc890|salmon nori scallion sesame+roe egg pickle|The meal that says: it is all right, go to bed.
7|omcaldinho|Small bean cup|Brazil|soup|hob|#a85a34|Black bean#4a2c24,Lime#c8e06a+Garlic#f0e8c0,Chili#d8301f|beans bacon scallion lime+egg garlic crisp|Two sips long and warm all the way down.
15|omcrudo|Crudo of the bay|Italy|cutlet|grill|#ff9a7a|Lemon oil#ffe45a,Olive#a8b84a+Orange#ff9a2e,Herb#8fbf5a|tuna lemon olive basil+orange fig pom|The fish did the work. The lemon takes the credit.
26|omnamero|Seven spice custard|Thailand|cheesecake|oven|#ffd890|Coconut#fffaf0,Lemongrass#d8d080+Chili jam#c8301a,Lime#c8e06a|crab coconut egg lime+chili shrimp basil|Shakes a little when you say its name.
40|omkake|Broth and thread noodles|Korea|ramen|hob|#f0d8a0|Anchovy broth#d8a860,Sesame#d8b070+Chili oil#d8301f,Garlic#f0e8c0|egg scallion mushroom nori+kimchi clam radish|One long noodle. Please do not cut your luck.
56|omterrine|Winter garden terrine|France|pie|oven|#d8a858|Mustard#e8b830,Cream#fff6e4+Truffle#d8c8a0,Red wine#7a2438|carrot leek mushroom peas+walnut truffle ham|Sliced like a stained glass window.
75|omyokan|Moon viewing jelly|Japan|cheesecake|freezer|#c86a7a|Red bean#8a2a34,Plum#c04a78+Honey#f0a828,Matcha#8ab04a|beans mochi petal cherry+chrysa plum honey|Eat it slowly. The moon is not in a hurry.`.replace('chrysa','strawberry'),'omyokan');
tourD('oma',`
3|omsencha|First pick tea|Japan|clay|kettle|#b8d068|Green tea#a8c86a,Honey#f0a828+Yuzu#ffe45a,Mint#8ad0a0|mint honey+lemon petal|Picked before breakfast by very quiet people.
20|omcascara|Coffee cherry tea|Ethiopia|teaglass|kettle|#d8603a|Coffee cherry#c8482a,Honey#f0a828+Orange#ff9a2e,Ginger#ecc890|cherry honey+orange cinnamon|Tea that wanted to be coffee, or the other way round.
49|omumeshu|Plum blossom spritz|Japan|coupe|*|#f0a0b0|Plum#d8486a,Honey#f0a828+Rose#f0a0b4,Lemon#ffe45a|plum petal+lemon mint|Smells like the first warm evening.`);
WD.oma={name:'Omakase',ranks:['One quiet knife','Rice listener','Face reader','Keeper of the counter','Early bird at the market','Patient blade','Whisperer of tastes','Composer of courses','The one who already knows','Master of the last bite','A silence full of joy'],
 jobs:{prep:'Makes courses, without reading faces',towel:'Brings hot towels',ear:'Listens to the guests',serve:'Hands out extra portions',calm:'Pours tea quietly'},
 ups:{seats:['Longer counter','More guests at the counter',growth(420,2.5,5),l=>3+l+' seats','s:seat'],box:['Wooden case','More courses to choose from tonight',growth(360,2.4,4),l=>6+l+' courses','s:tray'],tray:['Serving tray','Every course gives more portions',growth(700,2.9,3),l=>2+l+' portions a course','s:plate'],knife:['Hand-forged knife','Your hands get steadier',growth(260,1.85,12),l=>'+'+l+' points a job','s:knife'],
  eyes:['Good eyes','You notice more when a guest eats',growth(280,2,8),l=>'+'+l*5+'% mood from good choices','pearl'],arc:['Menu paper','A menu that builds up pays more',growth(300,1.9,12),l=>'+'+(4+l*.6).toFixed(1)+'% a step','petal'],final:['The last bite','The final course counts even more',growth(340,2,10),l=>'+'+(20+l*3)+'% for a great ending','cherry'],price:['Quiet fame','Every course is worth more',growth(320,1.75,20),l=>'+'+l*3+'% money','gold'],
  ice:['Ice chest','Market fish stays fresh for longer',growth(300,2,8),l=>l?'+'+l*.5+' days fresh':'Normal freshness','s:chest'],hall:['Market pass','More lots at the morning auction',growth(500,2.4,5),l=>3+l+' lots','tuna'],nose:['Fishmonger friends','You pay less at the market',growth(380,2,8),l=>l*4+'% cheaper','clam'],ask:['Small talk','You can ask guests more often',growth(240,1.9,8),l=>'Every '+(20-l*1.5)+' seconds','s:tea'],
  tea2:['Better tea','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','pleaf'],door:['Word of mouth','Guests arrive faster',growth(260,1.9,10),l=>'+'+l*8+'% guests','s:curtain'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('oma',`Nori|cat|#6a7a88|prep|I wrapped it. I always wrap it.
Warm Hands|bear|#f0d0a8|towel|Careful, it is exactly the right temperature.
Hush Puppy|mouse|#e0d0f0|ear|She sighed. That means sweet.
Glide|bunny|#d8f0f0|serve|You did not see me. You saw dinner.
Steep|frog|#b8d890|calm|Three minutes. Breathe. Now.
Grain|cat|#fff0d0|prep|Two hundred and sixty grains. I counted.
Folded Corner|mouse|#ffd8c8|towel|I fold them into little boats.
Velvet Ear|bunny|#e8c0d8|ear|His left eyebrow wants something smoky.
Kiri|cat|#a8b8c8|prep|One cut. Then a small rest.
Silent Tray|panda|#f8f4ff|serve|...
Moss Garden|frog|#98c088|calm|The stone is also enjoying the evening.
Tilt|bear|#c8a080|ear|I tilt my head and they tell me everything.
Origata|panda|#ffe8e0|towel|Steam first. Words later.
Little Bell|bunny|#fff0a8|serve|Ting. Excuse me. Ting.
Old Pine|bear|#8a9a78|prep|My knife is older than the building.
Madame Dew|frog|#c8e8f8|calm|Listen. The kettle is humming your song.`),
 slots:slotList('counter:Counters:2.6,seat:Stools:2,plate:Stone plates:1.7,tray:Serving trays:1.4,knife:Knives:1.6,board:Cutting boards:1.5,chest:Ice chests:2,tea:Teapots:1,curtain:Door curtains:1.2,wall:Walls:2.4,floor:Floors:2,apron:Chef jackets:1.5')};
// tastes: [word, picture, colour, when they love it (hint before | hint before), what they say when it hits, hint when they hate it, what they say when it is wrong]
const TA=PL_oma.ta=[
['rich','butter','#ffd05a','I had salad all week|Something to hug me, please','So deep and rich!','Heavy food makes me sleepy','Oof, that is heavy'],
['light','cucumber','#a8dc6a','I feel like floating today|It was a big lunch','Light as a feather!','I am hungry like a bear','That was... air?'],
['sweet','honey','#ffb03a','My sweet tooth is awake|I follow bees, usually','Oh, a little sweet!','Sugar and I broke up','Too sweet for me'],
['sour','lemon','#ffe45a','I like being surprised|I pucker for fun','Ha! It tickles!','My face is easily shocked','My face! So sour!'],
['salty','roe','#ff9a4a','I grew up by the sea|I miss the waves','Tastes like the sea!','I drank a lot already','I need water now'],
['smoky','bacon','#c8743a','I love campfires|My coat still smells of wood','Mmm, smoke and fire!','Smoke makes me cough','Did it burn?'],
['spicy','chili','#f0502e','Winter is too long|I run warm. I like it','Whoo! Hot, hot, good!','I cry at pepper','Fire! Milk!'],
['crunchy','crisp','#e8a84a','I like loud food|I chew ice cubes','Crunch! Again!','My tooth is wobbly','That was loud'],
['soft','tofu','#ffe8c0','I want to sleep on a cloud|Be gentle with me','It just melted...','I like to bite things','Hm. No bite to it'],
['fresh and green','basil','#7ac85a','I have been in the garden|Rain smells good today','Like a morning walk!','I do not eat lawns','That was a leaf']];
// family: [name, drawing, hand jobs, rank, courses name|ingredient|colour|tastes, strength 1 to 5, fish group or -1]
const F=PL_oma.fam={
sas:['Sliced fish','slices','oma_cut oma_place',0,'First Light Flounder|lemon|#ffc4a0|13;Salmon in Three Breaths|salmon|#ff8a5a|08;Tuna, Barely Awake|tuna|#d8304a|48;Yellowtail and One Chili|chili|#ffb090|61;Sea Bream Blossom|petal|#ffc0b0|18;Horse Mackerel and Ginger|ginger|#e89a90|39;Fatty Tuna Hush|butter|#f07a7a|08;Swordfish and Smoke|bacon|#f0b088|50;Trout under Cucumber|cucumber|#ff9a70|91;Bonito from the Straw Fire|garlic|#c84848|56;Kingfish and Orange|orange|#ffb8a0|32;Pufferfish Paper Moon|radish|#f8e0cc|17',1,0],
pic:['Little beginnings','jar','oma_cut oma_place',0,'Plum and Cucumber Smile|plum|#e05a78|39;Lotus Root in Vinegar|lotus|#f0d8a8|37;Burnt Honey Radish|honey|#f0a848|27;Seaweed Knot|nori|#4a7a5a|49;Olive on a Stone|olive|#8a9a4a|40;Smoked Almond Three|nuts|#c88a50|57;Green Mango Chili|mango|#d8c84a|36;Peanut Tofu Coin|peanut|#e8b878|80;Artichoke Heartbeat|artichoke|#a8b860|89;Pear and Blue Cheese|bluecheese|#e8d890|20;Kimchi Whisper|kimchi|#f0582e|63;Tomato Water Drop|tomato|#f04a34|13',1,-1],
nig:['On warm rice','nigiri','oma_cut oma_press oma_brush',3,'Salmon, Brushed Once|salmon|#ff8a5a|04;Tuna on Tiptoe|tuna|#d8304a|41;Sweet Shrimp Lullaby|shrimp|#ffa080|28;Scallop and Salt Moon|scallop|#ffe0a8|48;Eel with a Glossy Coat|eel|#a0521e|25;Mackerel and Vinegar|lime|#c8a8a0|34;Squid and Shiso Leaf|shiso|#ffe8dc|97;Torched Belly Cut|bacon|#f09068|50;Flounder Fin|lemon|#ffdcc0|73;Razor Clam Ribbon|clam|#f0d0a0|47;Marinated Tuna|sesame|#b82a3a|42;Egg Pillow|tamago|#ffc83a|28',3,1],
sou:['Small soups','cup','stir oma_place',6,'Clam and Quiet Broth|clam|#f0d8a0|41;Red Miso Evening|tofu|#c06a34|48;Mushroom Teapot|mushroom|#c89458|19;Pumpkin Velvet|pumpkin|#ff9a2e|28;Lobster Bisque Thimble|lobster|#f0703a|04;Green Pea Morning|peas|#98c84a|92;Hot and Sour Sip|chili|#d85a2a|63;Smoked Eel Tea|eel|#a86a3a|51;Corn Silk Soup|corn|#ffcc3a|28;Coconut and Lime Cup|coconut|#ffe8b8|38;Beet and Cream Swirl|beet|#d02a5a|20;Oxtail Drop|beefroll|#8a4a24|04',2,-1],
egg:['Eggs with manners','custard','stir oma_torch',10,'Trembling Custard|egg|#ffd870|89;Eighteen Layer Omelette|tamago|#ffc02e|28;Quail Egg on Coals|qegg|#ffd890|50;Sea Urchin Custard|uni|#ffb03a|04;Onsen Egg and Soy|scallion|#ffcc60|84;Truffle Yolk|truffle|#e8a83a|05;Crab Egg Cloud|crab|#ffc080|18;Salted Yolk Shavings|parmesan|#ffb82e|47;Tomato Egg Ribbon|tomato|#f0783a|38;Herb Omelette Scroll|basil|#d8c84a|91;Chili Egg Drop|chili|#f0902e|68;Caramel Yolk|honey|#f0982a|20',2,-1],
tem:['Light frying','fritter','hold flip',14,'Shrimp in Snow|shrimp|#ffc058|71;Shiso Leaf Glass|shiso|#8ab84a|79;Sweet Potato Sun|potato|#f0a03a|72;Squash Blossom|pumpkin|#ffb02e|91;Cod Soft Fritter|lemon|#ffd078|78;Burdock Nest|carrot|#d89040|75;Oyster in a Raincoat|clam|#e8b868|74;Chili Crab Claw|crab|#f0683a|67;Asparagus Spears|asparagus|#98b84a|97;Lotus Lace|lotus|#f0c878|71;Baby Corn Crackle|corn|#ffd04a|27;Eel Bone Crisps|eel|#b87038|75',3,-1],
gri:['Over charcoal','grill','oma_torch oma_brush',18,'Miso Black Cod|honey|#e8943a|20;Salmon Collar|salmon|#f07a44|05;Charred Leek Heart|leek|#b8b850|59;King Prawn on Salt|shrimp|#ff7a3e|45;Scallop in its Shell|scallop|#ffd088|04;Chicken Skin Lantern|chicken|#d8863a|57;Grilled Eggplant Butter|aubergine|#8a4a80|08;Octopus Ember|octopus|#d8485a|56;Quail and Pepper|seeds|#a8602e|56;Mackerel, Skin Side Down|radish|#9a8a90|45;Shishito Lottery|jalapeno|#8ab03a|69;Bone Marrow Spoon|garlic|#c8843a|08',4,-1],
veg:['From the garden','leaves','oma_cut oma_brush',22,'Tomato at Four O’Clock|tomato|#f0402e|23;Carrot That Took All Day|carrot|#ff8a1e|25;Spinach and Sesame Tower|spinach|#5a9a3a|94;Cabbage Heart Steak|napa|#b8cc50|50;Beet Carpaccio|beet|#c82a5a|23;Turnip in Butter|turnip|#ffd8a0|08;Asparagus and Yolk|asparagus|#88b83a|90;Fennel and Grapefruit|orange|#ffb070|31;Pickled Ramp|leek|#98c04a|93;Okra Stars in Broth|okra|#7ab040|98;Green Bean Bundle|peas|#78b03a|97;Roast Pumpkin Wedge|pumpkin|#f08a2a|28',2,-1],
hand:['Rolled by hand','roll','oma_press oma_cut',26,'Toro and Scallion|scallion|#e85a5a|09;Crisp Salmon Skin|salmon|#f0844a|75;Cucumber Rain|cucumber|#8ac84a|19;Spicy Scallop|scallop|#f0784a|68;Avocado and Lime Leaf|avocado|#a0c850|89;Crab and Butter|crab|#ffa060|04;Pickled Plum and Shiso|plum|#d84a70|39;Sea Urchin Wave|uni|#ffa02e|48;Duck and Leek|duckm|#a85428|05;Shrimp Crunch|shrimp|#ff9a50|73;Mushroom and Miso|mushroom|#c08a4c|58;Roe Rain|roe|#ff7a2a|47',3,-1],
she:['Shells','shell','oma_place oma_torch',31,'Oyster and One Lemon Drop|lemon|#e8d0a8|34;Oyster and Ponzu Pearls|roe|#d8c098|43;Clam in Sake Steam|clam|#f0c888|41;Mussel Saffron Boat|mussel|#f0a02e|02;Abalone Slow Hour|butter|#d8a060|80;Whelk and Garlic|garlic|#d0a070|06;Sea Snail Cave|chili|#b87848|64;Scallop Tartare Shell|scallop|#ffd8a0|13;Cockles and Chili|chili|#e8905a|63;Smoked Oyster|bacon|#c88a58|54;Surf Clam Fan|cucumber|#ff9a88|91;Conch and Lime|lime|#ffc898|37',3,3],
tof:['Tofu and quiet things','cubes','oma_cut oma_brush',36,'Silk Tofu, Cold|tofu|#fff0cc|81;Freshly Fried Tofu|ginger|#f0b858|78;Tofu Skin and Uni|uni|#ffdca0|04;Black Sesame Tofu|sesame|#7a6458|82;Edamame Tofu|peas|#b8d870|98;Smoked Tofu Slab|bacon|#d8924e|50;Mapo Spoon|chili|#e8502a|68;Walnut Tofu|walnut|#d8a870|20;Yuzu Tofu|lemon|#ffe48a|38;Miso Pickled Tofu|honey|#e8b060|42;Coconut Tofu|coconut|#fff0d8|28;Crisp Rice and Tofu|crisp|#f0cc80|71',2,-1],
bra:['Simmered slowly','pot','stir hold',41,'Pork Belly, Six Hours|bacon|#a84e20|02;Daikon Full Moon|radish|#f0c878|81;Octopus, Very Tender|octopus|#c84058|82;Short Rib in Red Wine|ribs|#7a2c1c|05;Beef Tendon Glow|beefroll|#a85a28|08;Eggplant in Dashi|aubergine|#7a4a8a|80;Lamb and Apricot|peach|#c86a34|20;Kombu Rolls|nori|#4a6a4a|49;Oxtail and Star Anise|anise|#8a4420|05;Chicken and Chestnut|chicken|#d08a44|20;Pumpkin Croquette Stew|pumpkin|#f0902a|28;Goat and Green Chili|jalapeno|#a87a38|69',4,-1],
nood:['One mouthful of noodles','swirl','stir oma_place',47,'Cold Soba, One Twirl|nori|#c08a48|19;Uni Pasta Nest|uni|#ffb040|04;Somen in Ice|cucumber|#ffeccc|19;Truffle Tagliolini|truffle|#f0cc80|05;Sesame Glass Noodles|sesame|#e8c890|47;Black Garlic Ramen Sip|garlic|#7a5030|05;Chili Oil Knife Noodles|chili|#e0522a|63;Lemon Butter Angel Hair|lemon|#ffe080|30;Crab Laksa Spoon|crab|#ffa050|64;Green Tea Soba|pleaf|#a8c060|98;Udon in Curry Pond|carrot|#e8a02e|60;Smoked Cream Rigatoni|bacon|#f0c890|50',3,-1],
mea:['Meat, very politely','steak','oma_cut oma_torch',53,'Wagyu, One Stamp|butter|#d8645a|08;Duck Breast and Fig|fig|#b84a48|25;Beef Tataki and Ponzu|lime|#a83c34|34;Lamb Chop for a Doll|mint|#a84c38|59;Pork Cheek and Apple|pear|#c8784a|28;Venison and Berries|blueberry|#8a2c34|23;Chicken Oyster|chicken|#e09a4a|07;Sweetbread Nugget|parmesan|#f0c078|78;Bison and Juniper|rosemary|#7a3024|59;Smoked Beef Tongue|bacon|#b85448|58;Quail Lacquered Red|honey|#c84a28|27;Pepper Crusted Fillet|seeds|#8a3a2c|67',5,-1],
ste:['Steam and patience','basket','hold oma_place',60,'Lobster Dumpling|lobster|#ffb890|48;Turnip Snow Fish|radish|#fff0d8|81;Savoury Custard Bun|egg|#ffe098|82;Black Bass and Ginger|ginger|#ffe0b0|19;Lotus Leaf Rice|rice|#b8a058|59;Chive Purse|scallion|#c8dc78|96;Truffle Soup Dumpling|truffle|#f0d8a8|05;Taro Cake|taro|#c8a8d0|82;Shrimp Crystal|shrimp|#ffd0b8|17;Salted Egg Bun|qegg|#ffd05a|40;Clam and Chili Steam|clam|#f0b078|64;Banana Leaf Parcel|coconut|#a8b84a|69',3,-1],
swe:['Sweet, but shy','sweet','oma_place oma_brush',67,'Mochi and One Strawberry|strawberry|#ffb0c4|28;Warm Peach Slice|peach|#ff9a58|23;Sesame Ice Pearl|sesame|#a89080|20;Matcha Mousse|pleaf|#a0c050|98;Burnt Cheesecake Bite|cheese|#e8a84a|25;Lemon Cloud Tart|lemon|#ffe05a|37;Honey Toast Cube|honey|#f0a83a|27;Red Bean Leaf|beans|#a03a34|28;Roasted Tea Ice Cream|cinnamon|#c8844a|25;Yuzu Snow|orange|#ffe89a|31;Chocolate and Chili|cocoa|#6a3018|60;Fig and Cream|fig|#c0507a|20',4,-1],
orc:['Fruit, chosen today','fruit','oma_cut oma_place',76,'Melon, Exactly Ripe|melon|#ffa05a|21;Moon Pear|pear|#f0dc80|17;Persimmon Lantern|orange|#ff7a2a|28;White Peach in Ice|peach|#ffc0a8|28;Grapes, Peeled Kindly|grape|#a86ad0|13;Mango Rose|mango|#ffa82e|20;Smoked Pineapple|pineapple|#ffc83a|25;Cherry Trio|cherry|#d82a48|23;Kiwi and Mint Glass|kiwi|#8ac840|39;Plum in Honey|plum|#b83a68|32;Dragonfruit Dice|dragonfruit|#f04a90|17;Passionfruit Shell|passion|#f0b02e|36',3,-1],
fin:['The last bite','final','oma_press oma_torch oma_place',86,'Gold Leaf Tuna|gold|#e8384a|04;The Whole Sea in a Spoon|roe|#ff8a2e|41;Smoke Under a Glass Bell|star|#c8803a|50;Caviar on Warm Brioche|roe|#e8b058|47;Sea Urchin at Sunrise|uni|#ffa42a|08;Rice, Just Rice|rice|#ffe8b8|81;Truffle Honey Pearl|truffle|#e8a03a|20;Ash and Apple|pear|#a8b858|52;The Chef’s Childhood Soup|tofu|#d88a44|80;Frozen Plum Blossom|petal|#ffb0c8|31;A Bite of Thunder|bolt|#f0602a|67;Goodnight, Moon Mochi|mochi|#ffe8d8|28',5,-1]};
const O=PL_oma.items={};famTable(F,O,30,4);const BYN={};for(const f in F)F[f][4].split(';').forEach(q=>{const l=q.split('|');BYN[f+l[0]]=[...l[3]].map(Number)});
const KG={salmon:1,tuna:1,butter:1,sesame:1,bacon:2,garlic:2,lime:2,ginger:2,chili:2,clam:3,scallop:3,shrimp:4,crab:4,lobster:4,roe:5,uni:5,shiso:6,octopus:6,squid:6,eel:7,cucumber:7};
const lt0=c=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*.7+76).toString(16).padStart(2,'0')).join('');
for(const k in O){const p=O[k];p.ta=BYN[p.f+p.n];p.w=F[p.f][5];p.g=['sas','nig','she'].includes(p.f)?(KG[p.k]===undefined?0:KG[p.k]):{salmon:1,tuna:1,clam:3,scallop:3,mussel:3,shrimp:4,crab:4,lobster:4,roe:5,uni:5,octopus:6,squid:6,eel:7}[p.k];if(p.g===undefined)p.g=-1;p.cs=[p.c,lt0(p.c)]}
// the market. group: [name, picture, best on day, days until it is tired, fish name|colour]
const G=PL_oma.gr=[['White fish','flat',2,6,'Flounder|#d8b890;Sea Bream|#f09a88;Turbot|#c8a878;John Dory|#d8b858;Cod|#c8a07a;Sole|#c89a70;Tilefish|#ffa08a;Golden Grouper|#ffb83a'],['Red fish','round',4,9,'Salmon|#ff8a5a;Yellowfin|#d85a5a;Bluefin|#5a6ab0;Ocean Trout|#f08a6a;Bonito|#7a80c0;Swordfish|#8a98d0;Opah|#ff7a6a;Emperor Tuna|#e8a02a'],['Silver fish','slim',1,4,'Sardine|#8ab0d0;Mackerel|#5aa0a8;Herring|#90a8d8;Anchovy|#a8b8e0;Horse Mackerel|#b8b070;Saury|#6a90d0;Gizzard Shad|#a0b0b8;Moonlight Halfbeak|#b8a8e8'],['Shells','shell',0,3,'Oyster|#d8b898;Clam|#e8c898;Scallop|#ff9a80;Mussel|#6a5aa0;Razor Clam|#c8a060;Abalone|#a88a78;Cockle|#f0b080;Pearl Whelk|#ffd0c0'],['Shrimps and crabs','claw',0,3,'Sweet Shrimp|#ff9a7a;Tiger Prawn|#e8783a;Snow Crab|#ff8a5a;Mantis Shrimp|#a8a858;Langoustine|#ff7a4a;Spider Crab|#e85a3a;Blue Lobster|#5a7ad8;Royal Red Lobster|#f03a2a'],['Roe and urchins','roe',0,3,'Salmon Roe|#ff7a2a;Flying Fish Roe|#ffa03a;Purple Urchin|#8a5ab8;Red Urchin|#e85a3a;Cod Roe|#ff9a98;Trout Pearls|#ffb03a;Sturgeon Pearls|#5a5068;Sunrise Urchin|#ffc02e'],['Squid and friends','squid',1,5,'Squid|#ffb8b0;Cuttlefish|#d8a890;Octopus|#e85a70;Firefly Squid|#c06a98;Baby Octopus|#f08a7a;Needle Squid|#ffc8b8;Mimic Octopus|#b87a4a;Glass Squid|#b8d8f0'],['River and pond','eel',1,5,'Eel|#6a5a48;Trout|#a8a068;Carp|#e8963a;Pike|#8aa058;Perch|#c8b050;Crayfish|#d84a2a;Catfish|#8a7868;Moon Eel|#b8a8d8']];
PL_oma.fish=G.flatMap((q,gi)=>q[4].split(';').map((l,i)=>{const[n,c]=l.split('|');return{n,c,g:gi,i,rank:i?Math.round(i*7+gi*1.7):gi<2?0:gi*2,v:Math.round(26+i*22+i*i*5)}}));
// regulars: name|two or three tastes they love|one they hate|how they say hello
PL_oma.reg=`Mr. Umbrella|48|6|It might rain. It might not.
Dot|27|3|I drew you a fish!
Captain Bram|45|2|The sea sends its regards.
Aunt Marzipan|28|4|You look thin, chef.
The Quiet Twin|19|0|...
The Other Twin|06|1|My sibling says hello.
Professor Moth|59|2|I wrote a book about dust.
Lottie Long-Legs|17|0|I ran here. On purpose.
Baker Ferdi|78|9|I have been up since two.
Nan with the Hat|80|7|My teeth are at home.
Tuesday|39|8|Yes, that is my name.
Olaf from Accounting|40|3|I counted eleven lanterns.
Miss Piccolo|12|5|I play one very small flute.
Hugo Half-Asleep|80|6|Wake me when it is good.
Gardener Fenn|93|0|I brought you a radish.
Stormy|63|8|I broke my own umbrella.
The Watchmaker|74|2|You are four seconds early.
Bibi Bright|32|5|Everything is lovely today!
Old Lighthouse Jo|45|1|I blinked at ships for forty years.
Rosa Two Coats|06|1|Is it cold or is it me?
Kasimir the Kind|82|6|How are YOU, chef?
Loud Lars|76|8|HELLO!
Pepper Potts-and-Pans|65|9|I also cook. Badly.
Willow|91|0|I came by river.
The Night Postman|05|9|Three letters, no answers.
Coco Van Dune|28|4|Darling, surprise me.
Tiny Tim Tom|72|3|I can finish it all. Watch.
Doctor Plum|39|2|An apple a day, and this.
Sailor Suki|43|8|Land is so still.
Ivo Ink|50|1|I am writing a poem about soup.
Mossy|98|5|I sat on a rock all day.
Greta Goldring|04|7|I only have an hour. Or five.
Fidget|73|0|Is it ready? Now? Now?
Mr. and Mr. Bloom|29|6|It is our anniversary. Every Friday.
Snorri|56|2|In my village we eat smoke.
Lady Teaspoon|18|6|One should whisper at dinner.
Jazz|63|1|Give me something with rhythm.
Penny Pinch|41|2|Worth every coin. Probably.
Old Boot Bill|50|9|Best seat in town, this.
Juno|89|3|I dreamed about your rice.
The Mayor’s Cat|40|9|Meow, but officially.
Clover|92|5|I found four of them!
Sir Reginald Crumb|70|1|I once ate a whole boat. Of sushi.
Nimbus|18|4|I work in weather.
Zelda from Upstairs|36|0|I could smell it through the floor.
Baron von Brrr|06|1|It is always cold where I live.
The Retired Critic|58|2|I am only here to enjoy. Mostly.
Somebody’s Grandfather|84|6|I knew this place when it was a tree.`.split('\n').map((l,i)=>{const[n,a,h,q]=l.split('|');return{n,like:[...a].map(Number),hate:+h,q,rank:Math.round(i*1.9),look:300+i*5}});
// guests: [name, what is special, rank]
PL_oma.ty={norm:['A new guest','Watch the face after every bite',0],reg:['A regular','Your notebook remembers them',0],shy:['Shy guest','Says nothing. Only the face tells',5],bold:['Honest guest','Tells you right away what is wrong',3],party:['Birthday guest','The last bite counts double',10],mood:['Dramatic guest','Every feeling is twice as big',17],twin:['Copycat','Wants what the neighbour enjoyed',26],poet:['Travelling poet','Loves a menu that builds up',36]};
PL_oma.ev={bell:['The tiny bell fell down','Hang it back',15],moth:['A moth sits on the salmon','Show it the door',14],bow:['A guest bows very deeply','Bow deeper',18],knife:['Your knife wants a stone','Sharpen it',16],cat:['The cat waits at the back door','One fish head',15],neigh:['The neighbour practises trombone','Send over soup',20],leaf:['A maple leaf blew in','Use it as a plate',16],inspector:['The inspector smiles','Smile back, slowly',26]};
PL_oma.job={oma_cut:1,oma_press:1,oma_brush:1,oma_torch:1,oma_place:1};
STICK.push(['omafinal','Perfect last bites',[1,20,120,600,2500]],['omaread','Tastes learned',[1,20,60,144]],['omafish','Kinds of fish bought',[1,10,30,64]],['omaarc','Menus that kept building',[1,20,150,800,3000]]);
}
