// ---------- the dip bar: bring any food, leave with a dip ----------
const PL_dipm={};
{
MODES.dipm=['Dip bar',192,'Bring your own food. We bring the dip.'];WKEYS.push('dipm');
Object.assign(ART,{dipbowl:['Dip','#f0a030'],sockb:['Odd snack','#8ab8e8']});
tour('dipm',`
1|sevenlayer|Seven layer party dip|Austin|soup|hob|#c8702a|Bean paste#a8683a,Salsa#d8432a+Guacamole#a8c85a,Sour cream#fdfaf2|beans avocado tomato cheese+corn olive jalapeno|Nobody has ever reached layer seven politely.
9|fonduedream|Mountain fondue|Gruyères|stew|hob|#ffc84a|Alpine cheese#ffd870,Garlic#f0e8c0+Mustard#e0a828,Herbs#6f9c3c|cheese garlic pretzel potato+mushroom truffle pickle|Drop your bread, sing a song.
20|bagnacozy|Warm garlic bath|Turin|soup|hob|#d8a850|Garlic#f0e8c0,Olive oil#d8c84a+Butter#ffe08a,Lemon#ffe45a|garlic bellpep celery carrot+cauli radish walnut|Vegetables queue for this.
34|dunknoodle|Dunking noodles|Tokyo|ramen|hob|#a85a2a|Soy broth#5a3020,Sesame#e8d0a0+Chili oil#d8301f,Yuzu#ffe45a|egg nori scallion bacon+corn mushroom fishball|Noodles here, soup there. Trust the process.
52|satayparty|Peanut dip party|Penang|skewer|grill|#d89a4a|Peanut sauce#c8843a,Coconut#fffaf0+Chili#d8301f,Lime#c8e06a|chicken cucumber peanut onion+shrimp pineapple tofu|The sauce is the point. The stick is an excuse.
72|churrodunk|Midnight churro dunk|Madrid|fries|fryer|#d89a4a|Thick cocoa#4a2418,Caramel#d08a3a+Cinnamon#b8642a,Cream#fff6e4|cinnamon cocoa strawberry banana+marshmallow orange gold|Dunk, drip, repeat until sunrise.
94|chocofountain|The endless fountain|Bruges|sundae|freezer|#6a3420|Dark chocolate#4a2418,Hazelnut#a8683a+Raspberry#d83a5a,Cream#fff6e4|strawberry marshmallow banana cookie+cherry pretzel gold|It has not been switched off since spring.`,'chocofountain');
tourD('dipm',`
6|milkdunk|Cookie dunking milk|Leeds|milk|*|#fdfaf2|Vanilla#fff0c8,Honey#f0a828+Cocoa#5a3020,Caramel#d08a3a|cookie vanilla+marshmallow cinnamon|The biscuit goes in for three seconds. Not four.
30|dippedrim|Sugar rim cooler|Havana|coupe|shaker|#ffd06a|Lime#c8e06a,Passion fruit#ffb02e+Orange#ff9a3a,Mint#8ad8a8|lime passion+orange mint|Even the glass has been dipped.
64|affodip|Drowned ice cream coffee|Trieste|cup|brew|#8a5a34|Coffee#4a2a1a,Vanilla#fff0c8+Caramel#d08a3a,Hazelnut#a8683a|icecream cocoa+hazelnut cookie|Is it a drink? Is it a dip? Yes.`);
WD.dipm={name:'Dip bar',ranks:['First dunk','Bowl scraper','Spoon taster','Careful pourer','Whisk whisperer','Crumb collector','Flavour guesser','Bottle baron','Double dip sheriff','Duke of dips','The golden tongue'],
 jobs:{mix:'Mixes dips',dunk:'Serves from spare bowls',shelf:'Refills the shelf',catch:'Stops double-dippers',calm:'Hands out napkins'},
 ups:{stool:['More stools','More guests at the bar',growth(320,2.2,6),l=>3+l+' stools','s:stool'],bowl2:['More bowls','More spare dips on the table',growth(440,2.4,3),l=>3+l+' bowls','s:bowl'],batch:['Bigger batches','More left in the bowl after a good dip',growth(380,2.2,6),l=>2+l+' spare portions','dipbowl'],tongue:['Golden tongue','Free tastes before it costs points',growth(260,2,6),l=>1+l+' free tastes','s:spoon'],
  whisk:['Better whisk','Every hand job goes better',growth(240,1.85,12),l=>'+'+l+' points on every job','s:whisk'],recipe:['Secret spices','Every dip is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','star'],shelf:['Longer shelf','Sell more of your own bottles',growth(420,2.2,6),l=>2+l+' kinds of bottles','s:shelf'],glue:['Pretty labels','Your bottles sell for more',growth(260,1.9,12),l=>'+'+l*8+'% for bottles','s:bottle'],
  crate:['Bigger crates','More bottles on the shelf',growth(240,2,8),l=>4+l*2+' of each kind','s:bottle'],fame:['Word of mouth','Your brands stay popular longer',growth(300,2,10),l=>'-'+l*8+'% fading','petal'],sheriff:['Napkin alarm','More time to stop a double-dipper',growth(220,1.9,8),l=>(4+l*.5).toFixed(1)+' seconds','s:napkin'],flag:['Big flag','Guests arrive faster',growth(280,1.9,10),l=>'+'+l*8+'% guests','s:sign'],
  olives:['Free olives','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','olive'],bigtip:['Tip bowl','Bigger tips for a perfect match',growth(320,2,10),l=>'+'+l*5+'% for perfect dips','gold'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('dipm',`Dunkan|bear|#e8c8a0|mix|Everything is a dip if you believe.
Sheriff Dot|cat|#ffd8a0|catch|One dip per bite. House rules.
Ladle Lil|bunny|#f8d8e0|dunk|Coming right up. And over. And in.
Corky|mouse|#d8c0a0|shelf|The bottles talk to me. Mostly they clink.
Napkin Nell|panda|#f8f8ff|calm|You have something here. And here. And here.
Whisk Rick|frog|#b0e0a8|mix|Clockwise. Always clockwise.
Creamy Carl|bear|#fff4e0|mix|Smooth is a way of life.
Spy Guy|cat|#b8b8c8|catch|I saw that carrot. Twice.
Tipsy Topsy|bunny|#ffe0a0|dunk|I only spill on Tuesdays.
Labella|cat|#f0c0e0|shelf|I straighten them. Then I straighten them again.
Professor Umami|mouse|#c8a8d8|mix|I detect a hint of Thursday.
Dollop Dolly|bunny|#fffaf0|dunk|One dollop? You mean two.
Mr. Drip|frog|#98d0c0|catch|I hear every drop.
Softie|bear|#ffe8f0|calm|Breathe. There is enough dip for everyone.
Serene Sue|panda|#e0f0e8|calm|A clean napkin, a clear mind.
The Dipfather|cat|#e0c890|mix|I will make you a dip you cannot refuse.`),
 slots:slotList('stool:Stools:1.8,bowl:Bowls:1.6,whisk:Whisks:1,spoon:Tasting spoons:1,plate:Plates:1.4,shelf:Shelves:1.8,sign:Dip signs:1.6,lamp:Lamps:1.5,napkin:Napkin holders:1,wall:Walls:2.4,floor:Floors:2,apron:Aprons:1.5')};
const TS=[['Sweet','sweeter','#f0a828'],['Sour','more sour','#e8dc3a'],['Salty','saltier','#8ab8e8'],['Hot','hotter','#e8301f'],['Creamy','creamier','#fff0dc']];
// starting bowls: [name, colour, starting taste, rank]
const BASE=[['Tomato','#e0452a',[3,2,3,1,0],0],['Yoghurt','#fff6e8',[1,3,2,0,5],0],['Sweet pot','#8a4a24',[5,1,0,0,3],3],['Soy and nuts','#a8622a',[2,2,5,1,1],6],['Bean mash','#d8a860',[1,2,3,0,5],10],['Cheese','#ffb82e',[1,1,5,0,6],15]];
// [name, shape, jobs (not used one by one), rank, dips, base, taste]
const FAM={
salsa:['Salsas','chunk','cut stir',0,'Salsa Roja|tomato|#e0402a;Salsa Verde|lime|#8ab84a;Pico de Gallo|onion|#e85a3a;Mango Salsa|mango|#ffa82e;Charred Corn Salsa|corn|#f0a83a;Pineapple Salsa|pineapple|#ffc02e;Black Bean Salsa|beans|#8a4a3a;Peach Salsa|peach|#ff9a5a;Smoky Salsa|jalapeno|#b83a24;Watermelon Salsa|melon|#ff5a5a;Roasted Pepper Salsa|bellpep|#e8501f;Salsa of the Sun|gold|#ffb01e',0,[3,5,4,4,0]],
yog:['Yoghurt dips','swirl','stir pick',0,'Tzatziki|cucumber|#f4f8e8;Raita|mint|#f0f8e8;Garlic Yoghurt|garlic|#fffaf0;Beetroot Yoghurt|beet|#f07aa0;Lemon Herb Yoghurt|lemon|#fcf8d0;Haydari|walnut|#f8f4e0;Dill Cloud|pleaf|#e8f4d8;Turmeric Yoghurt|ginger|#ffd86a;Spinach Borani|spinach|#a8d08a;Pomegranate Yoghurt|pom|#f8c8d0;Sumac Swirl|onion|#f0c8c8;Moonlight Labneh|olive|#fffcf4',1,[1,5,3,1,7]],
mayo:['Mayo and friends','smooth','whisk stir',1,'Classic Mayo|egg|#fff4c8;Garlic Aioli|garlic|#fff0c0;Spicy Mayo|chili|#ff9a6a;Truffle Mayo|truffle|#f0e0b8;Lemon Mayo|lemon|#fff4a0;Herb Remoulade|pickle|#e8ecb0;Wasabi Mayo|peas|#c8e08a;Curry Mayo|onion|#ffd05a;Smoked Aioli|bellpep|#f0a878;Basil Aioli|basil|#b8d88a;Honey Mayo|honey|#ffe08a;Black Garlic Mayo|sesame|#b0a090',1,[1,3,5,1,8]],
ketch:['Ketchup and barbecue','glossy','stir glaze',2,'House Ketchup|tomato|#d8301f;Curry Ketchup|onion|#d8501f;Smoky Barbecue|bacon|#7a2e1a;Honey Barbecue|honey|#a84a1f;Cherry Barbecue|cherry|#8a1f2a;Banana Ketchup|banana|#e86a2a;Plum Ketchup|plum|#8a2a4a;Spicy Barbecue|chili|#a82a1a;Apple Barbecue|apple|#b85a2a;Mustard Barbecue|corn|#d8982a;Coffee Barbecue|cocoa|#5a2a1a;Midnight Ketchup|blackberry|#4a1a2a',0,[7,3,4,1,0]],
sweetc:['Sweet and sticky','glossy','glaze stir',4,'Sweet Chili|chili|#f0501f;Hot Honey|honey|#f0982a;Plum Sauce|plum|#b83a5a;Duck Sauce|orange|#f08a2a;Pineapple Glaze|pineapple|#ffb82e;Ginger Syrup|ginger|#e0a03a;Maple Fire|chili|#c8602a;Lychee Dip|lychee|#ffb0b8;Tamarind Dip|fig|#8a4a24;Sour Cherry Dip|cherry|#c82a3a;Apricot Dip|peach|#ffa04a;Dragonfruit Dip|dragonfruit|#e84a9a',2,[7,4,1,4,0]],
soy:['Soy and splash','thin','stir pick',6,'Ponzu|lemon|#8a4a20;Dumpling Dip|scallion|#5a2e1a;Sesame Soy|sesame|#7a4424;Wasabi Soy|peas|#6a4a24;Chili Soy|chili|#7a2a1a;Garlic Soy|garlic|#6a3a20;Tempura Dip|radish|#a86a34;Black Vinegar Dip|ginger|#4a2418;Fish Sauce Dip|lime|#c8802a;Teriyaki Dip|honey|#6a2e16;Mushroom Soy|mushroom|#5a3a24;Golden Ponzu|gold|#d8982a',3,[2,4,8,2,0]],
nut:['Nut dips','nutty','press stir',8,'Satay Dip|peanut|#c8803a;Peanut Lime|lime|#d8944a;Tahini Dip|sesame|#e8d0a0;Almond Dip|hazelnut|#e0b880;Muhammara|bellpep|#c8502a;Cashew Cream|nuts|#f0dcb0;Walnut Pesto|walnut|#a8a04a;Basil Pesto|basil|#6fa03a;Red Pesto|tomato|#c84a24;Pistachio Dip|peas|#b8cc6a;Romesco|garlic|#d8602a;Pumpkin Seed Dip|pumpkin|#c88a3a',3,[3,2,5,2,5]],
hum:['Hummus and beans','swirl','press pick',10,'Classic Hummus|chickpea|#f0d090;Red Pepper Hummus|bellpep|#f0903a;Beet Hummus|beet|#e04a8a;Black Bean Dip|beans|#7a4a4a;Garlic White Bean|garlic|#f8e8c0;Pumpkin Hummus|pumpkin|#f8a83a;Edamame Dip|peas|#a8d06a;Baba Ganoush|aubergine|#c8a880;Fava Dip|olive|#e0c060;Lentil Dip|onion|#d8943a;Avocado Hummus|avocado|#b8d070;Sun Temple Hummus|gold|#ffc84a',4,[1,4,4,1,6]],
guac:['Guacamole house','chunk','press cut',12,'Classic Guacamole|avocado|#98c04a;Mango Guacamole|mango|#c8c84a;Bacon Guacamole|bacon|#a0b84a;Spicy Guacamole|jalapeno|#7ab03a;Corn Guacamole|corn|#b8c84a;Feta Guacamole|feta|#b0d06a;Shrimp Guacamole|shrimp|#a8c85a;Pomegranate Guac|pom|#9ac04a;Smoky Guacamole|onion|#88a040;Pea Guacamole|peas|#90d050;Lime Bomb Guac|lime|#a8d83a;Truffle Guacamole|truffle|#98a848',1,[1,4,3,2,6]],
chut:['Chutneys','jammy','stir pick',14,'Mango Chutney|mango|#f0982a;Mint Chutney|mint|#7ab85a;Tamarind Chutney|fig|#7a3a1a;Coconut Chutney|coconut|#f8f0e0;Tomato Chutney|tomato|#c83a1f;Onion Chutney|onion|#a84a5a;Apple Chutney|apple|#c8843a;Pineapple Chutney|pineapple|#f0b02e;Fig Chutney|fig|#8a3a4a;Beet Chutney|beet|#a81f4a;Peach Chutney|peach|#f0884a;Garlic Fire Chutney|garlic|#d8401f',2,[6,5,2,3,0]],
chee:['Warm cheese','melt','stir glaze',16,'Nacho Cheese|cheese|#ffb01e;Queso Blanco|queso|#fff0c8;Beer Cheese|pretzel|#f0a83a;Blue Cheese Dip|bluecheese|#e8ecf0;Spinach Artichoke|spinach|#e0dc90;Buffalo Cheese|chicken|#ff8a3a;Jalapeño Cheese|jalapeno|#ffc84a;Fondue|garlic|#ffd870;Whipped Feta|feta|#fffaf0;Truffle Cheese|truffle|#f8dc98;Pimento Cheese|bellpep|#ff9a4a;Crown Cheese|gold|#ffc42e',5,[1,1,7,2,8]],
must:['Mustards','grainy','whisk stir',19,'Yellow Mustard|corn|#ffc81e;Honey Mustard|honey|#f0b02e;Grainy Mustard|seeds|#c8982a;Dijon Style|grape|#e0c050;Beer Mustard|pretzel|#c8882a;Fig Mustard|fig|#a86a3a;Cranberry Mustard|cranberry|#d8504a;Dill Mustard|pickle|#c8b83a;Hot Mustard|chili|#e8a01e;Orange Mustard|orange|#f0a02e;Black Mustard|sesame|#8a6a2a;Old Tower Mustard|gold|#d8a01e',5,[3,5,6,4,1]],
fire:['Dips that bite','lavaish','stir glaze',22,'Harissa|chili|#c82a1a;Sambal|tomato|#d8301a;Gochujang Dip|sesame|#b8241a;Red Oil Dip|garlic|#e0381a;Green Fire|jalapeno|#6aa02a;Mango Habanero|mango|#ff901e;Peri Peri|lemon|#e8481a;Horseradish Dip|radish|#f8f0e0;Ghost Dip|cotton|#e8d8f0;Zhug|basil|#5a902a;Smoked Lava|bacon|#a8201a;Dragon Dip|reaper|#e01a0a',0,[1,4,4,8,1]],
choc:['Chocolate pots','melt','stir glaze',26,'Dark Chocolate|cocoa|#4a2414;Milk Chocolate|cocoa|#8a4a24;White Chocolate|vanilla|#fff0d0;Hazelnut Chocolate|hazelnut|#6a3a1e;Mint Chocolate|mint|#5a4a34;Orange Chocolate|orange|#6a3014;Chili Chocolate|chili|#5a1e14;Salted Chocolate|pretzel|#5a2e1a;Raspberry Chocolate|raspberry|#7a1f34;Coconut Chocolate|coconut|#7a4a2e;Peanut Chocolate|peanut|#8a5424;Golden Chocolate|gold|#7a3a14',2,[8,0,1,0,6]],
cara:['Caramel and cream','swirl','whisk glaze',30,'Salted Caramel|pretzel|#d8882a;Vanilla Cream|vanilla|#fff4d8;Dulce de Leche|cookie|#b8682a;Cookie Cream|cookie|#e8d0b0;Cheesecake Dip|strawberry|#fff0e0;Maple Cream|walnut|#e8b870;Marshmallow Fluff|marshmallow|#fff8fc;Banana Cream|banana|#fff0a8;Coffee Cream|cocoa|#c89a6a;Cinnamon Cream|cinnamon|#e8c090;Honeycomb Dip|honeycomb|#ffc040;Stardust Cream|star|#ffe0f0',2,[7,1,2,0,8]],
fruity:['Fruit pots','jammy','press stir',36,'Strawberry Dip|strawberry|#ff4a5a;Raspberry Dip|raspberry|#e82a5a;Blueberry Dip|blueberry|#5a5ac8;Mango Dip|mango|#ffb02e;Kiwi Dip|kiwi|#a0c83a;Passion Fruit Dip|passion|#ffb81e;Lemon Curd|lemon|#ffe03a;Cherry Dip|cherry|#c81a34;Peach Dip|peach|#ffa868;Blackberry Dip|blackberry|#6a2a6a;Guava Dip|melon|#ff7a8a;Rainbow Dip|starfruit|#ff9ad0',2,[7,6,0,0,3]],
myth:['Dips of legend','myth','whisk trace',85,'The First Dip|dipbowl|#ffc02e;Moon Fondue|cheese|#fff0b0;Lava Lake|chili|#ff3a0a;Unicorn Mayo|petal|#ffc0f0;Dragon Hummus|chickpea|#ff9a2e;Mermaid Sauce|seaweedx|#4ac8c0;Thunder Ketchup|tomato|#e81a3a;Cloud Cream|cotton|#f0f4ff;Phoenix Salsa|bellpep|#ff6a1a;Midnight Chocolate|cocoa|#3a1a3a;Giant’s Gravy|mushroom|#a8602a;Dip of Everything|star|#c86ae8',3,[5,5,5,5,5]]};
const cl10=v=>Math.max(0,Math.min(10,v)),items={},own0=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);famTable(FAM,items,14,4);
for(const k in items){const q=items[k],F=FAM[q.f],i=+k.match(/\d+$/)[0];if(!own0(ART,q.k))q.k=q.k==='seaweedx'?'nori':'lime';q.bs=F[5];q.t=F[6].map((v,j)=>cl10(v+[0,1,-1,2,-2,1,0,-1,2,-2,1,0][(i+j*5)%12]*(v===0?.5:1)))}
// foods people bring: 20 families, 4 things, 3 moods each
// [family, shape, rank, taste it wants, bowls that fit, things, moods]
const FOOD=[['Fries','stick',0,[3,2,5,1,3],[0,1],'Fries|#ffc84a;Wedges|#e8a040;Curly Chips|#f0b04a;Sweet Potato Sticks|#ff9a3a','Grandpa’s;Slightly Bendy;Extra Long'],
['Crisps','tri',0,[2,5,4,4,2],[0,1],'Corn Triangles|#ffc02e;Lentil Crisps|#f0a85a;Beet Crisps|#c83a6a;Pita Shards|#e8c080','Very Loud;Accidentally Sat On;Secret'],
['Nuggets','nug',1,[5,3,3,2,2],[0,2],'Golden Nuggets|#f0a83a;Cheese Bites|#ffb82e;Cauliflower Bites|#f0d090;Mystery Bites|#d8903a','Pocket Warm;Dinosaur Shaped;Heroic'],
['Raw vegetables','veg',2,[1,4,4,1,7],[1,4],'Carrot Sticks|#ff8a2e;Celery Sticks|#a8d86a;Pepper Strips|#e8402a;Radishes|#f05a7a','Garden Champion;Mum Made Me Bring;Suspiciously Neat'],
['Bread things','bread',3,[2,2,6,1,6],[5,4,1],'Pretzel|#b8642a;Baguette End|#e0a050;Garlic Knot|#f0c070;Breadstick|#e8b060','Fancy;Yesterday’s;Borrowed'],
['Cookies','disc',4,[7,0,1,0,6],[2],'Oat Cookie|#d8a060;Butter Biscuit|#f8d890;Ginger Snap|#b8642a;Cocoa Cookie|#6a3a24','Half Eaten;Lucky;Emergency'],
['Dumplings','dump',6,[2,5,7,3,0],[3],'Steamed Dumplings|#fff0d8;Fried Dumplings|#f0b860;Bao Halves|#fffaf0;Ravioli|#ffe090','Auntie’s;Sleepy;Overfilled'],
['On a stick','skew',8,[4,2,5,3,4],[3,0],'Chicken Stick|#c87a3a;Tofu Stick|#e8c890;Mushroom Stick|#a87850;Corn Stick|#ffc83e','Festival;Slightly Singed;Royal'],
['Fruit','fruit',9,[7,2,1,0,6],[2,1],'Strawberries|#e8303a;Apple Slices|#d8e08a;Banana Chunks|#ffe07a;Orange Segments|#ff9a2e','Freshly Picked;Lunchbox;Polished'],
['Rolls','roll',12,[2,4,7,3,1],[3],'Spring Rolls|#e8a040;Rice Rolls|#f8f4e8;Seaweed Rolls|#2a4a3a;Cabbage Rolls|#b8d88a','Tightly Wound;Wonky;Diplomatic'],
['Things from the sea','sea',15,[2,5,4,2,5],[1,3],'Fish Fingers|#f0a848;Fried Squid Rings|#f0c070;Crab Claws|#e8402a;Prawns|#ff9a78','Salty Old;Shy;Captain’s'],
['Crusts','crust',18,[2,1,6,2,7],[5,1],'Pizza Crusts|#d8903a;Pie Edges|#e8b868;Toast Soldiers|#d89850;Grilled Cheese Corners|#f0b04a','Rescued;Folded;Third Slice'],
['Cubes and cakes','cube',21,[7,1,1,0,6],[2],'Marshmallows|#fff4f8;Sponge Cubes|#ffe090;Brownie Bits|#5a2e1c;Waffle Squares|#e8a848','Birthday;Squashed;Very Pink'],
['Sausages','saus',25,[3,5,6,4,1],[5,0],'Cocktail Sausages|#c8502a;Corn Dogs|#d8943a;Veggie Bangers|#b87040;Mini Hot Dogs|#d85a3a','Runaway;Competition;Neighbour’s'],
['Popped and puffed','corn',29,[5,1,3,1,6],[2,5],'Popcorn|#fff0b8;Rice Puffs|#fff8e8;Cheese Puffs|#ff9a2e;Prawn Crackers|#fff0e8','Cinema;Windblown;Whispering'],
['Eggs','egg',33,[1,3,5,1,7],[1,5],'Boiled Eggs|#fffaf0;Scotch Eggs|#c87a34;Omelette Strips|#ffd84a;Pickled Eggs|#f0c8d8','Peeled in Anger;Farmhouse;Painted'],
['Leaves and flowers','leaf',38,[2,5,3,2,5],[1,3],'Artichoke Leaves|#8ab05a;Lettuce Boats|#a8e06a;Fried Sage|#7a9a5a;Courgette Flowers|#ffc83e','Romantic;Windowsill;Slightly Alive'],
['Far too big','giant',44,[4,2,5,1,5],[5,0],'Giant Pretzel|#b8642a;Metre Long Fry|#ffc84a;Wheel of Bread|#e0a050;Enormous Onion Ring|#e8a848','Two Person;Record Breaking;Taxi Sized'],
['Do not ask','odd',52,[5,4,3,3,3],[3,2],'Sock Shaped Biscuit|#8ab8e8;Square Doughnut|#ff9ad0;Backwards Taco|#ffc04a;Sandwich of Sandwiches|#e8b870','Mysterious;Homemade Invention;Legally Food'],
['Too good for this','gold',70,[5,3,4,3,5],[2,5],'Golden Fry|#ffc42e;Truffle Crisp|#d8b060;Pearl Dumpling|#f8f4ff;Royal Crumb|#ffe08a','Museum;Inherited;Moonlit']];
const foods=[];FOOD.forEach(([fam,sh,rank,t,bs,th,md],f)=>{const M=md.split(';');th.split(';').forEach((q,j)=>{const[n,c]=q.split('|');M.forEach((m,k)=>{const i=foods.length;foods.push({n:m+' '+n,s:n,i,f,j,k,c,sh,rank:rank+j+k*5,bs,t:t.map((v,z)=>cl10(v+[0,1,-1,1,-1,0,2,-1,0,1,-2,0][(j*3+k+z*4)%12]))})})})});
const LS=['Diner','Garden','Night','Sea','Royal','Candy','Forest','Comet'],LP=['Classic','Dotty','Striped','Starry','Crowned'],LC=['#e8503a','#6ab05a','#5a4a98','#3a9ac8','#c8982a','#ff7ab0','#4a8a5a','#e86ad8'];
const labels=[];LP.forEach((p,j)=>LS.forEach((s,i)=>labels.push({n:p+' '+s,c:LC[i],p:j,s:i,rank:j*16+i*2,p2:Math.round(80*1.16**(j*8+i)/10)*10,up:(j*8+i)*2})));
Object.assign(PL_dipm,{TS,BASE,FAM,items,FOOD,foods,labels,
 gt:{norm:['Guest','',0,1],kid:['Sweet tooth','Likes it sweeter than you think',2,1.1],hush:['Riddler','Will not say what they like',5,1.4],gran4:['Old dipper','Tips well for warm words',8,1.2],trend:['Dip hunter','Pays more for a dip you never made',12,1.15],jud:['Dip judge','Only a perfect match counts',20,1.3]},
 ev:{spill3:['Dip on the floor!','Mop it up',10],conga:['A conga line of crisps','Join in',12],gull3:['A gull wants a crisp','Shoo the gull',11],lostp:['A crisp broke in the bowl','Fish it out',12],choir:['The spoons are ringing','Listen',14],paint2:['A child painted with ketchup','Admire it',10],truck5:['A tomato delivery!','Catch them',13],napk:['The napkins blew away','Run after them',12]}});
STICK.push(['dipmfood','Foods dipped',[1,40,200,1000,4000]],['dipmperf','Perfect matches',[1,20,120,500]],['dipmcatch','Double-dippers stopped',[1,20,100,400]],['dipmsold','Own bottles sold',[1,50,300,1500,6000]],['dipmspare','Guests served from a spare bowl',[1,25,150,600]]);
}
