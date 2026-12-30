// ---------- ice cream parlour: churn it, stack it, hand it over before it melts ----------
const PL_ice={items:{}};
{MODES.ice=['Ice cream parlour',150,'Churn, scoop, stack. Quick, it is melting!'];WKEYS.push('ice');
tour('ice',`
1|affogaday|Drowned biscuit cup|San Marino|affogato|freezer|#fff0d0|Hot espresso#3a1c10,Caramel#d08a3a+Hazelnut#c8986a,Dark chocolate#4a2418|biscuit icecream cocoa hazelnut+whip cherry gold|A sad biscuit, made very happy.
5|kulfistick|Kulfi on a stick|Pakistan|icepop|freezer|#ffe0a8|Saffron milk#ffb82e,Cardamom cream#e8e0b0+Rose#f0a0b4,Mango#ffb03a|nuts petal cinnamon honey+coconut gold mango|Too proud to melt quickly.
12|bastani|Saffron and rose bowl|Iran|sundae|freezer|#ffd04a|Rose water#f8b8c8,Honey#f0a828+Pistachio#b8d070,Orange blossom#ffe0b0|nuts petal honey whip+pom cotton gold|Stretchy, golden and slightly royal.
20|snowsyrup|Maple on snow|Canada|cookie|freezer|#f4f8ff|Warm maple#a8602c,Birch#d8a860+Berry#b83058,Butter#ffe07a|pretzel walnut pickle cinnamon+apple bacon butter|Step one: snow. Step two: patience. Step three: teeth.
30|bakedpeak|Burning snow mountain|USA|cheesecake|oven|#fff4dc|Meringue#fffaf0,Raspberry#e03a68+Orange#ff9a2e,Chocolate#5a2e18|marshmallow raspberry icecream vanilla+cherry orange gold|Hot outside, frozen inside. Like a good secret.
46|fishcone|Fish waffle sundae|Japan|waffle|grill|#e8b060|Red bean#7a2a28,Matcha#8aa84a+Custard#ffe07a,Black sesame#4a4044|strawberry mochi icecream wafer+banana whip gold|It looks surprised. You would be too.
64|parfaittower|Seven floor parfait|Korea|sundae|freezer|#ffd0dc|Strawberry#f0607a,Condensed milk#fff4e0+Matcha#8aa84a,Mango#ffb03a|strawberry icecream wafer cookie+kiwi mochi gold|Bring a long spoon and a friend.`,'affogaday kulfistick bastani snowsyrup bakedpeak fishcone parfaittower');
tourD('ice',`
2|creamsodaice|Snowball soda|New Zealand|tall|*|#ff9ab8|Raspberry#e03a68,Vanilla cream#fff0c8+Lime#c8e06a,Peach#ffb070|icecream cherry+raspberry mint|It foams over. That is the point.
16|spaghettishake|Thick parlour shake|Ireland|mason|blender|#fff0d8|Vanilla#fff0c8,Chocolate#5a2e18+Strawberry#f0607a,Malt#d8a860|whip cherry+cookie wafer|The straw stands up by itself.
38|granitacup|Morning ice and coffee|Malta|goblet|freezer|#5a2c18|Coffee#4a2418,Almond#f0dcb8+Lemon#ffe45a,Cream#fffaf0|cbean whip+nuts lemon|Breakfast, says the island.`);
PL_ice.BS=[['Creamy milk','#fff4e0','vanilla'],['Fruit ice','#ffd0d8','strawberry'],['Yoghurt','#fdf8f0','blueberry'],['Coconut cream','#fffaf4','coconut'],['Egg custard','#ffe9a0','egg']];
// key: [name, base, rank, flavours]. Every flavour is a base and two things to churn into it
const F={
classic:['Parlour classics',0,0,'Vanilla Cloud|vanilla|butter|#ffe49a;Strawberry Fields|strawberry|vanilla|#ff8a9a;Chocolate Midnight|cocoa|vanilla|#6a3418;Banana Boat|banana|vanilla|#ffe480;Cookie Avalanche|cookie|vanilla|#e8c890;Mint and Chips|mint|cocoa|#98e0c0;Hazelnut Hug|hazelnut|cocoa|#a8683a;Honey Bee|honey|vanilla|#ffc850;Coffee Break|cbean|vanilla|#b07848;Cherry Drop|cherry|vanilla|#f05870;Peanut Swirl|peanut|cocoa|#d89a50;Golden Scoop|gold|vanilla|#ffd450'],
fruit:['Fruit ices','1',1,'Lemon Sunbeam|lemon|honey|#fff080;Raspberry Rocket|raspberry|lemon|#f03a68;Mango Sunset|mango|lime|#ffb030;Peach Pyjamas|peach|raspberry|#ffa888;Watermelon Wave|melon|lime|#ff6878;Orange Lantern|orange|lemon|#ff9a30;Kiwi Hop|kiwi|apple|#a0d850;Pineapple Parade|pineapple|orange|#ffd840;Green Apple Snap|apple|lime|#c0e860;Pear Whisper|pear|lemon|#e4f0a0;Plum Velvet|plum|cherry|#a03a78;Golden Nectar|gold|mango|#ffc030'],
nutty:['Nuts and crunch',0,4,'Pistachio Promise|nuts|honey|#b4d078;Walnut Attic|walnut|honey|#c89860;Praline Purr|hazelnut|honey|#c88848;Peanut Brittle Band|peanut|honey|#e0a050;Butter Biscuit|biscuit|butter|#ecc888;Popcorn Matinee|popcorn|butter|#fff0a8;Pretzel Tide|pretzel|peanut|#c08848;Wafer Factory|wafer|hazelnut|#dcb078;Sesame Night|sesame|honey|#6a6068;Almond Slippers|nuts|cherry|#f0c8b0;Crumble Cousins|walnut|apple|#dcb068;Golden Crunch Cone|gold|hazelnut|#f0b840'],
yog:['Yoghurt swirls',2,8,'Blueberry Breeze|blueberry|honey|#8a90e8;Fig and Honey Nap|fig|honey|#c86888;Strawberry Spoonful|strawberry|honey|#ff98a8;Peach Porch|peach|honey|#ffbc90;Blackberry Lane|blackberry|vanilla|#7a5090;Cherry Morning|cherry|nuts|#e85a78;Lemon Curtain|lemon|biscuit|#fff4a0;Passion Post|passion|mango|#ffc040;Pomegranate Pop|pom|orange|#e03858;Cranberry Scarf|cranberry|orange|#d84060;Kiwi Handshake|kiwi|banana|#c0e080;Golden Culture|gold|honey|#ffd878'],
tropic:['Tropical coconut',3,12,'Coconut Hammock|coconut|vanilla|#fff8ec;Pineapple Umbrella|pineapple|lime|#ffe060;Mango Sticky Dream|mango|rice|#ffc050;Lychee Lagoon|lychee|petal|#ffdce4;Dragonfruit Dance|dragonfruit|lime|#f050a0;Banana Raft|banana|cocoa|#e0b068;Passion Volcano|passion|chili|#ff9830;Starfruit Sail|starfruit|lime|#f4e858;Taro Tide|taro|vanilla|#b898e0;Durian Dare|durian|honey|#f0e078;Lime in the Sand|lime|biscuit|#c8ec80;Golden Island|gold|pineapple|#ffc838'],
custard:['Old custards',4,16,'Grandma’s Yellow|egg|vanilla|#ffe078;Crème Brûlée Crack|honey|cinnamon|#e8a848;Tiramisu Tale|cbean|cocoa|#b88858;Lemon Meringue Hat|lemon|marshmallow|#fff098;Rum Raisin Without Rum|grape|cinnamon|#d8b078;Zabaglione Hum|orange|vanilla|#ffcc70;Apple Pie Pocket|apple|cinnamon|#ecc078;Banana Bread Bed|banana|walnut|#dcb070;Rhubarb and Custard|strawberry|ginger|#ffa8a8;Eggnog Evening|egg|cinnamon|#f8dc90;Pumpkin Porch|pumpkin|cinnamon|#f09838;Golden Yolk|gold|egg|#ffc028'],
choco:['Chocolate drawer',0,20,'Double Trouble Cocoa|cocoa|butter|#542814;Orange Chocolate Coin|cocoa|orange|#8a4420;Raspberry Truffle Box|cocoa|raspberry|#8c2c38;Chili Cocoa Spark|cocoa|chili|#7c2c18;Coconut Bar Blanket|cocoa|coconut|#8a5a3c;Cherry Forest|cocoa|cherry|#7a2430;Salted Pretzel Cocoa|cocoa|pretzel|#90582c;Marshmallow Rocks|cocoa|marshmallow|#94603c;Banana Fudge|cocoa|banana|#a87440;Lavender Truffle|cocoa|lavender|#7c5470;Popping Cocoa|cocoa|popcandy|#7c3848;Golden Bonbon|cocoa|gold|#a86c24'],
garden:['Garden and herbs',0,25,'Rose Parlour|petal|vanilla|#ffb8cc;Lavender Hour|lavender|honey|#c0a8f0;Fresh Mint Leaf|mint|honey|#b0ecc8;Basil and Lemon|basil|lemon|#c0dc88;Green Tea Temple|pleaf|vanilla|#a8c468;Ginger Garden|ginger|honey|#ecc870;Rosemary Honeycomb|rosemary|honeycomb|#e4d480;Sunflower Field|sunflower|honey|#ffd450;Cucumber Cool|cucumber|mint|#bce8a0;Elder Orchard|apple|petal|#f0d8c0;Carrot Patch|carrot|cinnamon|#f8a850;Golden Bloom|gold|petal|#ffc890'],
candy:['Candy counter',0,30,'Cotton Candy Kite|cotton|strawberry|#ffb0e0;Gummy Zoo|gummy|vanilla|#ff90a8;Popping Party|popcandy|strawberry|#ff70c0;Marshmallow Pillow|marshmallow|vanilla|#fff0f4;Shooting Star|star|vanilla|#ffe070;Candy Cane Lane|cane|mint|#ff8a94;Sprinkle Storm|sprinkle|vanilla|#f8d8f0;Bear Hug|bearcandy|honey|#f8a850;Rainbow Ring|ring|lime|#b0e068;Blue Raspberry Giggle|blueberry|cotton|#78a8f8;Biscuit Under the Bed|cookie|cotton|#90b0f0;Golden Ticket|gold|star|#ffd040'],
citrus:['Sour and sparkling',1,35,'Lemon and Lime Duel|lemon|lime|#e8f070;Grapefruit Goodbye|orange|pom|#ff7060;Sour Cherry Siren|cherry|lime|#e02848;Pineapple Prickle|pineapple|chili|#ffb830;Cranberry Frost|cranberry|lemon|#d82850;Green Grape Marble|grape|lime|#c0d870;Yuzu Lamp|lemon|peach|#ffe060;Starfruit Spark|starfruit|orange|#ffdc50;Passion Punch|passion|orange|#ffa820;Kiwi Lime Slide|kiwi|lime|#90d848;Blackberry Bramble|blackberry|lemon|#70307c;Golden Sour|gold|lemon|#ffe048'],
bake:['Straight from the oven',4,40,'Cheesecake Window|cheese|biscuit|#fff0b0;Carrot Cake Crumb|carrot|walnut|#e8a058;Brownie Corner|cocoa|walnut|#643018;Cinnamon Bun Middle|cinnamon|butter|#d8a060;Blueberry Pancake|blueberry|butter|#a8a0d8;Birthday Cake Slice|sprinkle|butter|#ffe0e8;Cookie Dough Heist|cookie|butter|#ecc890;Peach Cobbler|peach|biscuit|#ffb878;Pecan Pie Tin|nuts|butter|#c08040;Red Velvet Rope|raspberry|cheese|#d84050;Waffle Sunday|wafer|honey|#e8b860;Golden Crust|gold|butter|#f8c038'],
forest:['Berry forest',2,45,'Four Berry Fox|raspberry|blackberry|#b83068;Blueberry Lemon Path|blueberry|lemon|#98a0f0;Raspberry Rose|raspberry|petal|#f87898;Strawberry Basil Trail|strawberry|basil|#f87c80;Cherry Almond Owl|cherry|hazelnut|#d85068;Cranberry Ginger Fire|cranberry|ginger|#e05848;Blackberry Mint Hollow|blackberry|mint|#8058a0;Honeycomb Hedge|honeycomb|raspberry|#f8b050;Plum and Star|plum|anise|#904078;Apple Wood|apple|walnut|#dcc070;Fig Tree Shade|fig|walnut|#a05070;Golden Mushroom Berry|gold|raspberry|#f8a048'],
world:['Postcards',0,50,'Baklava Balcony|nuts|cinnamon|#d8a858;Dulce Mountain|honey|butter|#d8904c;Black Rice Boat|rice|sesame|#7c6470;Horchata Hill|rice|cinnamon|#f0dcc0;Turkish Rose Box|petal|nuts|#f0b8b8;Maple Cabin|honey|pretzel|#c88840;Halva Harbour|sesame|vanilla|#e0c898;Gingerbread Alley|ginger|cinnamon|#b87840;Mochi Moon|mochi|strawberry|#ffc8d4;Saffron Palace|honey|petal|#ffc038;Cardamom Station|cinnamon|cbean|#c89868;Golden Passport|gold|honey|#ffcc48'],
jungle:['Deep jungle',3,55,'Mango Chili Tiger|mango|chili|#ff9028;Pineapple Ginger Vine|pineapple|ginger|#f8cc50;Avocado Afternoon|avocado|lime|#b8d078;Lychee Mint Frog|lychee|mint|#d0f0d8;Dragonfruit Drum|dragonfruit|passion|#f86888;Banana Leaf Bed|banana|cinnamon|#ecd078;Cocoa Bean Trail|cocoa|cbean|#5c3420;Papaya Parrot|melon|orange|#ff8858;Peanut Coconut Swing|peanut|cocoa|#a87448;Kiwi Coconut Crash|kiwi|vanilla|#b8e080;Taro Coconut Mist|taro|cocoa|#907098;Golden Jaguar|gold|mango|#ffb020'],
savory:['Brave and salty',4,60,'Sweet Corn Cob|corn|butter|#ffe050;Blue Cheese and Pear|bluecheese|pear|#dce8d8;Bacon and Maple|bacon|honey|#d88858;Olive Oil Moon|olive|lemon|#d8d880;Parmesan Snow|parmesan|honey|#ffe8a0;Tomato Basil Dare|tomato|basil|#f07050;Black Truffle Secret|truffle|egg|#a89078;Avocado Toast Joke|avocado|biscuit|#c0d080;Miso Caramel|tofu|honey|#d8a868;Pickle Problem|pickle|egg|#b8cc68;Potato Chip Picnic|crisp|cocoa|#b08048;Golden Goat|gold|cheese|#f8d868'],
drinks:['Frozen drinks',0,65,'Milk Tea Pearl|tapioca|cbean|#c89870;Root Beer Raft|anise|vanilla|#a87048;Iced Mocha Mitten|cbean|cocoa|#7c4c30;Matcha Latte Lawn|pleaf|honey|#b8cc80;Lemonade Stand|lemon|vanilla|#fff4a0;Chai Carriage|cinnamon|anise|#d09c60;Hot Cocoa Paradox|cocoa|cinnamon|#80482c;Plum Tea Lantern|plum|honey|#b86088;Peach Iced Tea|peach|mint|#ffb880;Cherry Cola Moon|cherry|anise|#8c3038;Melon Soda Float|melon|vanilla|#98e8a0;Golden Toast|gold|cbean|#e0b048'],
flame:['Fire and ice',1,70,'Chili Mango Ember|mango|chili|#ff7820;Jalapeño Lime Zing|jalapeno|lime|#a0d850;Ginger Fireworks|ginger|lemon|#f0c840;Reaper’s Raspberry|reaper|raspberry|#e01830;Peppered Strawberry|strawberry|chili|#f03c48;Hot Honey Peach|peach|chili|#ff8c58;Wasabi Pear|radish|pear|#c0e098;Cinnamon Comet|cinnamon|apple|#d87038;Dragon Sneeze|dragonfruit|chili|#e83878;Smoky Pineapple|pineapple|rosemary|#e8b038;Pumpkin Bonfire|pumpkin|ginger|#f08028;Golden Ember|gold|chili|#ffa020'],
cloud:['Sky and weather',2,75,'Morning Fog|vanilla|lavender|#e8e0f0;Thunder Plum|plum|blackberry|#5c3870;Rainbow After Lunch|gummy|star|#f8c0d8;Snow on the Roof|coconut|marshmallow|#ffffff;Hail of Hazelnuts|hazelnut|vanilla|#dcb488;Sunrise Swirl|orange|raspberry|#ff8c68;Blue Hour|blueberry|lavender|#8890e0;Windy Orchard|pear|apple|#d8e890;Puddle Jumper|grape|blueberry|#8068c0;Warm Front|honey|ginger|#f0b850;Cotton Cumulus|cotton|vanilla|#ffdcf0;Golden Lightning|gold|bolt|#ffe030'],
odd:['Odd and wonderful',3,81,'Invisible Vanilla|vanilla|star|#fffcf4;Sock Drawer|cotton|cookie|#d8c8e8;Moon Cheese|cheese|star|#ffec90;Dinosaur Milk|avocado|mint|#98d0a0;Backwards Banana|banana|pickle|#e0e070;Robot Oil Ripple|sesame|cocoa|#383440;Homework Eater|pretzel|gummy|#d8a070;Unicorn Sneeze|cotton|petal|#ffc0f0;Pirate’s Pocket|raspberry|gold|#e88858;Sleepy Cactus|cucumber|lime|#90c870;Dream Leftovers|marshmallow|lavender|#dcccf8;Golden Nonsense|gold|bearcandy|#ffb838'],
legend:['Legends of the freezer',4,87,'First Snow Ever|vanilla|marshmallow|#fffdf0;Mammoth Toffee|honey|peanut|#b87830;Phoenix Custard|chili|orange|#ff7038;Queen’s Pistachio|nuts|petal|#c0d088;Black Pearl|sesame|vanilla|#48404c;Whale Song Blueberry|blueberry|vanilla|#7078d0;The Baron’s Coffee|cbean|hazelnut|#6c4024;Atlantis Lime|lime|basil|#78d8a8;Comet Tail|star|lemon|#fff080;Midnight Cherry|cherry|cocoa|#601828;Last Summer Peach|peach|vanilla|#ffa470;The Golden Cone|gold|truffle|#f8b820']};
const I=PL_ice.items,l=[];Object.keys(F).forEach((f,fi)=>F[f][3].split(';').forEach((q,i)=>{const[n,k,k2,c]=q.split('|');l.push({f,n,k,k2,c,b:+F[f][1],i,rank:Math.round(F[f][2]+(i<3&&!fi?0:i*(2+fi*.04)))})}));l.sort((a,b)=>a.rank-b.rank);const cnt={};l.forEach(q=>{const j=cnt[q.f]=(cnt[q.f]||0),id=q.f+j;cnt[q.f]++;I[id]={id,...q,v:Math.round((10+q.rank*.75+q.rank**2*.006)*10)/10}});
PL_ice.F=F;const key=(b,x,y)=>b+'.'+[x,y].sort().join('.');PL_ice.key=key;PL_ice.MIX={};for(const k in I)PL_ice.MIX[key(I[k].b,I[k].k,I[k].k2)]=k;
// what you can throw into the churn, and the rank it arrives at
PL_ice.N={};for(const k in I)for(const n of[I[k].k,I[k].k2])PL_ice.N[n]=Math.min(PL_ice.N[n]===undefined?999:PL_ice.N[n],I[k].rank);PL_ice.NK=Object.keys(PL_ice.N).sort((a,b)=>PL_ice.N[a]-PL_ice.N[b]);
// cones and cups: [name, shape, colour, second colour, rank]
PL_ice.C=`Waffle cone|cone|#e0a050|#b87430|0
Paper cup|cup|#ff8a9a|#fff4ec|0
Sugar cone|cone|#c88440|#9c5c28|2
Striped cup|cup|#5fc4b0|#fffaf0|5
Chocolate cone|cone|#6a3a20|#4a2414|8
Glass bowl|coupe|#d8f0f8|#a8d8e8|11
Pink wafer cone|cone|#ff9ab0|#e06c88|14
Tall parfait glass|tall|#e4f4fa|#a8d8e8|18
Fish waffle|fish|#e8b050|#b87830|22
Starry cup|cup|#4a4a90|#ffe070|26
Matcha cone|cone|#98b858|#6c8838|30
Silver goblet|coupe|#d0d8e4|#8a94a8|34
Coconut half|nut|#8a5a34|#fffaf0|38
Honeycomb cone|cone|#f8b830|#c88018|42
Milk jug|tall|#fff8f0|#f0a0a8|46
Charcoal cone|cone|#3c343c|#201c24|50
Flower pot|cup|#c8744a|#f0b890|54
Croissant cone|bun|#d8903c|#a86420|58
Rainbow cone|cone|#ff8ab0|#6ac8f0|62
Seashell|coupe|#ffd0c0|#f09a88|66
Melon half|nut|#58a050|#ff8a7a|70
Teacup|tall|#c8e0f8|#6a90d0|75
Dragon scale cone|cone|#c83c34|#8c1c24|80
Sleepy whale boat|fish|#6aa8e0|#3c70b0|85
Crystal slipper|coupe|#e8d8ff|#b090f0|90
Moon rock cup|cup|#a8a4b8|#e0dcec|96
Velvet cone|cone|#8a2c5c|#5c143c|102
Golden cone|cone|#ffd040|#d89818|108`.split('\n').map(q=>{const[n,s,c,d,r]=q.split('|');return{n,s,c,d,rank:+r}});
PL_ice.D=[['Chocolate shell','#4a2414',1],['Strawberry shell','#ff6a88',5],['Caramel coat','#d88a30',9],['White chocolate','#fff0d0',16],['Matcha coat','#8aac48',24],['Blue moon shell','#5a9cf0',33],['Dark cherry','#8a1c38',44],['Honey glass','#ffb020',57],['Galaxy shell','#4a3090',72],['Liquid gold','#ffc830',90]];
PL_ice.S=[['Rainbow sprinkles','sprinkle',0],['Chopped nuts','nuts',3],['Cookie crumbs','cookie',7],['Coconut flakes','coconut',13],['Tiny marshmallows','marshmallow',19],['Popping candy','popcandy',27],['Gummy bears','gummy',36],['Fresh berries','raspberry',47],['Caramel popcorn','popcorn',60],['Sugar stars','star',74],['Rose petals','petal',88],['Gold leaf','gold',103]];
// the sundae book: name | families of the scoops from the bottom up | shell | on top | cone
const Q=`Sunday Best|classic classic|0|0|1
Double Decker|classic fruit|-1|0|0
Beach Day|fruit fruit|-1|0|1
Cinema Seat|nutty classic|0|1|0
First Kiss|fruit classic|1|0|2
Squirrel Bank|nutty nutty|0|1|3
Lazy Morning|yog fruit|-1|1|3
Berry Bad Idea|yog yog fruit|1|2|1
Library Voice|classic nutty classic|2|1|4
Island Hopper|tropic fruit|-1|3|1
Hammock for Two|tropic tropic|-1|3|5
Grandpa’s Radio|custard nutty|2|1|2
Yellow Raincoat|custard fruit|3|0|6
Rainy Window|custard classic yog|-1|2|5
Three Wishes|fruit yog tropic|1|3|7
Chocolate Emergency|choco choco classic|0|2|4
Midnight Fridge|choco nutty choco|0|4|4
Snow Boots|choco custard|3|4|7
Garden Gate|garden fruit|-1|3|6
Bee’s Holiday|garden yog nutty|2|1|8
Tea with the Queen|garden custard garden|4|2|5
Piñata|candy fruit candy|1|0|9
Birthday Again|candy classic candy|1|5|9
Loose Tooth|candy choco|0|5|3
Sugar Rush Hour|candy candy candy|5|5|9
Squeezed|citrus fruit citrus|-1|3|10
Sour Face Contest|citrus citrus citrus|1|5|3
Traffic Light|fruit citrus tropic|-1|6|9
Oven Mitts|bake custard bake|2|2|2
Crumb Detective|bake choco nutty|0|2|11
Bake Sale|bake bake yog|3|6|8
Picnic Thief|forest yog bake|1|7|11
Fox in the Jam|forest fruit forest|6|7|12
Owl’s Supper|forest nutty garden|2|1|12
Passport Photo|world custard|3|2|13
Night Train|world choco world|0|4|11
Souvenir Shop|world candy tropic|5|6|14
Lost Suitcase|world bake citrus|2|7|13
Parrot Gossip|jungle tropic jungle|4|3|12
Vine Swing|jungle fruit citrus|-1|7|15
Canopy Tour|jungle garden tropic jungle|4|7|14
Salty Sailor|savory classic savory|2|8|16
Dare Accepted|savory citrus|6|8|15
Chef’s Bad Joke|savory candy bake|5|8|16
Straw Thief|drinks choco drinks|0|2|17
Teatime Tornado|drinks garden bake|4|2|16
Float Away|drinks candy classic|3|5|14
Hot and Cold War|flame yog flame|6|5|18
Volcano Lunch|flame choco jungle|6|8|18
Mouth on Holiday|flame tropic citrus|7|7|17
Forecast: Yum|cloud fruit cloud|5|9|19
Kite Festival|cloud candy garden|1|9|18
Seven O’Clock Sky|cloud forest citrus|8|9|19
Left Shoe Surprise|odd bake odd|5|9|20
Nobody Ordered This|odd savory candy|6|8|20
Upside Down Tuesday|odd cloud odd drinks|8|9|21
Dragon’s Birthday|legend flame|7|10|22
Whale Watching|legend cloud tropic|5|9|23
The Long Goodbye|legend choco legend|8|10|24
Glass Slipper|legend garden cloud|3|10|24
Museum Heist|legend world odd|9|11|25
Emperor’s Freezer|legend bake legend nutty|9|10|26
The Whole Alphabet|fruit choco garden legend|8|11|26
Two Spoons Forever|classic cloud legend legend|9|11|27`.split('\n').map(q=>{const[n,l,d,s,c]=q.split('|');l.split(' ').forEach(f=>{if(!F[f])throw Error('sundae '+n+f)});return{n,l:l.split(' '),d:+d,s:+s,c:+c,rank:Math.max(...l.split(' ').map(f=>F[f][2]),d<0?0:PL_ice.D[d][2],PL_ice.S[s][2],PL_ice.C[c].rank)}});Q.sort((a,b)=>a.rank-b.rank);PL_ice.Q=Q;
PL_ice.G={norm:['Guest','',0],kid:['Tiny guest','One wobbly scoop and all the sprinkles',1],soft:['Swirl fan','Wants soft serve',2],book:['Sundae reader','Ordered from the sundae book',3],cold:['Cold teeth','Always gets brain freeze, tips for a cure',6],tower:['Tower dreamer','As many scoops as will stay up',9],sun:['Sunburnt guest','Cannot wait, pays more',14]};
PL_ice.E={gull:['A seagull eyes the cones','Wave your arms',10],wasp:['A wasp likes strawberry','Offer it a spoon',9],drop2:['Somebody dropped a scoop','Give a new one',14],van:['The van plays your song','Sing louder',11],spill:['Sprinkles everywhere!','Sweep them up',10],fuse2:['The freezer hums oddly','Pat it twice',12],band2:['A tiny brass band','Clap along',13],kids:['A school class walks by','Free tasters',18]};
WD.ice={name:'Ice cream parlour',ranks:['Sticky fingers','Cone holder','Drip catcher','Scoop apprentice','Swirl artist','Tower builder','Brain freeze doctor','Frost whisperer','Sundae poet','Duke of the freezer','The endless summer'],
 jobs:{churn:'Refills the tubs',scoop:'Builds cones',cool:'Keeps the cabinet cold',warm:'Cures brain freeze',calm:'Waves a paper fan'},
 ups:{tubs:['Longer cabinet','More flavours at once',growth(320,2.1,7),l=>5+l+' tubs','s:cabinet'],barrel:['Bigger barrel','More scoops from every churn',growth(400,2.4,6),l=>8+l*2+' scoops','s:tub'],crank:['Smoother crank','Churning is easier',growth(240,1.85,12),l=>'+'+l*4+'% easier','bolt'],cold:['Thick ice walls','The cabinet warms up slower',growth(260,1.9,10),l=>'-'+l*6+'% heat','jelly'],scoop:['Balanced scoop','Stacking and dipping are easier',growth(260,1.85,12),l=>'+'+l*4+'% easier','s:scoop'],cream:['Real cream','Every scoop is worth more',growth(280,1.75,20),l=>'+'+l*4+'% money','whip'],
  iron:['Cone iron','Every cone and cup pays more',growth(300,1.95,10),l=>'+'+l*2+'% for the cone','wafer'],pots:['Dip pots','Shells and toppings pay more',growth(300,1.95,10),l=>'+'+(6+l*2)+'% each','cocoa'],soft:['Swirl nozzle','Soft serve pays more',growth(340,2,10),l=>'+'+(l*7)+'% for swirls','s:machine'],nose:['Curious tongue','You sense more hidden pairs in the lab',growth(500,2.1,8),l=>Math.round((1+l)/9*100)+'% of secrets sparkle','star'],blank:['Warm blankets','Curing brain freeze tips more',growth(220,1.9,10),l=>(30+l*5)+'% of the bill as a tip','cotton'],queue:['Longer queue','More guests at the counter',growth(300,2.2,4),l=>4+l+' guests','s:sign'],door:['Jingle bell','Guests arrive faster',growth(260,1.9,10),l=>'+'+l*8+'% guests','s:curtain'],fans:['Paper fans','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','umbrella'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','cherry']},
 staff:crewList('ice',`Gelatina|cat|#ffd8e0|scoop|Two scoops is a snack. Three is a plan.
Frostina|bunny|#d8f0ff|cool|Close the lid. Close it. Thank you.
Churnabell|bear|#fff0c8|churn|Round and round. I have not been dizzy since May.
Mittens|mouse|#e0c8f0|warm|Press your tongue up. There, there.
Breeze|frog|#c0f0d8|calm|Nobody melts on my watch.
Sir Scoop|panda|#f8f4ff|scoop|Straight tower, straight heart.
Maraschino|cat|#ffb0b8|churn|Every flavour starts with a rumour.
Polar Paul|bear|#eef6ff|cool|Minus twelve and feeling fine.
Wobble|bunny|#ffe0a8|scoop|It leans because it is relaxed.
Cocoa Mo|mouse|#c89878|churn|I dream in ripples.
Doctor Thaw|frog|#b0e8b0|warm|Brain freeze? I wrote the book. It is short.
Snowdrop|cat|#f4f8ff|calm|Think of cold things. Penguins. Taxes.
Vanilla Bill|bear|#ffeec0|scoop|Plain? My friend, it is perfect.
Aurora May|bunny|#d0c8ff|churn|I added a little northern light.
Yeti Junior|panda|#d8ecf8|cool|Summer is my scary season.
Madame Glacé|mouse|#ffc8e0|scoop|One hundred summers. Not one dropped cone.`),
 slots:slotList('cabinet:Cabinets:2.6,tub:Tubs:1.3,machine:Swirl machines:2.4,scoop:Scoops:1,bench:Benches:1.8,stand:Cone stands:1.2,curtain:Awnings:1.3,lamp:Lamps:1.4,sign:Parlour signs:1.4,wall:Walls:2.4,floor:Floors:2,apron:Aprons:1.5')};
STICK.push(['scoops','Scoops served',[1,50,400,2000,8000,30000]],['icetowers','Perfect towers',[1,20,120,600,2500]],['icelab','Flavours found in the lab',[1,10,40,100,180]],['swirls','Perfect swirls',[1,20,100,500,2000]],['brains','Brain freezes cured',[1,25,150,600,2500]],['sundaes','Different sundaes made',[1,10,25,45,64]]);
}
