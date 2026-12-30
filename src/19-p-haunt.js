// ---------- the haunted kitchen: dishes, ghosts, potions and moons ----------
const PL_haunt={};
{
MODES.haunt=['Haunted kitchen',162,'Catch your dinner, cheer up the oven, feed the ghosts.'];WKEYS.push('haunt');
Object.assign(ART,{bonecookie:['Sugar bones','#fff4dc'],eyemozz:['Mozzarella eyes','#fff8ec'],webcream:['Cobweb cream','#f4ecff'],glowshroom:['Glow mushrooms','#7af0c8'],moondrop:['Moon drops','#ffe68a'],ectojam:['Ghost jam','#8af06a'],batbiscuit:['Bat biscuits','#5a3a6a'],nightplum:['Night plums','#6a3a9a']});
tour('haunt',`
1|pumpkinsoupwitch|Witch’s pumpkin soup|USA|soup|hob|#f08a2a|Pumpkin#f08a2a,Cream#fff6e4+Brown butter#c87a2e,Chili#d8301f|pumpkin seeds garlic scallion+bacon mushroom chili|Served in the pumpkin that started it.
6|colcannon|Fortune mash|Ireland|friedrice|hob|#f0e8a8|Melted butter#ffd84a,Cream#fff6e4+Mustard#e8b830,Garlic#f0e8c0|potato scallion spinach butter+bacon leek onion|There is a ring hidden in it. Chew like a detective.
13|panmuerto|Bread of the dead|Mexico|donut|oven|#e8a04a|Orange glaze#ff9a2e,Butter sugar#fff0b8+Anise#c8a070,Chocolate#5a3020|orange sprinkle anise cinnamon+nuts honey cocoa|Soft, sugary, and made with love for those who left.
24|blacksesame|Midnight sesame balls|China|balls|fryer|#e0a04a|Black sesame#3a3440,Honey#f0a828+Peanut#c8904a,Red bean#8a2a2a|sesame peanut honey lotus+coconut mango gold|Golden outside. Night inside.
38|soulcakes|Soul cakes|UK|cookie|oven|#e8b05a|Spiced butter#d88a3a,Honey#f0a828+Berry jam#a82a58,Lemon#ffe45a|cinnamon cranberry nuts butter+apple anise walnut|One cake, one song, one very polite ghost.
60|fakebloodpasta|Beetroot fright pasta|Italy|pasta|hob|#e04a6a|Beetroot cream#d83a68,Garlic oil#e8c86a+Goat cheese#fff8ee,Walnut#b88a5a|beet feta walnut basil+garlic parmesan rosemary|Nobody was harmed. One beetroot was slightly offended.
86|midnightmousse|Midnight black mousse|Belgium|cheesecake|oven|#4a2430|Dark chocolate#3a1c10,Blackberry#5a2a58+Raspberry#e03a68,Moon cream#fff4d0|blackberry cherry star cookie+gold hazelnut petal|You can only see it when it wants to be eaten.`,'panmuerto soulcakes blacksesame midnightmousse');
tourD('haunt',`
3|foggypunch|Foggy graveyard punch|USA|goblet|*|#8ae05a|Lime#a8e04a,Apple#c8e070+Kiwi#8ac83a,Mint#8ad0a0|lime apple+mint gummy|The fog is free. The spooky music is extra.
30|nightmilk|Purple night milk|Philippines|tall|blender|#a06ad0|Purple yam#9a5ac8,Coconut#fffaf0+Blackberry#5a2a58,Vanilla#fff0c8|coconut blackberry+star marshmallow|Helps you sleep. Helps ghosts stay up.
70|candlecocoa|Candlelight cocoa|Ecuador|mug|kettle|#6a3420|Dark cocoa#4a2418,Cinnamon#b8642a+Orange#ff9a2e,Chili#d8301f|marshmallow cinnamon+orange chili|Lit by one candle. Blow and drink.`);
// ---- dishes: [name, shape, what happens after the catch (oven, face), first rank, dishes] ----
const F=PL_haunt.fam={
cookie:['Crypt cookies','cookie','oven',0,'Smiling Skullies|bonecookie|#f0b860;Witch Hat Snaps|cocoa|#b8662e;Bat Wing Biscuits|batbiscuit|#7a4428;Ghostly Gingerfolk|ginger|#c87830;Coffin Shortbread|butter|#f0c060;Pumpkin Crunchers|pumpkin|#e8882e;Spiderweb Wafers|webcream|#e8b878;Black Cat Crackers|sesame|#6a4a3a;Moonlit Macaroons|coconut|#f0c890;Creaky Door Cookies|walnut|#b8702e;Sugar Bone Bundle|bonecookie|#f8d090;The Last Cookie on Earth|gold|#ffb83a'],
soup:['Bubbling soups','soup','face',0,'Pumpkin Boo-llon|pumpkin|#f0862a;Swamp Spinach Slurp|spinach|#6aa83a;Eyes in Tomato|eyemozz|#e0402a;Mushroom Murmur|glowshroom|#b8864a;Beetroot Bloodless|beet|#c82a50;Corn of the Undead|corn|#f8b82e;Foggy Potato Moor|potato|#e8c878;Black Bean Bog|beans|#5a2e2a;Garlic for Brave Guests|garlic|#f0d8a0;Purple Potion Broth|nightplum|#8a4ab0;Carrot Cackle|carrot|#f0802a;Soup of Golden Whispers|gold|#ffb02e'],
cup:['Boo cakes','cupcake','face',2,'First Boo Cupcake|webcream|#fff0dc;Pumpkin Wig Cakes|pumpkin|#f8902e;Green Goo Gobblers|ectojam|#8ae04a;Blueberry Bats|blueberry|#7a6ae0;Cherry on a Grave|cherry|#e84a68;Marshmallow Phantom|marshmallow|#ffe8f0;Chocolate Chill|cocoa|#7a4428;Banana Banshee|banana|#ffd84a;Lemon Lurkers|lemon|#ffe04a;Rose Tombcakes|petal|#ff9ac0;Popping Poltergeists|popcandy|#6ad0f0;Golden Goosebump|gold|#ffc42e'],
pie:['Mummy pies','mummy','oven',5,'Mummy’s Apple Pie|apple|#e0a040;Wrapped Pumpkin Pie|pumpkin|#e8882e;Bandaged Berry Pie|raspberry|#d84a68;Mince Mystery Mummy|meatball|#c07a3a;Peach Pharaoh Pie|peach|#f8a050;Cheese Curse Pie|cheese|#f8b83a;Plum Tomb Tart|nightplum|#a04a90;Mushroom Mummy|mushroom|#c8924a;Cherry Sarcophagus|cherry|#c8304a;Lemon Linen Pie|lemon|#f8d048;Chicken in Bandages|chicken|#e0a048;Pie of the Golden Pharaoh|gold|#ffb82e'],
toast:['Haunted toasties','toast','face',9,'Ghost Cheese Melt|cheese|#ffb82e;Tomato Terror Toast|tomato|#e8482a;Mozzarella Spook|eyemozz|#ffd890;Egg in a Haunted House|egg|#ffc040;Creaky Ham Toast|ham|#f08a70;Avocado Apparition|avocado|#a8d050;Mushroom Moan|mushroom|#d8a058;Midnight Tuna Melt|tuna|#f0a070;Chili Chills Toast|chili|#e8502a;Honey Haunt|honey|#f8b02e;Olive Eyes Toast|olive|#d8b060;The Toast That Floats|gold|#ffc84a'],
finger:['Witch fingers','finger','oven',13,'Almond Nail Fingers|nuts|#f0b868;Cheesy Claws|cheese|#f8b03a;Garlic Grabbers|garlic|#f0c070;Pretzel Pinkies|pretzel|#b8642a;Sesame Snatchers|sesame|#d8984a;Chocolate Creepers|cocoa|#7a4428;Pepper Pointers|bellpep|#e0603a;Sausage Knuckles|sausage|#c8603a;Rosemary Reachers|rosemary|#d8b060;Berry Nail Biters|raspberry|#e0708a;Cinnamon Clutches|cinnamon|#c87a38;The Golden High Five|gold|#ffc040'],
pasta:['Spider noodles','noodle','face',18,'Spider on Spaghetti|olive|#e84a2a;Web of Alfredo|webcream|#ffe0a0;Eyeball Linguine|eyemozz|#e8502e;Squid Ink Shadows|squid|#4a3a5a;Pesto Swamp|basil|#8ab83a;Pumpkin Tangle|pumpkin|#f8983a;Glowing Mushroom Nest|glowshroom|#f0c868;Beet Cobweb|beet|#d83a68;Bacon Bat Carbonara|bacon|#f8c860;Chili Shivers|chili|#e0401e;Midnight Noodles|nightplum|#8a5ab8;Golden Spider’s Web|gold|#ffc02e'],
pump:['Stuffed pumpkins','pumpkin','oven',23,'Cheese Lantern|cheese|#f8902a;Rice and Raisin Lantern|rice|#f08a2e;Mushroom Glow Lantern|glowshroom|#e8882e;Sausage Grin|sausage|#e8782a;Apple Crumble Lantern|apple|#f89a3a;Spinach Snigger|spinach|#e8902e;Chestnut Chuckle|hazelnut|#e07a28;Bean Beamer|beans|#e8802a;Honey Hollow|honey|#ffa02e;Creamy Corn Cackle|corn|#ffa83a;Berry Blusher|cranberry|#f0702e;The Pumpkin King’s Cousin|gold|#ffaa2e'],
jelly:['Wobbling spectres','jelly','face',28,'Lime Wobbler|lime|#8ae04a;Strawberry Shiver|strawberry|#f85a6a;Grape Ghoul|grape|#a05ae0;Orange Ooze|orange|#ff9a2e;Blue Moon Blob|blueberry|#5a8af0;Ectoplasm Supreme|ectojam|#9af05a;Milk Phantom|coconut|#fff0e0;Lychee Lurker|lychee|#ffc8d8;Cherry Chiller|cherry|#e8304a;Mango Moaner|mango|#ffb02e;Gummy Graveyard|gummy|#ff7a5a;The Golden Quiver|gold|#ffc42e'],
wing:['Bat wings','wing','oven',34,'Classic Bat, It Is Chicken|chicken|#c8642a;Honey Hang-upsides|honey|#e8942e;Sticky Night Wings|nightplum|#6a3040;Garlic Flappers|garlic|#e0a850;Pepper Bat Attack|chili|#d8401e;Lemon Squeakers|lemon|#e8b040;Sesame Swoopers|sesame|#b86a30;Plum Vampire Wings|plum|#8a2a48;Cocoa Cave Wings|cocoa|#6a3420;Mustard Midnight|sunflower|#e0a828;Ginger Gliders|ginger|#d88a3a;Golden Batwing|gold|#ffb02e'],
tomb:['Graveyard cakes','tomb','face',40,'Here Lies Chocolate|cocoa|#7a4428;Rest in Peaches|peach|#ffa870;Carrot Crypt|carrot|#e8883a;Red Velvet Vault|cherry|#c8283a;Pistachio Plot|nuts|#a8c860;Cookie Crumb Cemetery|cookie|#8a5a34;Black Forest at Night|cherry|#5a2a2a;Coffee Coffin Cake|cbean|#8a5430;Matcha Mausoleum|pleaf|#98c050;Blueberry Burial|blueberry|#7a72d8;Banana Boneyard|banana|#f0c850;Here Lies Gold|gold|#ffb83a'],
pizza:['Web pizzas','pizza','oven',46,'Spiderweb Margherita|eyemozz|#e8482a;Pepperoni Peepers|pepperoni|#e0502a;Mummy Mozzarella|webcream|#f8a850;Olive Spider Swarm|olive|#e05a30;Pumpkin Patch Pizza|pumpkin|#f0902e;Mushroom Midnight|mushroom|#d8803a;Four Cheese Phantom|bluecheese|#ffc050;Garlic Grave|garlic|#f0b050;Beetle-free Pesto|basil|#98b840;Hot Hex Pizza|jalapeno|#e8601e;Pineapple, the True Horror|pineapple|#ffb02e;Pizza of a Thousand Eyes|gold|#ffa82e'],
ice:['Frozen screams','ice','face',52,'I Scream Vanilla|vanilla|#fff0c8;Mint Tomb Chip|mint|#8ae0b8;Purple Yam Phantom|taro|#b07ae0;Blood Orange Float|orange|#ff7a4a;Black Sesame Shade|sesame|#6a6078;Blueberry Boo Swirl|blueberry|#8a8af0;Ecto Pistachio|ectojam|#a8e060;Strawberry Shriek|strawberry|#ff7a90;Caramel Creep|honeycomb|#e8983a;Cookie Scream|cookie|#e8c8a0;Bubblegum Banshee|gummy|#ff9ad8;The Golden Gasp|gold|#ffd050'],
hot:['Mummy dogs','dog','oven',59,'Mummy Dog Junior|sausage|#d8703a;Cheesy Pharaoh Dog|cheese|#f0a030;Mustard Curse|sunflower|#e8a828;Kraut Crypt|kraut|#e0a860;Onion Tears Forever|onion|#d88a4a;Chili Tomb Dog|chili|#d8401e;Bacon Bandage|bacon|#d85a3a;Pickle Phantom Dog|pickle|#a8b040;Kimchi Coffin|kimchi|#e8502a;Garlic Ghoul Dog|garlic|#e0a050;Corny Mummy|corn|#f8b83a;Tut’s Golden Dog|gold|#ffb02e'],
apple:['Cursed apples','apple','face',66,'Red Curse Classic|apple|#d8202e;Green Witch Apple|ectojam|#7ad02e;Midnight Toffee|nightplum|#6a2a8a;Caramel Cauldron|honeycomb|#d8842a;Chocolate Hex|cocoa|#6a3420;Sprinkle Spell|sprinkle|#ff7aa0;Nutty Nightmare|peanut|#c87a30;Blue Lagoon Apple|blueberry|#4a7ae8;Coconut Snowghost|coconut|#fff0e0;Cinnamon Fire Apple|cinnamon|#e04a1e;Popping Apple|popcandy|#ff5ac0;The Queen’s Golden Apple|gold|#ffb82e'],
roast:['Cobweb roasts','roast','oven',73,'Creaky Castle Chicken|chicken|#d88a34;Tarantula Tomatoes|tomato|#e0482a;Dragon Bone Ribs|ribs|#a84a26;Phantom Ham|ham|#e07a50;Cauliflower Brain, Friendly|cauli|#f0d090;Purple Duck of Doom|duckm|#a04a4a;Meatloaf Monster|meatball|#b05a30;Garlic Fortress|garlic|#e8b860;Squash Creature|pumpkin|#f0902e;Salmon in a Shroud|salmon|#f88a5a;Mushroom Wellingtomb|mushroom|#d89a4a;Baron’s Golden Goose|gold|#ffb02e'],
tea:['Séance snacks','tea','face',80,'Cucumber Crypt Sandwiches|cucumber|#c8e090;Scones of Destiny|raspberry|#f0c070;Foggy Earl Tart|lavender|#c8a0e0;Whispering Eclairs|cocoa|#e0a050;Teacup Trifles|strawberry|#f87a88;Crystal Ball Mousse|jelly|#a8c8f8;Fortune Teller’s Buns|cookie|#e8b050;Lavender Levitators|lavender|#c0a0f0;Ouch-ja Biscuits|biscuit|#d8984a;Moon Crescent Rolls|moondrop|#f8c860;Lemon Medium|lemon|#ffe04a;The Golden Guest’s Tray|gold|#ffc83a'],
feast:['Midnight banquets','banquet','oven',88,'Table for the Invisible|webcream|#e8a048;Thirteen o’Clock Dinner|moondrop|#f0a83a;Haunted Ballroom Buffet|cherry|#d84a48;Dinner of the Lost Socks|carrot|#e88a3a;The Vampire’s Diet Plan|beet|#c83050;Dragon Under the Table|chili|#e0502a;Pirate Ghost Platter|shrimp|#f08a5a;The Whole Pumpkin Family|pumpkin|#f0902a;Moonrise Barbecue|ribs|#b85a30;Library Ghost’s Quiet Lunch|mushroom|#c89050;Phantom Opera Supper|petal|#e87a90;The Feast That Sets You Free|gold|#ffb82e']};
const l=[],T=PL_haunt.items={},cnt={};Object.keys(F).forEach((f,fi)=>F[f][4].split(';').forEach((q,i)=>{const[n,k,c]=q.split('|');l.push({f,n,k,c,rank:Math.round(F[f][3]+(i<4&&fi<2?0:i*(1.5+fi*.025)))})}));l.forEach(q=>{const id=q.f+(cnt[q.f]=(cnt[q.f]??-1)+1);T[id]={id,...q,v:Math.round((12+q.rank*.9+q.rank**2*.0072)*10)/10}});
// ---- ghosts: name|shape|colour|what they wear|favourite family|story. Five favourite meals and their spirit flies free ----
const FK=Object.keys(F);
PL_haunt.ghosts=`Lady Drizzle|sheet|#c8e0ff|umbrella|soup|She waited for the rain to stop. It was a very long rain.
Mister Creak|candle|#ffe0a8|monocle|cookie|He is the noise on the third stair. He is sorry about it.
Little Poppet|wisp|#ffc8e0|bow|cup|She only haunts birthdays, and only for the cake.
Barnaby Bones|bell|#e8f0d8|tophat|cookie|He forgot where he buried the treasure. It was biscuits.
Aunt Misty|sheet|#d8d0ff|glasses|soup|She knits scarves out of fog. They do not keep you warm.
Nibs|cat|#d8c8f0|bell|cup|Nine lives, and he used one to reach the butter.
The Tall Whisper|flame|#a8f0e0||soup|He has a secret. It is that he loves soup.
Button|wisp|#ffe8b0|cap|cookie|Lost a button in 1804 and is still looking.
Sir Rattlebottom|helmet|#d0d8e8|plume|pie|A brave knight. Then there was a banana peel.
Granny Gloom|sheet|#e0c8e8|bonnet|pie|She tells bedtime stories to the furniture.
Professor Foggle|book|#c8e8c0|glasses|toast|He is on the last page. He does not want it to end.
Pip and Pop|twin|#ffd0c0|bow|cup|They share one bed sheet and never agree on the door.
The Baker’s Echo|sheet|#fff0d0|chef|pie|Every morning at four you can still smell his bread.
Captain Saltsock|flame|#a8d8f8|pirate|toast|His ship went down. His lunch went with it.
Miss Violetta|flower|#e0b8f8|flower|finger|She pressed so many flowers that she became one.
Clunk|kettle|#e8d0c0||soup|He was a kettle all along. Nobody had the heart to tell him.
Old Tick|clock|#f0e0b0|monocle|finger|He is always five minutes late to the haunting.
Lulu Lace|sheet|#ffe0f0|veil|cup|She danced until dawn, and then forgot to stop.
Grumpkin|pumpkin|#ffb868|cap|pump|Carved with a frown. Inside he is all glow.
Whiskers the Second|cat|#e8e0d0|crown|pasta|King of the cellar. The mice voted.
Wick|candle|#f8d8f0|bow|toast|Afraid of the dark. It is awkward for a ghost.
Madame Séance|flower|#b8f0d0|veil|finger|People called her so often that she stayed.
The Left Sock|sock|#c8d0f8||cookie|The right one moved on. He is happy for them.
Doctor Shiver|sheet|#c0f0f0|glasses|pasta|He prescribes hot noodles for everything.
Bartholomew Boom|flame|#ffc8b0|tophat|finger|He tested fireworks. The last one was excellent.
Tilly Teardrop|drop|#a8d0ff|bow|jelly|She cries only when films end well.
Colonel Mustardseed|helmet|#f0e0a0|moustache|pasta|He is guarding a door that was moved in 1920.
The Pillow Thief|sheet|#f0f0ff|cap|cup|He only wanted one more minute of sleep.
Ophelia Page|book|#f0c8d8|flower|pump|She haunts one library book. It is overdue.
Humphrey Hum|bell|#c8f0d8|moustache|toast|He knows half a song. Please, how does it end?
Jelly Jemima|drop|#c8ffb0|bonnet|jelly|She wobbled through a wall and liked it.
The Chimney Boy|flame|#d0c8d8|cap|pie|He came for the view and stayed for the toast.
Count Napkin|sheet|#ffd8d8|moustache|pasta|He is a vampire only at weekends.
Moonbeam Mo|wisp|#fff4b8|crown|jelly|Fell off the moon. It was closer than it looks.
Violet Violin|flower|#d0b0ff|bow|wing|You can hear her play when the wind is polite.
Mouse in Armour|helmet|#e0c8b8|plume|wing|He defended the last crumb.
Bubbles|drop|#b0f0ff|glasses|jelly|A very long bath, with excellent foam.
The Lost Tourist|sheet|#d8f0b8|camera|pizza|The map said “shortcut”.
Auntie Clockwork|clock|#e8c8d8|bonnet|tomb|She winds herself up every Sunday.
Smudge|cat|#a8a0b8|flower|wing|A black cat with bad luck of his own.
Ferdinand Flicker|candle|#ffd0a0|tophat|tomb|He lights the way. Often the wrong way.
Rosie Rattle|sheet|#ffc8c8|veil|wing|Her chains are plastic. The real ones were heavy.
Uncle Umbra|flame|#b0a8d8|monocle|tomb|He is your shadow at midnight. He waves.
Sleepy Hollis|pumpkin|#ffd090|cap|pump|He dozed off in a pumpkin field one October.
The Duchess of Dust|sheet|#e8e0d0|crown|ice|Nobody has sat on her chair for two hundred years.
Peppermint Patter|sock|#c8f8e0|bell|ice|Footsteps upstairs? That is only her tap class.
Inspector Hush|sheet|#b8c8e0|cap|pizza|One case left: who ate the last slice?
Fig and Newtonia|twin|#e0c0f0|flower|ice|Two sisters, one invisible carriage.
Kettlewhistle|kettle|#c8e0f0|bonnet|hot|She screams when happy. She is happy a lot.
Baron von Snack|helmet|#f8d0e8|moustache|hot|He built a castle just for the pantry.
Wendy Webster|flower|#f0f0f8|glasses|pizza|The spiders taught her to crochet.
Ghost of Lunch Past|bell|#f8e8c0|chef|hot|You left half a sandwich once. He remembers.
The Stage Hand|sock|#e0e0f0|tophat|apple|He still opens the curtain. There is no theatre.
Little Lantern Lee|candle|#ffb8a0|bow|apple|He waits at the window until everybody is home.
Queen Hazel the Hollow|sheet|#e0f0c0|crown|apple|She hid her crown in a tree. The tree moved.
Bat Bertram|cat|#c8b0e0|tophat|roast|Truly a cat. He insists on bat.
Madam Midnight|clock|#b8b8f0|veil|roast|She steals exactly one second from every clock.
Sir Loin|helmet|#ffc8b0|plume|roast|Fought a dragon for its barbecue recipe.
The Quiet Pianist|sheet|#d0e8ff|bow|tea|He plays only the notes you almost hear.
Miss Fortune|flower|#ffe0b0|crown|tea|She sees the future. It has scones in it.
Grandfather Fog|clock|#d8e8e0|moustache|tea|He came in with the mist and brought his chair.
The Forgotten Guest|sheet|#ffffff|flower|feast|There was one plate too few, once. Never again.
Nobody|drop|#e8e0ff||feast|“Who is there?” Nobody. He is always polite about it.
The First Cook|flame|#ffe090|chef|feast|She built this kitchen. She only wants to taste it once more.`.split('\n').map((q,i)=>{const[n,b,c,w,f,s]=q.split('|');return{n,b,c,w,f,s,rank:i<7?0:Math.round((i-6)*1.75)}});
// ---- potions: name|colour|second colour|what it does ----
PL_haunt.fx=[['Ghost light','Ghosts stay visible','eye'],['Sleepy fog','Ingredients run slowly','snail'],['Calm','Every guest feels better','heart'],['Gold dust','Everything pays a third more','coin'],['Moonshine','All candles light up','flame'],['Giggles','The oven is happy for a while','grin']];
PL_haunt.potions=`Glimmer Gulp|#8af0e0|#fff0a0|0
Snail Syrup|#a8d84a|#e8f8a0|1
Lullaby Lemonade|#ffe04a|#fff8c0|2
Lucky Penny Potion|#f0a82e|#fff0a0|3
Candle Cordial|#ff9a4a|#ffe88a|4
Tickle Tonic|#ff8ac0|#ffd8f0|5
Window Wash|#a8d8ff|#ffffff|0
Molasses Mist|#a8642a|#e8b060|1
Warm Blanket Brew|#e87a5a|#ffd0a0|2
Pirate’s Pocket|#d8842a|#ffd84a|3
Firefly Fizz|#c8f04a|#fffbb0|4
Chuckle Juice|#ff7a5a|#ffc84a|5
Boo-be-gone Backwards|#b88af0|#e8d8ff|0
Slow Motion Potion|#6a9ae0|#c8e0ff|1
Grandma’s Hug|#ffa8b8|#fff0e0|2
Dragon’s Small Change|#e8502a|#ffc02e|3
Sunrise in a Jar|#ffb04a|#ff7a8a|4
Snort and Giggle Punch|#a83a6a|#ff9ac0|5
Clear as Midnight|#5a4ab8|#a8b8ff|0
Honey Trap|#ffb82e|#ffe8a0|1
Purring Elixir|#d8a0e8|#ffe0f8|2
Midas Milk|#ffd86a|#fffbe0|3
Lighthouse Lemonade|#6ad0e8|#fff8a0|4
Knock-knock Nectar|#8ae08a|#f0ffb0|5
Monocle Mixture|#c8b08a|#f8f0d8|0
Seven League Yawns|#8a8ad8|#d8d0ff|1
Friendship Fondue|#ffc85a|#ff8a6a|2
Tax Return Tincture|#7ab87a|#f8e08a|3
Star Soup Shot|#4a4a9a|#ffe88a|4
Grin Juice|#5ad0b0|#ffd0e8|5
Second Sight Syrup|#e85a8a|#a8f0ff|0
Treacle Time|#7a4428|#d89a5a|1
Sorry Potion|#a8c8f8|#ffc8d8|2
Rainbow’s End|#ff6a8a|#8ae0ff|3
Thousand Wicks|#ff8a2e|#fff0c0|4
Banana Peel Extract|#ffe04a|#a8702a|5
Ghost Mirror|#d8f0f8|#c8a0f0|0
Bubble Sleep|#8ad8f8|#ffd8f8|1
Homecoming|#f88a6a|#ffe8b0|2
Philosopher’s Lunch|#e8b02e|#a8e07a|3
The Moon, Bottled|#f0f0ff|#ffe68a|4
Last Laugh|#c84ae0|#ffb0f8|5`.split('\n').map((q,i)=>{const[n,c,c2,e]=q.split('|'),seq=[];for(let j=0;j<Math.min(7,3+Math.floor(i/7));j++)seq.push((i*7+j*5+(i>>1)*j)%3===0||j===0&&i%2?-1:1);if(seq.every(v=>v===seq[0]))seq[1]=-seq[0];return{n,c,c2,e:+e,seq,rank:Math.round(i*2.4)}});
// [name, what changes, ingredient speed, candle speed, pay, fading, favourite steps, oven patience, cutlery, patience]
PL_haunt.moons=[['New moon','Candles burn faster, everything pays more',1,1.5,1.2,1,1,1,1,1],['Waxing crescent','Ingredients are sleepy',.65,1,1,1,1,1,1,1],['Half moon','The oven is in a fine mood',1,1,1,1,1,2.2,1,1],['Waxing moon','Candles burn slowly',1,.6,1,1,1,1,1,1],['Full moon','Everything runs wild, favourite meals count double',1.4,1,1.12,1,2,1,1.6,1],['Waning moon','Ghosts are easier to see',1,1,1,.45,1,1,1,1],['Last half moon','The cutlery sleeps',1,1,1,1,1,1,0,1],['Old crescent','Ghosts have all the time in the world',1,1,1,1,1,1,1,.7]];
WD.haunt={name:'Haunted kitchen',ranks:['Guest of the house','Candle keeper','Runaway catcher','Friend of the oven','Cobweb duster','Potion stirrer','Ghost whisperer','Butler of the beyond','Midnight chef','Lord of the manor','The one they came back for'],
 jobs:{grab:'Catches runaways',wick:'Lights candles',bake:'Looks after the oven',brew:'Stirs the cauldron',calm:'Listens to old stories'},
 ups:{oven:['Bigger belly','More dishes in the oven',growth(500,2.7,5),l=>1+l+(l?' dishes':' dish'),'s:stove'],chairs3:['More chairs','More ghosts at the table',growth(320,2.3,4),l=>4+l+' chairs','s:seat'],cage:['Longer arms','More orders started at once',growth(420,2.8,4),l=>2+l+' orders','s:net'],net:['Quiet slippers','Ingredients run more slowly',growth(220,1.85,12),l=>'−'+l*4+'% speed','snail'],
  wax:['Beeswax','Candles burn longer',growth(180,1.9,10),l=>'+'+l*12+'% burning time','s:candle'],ladle2:['Silver ladle','Stirring goes faster',growth(240,1.9,10),l=>'+'+l*7+'% stirring','s:pot'],vials:['Potion shelf','More potions in store',growth(300,2.2,5),l=>3+l+' bottles','s:bottle'],veil:['Friendly mirrors','Ghosts fade away less often',growth(260,1.9,10),l=>'−'+l*5+'% fading','s:mirror'],
  sugar2:['Spooky sugar','Every dish is worth more',growth(300,1.75,20),l=>'+'+l*4+'% money','bonecookie'],silver:['Silver drawer','Caught cutlery tips more',growth(200,2,8),l=>'+'+(3+l)+' coins, growing with rank','spinach'],humour:['Book of oven jokes','The oven stays happy longer',growth(280,1.95,10),l=>'+'+l*10+'% good mood','star'],memory:['Old photo album','Favourite meals pay more',growth(350,2,10),l=>'+'+(20+l*5)+'% for favourites','cookie'],
  timer:['Kind egg timer','Dishes stay perfect for longer',growth(240,1.9,10),l=>(4+l*.5).toFixed(1)+' seconds','egg'],lull:['Music box','Ghosts wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','moondrop'],lock:['Servants’ stairs','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Longer midnight','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('haunt',`Quickpaw|cat|#c8b8d8|grab|I was born to pounce on parsnips.
Matchstick May|mouse|#ffd0a0|wick|One little flame for you, one for you…
Oven Mitt Otto|bear|#f0b0a0|bake|We talk about its feelings. Every day.
Swirly|frog|#a8e0a0|brew|Left, right, left. Or was it right?
Old Nan Hollow|bunny|#e8e0f0|calm|Tell me everything, dear. I have eternity.
Lasso Lou|bunny|#e8c8a0|grab|Got you, you naughty onion.
Gleam|cat|#fff0b8|wick|I dust the dark away.
Crumb|panda|#f4e8f8|bake|If it growls, scratch behind the chimney.
Bubble Bea|mouse|#b8d8f0|brew|It turned purple. I think that is good.
Pounce|frog|#c0d880|grab|Hop. Catch. Hop.
Father Flicker|bear|#d8a888|wick|I count candles instead of sheep.
Sooty|cat|#8a7a90|bake|I live in the chimney. It is cosy.
Stella Stirling|bunny|#ffc8d8|brew|My great-grandmother stirred this same pot.
Patience|panda|#e0f0e8|calm|I once waited for a ghost to finish a yawn.
Midnight Milo|cat|#6a5a88|grab|You will not even see me. The carrot did not.
The Butler|frog|#b0c0b0|bake|The oven and I have an understanding.`),
 slots:slotList('stove:Ovens:2.6,pot:Cauldrons:2.3,candle:Candles:1.2,seat:Chairs:2,mirror:Mirrors:1.5,bottle:Potion bottles:1.1,net:Catching nets:1,plate:Plates:1.3,portrait:Portraits:1.4,wall:Walls:2.4,floor:Floors:2,apron:Night clothes:1.5')};
STICK.push(['hauntcatch','Runaway ingredients caught',[10,150,800,4000,16000]],['hauntfree','Spirits set free',[1,8,20,40,64]],['hauntbrew','Potions stirred',[1,30,200,1000,4000]],['hauntsilver','Haunted cutlery tamed',[5,60,300,1500]],['hauntoven','Times you cheered up the oven',[5,60,300,1500]],['hauntkinds','Different potions stirred',[3,10,24,PL_haunt.potions.length]]);
}
