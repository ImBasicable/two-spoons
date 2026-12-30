// ---------- banquet hall: feasts from all over the world, contracts, cake tiers ----------
const PL_banquet={};
{
MODES.banquet=['Banquet hall',66,'Weddings and royal feasts. Every table is served at the same moment.'];WKEYS.push('banquet');
tour('banquet',`
1|weddingsoup|Wedding soup|Italy|soup|hob|#d8e0a0|Chicken broth#f0d890,Parmesan#fff0c0+Lemon#ffe45a,Pesto#6f9c3c|meatball spinach carrot parmesan+egg garlic basil|Nobody knows who got married first, them or the soup.
6|spitlamb|Lamb from the spit|Greece|cutlet|grill|#b8683a|Lemon oil#ffe45a,Oregano#8fae6a+Garlic#f0e8c0,Honey#f0a828|lambroll lemon potato rosemary+garlic olive feta|Turned by hand since sunrise. Whose hand is a secret.
13|coronationpie|Procession pie|UK|pie|oven|#e8b060|Gravy#6a3a20,Cream#fff6e4+Mustard#e8b830,Cranberry#c82848|chicken mushroom leek carrot+bacon truffle peas|It arrives with trumpets. The trumpets are not edible.
26|jewelrice|Jewelled rice|Iran|friedrice|hob|#ffd06a|Saffron#ffb82e,Rose butter#f8c0b0+Orange blossom#ffd8a0,Pistachio#a8c870|pom carrot nuts orange+petal chickpea chicken|Every grain is dressed for the party.
40|croquembouche|Cream puff tower|France|cupcake|oven|#e8b060|Caramel#d08a3a,Vanilla cream#fff0c8+Chocolate#5a2e18,Raspberry#e03a68|puffs whip nuts strawberry+petal gold cherry|Please do not take one from the bottom.
62|mansaf|Honour platter|Jordan|friedrice|hob|#fff0d0|Yoghurt broth#fdfaf2,Ghee#ffd86a+Cardamom#c8d08a,Lemon#ffe45a|lambroll nuts rice mint+chickpea onion pom|You eat standing up, so there is always room for one more.
88|goldengoose|Golden feast goose|Germany|cutlet|oven|#c87a30|Plum sauce#7a2a4a,Orange glaze#ff9a2e+Red wine#7a2438,Honey#f0a828|duckm apple kraut potato+orange gold cranberry|Carved by whoever arrived last. Nobody arrives last.`,'croquembouche');
tourD('banquet',`
4|weddingpunch|Wedding punch|Bermuda|goblet|*|#ff8a8a|Red berry#e03a58,Orange#ff9a2e+Peach#ffb070,Mint#8ad0a0|strawberry orange+petal mint|One ladle for you, one for the happy tears.
32|loveginger|Ginger toast|Jamaica|coupe|shaker*|#ffd080|Ginger#ecc890,Honey#f0a828+Pineapple#ffd83a,Hibiscus#c01848|ginger pineapple+cherry petal|For speeches that last a little longer than planned.
74|royalcordial|Royal cordial|Denmark|coupe|*|#f0e0ff|Elderflower#f8f4c8,Blackcurrant#5a2068+Rose#f0a0b4,Sparkle#fff0b0|blackberry petal+gold lemon|Raise it with your little finger. Then the rest of you.`);
// family: [name, shape, hand jobs, first rank, rank step, course (0 first, 1 main, 2 sweet), dishes]
const F={
soup:['Feast soups','bowl','cut banquet_ladle pick',0,4.4,0,'Egg Drop Wedding Broth|egg|#ffd860;Harira for a Hundred|chickpea|#d8743a;Borscht of the Long Table|beet|#b82848;Bouillabaisse Royale|mussel|#e8803a;Lobster Bisque|lobster|#ff8a50;Fanesca|corn|#f0c860;Pepperpot|pumpkin|#a85a2a;Solyanka|olive|#d85a2a;Winter Melon Tureen|melon|#c0e080;Tomato Consommé Royale|tomato|#e8502a;Double Boiled Moon Broth|scallop|#f0c860'],
salad:['Cold starters','ring','cut pick layer',2,5,0,'Olivier for Everyone|peas|#ffe8a0;Tabbouleh Hill|mint|#7ac04a;Salad Mimosa|egg|#ffd84a;Herring Under a Coat|beet|#c83a78;Ceviche Fountain|lime|#ffd0a8;Som Tam Big Bowl|carrot|#ffa040;Caprese Carpet|tomato|#f0553a;Gado Gado Garden|peanut|#d8984a;Waldorf Wreath|apple|#d0e070;Fattoush Meadow|radish|#8ac850;Lo Hei Toss High|salmon|#ff8a58'],
bread:['Feast breads','bread','knead banquet_ladle glaze',6,5,0,'Challah Crown|sesame|#e09838;Korovai|wheat|#e8a848;Tsoureki Braid|egg|#c87028;Peshwari Naan Stack|nuts|#f0b860;Barbari Boards|seeds|#e8a848;Kulich Towers|sprinkle|#f0b058;Pan de Muerto|orange|#e89838;Stollen Logs|marshmallow|#e0a860;Paratha Pillow|butter|#e8a038;Cardamom Knots|cinnamon|#d88030;Golden Focaccia Field|rosemary|#ffbe48'],
roast:['Whole roasts','roast','banquet_spit glaze cut',0,6,1,'Honey Ham Mountain|honey|#e8784a;Porchetta Log|rosemary|#c86a30;Cordero al Palo|garlic|#b85a28;Beef Wellington Mile|mushroom|#e09840;Kalua Pig|pineapple|#b86030;Suckling Pig Segovia|apple|#e08030;Mechoui Lamb|cinnamon|#a85020;Ox on the Spit|onion|#8a3a1c;Lechon|crisp|#d86a20;Churrasco Royale|chili|#983a18;Crown of Ribs|ribs|#b04a20'],
bird:['Proud birds','bird','banquet_spit glaze pick',3,6,1,'Sunday Roast Hens|lemon|#e8a038;Peking Duck Parade|scallion|#b8481a;Turkey for Thirty|cranberry|#d08030;Christmas Goose|plum|#c06a20;Coq au Vin Cauldron|grape|#8a3040;Tandoori Flock|chili|#e84a20;Djaj Mahshi|nuts|#d08a38;Quail Caravan|fig|#b86030;Beggar’s Chicken|lotus|#c88838;Truffle Capon|truffle|#d89a40;Phoenix Platter|gold|#ffa020'],
rice:['Rice mountains','rice','stir banquet_ladle pick',8,5.6,1,'Paella for the Plaza|shrimp|#f8b830;Kabuli Pulao|carrot|#e8a050;Hyderabadi Dum Biryani|chili|#f0a830;Jollof Party Pot|tomato|#e8602a;Osh for the Village|garlic|#e0a040;Nasi Tumpeng|coconut|#ffd030;Arroz de Marisco|clam|#f0803a;Thieboudienne|cassava|#d8682a;Sekihan|beans|#d86a78;Zereshk Polo|pom|#ffd070;Maqluba|aubergine|#d89848'],
pie:['Great pies','pie','knead layer cut',5,5.8,1,'Fisherman’s Star Pie|potato|#ffc860;Timballo|egg|#e09838;Kurnik|chicken|#e8a848;Pastilla|cinnamon|#f0b050;Tourtière Tower|onion|#d89038;Spanakopita Sheet|spinach|#e0a840;Game Pie|blackberry|#c07028;Empanada Gallega|tuna|#e8983a;Steak and Mushroom Castle|mushroom|#c88030;Borek Spiral|feta|#f0b048;Four and Twenty Pie|blueberry|#d88838'],
stew:['Giant stews','pot','cut stir banquet_ladle',10,5.6,1,'Goulash Cauldron|bellpep|#c0401a;Feijoada Completa|beans|#6a2e20;Boeuf Bourguignon|carrot|#8a2a20;Tagine for Forty|peach|#e08828;Cassoulet|sausage|#d88a38;Irish Stew Kettle|potato|#d09a48;Bigos|kraut|#b86a28;Doro Wat Kettle|egg|#b82a14;Sancocho|plantain|#e0a030;Pozole Rojo|corn|#d03a1a;Birria for the Town|chili|#b02a14'],
dump:['Dumpling towers','tower','knead banquet_ladle pick',12,5.2,0,'Wedding Pierogi|potato|#ffe0a0;Jiaozi for New Year|chicken|#ffe4b0;Manti Pyramid|lambroll|#ffd8a8;Pelmeni Avalanche|onion|#ffe0b8;Xiao Long Tower|crab|#ffe0a8;Gyoza Fan|scallion|#f0b860;Kreplach|carrot|#f8d080;Khinkali Hats|chili|#ffdca8;Modak Heap|coconut|#ffe8c0;Siomai Steamers|shrimp|#ffc860;Momo Everest|bokchoy|#f4e0a8'],
noodle:['Long noodles','noodle','banquet_ladle stir pick',15,5.4,1,'Longevity Noodles|mushroom|#e8a040;Lasagne by the Metre|cheese|#e8602a;Pancit Malabon|qegg|#f0a030;Japchae Hill|spinach|#b87030;Tagliatelle Nest|truffle|#ffd060;Baked Ziti Field|basil|#e8582a;Pad Thai Wok|peanut|#e88a38;Cannelloni Rows|spinach|#ffd880;Chow Mein Mountain|cbean|#d89030;Pastitsio|cinnamon|#f0b058;Orecchiette Orchard|broccoli|#f8d068'],
fish:['Whole fish','fish','glaze banquet_spit cut',18,5.4,1,'Salt Crust Bream|lemon|#f0b880;Poached Salmon Queen|cucumber|#ff8a60;Steamed Fortune Fish|ginger|#e8b870;Royal Kedgeree Trout|egg|#f0a850;Pla Pao|lime|#e0a050;Baked Cod Bacalhau|olive|#f0b860;Sturgeon on Ice|roe|#b87850;Grilled Snapper|chili|#f0603a;Tuna Collar Crown|sesame|#c04a38;Blackened Catfish|bellpep|#9a4a28;Golden Carp|gold|#ffa820'],
sea:['Seafood castles','sea','cut pick balance',22,5.6,0,'Plateau de Fruits de Mer|lemon|#8ad0f0;Crab Boil|corn|#f0603a;Prawn Cocktail Tower|tomato|#ff8a70;Moules in a Bathtub|leek|#e8a840;Curanto|potato|#d89850;Lobster Thermidor|cheese|#f0803a;Garlic Clam Bucket|garlic|#e8b860;Scallop Shell Theatre|butter|#ffc060;Octopus Galician|octopus|#e0605a;Oyster Waterfall|clam|#8ac0e0;Kraken Surprise|squid|#a070d8'],
skewer:['Sword skewers','sword','cut banquet_spit glaze',26,5.4,1,'Shashlik Swords|onion|#b85a28;Espetada|bellpep|#c0602a;Shish Kebab Guard|tomato|#b84a20;Souvlaki Fence|lemon|#d88838;Anticuchos|corn|#a03a20;Satay Forest|peanut|#e09030;Kofta Column|mint|#a85428;Yakitori Row|scallion|#d07828;Joojeh Kebab|lemon|#ffa828;Halloumi Lances|paneer|#f8c050;Grilled Peach Sabres|peach|#ff9040'],
curry:['Wedding curries','pot','pick stir banquet_ladle',30,5.4,1,'Rogan Josh|lambroll|#c83a1a;Butter Paneer Lake|paneer|#f0803a;Wedding Rendang|coconut|#8a4420;Massaman|potato|#d88a30;Green Curry River|basil|#98c850;Shahi Korma|nuts|#f0b858;Kaeng Phed Duck|duckm|#e8582a;Laal Maas|chili|#d02a18;Cape Malay Curry|peach|#e8a030;Chana for Everybody|chickpea|#e09030;Fish Head Curry|okra|#f0702a'],
veg:['Garden platters','ring','cut glaze pick',16,5.4,0,'Stuffed Peppers Parade|bellpep|#f0552e;Dolma Spiral|grape|#7aa03a;Ratatouille Rose|aubergine|#c05868;Roast Cauliflower Crown|cauli|#f0c060;Harvest Squash Boats|pumpkin|#ff9428;Asparagus Bundles|asparagus|#80c048;Buddha’s Delight|lotus|#e0a850;Artichokes Roman Style|artichoke|#90b850;Leeks in Best Clothes|leek|#b0d860;Mushroom Woodland|mushroom|#c08a48;Beet Carpaccio Window|beet|#d02a5a'],
cheese:['Cheese and dips','wheel','cut layer pick',20,5.6,0,'Raclette Wheel|potato|#ffc840;Village Fondue|wheat|#ffc030;Baked Camembert Drum|honey|#ffe098;Ploughman’s Table|pickle|#ffb830;Manchego Wedges|fig|#f8d060;Halloumi Bonfire|mint|#ffd878;Blue Moon Stilton|bluecheese|#f0e8d0;Queso Fundido Lake|chorizo|#ffa820;Mezze Dip Palette|chickpea|#f0c070;Goat Cheese Garden|beet|#ffeccc;Parmesan Carriage|parmesan|#f4c860'],
tart:['Sweet tarts','tart','knead layer glaze',0,5.8,2,'Strawberry Fields|strawberry|#f0405a;Tarte Tatin Moon|apple|#e08830;Bakewell Wheel|cherry|#e87a70;Linzer Lattice|raspberry|#d03050;Lemon Meringue Range|lemon|#ffe050;Dutch Apple Vault|cinnamon|#e09840;Egg Tart Regiment|egg|#ffc830;Pecan Porch Pie|nuts|#b8602a;Crostata Sunburst|peach|#ff9838;Blueberry Night Tart|blueberry|#5a5ad8;Plum Zwetschgen Sheet|plum|#a83068'],
sweet:['Festival sweets','pile','banquet_ladle glaze pick',9,6,2,'Baklava Diamonds|nuts|#e09830;Koeksister Braids|honey|#e89828;Loukoumades|honey|#e89a30;Jalebi Garlands|orange|#ff8a18;Struffoli Ring|sprinkle|#f0a838;Turkish Delight Snow|petal|#f880a8;Macaron Pyramid|raspberry|#f080b8;Marzipan Orchard|pear|#f0d060;Gulab Jamun Pond|petal|#b8582a;Alfajores Stack|honey|#e8b060;Sugared Almond Purses|nuts|#f0a8d0'],
jelly:['Wobbly puddings','jelly','layer balance pick',17,6.4,2,'Rainbow Jelly Castle|jelly|#ff5a98;Blancmange Bunny|vanilla|#ffe8d0;Crème Caramel Crown|orange|#f09a30;Panna Cotta Army|raspberry|#ffdcc8;Summer Pudding|blackberry|#d02a5a;Mango Pudding Koi|mango|#ffa020;Charlotte Russe|strawberry|#ff98b0;Bavarian Cloud|kiwi|#b8e070;Coconut Haupia Blocks|coconut|#fff0d8;Chocolate Bombe|cocoa|#7a3a1c;Champagne Grape Jelly|grape|#c8d850'],
royal:['Royal legends','royal','banquet_spit layer glaze',62,4.8,1,'Swan of Meringue|whip|#ffe8c0;Pie With Birds Singing|star|#f0a840;Tower of Ten Birds|egg|#d87a28;Gilded Peacock|gold|#3ab8a8;Edible Coat of Arms|gummy|#d83a50;Sugar Castle|marshmallow|#ff9ac0;Dragon of Roast Peppers|reaper|#e8401e;Whale of Rice|nori|#5aa0d8;Pearl of the Deep|pearl|#e0c8f8;Candied Crown Jewels|honeycomb|#ffb820;The Everything Feast|truffle|#e09830']};
const O={};Object.keys(F).forEach(f=>F[f][6].split(';').forEach((q,i)=>{const[n,k,c]=q.split('|'),r=Math.min(112,Math.round(F[f][3]+i*F[f][4]));O[f+i]={id:f+i,f,n,k,c,s:F[f][1],ct:F[f][5],i,rank:r,v:Math.round(12*(1+r*.075+r*r*.0006)*10)/10}}));
PL_banquet.items=O;PL_banquet.fams=F;
// contracts: name | host | animal | colour | favourite family | favourite set | what they say. Size and days grow down the list
const CON=`Moss and Clover get married|Clover|bunny|#ffe0ec|soup|5|We only want everything to be perfect. No pressure.
Grandpa Oak turns ninety|Oak|bear|#c8a078|pie|11|Soft food, loud music.
The knitting club banquet|Purl|cat|#f8c8d8|tart|2|We made you a hat. Everybody gets a hat.
Harbour choir reunion|Bass|frog|#a8d8c8|soup|7|There will be singing between bites. During bites too.
Twin sisters, twin weddings|Ivy and Ida|mouse|#e8d0f0|salad|9|Everything twice, please.
Village fire brigade dinner|Captain Ember|bear|#ff9a80|roast|18|If something burns, we are already here.
Baker’s golden oven night|Crumb|mouse|#f0d090|bread|25|I will be judging the crust. Kindly.
The mayor’s small dinner|Mayor Plume|panda|#e8e8f8|bird|0|By small I mean everyone.
Spring lantern supper|Lin|bunny|#ffd0c0|dump|21|One lantern for each wish.
Two chess champions make peace|Rook|cat|#c8c8d8|cheese|28|Black plates left, white plates right.
Beekeeper’s honey wedding|Hum|bear|#ffd870|sweet|8|Three hundred thousand of my friends may come.
The lighthouse is a hundred|Beam|frog|#98c8e8|fish|7|Leave one lamp on. Always.
Carnival queen’s farewell|Queen Pom|cat|#ff98c8|jelly|27|I want the pudding to dance more than I do.
Mountain rescue thank-you feast|Bernard|bear|#f0f0f8|stew|11|Big spoons. Very big spoons.
A poet marries a plumber|Sonnet|mouse|#d8c0f0|noodle|28|It rhymes if you say it quietly.
Tea merchants’ long table|Oolong|panda|#c8d8a0|veg|21|Pour from high up. It is tradition and also fun.
The orchestra’s last note|Maestro Trill|cat|#e8c8a0|bird|32|Serve on the downbeat. All of you.
Sultan’s garden evening|Sultan Fig|bunny|#f0c878|rice|30|My camels also have a seat reserved.
Night market jubilee|Neon|frog|#a8f0c0|skewer|10|Everything on a stick. Even the speech.
Snow queen’s first thaw|Queen Flake|bunny|#e0f4ff|jelly|22|I may cry. It will be a puddle.
The dragon boat winners|Paddle|frog|#80d8a0|noodle|36|Second place is invited too, but further from the cake.
Astronomers’ eclipse dinner|Comet|cat|#8a90c8|cheese|17|At nine it gets dark. Do not drop anything.
Rose growers’ ball|Thorn|mouse|#ffb0c0|tart|29|Smell everything first.
The quarrelling cousins|Aunt Truce|bear|#e0b8a0|stew|18|Table one must never see table three.
Lemon harvest wedding|Zest|bunny|#fff090|salad|3|If life gives you lemons, invite two hundred people.
Museum of spoons gala|Curator Ladle|panda|#d8e0e8|jelly|39|Look with your eyes. Then, fine, with a spoon.
River captain’s promise|Captain Reed|frog|#90c0b0|fish|33|I promised her a feast. It was forty years ago.
Silk road caravan rest|Saffra|cat|#f0b060|rice|30|We carried the spices. You carry the plates.
Midsummer flower crowns|Freya|bunny|#f8e8a0|bread|5|The sun will not go down and neither will we.
Clockmakers’ midnight feast|Tock|mouse|#c8b090|pie|34|Dinner at eight. Not eight and one second.
The great potato pardon|Baron Spud|bear|#d8b878|cheese|14|We once banned the potato. We are very sorry.
Opera ghost comes to dinner|Aria|cat|#c8a8d8|royal|32|Leave the best chair empty. It is not empty.
Pumpkin king’s coronation|King Gourd|bear|#ff9a40|veg|14|My crown is seasonal.
Coral bay lovers|Pearl and Finn|frog|#80e0d8|sea|20|Barefoot, please. Even the waiters.
The hundred cousins picnic|Granny Count|mouse|#f0d8b8|skewer|19|I stopped counting at a hundred and six.
Jungle explorers return|Doctor Vine|panda|#a0d890|curry|24|We ate leaves for a year. Surprise us.
Winter palace ball|Prince Frost|bunny|#d0e8ff|royal|22|Gloves on. Unless it is ribs.
Moon rabbit’s engagement|Mochi|bunny|#fff8f0|sweet|26|She said yes from quite far away.
The painters’ colour feast|Umber|cat|#f0a088|veg|6|No two plates the same colour, darling.
Festival of the first rice|Elder Paddy|frog|#d0e080|rice|15|The first bowl is for the field.
Two kingdoms, one table|Queen Sun and King Rain|panda|#f8e0c8|roast|38|If the food is good there will be no more wars.
Phoenix lantern wedding|Lady Cinder|cat|#ff7a50|bird|36|We will release one thousand sparks. Indoors.
The cloud city delegation|Ambassador Mist|bunny|#e8f0ff|jelly|35|Our chairs float. Please tie them down.
Crystal cave miners’ night|Boss Quartz|bear|#b0a0e0|stew|37|Wash hands first. This means you, everyone.
The sea witch settles down|Marina|frog|#7a90d8|sea|20|My guests have more arms than usual.
Royal baby’s first yawn|King Lull|bear|#ffe0f0|tart|38|Whisper the toast. Whisper it!
Dragon’s thousandth birthday|Old Scorch|frog|#ff8a4a|curry|36|I will light the candles myself. Stand back.
The day everyone is invited|The whole world|panda|#ffe8b0|royal|39|All of us. At the same time. You can do it.`.split('\n').map((q,i)=>{const[n,h,a,c,f,th,say]=q.split('|');return{n,h,a,c,f,th:+th,say,tb:Math.min(8,3+Math.floor(i/6)),co:Math.min(6,3+Math.floor(i/14)+(i%3===2?1:0)),ti:Math.min(10,2+Math.floor(i/7)+i%2),dy:Math.min(6,1+Math.floor(i/10)+(i%5===4?1:0)),rank:Math.round(i*2.35),pm:Math.round((1.12+i*.007+Math.min(6,1+Math.floor(i/10)+(i%5===4?1:0))*.06)*100)/100}});
PL_banquet.con=CON;
// cake tiers: name | what is on it | sponge | icing
PL_banquet.tiers=`Vanilla cloud|vanilla|#ffe0a0|#fff4e0;Strawberry blush|strawberry|#ffd0c0|#ff9ab0;Chocolate night|cocoa|#6a3418|#8a4a24;Lemon morning|lemon|#ffe880|#fff0a0;Carrot patch|carrot|#d88a48|#ffeccc;Red velvet curtain|raspberry|#c02a3a|#ffe8e0;Blueberry lace|blueberry|#e8d0f0|#8a8af0;Honey comb|honeycomb|#f0b848|#ffd870;Matcha meadow|pleaf|#a8c860|#c8e088;Rose garden|petal|#ffc8d0|#f890a8;Hazelnut attic|hazelnut|#b87840|#e0b080;Coconut snow|coconut|#fff0d8|#fffaf0;Orange lantern|orange|#ffb050|#ffc878;Peppermint sash|mint|#d8f0d8|#98e0c0;Coffee hour|cbean|#8a5430|#d8a878;Peach parasol|peach|#ffc898|#ffb088;Black forest path|cherry|#5a2a1c|#fff0e8;Passion drum|passion|#ffd050|#ffb83a;Lavender hush|lavender|#e0c8f0|#c0a0e8;Pistachio velvet|nuts|#b8d080|#d8e8a8;Salted caramel dune|pretzel|#d89040|#e8a850;Cherry blossom step|petal|#ffe0e8|#ffc0d4;Banana boat|banana|#ffe890|#fff0b0;Gingerbread wall|ginger|#a86030|#d08a48;Fig and wine|fig|#8a3a58|#c06a88;Mango monsoon|mango|#ffb030|#ffcc58;Cookie avalanche|cookie|#d8a868|#f0d8a8;Marshmallow quilt|marshmallow|#ffe0e8|#fff0f4;Midnight stars|star|#3a3a78|#5a5ab0;Dragon fruit carnival|dragonfruit|#ffd0e0|#ff5aa8;Apple orchard|apple|#d8a060|#b8d870;Truffle secret|truffle|#4a2c20|#7a5038;Pearl staircase|pearl|#f0e0f0|#f8f0ff;Sugar unicorn|cane|#f8d8ff|#a8e0ff;Ruby crown|pom|#e04a68|#ff8098;Solid gold|gold|#ffd050|#ffe08a`.split(';').map((q,i)=>{const[n,k,a,b]=q.split('|');return{n,k,a,b,rank:i<4?0:Math.round((i-3)*3.1)}});
WD.banquet={name:'Banquet hall',ranks:['One long table','Napkin folder','Candle lighter','Keeper of the seating plan','Conductor of cutlery','Cake engineer','Master of the toast','Lord of the long table','Royal feastwright','Grand marshal of gravy','Host of the whole world'],
 jobs:{cook:'Watches the giant pots',wait:'Carries to the tables',cake:'Stacks the cake',host:'Raises toasts, fixes trouble',calm:'Charms the guests'},
 ups:{pots:['More giant pots','More batches at the same time',growth(500,2.6,4),l=>2+l+' giant pots','s:pot'],batch:['Deeper pots','More portions from every batch',growth(360,2.1,6),l=>4+l+' portions a batch','s:platter'],tables:['More tables','Room for bigger feasts',growth(420,2.4,5),l=>'Up to '+(3+l)+' tables','s:table'],fire:['Big fires','Batches cook faster',growth(220,1.85,12),l=>'+'+l*6+'% heat','reaper'],
  watch:['Head chef’s nose','More time before a batch burns',growth(220,1.85,12),l=>'+'+l*8+'% time','garlic'],lamps2:['Warming lamps','Finished portions stay hot longer',growth(240,1.95,8),l=>l?l*11+'% slower cooling':'Cools normally','s:lamp'],shoes:['Quick shoes','Waiters walk faster',growth(260,2,8),l=>'+'+l*8+'% speed','s:apron'],bell:['Silver bell','An easier “all at once” bonus',growth(300,1.95,10),l=>'Within '+(1.2+l*.12).toFixed(1)+' seconds','s:bell'],
  sync2:['Rehearsal night','“All at once” pays more',growth(320,1.9,12),l=>'+'+(25+l*3)+'%','star'],glue:['Cake dowels','The cake leans further before it falls',growth(240,1.95,10),l=>l?'+'+l*5+'% lean':'Normal lean','s:cake'],price6:['Royal recipes','Every course is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','truffle'],toast2:['Fine glasses','Toasts earn more',growth(260,1.9,10),l=>'+'+l*10+'% for toasts','s:glass'],
  harp:['Harp corner','Tables wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','lavender'],desk:['Booking desk','More contracts at the same time',growth(900,3.2,4),l=>2+l+' contracts','s:sign'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('banquet',`Cauldron Cass|bear|#c89a78|cook|If you can swim in it, it is the right size.
Napkin Ned|mouse|#f0e8e0|wait|Swan, rose, swan, rose, regret, swan.
Spirit Level Lou|frog|#a8d8a0|cake|It is not leaning. You are leaning.
Madame Fanfare|cat|#f8c0d8|host|Dear guests! Dear cousins! Dear whoever you are!
Velvet|bunny|#d8c8f0|calm|Another cushion? Another cushion.
Bastian|panda|#fff0e0|cook|I have basted things you would not believe.
Gravy Greta|bear|#d8a070|cook|There is always more. Always.
Six Plates Sid|frog|#90d0d8|wait|The seventh is on my head.
Plumb Line Pip|mouse|#e8d0a8|cake|Measure twice, hold breath once.
Violetta Vow|cat|#e8b0c8|calm|I cry at every wedding. Professionally.
Toast Tobias|bear|#f0c880|host|And that, my friends, is why I love soup.
Quickstep Quinn|bunny|#ffd8b0|wait|One two three, soup two three.
Ember Ed|panda|#e8e0e8|cook|Low and slow. Except now. Now fast.
The Seating Oracle|frog|#c0a8e8|calm|I know who may not sit beside whom.
Tier Teresa|bunny|#ffc0d0|cake|I once stacked twelve. In wind.
Old Fork the Butler|cat|#d0d0e0|wait|I served the queen’s grandmother. She asked for ketchup.`),
 slots:slotList('pot:Giant pots:2.4,table:Tables:2.2,seat:Chairs:1.9,platter:Platters:1.1,cake:Cake stands:1.3,glass:Glasses:.9,bell:Bells:1,lamp:Chandeliers:1.6,sign:Welcome signs:1.2,wall:Walls:2.4,floor:Floors:2,apron:Staff outfits:1.5')};
STICK.push(['allatonce','Courses served all at once',[1,10,50,200,1000]],['caketiers','Cake tiers stacked',[5,50,250,1000,5000]],['toasts','Toasts raised',[1,20,100,500]],['contracts','Contracts fulfilled',[1,10,40,150]]);
}
