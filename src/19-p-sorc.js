// ---------- sauce-mancy: sauces of the world, fusions, runes and familiars ----------
const PL_sorc={};
{
MODES.sorc=['Sauce-mancy',186,'Brew sauces, draw runes, cast tasty spells.'];WKEYS.push('sorc');
Object.assign(ART,{stardust:['Star salt','#ffe06a'],dragonpep:['Dragon pepper','#f0401e'],mooncream:['Moon cream','#f0ecff'],phoenixoil:['Phoenix oil','#ff9a2e'],frostleaf:['Frost leaf','#8ae0e8'],inkdrop:['Midnight ink','#4a3a9a'],rainbowpep:['Rainbow pepper','#e86ac0'],bubblesalt:['Bubble salt','#8ad0ff']});
tour('sorc',`
2|dipnuggets|Golden dippers|USA|balls|fryer|#e8a040|Honey mustard#f0b82e,Barbecue#8a2e14+Ranch#fff4e0,Hot honey#f0802a|chicken sesame parmesan parsley+chili garlic lemon|Three sauces, one hand. Choose wisely.
9|patatasbravas|Brave potatoes|Spain|fries|fryer|#f0b040|Bravas#e04a1e,Garlic cream#fff2d8+Smoked pepper#c83a1e,Herb oil#7ab03a|potato garlic chili pleaf+olive chorizo parmesan|The potatoes are brave. The sauce is braver.
20|chilaquiles|Morning chilaquiles|Mexico|eggs|hob|#e87a2a|Red salsa#d83a1e,Green salsa#7ab83a+Sour cream#fffaf0,Beans#7a3a2a|crisp egg feta avocado+radish chicken corn|Crisps for breakfast, with a good excuse.
34|satayskewers|Peanut satay sticks|Indonesia|skewer|grill|#d88a3a|Peanut sauce#c8803a,Sweet soy#4a2414+Sambal#d8381e,Lime coconut#fff0d0|chicken peanut cucumber onion+chili rice lime|The dip is the main course. The stick is a spoon.
52|malaikofta|Royal malai dumplings|India|curry|hob|#f0a04a|Cashew cream#f8d8a0,Tomato butter#e8602a+Saffron#ffb82e,Spinach#5a9a3a|paneer nuts cream parsley+raisin rosemary chili|A sauce so soft it needs a pillow, so it brought dumplings.
78|molepoblano|Festival mole|Mexico|stew|hob|#5a2414|Dark mole#4a1c10,Red mole#a8301a+Sesame#e8c88a,Orange#ff9a2e|chicken sesame chili cocoa+plantain rice orange|Twenty-something ingredients and nobody agrees on the something.
100|wizardfondue|Seven wishes fondue|Switzerland|soup|hob|#ffc84a|Mountain cheese#ffd05a,Garlic cream#fff0c8+Truffle#8a6a4a,Sweet onion#c8803a|cheese biscuit broccoli potato+ham pear mushroom|Lose your bread and you must grant a wish.`.replace(/ cream parsley\+raisin/,' coconut pleaf+grape').replace(' parsley+chili garlic lemon',' pleaf+chili garlic lemon'),'');
tourD('sorc',`
5|starlemonade|Falling star lemonade|USA|mason|*|#ffe04a|Lemon#ffe45a,Honey#f0a828+Raspberry#e84a6a,Mint#8ad0a0|lemon starfruit+mint raspberry|Make a wish, then make a slurp.
40|mangolassi2|Cloud mango lassi|India|tall|blender|#ffb83a|Mango#ffa82e,Yogurt#fffaf0+Rose#ff9ac0,Cardamom#c8c07a|mango petal+nuts gold|The cool friend of every hot sauce.
88|wizardcola|Bubbling wizard brew|UK|goblet|*|#6a3aa8|Blackberry#5a2a78,Vanilla#fff0c8+Lime#a8e04a,Ginger#e8c06a|blackberry cherry+ginger lime|Bubbles upwards, sideways and into Tuesday.`);
// ---- sauces: [name, school 0 fire 1 moon 2 leaf, first rank, its base ingredient, sauces] ----
const F=PL_sorc.fam={
red:['Red and ruddy',0,0,'tomato','Tomato Ketchup|tomato|#e0301e;Marinara|basil|#d83a1e;Salsa Roja|chili|#e04a20;Tomato Garlic Butter|garlic|#f0662e;Arrabbiata|chili|#d82a18;Romesco|nuts|#e0602a;Sofrito|bellpep|#d8562a;Ajvar|aubergine|#d04420;Matbucha|garlic|#c8361e;Roast Pepper Dip|bellpep|#e8502a;Puttanesca|olive|#b8301c;Shakshuka Sauce|egg|#e0482a;Creole Sauce|celery|#c8401e;Crimson Crown Ketchup|gold|#d8182a'],
cream:['Creamy dips',1,0,'butter','Garlic Aioli|garlic|#ffeeb0;Ranch|pleaf|#fff4d8;Tartar Sauce|pickle|#fff0c8;Burger Sauce|pickle|#ffb87a;Caesar|parmesan|#f8e8b8;Remoulade|relish|#ffdc8a;French Onion Dip|onion|#f8e0b0;Truffle Mayo|truffle|#f0dcb0;Alioli Negre|squid|#5a5068;Chive Sour Cream|scallion|#fffaf0;Horseradish Cream|radish|#fff2dc;Lemon Hollandaise|lemon|#ffd84a;Béarnaise|rosemary|#ffe070;Cloud Nine Aioli|gold|#fff0a0'],
herb:['Green and fresh',2,3,'pleaf','Basil Pesto|basil|#6aa82e;Chimichurri|chili|#5a9a2a;Salsa Verde|lime|#7ab83a;Guacamole|avocado|#a0cc3e;Mint Sauce|mint|#5ab068;Green Goddess|avocado|#a8d860;Zhoug|jalapeno|#4a9a2e;Chermoula|garlic|#88a830;Cilantro Lime|lime|#8ace4a;Gremolata Oil|lemon|#b8c840;Wild Garlic Pesto|leek|#5ab03a;Green Mojo|bellpep|#6ab040;Pistou|tomato|#78a834;Emerald Throne Pesto|gold|#3ab05a'],
hot:['Fiery sauces',0,6,'chili','Sweet Chili|honey|#f0602e;Harissa|garlic|#d03a18;Sambal|lime|#e03418;Gochujang Glaze|sesame|#c82e1a;Buffalo Sauce|butter|#f0702a;Peri-Peri|lemon|#e8481a;Chili Crisp|onion|#b8260e;Nduja Honey|nduja|#e0461e;Mango Habanero|mango|#ff9a1e;Smoky Chipotle|tomato|#a83a1a;Pickled Pepper Splash|jalapeno|#a8c03a;Reaper Whisper|reaper|#c8141a;Volcano Mayo|egg|#ff7a3a;Dragon’s Sneeze|dragonpep|#f02a0e'],
soy:['Dark and savoury',1,10,'beans','Dumpling Dip|scallion|#5a2a18;Teriyaki|ginger|#7a3a1a;Ponzu|orange|#8a4a1e;Sweet Soy|honey|#4a2010;Hoisin|garlic|#6a2418;Black Bean Sauce|chili|#4a2420;Tare Glaze|mushroom|#6a3014;Eel Sauce|eel|#4a1e10;Oyster Sauce|clam|#5a3420;Sesame Soy|sesame|#7a4a24;Ginger Scallion Oil|ginger|#b8a83a;Yuzu Soy|lemon|#9a5a20;Mushroom Umami|mushroom|#6a4028;Midnight Ink Soy|inkdrop|#3a2448'],
nut:['Nutty and smooth',2,15,'peanut','Peanut Satay|coconut|#c8843a;Hummus|chickpea|#f0cc88;Tahini Lemon|sesame|#ecd098;Walnut Muhammara|walnut|#c05a34;Cashew Cream|nuts|#f8e4b8;Pistachio Butter|nuts|#a8c050;Almond Picada|nuts|#d8a058;Sesame Goma|sesame|#d8b47a;Beet Hummus|beet|#e04a80;Pumpkin Seed Pipian|pumpkin|#a0a83e;Baba Ganoush|aubergine|#c8a880;Peanut Chili|chili|#d0682a;Hazelnut Brown Butter|hazelnut|#b8742e;Golden Squirrel’s Secret|gold|#f0b040'],
cheese:['Melted cheese',1,20,'cheese','Nacho Cheese|jalapeno|#ffae1e;Classic Fondue|garlic|#ffd86a;Mornay|butter|#ffe49a;Blue Cheese Dip|bluecheese|#e0e4d8;Queso Blanco|queso|#fff2cc;Beer-free Pub Cheese|cheese|#f8a82e;Whipped Feta|feta|#fff8e8;Paneer Butter Dip|paneer|#f8a04a;Four Cheese|parmesan|#ffd05a;Smoky Cheddar|bacon|#f0962a;Raclette Drip|potato|#ffd24a;Parmesan Cream|parmesan|#ffeab0;Truffle Fondue|truffle|#f0d088;Moon Cheese Melt|mooncream|#fff0b8'],
fruit:['Fruity dips',2,26,'orange','Mango Chutney|mango|#ffa024;Plum Sauce|plum|#a83058;Cranberry Sauce|cranberry|#c81c38;Apple Sauce|apple|#e8d068;Pineapple Salsa|pineapple|#ffd02e;Apricot Glaze|peach|#ff9a3a;Tamarind Dip|fig|#8a3e1c;Orange Duck Sauce|orange|#ff8a1e;Peach Salsa|peach|#ffa05a;Sweet and Sour|pineapple|#f85a2e;Pomegranate Molasses|pom|#8a1a30;Cherry Glaze|cherry|#b8142e;Passion Fruit Dip|passion|#ffb81e;Dragon Fruit Dream|dragonfruit|#f04aa0'],
yog:['Cool yogurt',1,32,'whip','Tzatziki|cucumber|#f0f8e0;Raita|mint|#e8f4d8;Garlic Labneh|garlic|#fff8ea;Lemon Dill|lemon|#fff4c0;Haydari|walnut|#f4f0dc;Beet Yogurt|beet|#f07aa8;Saffron Yogurt|gold|#ffd45a;Cucumber Lime|lime|#d8f0a8;Kebab House White|pleaf|#fff6e4;Mint Mango Raita|mango|#ffd078;Smoked Aubergine Yogurt|aubergine|#d8c0b8;Avocado Crema|avocado|#c0e07a;Chili Swirl Yogurt|chili|#ffa88a;Snow Queen’s Dip|frostleaf|#d0f4f8'],
bbq:['Smoky barbecue',0,38,'onion','Kansas Sweet Smoke|honey|#8a2a12;Texas Mop|chili|#a03a18;Carolina Gold|sunflower|#e0a01e;Memphis Tang|tomato|#a82e14;Alabama White|radish|#fff0d8;Korean Galbi|pear|#6a2c14;Honey Chipotle|honey|#c8561a;Pineapple Smoke|pineapple|#d8841e;Coffee Rub Glaze|cbean|#4a2010;Cherry Cola Glaze|cherry|#7a1420;Maple Bacon Glaze|bacon|#a84a1a;Peach Barbecue|peach|#e0702a;Black Garlic Glaze|garlic|#3a1a18;Campfire King|phoenixoil|#d84a12'],
must:['Mustards and tangs',2,45,'sunflower','Honey Mustard|honey|#f8b41e;Dijon Swirl|butter|#e0b848;Wholegrain Mustard|seeds|#c8942e;Sweet Bavarian|honey|#b8782e;Sauerkraut Relish|kraut|#e8d88a;Piccalilli|cauli|#f0c42a;Pickle Relish|pickle|#9ab83a;Dill Mustard|pleaf|#d8c040;Beer-garden Mustard|onion|#d8a030;Vinaigrette|olive|#c8b040;Miso Mustard|beans|#d09438;Ginger Mustard|ginger|#e8a42a;Fig Mustard|fig|#a8602e;Sunshine in a Pot|stardust|#ffcc1e'],
curry:['Curry sauces',0,52,'rosemary','Butter Masala|butter|#f07a2a;Green Curry|jalapeno|#8ab83e;Red Curry|coconut|#e0461e;Katsu Curry|apple|#a8621e;Korma|nuts|#f0c060;Vindaloo|chili|#b82e12;Massaman|peanut|#b8682a;Yellow Curry|corn|#f8b822;Tikka Sauce|tomato|#e8602e;Curry Ketchup|tomato|#c83a1a;Mango Curry|mango|#f8a02a;Rendang Glaze|coconut|#7a3616;Madras|ginger|#c84a1a;Sultan’s Secret Spice|rainbowpep|#d8508a'],
gravy:['Gravies',1,60,'mushroom','Roast Gravy|onion|#8a4a1e;Onion Gravy|onion|#9a5a26;Mushroom Gravy|mushroom|#a8744a;Country White Gravy|sausage|#f4e2c0;Peppercorn|seeds|#c89a68;Chicken Gravy|chicken|#c8883a;Swedish Cream Gravy|cranberry|#c89a60;Poutine Gravy|potato|#7a3c18;Red Eye Gravy|cbean|#5a2814;Miso Gravy|beans|#a8682e;Turkey Gravy|chicken|#b87430;Truffle Gravy|truffle|#6a4024;Chasseur|tomato|#a04a22;Grandwizard’s Gravy|bubblesalt|#8a5030'],
sweet:['Dessert sauces',2,68,'vanilla','Hot Fudge|cocoa|#4a1e10;Salted Caramel|honey|#d88422;Vanilla Custard|vanilla|#ffe48a;Raspberry Coulis|raspberry|#d81e48;Dulce de Leche|honey|#b8682a;Strawberry Sauce|strawberry|#f03a48;Butterscotch|butter|#e89a2a;White Chocolate|coconut|#fff2d4;Lemon Curd|lemon|#ffdc2e;Matcha Drizzle|pleaf|#8ab03a;Blueberry Compote|blueberry|#5a3aa8;Maple Butter|walnut|#c8762a;Hazelnut Spread|hazelnut|#6a3418;Unicorn Glaze|rainbowpep|#f08ad0'],
sea:['From the sea',1,76,'clam','Cocktail Sauce|shrimp|#e84a34;Dashi Dip|nori|#b8843a;Clam Butter|clam|#ffdc88;Lobster Bisque Dip|lobster|#f0703a;Anchovy Butter|fishball|#e8c078;Seaweed Pesto|nori|#4a8a48;Nuoc Cham|lime|#e8a848;Shrimp Paste Glaze|shrimp|#d0684a;Crab Butter|crab|#ffa85a;Squid Ink Aioli|squid|#40385a;Smoked Salmon Dip|salmon|#ffb090;Roe Cream|roe|#ff9a5a;Bonito Mayo|egg|#ffe0a0;Mermaid’s Lagoon|bubblesalt|#4ac8d0'],
magic:['Truly magical',0,85,'stardust','Bottled Sunset|phoenixoil|#ff7a3a;Liquid Laughter|bubblesalt|#ffd04a;Seven Minute Tan|orange|#e88a3a;Invisible Sauce, Mostly|mooncream|#e8f0ff;Giggling Galaxy|inkdrop|#5a48c8;Dragon Yawn Gravy|dragonpep|#c8381a;Time Travel Tartar|stardust|#c8e08a;Cloud Drizzle|mooncream|#c8e4ff;Northern Lights Glaze|frostleaf|#4ae0b0;Phoenix Ketchup|phoenixoil|#ff4a1a;Love at First Dip|petal|#ff6a9a;Philosopher’s Mayo|egg|#ffe07a;Black Hole Barbecue|inkdrop|#3a2058;The One Sauce|gold|#ffc21e']};
const l=[],T=PL_sorc.items={},cnt={};Object.keys(F).forEach((f,fi)=>F[f][4].split(';').forEach((q,i)=>{const[n,k,c]=q.split('|');l.push({f,n,k,c,rank:Math.round(F[f][2]+(i<4&&fi<2?0:i*(1.5+fi*.03)))})}));l.forEach(q=>{const id=q.f+(cnt[q.f]=(cnt[q.f]??-1)+1);T[id]={id,...q,v:Math.round((12+q.rank*.9+q.rank**2*.0072)*10)/10}});
// ---- fusions: every pair of families makes one secret sauce, in the order of the families ----
const FK=PL_sorc.keys=Object.keys(F),NM=`Pink Potion|Garden Gate|Red Alert|Umami Sunset|Romesco Rumble|Pizza in a Pot|Ketchup on Holiday|Blushing Cucumber|Backyard Thunder|Hot Dog’s Dream|Masala Marinara|Sunday Red|Strawberry Tomato Twist|Fisherman’s Friday|Ruby Rune
Goddess Aioli|Creamy Inferno|Midnight Mayo|Peanut Cloud|Double Cream Dragon|Tropical Tartar|The Coolest Dip|Smoky Ranch|Golden Lion|Coronation Cream|Velvet Gravy|Custard Confusion|Captain Aioli|Cream of the Cosmos
Jungle Fire|Green Tea Ceremony|Pesto Praline|Meadow Melt|Mojito Without a Clue|Garden Party Dip|Smoking Hedge|Dandelion Tang|Curry Leaf Breeze|Sunday in the Woods|Minty Mischief|Seaweed Sonata|Druid’s Drizzle
Dark Fire Glaze|Satay on Fire|Nacho Volcano|Mango Mayhem|Fire and Ice|Pitmaster’s Revenge|Mustard Meteor|Curry Comet|Hot Gravy Train|Chili Chocolate Kiss|Spicy Siren|Dragon’s Diary
Sesame Street Market|Soy Beautiful|Plum Midnight|Snow on Mount Umami|Tokyo Smoke|Samurai Mustard|Two Harbours|Deep Brown Magic|Miso Caramel|Tide and Tare|Eclipse
Cashew Queso|Nutty Orchard|Tahini Snowfall|Smoked Squirrel|Honey Nut Tang|Peanut Raj|Forest Floor Gravy|Peanut Butter Prophecy|Coconut Coast|The Oracle’s Almond
Cheese and Chutney|Feta Weather Friends|Smokehouse Fondue|Pretzel’s Best Friend|Paneer Paradise|Poutine Dream|Cheesecake Charm|Lobster Mac Magic|Full Moon Fondue
Smoothie Operator|Peach on the Porch|Citrus Slap|Mango Monsoon|Cranberry Sunday|Fruit Salad Spell|Island Hopper|Forbidden Fruit Dip
Cool Smoke|Dill or No Dill|Peace Treaty Curry|Cloud Gravy|Frozen Yogurt Hex|Greek Island Ferry|Aurora Raita
Carolina Comet|Bombay Bonfire|Smoke and Gravy|Campfire S’more Sauce|Surf and Smoke|Ember Oracle
Golden Turmeric Tang|Pub Lunch Potion|Honey Bee Blizzard|Sailor’s Mustard|Midas Mustard
Currywurst Cousin|Chai Caramel|Lagoon Curry|Saffron Prophecy
Breakfast Gone Rogue|Chowder Charm|Gravy of Destiny
Salted Caramel Sea|Stardust Syrup
Mermaid’s Moonlight`.split(/[|\n]/);
PL_sorc.fus=[];for(let a=0,n=0;a<FK.length;a++)for(let b=a+1;b<FK.length;b++,n++)PL_sorc.fus.push({i:n,a,b,n:NM[n]});
PL_sorc.fuse=(f,h)=>{let a=FK.indexOf(f),b=FK.indexOf(h);if(a>b)[a,b]=[b,a];return a===b?-1:PL_sorc.fus.findIndex(q=>q.a===a&&q.b===b)};
// ---- runes. One stroke each. [name, what it does, first rank, three spells: fire strong and short, moon long, leaf also cheers guests up] ----
const C=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),A=Math.PI*2;
PL_sorc.shapes=[['Circle','Time stops for hungry guests',0,'Boiling Point Pause|Moonlit Minute|Daisy Clock',C(32,t=>[Math.sin(t*A),-Math.cos(t*A)]),1],
['Triangle','Everything pays more',0,'Molten Money|Silver Tide|Money Tree',[[0,-1],[1,.8],[-1,.8],[0,-1]],1],
['Zigzag','The cauldron works faster',1,'Lightning Ladle|Quick Eclipse|Buzzing Broth',[[-1,-.8],[-.35,.8],[0,-.5],[.35,.8],[1,-.8]],0],
['Heart','Every guest feels better',2,'Burning Affection|Goodnight Kiss|Garden Hug',C(40,t=>{const a=t*A;return[Math.sin(a)**3,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/15]}),1],
['Wave','Your mana comes back',4,'Hot Spring|Spring Tide|Morning Dew',C(32,t=>[t*2-1,Math.sin(t*A*1.5)*.8]),0],
['Square','A shield against backfires',7,'Fire Wall|Castle on the Moon|Hedge Maze',[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]],1],
['Vee','Coins rain down',11,'Coin Cannon|Meteor Money|Acorn Avalanche',[[-1,-1],[0,1],[1,-1]],0],
['Peak','The next guests hurry over',16,'Smoke Signal|Lighthouse Call|Birdsong Bell',[[-1,1],[0,-1],[1,1]],0],
['Spiral','Your jars fill up again',22,'Bottomless Blaze|Endless Night Jar|Snail’s Pantry',C(48,t=>{const a=t*A*2.25,r=.12+t*.88;return[Math.cos(a)*r,Math.sin(a)*r]}),0],
['Star','Runes are easier to draw',29,'Sparkler Fingers|Starlight Hand|Firefly Guide',[0,2,4,1,3,0].map(i=>[Math.sin(i*A/5),-Math.cos(i*A/5)]),1],
['Hourglass','Guests who left hungry are forgotten, all wait anew',37,'Flash Rewind|Midnight Again|Spring Reborn',[[-1,-1],[1,-1],[-1,1],[1,1],[-1,-1]],1],
['Moon','The party starts sooner',46,'Red Moon Rave|Crescent Carnival|Meadow Dance',C(24,t=>{const a=-.55-t*(A-1.9);return[Math.cos(a),Math.sin(a)]}),0],
['Ribbon','More experience for a while',56,'Trial by Fire|Dream Lesson|Wise Willow',C(36,t=>{const a=t*A*1.06-.19;return[Math.sin(a*1.5+2.2),Math.cos(a*.5)*1]}),0],
['Endless knot','Two spells at once, any two',68,'Twin Dragons|Double Moon|Two Leaf Clover',C(40,t=>{const a=t*A;return[Math.sin(a),Math.sin(a*2)*.8]}),1]].map(([n,d,rank,s,p,cl])=>({n,d,rank,s:s.split('|'),p,cl}));
PL_sorc.schools=[['Fire','#f0502a','Strong and short'],['Moon','#6a6ae0','Gentle and long'],['Leaf','#5ab04a','Cheers guests up too']];
// ---- what guests bring along ----
PL_sorc.foods='Fries,Dumpling,Pretzel,Nuggets,Carrot sticks,Spring roll,Bread,Meatballs,Shrimp,Sausage,Toast,Broccoli,Samosa,Pancake,Fish sticks,Corn,Potato wedge,Rice ball,Apple slices,Cookie,A shoe, sorry,Mozzarella stick,Crisps,Grilled cheese'.replace('A shoe, sorry','Marshmallow').split(',');
// ---- familiars: name|animal|colour|gift|words. Each one loves one family of sauces and joins after 15 dips from it ----
PL_sorc.gift=[['mana','Mana comes back faster'],['pat','Guests wait longer'],['pay','Sauces pay more'],['stir','Stirring goes faster'],['port','One more dip in each jar'],['hand','Runes may be wobblier'],['spark','Catches a spark now and then'],['long','Spells last longer']];
PL_sorc.pets=`Ketchup|salamander|#f0502a|0|I am not lost. I am simmering.
Mayo|cat|#fff0d8|1|I sit in the sauce. It is mine now.
Pestle|frog|#7ac04a|3|Ribbit. Stir left. Ribbit.
Scoville|dragon|#e8381e|2|I sneezed once. We rebuilt the kitchen.
Inkling|octopus|#6a4ac0|5|Eight arms, eight spoons, no manners.
Cashew|squirrel|#d8944a|4|I put some aside. For winter. For me.
Gouda|mouse|#ffc84a|2|The holes are where the magic goes.
Papaya|parrot|#ff9a3a|6|Polly wants a dipping platter.
Dill|sheep|#f0f4f8|1|Count me. Everyone does.
Cinders|fox|#c85a2a|7|I smell smoke. It is me.
Tang|bee|#ffd02e|6|Busy. Sweet. A little sharp.
Naan|snake|#e8a84a|3|I am the only one who stirs with his tail.
Truffle|pig|#f0a8a8|4|Dig first, ask later.
Fudge|bat|#7a4a5a|7|I hang around for dessert.
Barnacle|crab|#4ab8c8|5|I draw everything sideways.
Omen|owl|#a88ae0|0|I knew you would read this.`.split('\n').map((q,i)=>{const[n,a,c,g,s]=q.split('|');return{n,a,c,g:+g,s,f:FK[i]}});
WD.sorc={name:'Sauce-mancy',ranks:['Dip dabbler','Drizzle apprentice','Spoon spinner','Rune scribbler','Brewer of bubbles','Fusion finder','Keeper of jars','Sauce sorcerer','High condimentor','Archmage of dips','The One Who Saucers'],
 jobs:{brew:'Helps at the cauldron',draw:'Draws runes for guests',spark:'Catches loose sparks',mana:'Polishes the crystal',calm:'Tells wizard jokes'},
 ups:{plates2:['More stools','More guests with something to dip',growth(320,2.3,4),l=>4+l+' stools','s:stool'],shelf2:['Longer shelf','Room for more jars',growth(420,2.4,5),l=>3+l+' jars','s:jar'],belly:['Deeper cauldron','More dips in every jar',growth(380,2.5,5),l=>3+l+' dips','s:pot'],spin:['Spinning spell','Stirring goes faster',growth(230,1.9,10),l=>'+'+l*7+'% stirring','s:pot'],
  wand2:['Steadier wand','Runes may be wobblier',growth(260,1.95,10),l=>'+'+l*4+'% forgiveness','s:wand'],robe2:['Deep pockets','Room for more mana',growth(220,1.9,10),l=>100+l*10+' mana','s:apron'],gem2:['Humming crystal','Mana comes back faster',growth(260,1.9,10),l=>'+'+l*10+'% mana','s:crystal'],tome:['Thicker spell book','Spells last longer',growth(300,1.95,10),l=>'+'+l*7+'% time','s:book'],
  spice2:['Pinch of glitter','Every dip is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','stardust'],prism:['Fusion prism','Fused sauces pay more',growth(350,1.95,10),l=>'+'+(25+l*5)+'% for fusions','rainbowpep'],jar3:['Butterfly net','Loose sparks give more mana',growth(200,1.9,8),l=>'+'+(12+l*2)+' mana','s:lantern'],perch2:['Second perch','Two familiars at work',growth(6000,3,1),l=>1+l+(l?' familiars':' familiar'),'s:perch'],
  tune2:['Humming ladle','Ingredients float in slower circles',growth(180,1.9,8),l=>'−'+l*7+'% speed','spinach'],hush:['Soft cushions','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','mooncream'],lock:['Tower rooms','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Slower moon','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('sorc',`Dibble|mouse|#d8c0f0|brew|I only fell in twice this week.
Quillby|bear|#c8a078|draw|I sign my name in mustard.
Glint|cat|#ffe08a|spark|Shiny! Got it. Shiny!
Old Bubbles|frog|#98d0a8|mana|I hum to the crystal. It hums back.
Jestina|bunny|#ffc0d0|calm|A wizard walks into a salad bar…
Whisk|panda|#f4f0ff|brew|Clockwise on weekdays.
Swoosh|bunny|#b8d8f8|draw|One stroke. No regrets.
Catchlight|frog|#d8e07a|spark|Sparks taste like lemon.
Hush|bear|#a8a0c8|mana|Please whisper near the mana.
Simmer|cat|#f0a888|brew|Low and slow, like my naps.
Curly Q|mouse|#ffb8a0|draw|My spirals have spirals.
Pippa Puff|bunny|#f8f0c8|spark|I run after things that glow.
Boffo|panda|#ffe8d8|calm|Pick a card. It has sauce on it.
Grand Ladle|bear|#e8c060|brew|I have stirred for kings and one goose.
Vellum|cat|#d0c8b8|draw|I read the rune. The rune reads me.
Moss Merlinda|frog|#80b878|mana|I grow mana in flower pots.`.replace('Moss Merlinda','Moss Matilda')),
 slots:slotList('pot:Cauldrons:2.6,jar:Jars:1.3,wand:Wands:1.2,crystal:Crystals:1.9,stool:Stools:1.8,slate:Rune plates:1.5,book:Spell books:1.4,lantern:Lanterns:1.1,perch:Perches:1.3,wall:Walls:2.4,floor:Floors:2,apron:Robes:1.6')};
STICK.push(['sorccast','Runes drawn',[10,150,800,4000,16000]],['sorcfuse','Jars fused together',[1,20,150,800,3000]],['sorcnew','Fusions discovered',[1,15,40,80,PL_sorc.fus.length]],['sorcperf','Perfect runes',[5,80,400,2000,8000]],['sorcspark','Loose sparks caught',[10,100,600,3000]],['sorcpets','Familiars who joined you',[1,5,10,16]]);
}
