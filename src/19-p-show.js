// ---------- cooking show: dishes for the cameras, judges, rival chefs, trophies ----------
const PL_show={};
{
MODES.show=['Cooking show',138,'Mystery basket, moody judges, blinking cameras. Smile!'];WKEYS.push('show');
tour('show',`
1|pilotpasta|Pilot episode pasta|Italy|pasta|hob|#ffc868|Tomato#d8432a,Brown butter#d8a050+Pesto#6f9c3c,Lemon cream#ffeaa0|garlic basil tomato parmesan+shrimp chili truffle|The first take was burnt. This is take two.
7|flambecrepe|Flaming orange crêpe|France|pancake|grill|#f0b860|Orange butter#ff9a2e,Caramel#d08a3a+Vanilla#fff0c8,Chocolate#5a2e18|orange butter vanilla petal+icecream nuts mint|Please stand behind the yellow line.
16|basketstew|Mystery basket stew|Trinidad|stew|hob|#c8582a|Surprise#b83a68,Gravy#6a3a20+Coconut#fffaf0,Chili#d8301f|pumpkin peanut beans chili+gummy lobster fig|Four things that never met before tonight.
28|onebite|One perfect dumpling|Japan|dumpling|hob|#ff9a70|Soy#5a2e18,Yuzu#f8e04a+Miso#c88a4a,Truffle#e0cfa0|tuna shiso roe cucumber+uni gold scallop|The judges talked about it for eleven minutes.
44|cliffhanger|Cliffhanger soufflé|France|cupcake|oven|#ffd070|Cheese#ffc84a,Chive cream#dcecb0+Chocolate#5a2e18,Raspberry#e03a68|egg cheese butter scallion+truffle spinach crab|Will it rise? Find out after the break.
64|finalesteak|Grand finale steak|USA|cutlet|grill|#c8703a|Secret sauce#f0803a,Mustard#e8b830+Blue cheese#d8e0f0,Smoky#8a3a1c|cheese onion lettuce bacon+truffle egg avocado|It needs a round of applause and a bib.
90|trophyc|Trophy cake|Austria|cheesecake|oven|#ffd050|Gold glaze#ffc83a,Vanilla#fff0c8+Cherry#c82848,Dark chocolate#3a1c10|gold cherry whip strawberry+star honeycomb petal|You can win it and you can eat it. Not both.`,'flambecrepe trophyc');
tourD('show',`
4|greenroom|Green room cooler|Canada|mason|*|#a8e080|Kiwi#8ac83a,Mint#8ad0a0+Apple#d0e070,Lime#c8e06a|kiwi mint+apple cucumber|For the nerves before the cameras roll.
36|applausefizz|Applause fizz|Brazil|tall|shaker*|#ffb84a|Passion#ffc42e,Pineapple#ffd83a+Cherry#c82848,Coconut#fffaf0|passion cherry+umbrella pineapple|Clap once to make it sparkle.
76|standingo|Standing ovation|Spain|coupe|*|#ff6a8a|Red orange#ff5a3a,Rose#f0a0b4+Gold dust#ffd84a,Vanilla#fff0c8|orange petal+gold star|You may only drink it standing up.`);
// family: [name, plate, hand jobs, first rank, rank step, dishes: name|main thing|second thing|colour]
const F={
pasta:['Twirled pasta','nest','stir pick show_plate',0,5.2,'Cacio e Pepe Twist|parmesan|cbean|#ffd880;Carbonara Close-up|bacon|egg|#ffd060;Vongole on Air|clam|garlic|#f8d890;Beet Tagliolini|beet|bluecheese|#e8488a;Squid Ink Drama|squid|chili|#5a4a5a;Lemon Linguine Live|lemon|shrimp|#ffe070;Pumpkin Pappardelle|pumpkin|walnut|#ffa038;Pesto Trofie|basil|potato|#a8c850;Amatriciana Replay|tomato|bacon|#e8502a;Truffle Tajarin|truffle|egg|#f8d068;Golden Angel Hair|gold|lobster|#ffcc48'],
burger:['Stacked things','stack','stack pick show_plate',1,5.4,'Triple Smash Tower|cheese|onion|#b86030;Crispy Fish Bun|herring|pickle|#e8a848;Halloumi Skyscraper|paneer|tomato|#f0c060;Lamb Slider Trio|lambroll|mint|#b05a30;Beet Burger Blush|beet|feta|#c83a60;Ramen Bun Stack|egg|scallion|#e8a040;Portobello Decker|mushroom|spinach|#a87040;Kimchi Smash|kimchi|bacon|#e05a2a;Lobster Bun Deluxe|lobster|butter|#f07848;Jackfruit Mountain|pineapple|slaw|#d88a40;The Leaning Lunch|avocado|egg|#98b848'],
soup:['Poured soups','pour','show_plate hold pick',3,5.4,'Pea Velvet|peas|mint|#90c850;Roast Tomato Curtain|tomato|basil|#f0502a;Pumpkin Spotlight|pumpkin|seeds|#ff9a30;Corn Chowder Cascade|corn|bacon|#ffd050;Beet Borscht Swirl|beet|egg|#d02a60;Miso Close-up|tofu|nori|#d8a050;Lobster Pour|lobster|butter|#ff8248;Carrot and Ginger Sunrise|carrot|ginger|#ff9838;Leek and Potato Hush|leek|potato|#c8d880;Coconut Thunder|coconut|chili|#ffc870;Mushroom Fog|mushroom|truffle|#c89050'],
taco:['Street food stars','fold','pick glaze show_plate',5,5.4,'Al Pastor Spin|pineapple|onion|#f0a040;Baja Fish Wave|herring|lime|#f0c060;Arepa Reveal|corn|beans|#ffd060;Bao Wow|duckm|cucumber|#ffe8c0;Dosa Horn|potato|chili|#e8a848;Gyro Pocket Rocket|lambroll|feta|#e0a050;Banh Mi Moment|radish|cucumber|#e8b060;Birria Dunk|beefroll|onion|#c84a20;Kati Roll Express|egg|onion|#e8a040;Korean Taco Fusion|kimchi|beefroll|#e86a30;Injera Wrap Party|beans|spinach|#c89868'],
sear:['Seared bites','trio','flip glaze show_plate',7,5.4,'Scallops in Spotlight|scallop|peas|#ffd090;Prawns on Cue|shrimp|garlic|#ff8a58;Tofu with a Tan|tofu|sesame|#f0b050;Foie-less Figs|fig|walnut|#b84a60;Halloumi Encore|paneer|honey|#ffc850;Octopus Solo|octopus|potato|#d85a5a;Cauliflower Steaklets|cauli|nuts|#f0c060;Tuna Tataki Trio|tuna|sesame|#d8485a;Pineapple Caramel Coins|pineapple|chili|#ffb830;Crab Cake Quartet|crab|corn|#f0a048;Duck Breast Duet|duckm|cherry|#b85030'],
egg:['Egg tricks','sunny','beat flip show_plate',9,5.4,'Omurice Split|egg|rice|#ffd040;Shakshuka Volcano|tomato|egg|#e85028;Eggs in Purgatory Live|chili|egg|#e04020;Soft Egg on Asparagus|asparagus|egg|#a8c850;Tamago Tower|tamago|nori|#ffc840;Turkish Eggs Glow|egg|chili|#ffd8a0;Spanish Tortilla Flip|potato|onion|#f0b838;Scotch Egg Secret|sausage|egg|#c8783a;Quail Egg Constellation|qegg|star|#ffe090;Egg Foo Wow|cbean|shrimp|#f0b040;Cloud Egg Weather|egg|scallion|#fff0c0'],
crunch:['Crunch time','crisp','cut catch show_plate',11,5.4,'Buttermilk Thunder Chicken|chicken|honey|#d88830;Tempura Orchestra|aubergine|shrimp|#f0c058;Arancini Applause|rice|cheese|#e09838;Karaage Countdown|chicken|lemon|#c87828;Falafel Fireworks|chickpea|mint|#a87038;Onion Bhaji Blast|onion|chili|#d88a28;Panko Avocado|avocado|lime|#c8b848;Corn Rib Rhythm|corn|chili|#ffc030;Pickle Chip Panic|pickle|garlic|#a8b040;Coconut Prawn Pop|shrimp|coconut|#f8c068;Loud Lotus Chips|lotus|sesame|#e8b868'],
curry:['Spice bombs','bowl','pick stir show_plate',13,5.4,'Butter Chicken Bravo|chicken|butter|#f08838;Katsu Curry Cut|chicken|carrot|#d88a30;Panang Pow|beefroll|peanut|#e06a30;Vindaloo Warning|chili|potato|#d83a1a;Green Curry Gasp|basil|aubergine|#98c048;Goan Prawn Fever|shrimp|coconut|#f08840;Jungle Curry Jump|chili|cbean|#c8582a;Paneer Tikka Topspin|paneer|bellpep|#f0803a;Pumpkin Laksa Loop|pumpkin|shrimp|#ff9838;Black Garlic Dal|beans|garlic|#a86a30;Reaper Roulette|reaper|honey|#e02a18'],
steak:['Sliced and fanned','fan','flip hold cut',15,5.4,'Bavette Fan|beefroll|scallion|#a84a28;Duck in Three Acts|duckm|orange|#b85a28;Pork Belly Spotlight|bacon|apple|#d88a48;Lamb Rack Line-up|lambroll|rosemary|#b05030;Miso Aubergine Fan|aubergine|sesame|#8a4a58;Tuna Steak Snapshot|tuna|cucumber|#c84858;Brisket on Tape|brisket|pickle|#7a3a20;Chicken Roulade Reel|chicken|spinach|#e0a058;Short Rib Slow Motion|ribs|carrot|#9a4420;Celeriac Steak Surprise|taro|butter|#e0b070;Wagyu Hush|beefroll|gold|#c0503a'],
roll:['Rolled and wrapped','rolls','layer cut show_plate',17,5.4,'Rainbow Dragon Roll|salmon|avocado|#ff8a58;Summer Roll Window|shrimp|mint|#d8f0c0;Eel Slide|eel|cucumber|#a85a28;Spicy Tuna Spiral|tuna|chili|#e84a58;Gimbap Close-up|ham|egg|#f0c058;Cabbage Roll Ballet|napa|meatball|#c8d870;Beef Negimaki|beefroll|scallion|#a84828;Aubergine Involtini|aubergine|cheese|#a05068;Crab Stick Encore|crabstick|tobiko|#ff7048;Mango Cream Roll|mango|whip|#ffb830;Caterpillar Express|avocado|eel|#90c048'],
dump:['Folded parcels','parcel','knead pick show_plate',19,5.4,'Soup Dumpling Suspense|crab|ginger|#ffe0a8;Ravioli With a Secret|egg|spinach|#ffd878;Gyoza Skirt Reveal|chicken|napa|#f0b858;Crystal Har Gow|shrimp|bokchoy|#ffd8c8;Potato Pierogi Pinch|potato|onion|#ffdc98;Beetroot Manti|beet|feta|#e85a88;Samosa Spin|peas|potato|#e8a040;Tortellini Telegram|ham|cheese|#ffcf70;Mushroom Purses|mushroom|leek|#e0b068;Momo Mystery|bluecheese|walnut|#f8e0a8;Chocolate Wonton Wink|cocoa|banana|#c07a40'],
salad:['Edible gardens','garden','cut pick show_plate',4,5.6,'Burrata Garden|tomato|basil|#fff0d8;Panzanella Patch|tomato|wheat|#f0683a;Carrot in Its Soil|carrot|cocoa|#ff9030;Som Tam Tempest|mango|peanut|#ffb040;Fig and Feta Lawn|fig|feta|#b84868;Beet Mosaic|beet|walnut|#d02a68;Radish Butterflies|radish|butter|#ff8aa0;Caesar Remix|lettuce|parmesan|#a0cc50;Watermelon Feta Tiles|melon|feta|#ff6a68;Seaweed Tide Pool|nori|cucumber|#58a078;Flower Bed Deluxe|petal|goat|#ffa8c0'],
fire:['Fire dishes','flame','hold show_flame glaze',22,5.4,'Bananas Foster Whoosh|banana|butter|#ffc040;Cherries Jubilee|cherry|icecream|#d02848;Saganaki Opa|cheese|lemon|#ffb830;Torch-kissed Mackerel|herring|ginger|#c88858;Flaming Wok Greens|bokchoy|garlic|#80b840;Crepes on Fire|orange|butter|#ffa030;Smoky Campfire Trout|salmon|rosemary|#ff8050;Peppercorn Blaze|beefroll|cbean|#b04a20;Burning Mango|mango|chili|#ffa828;Torched Marshmallow Peak|marshmallow|cocoa|#ffe0b0;Dragon’s Breath Prawns|shrimp|reaper|#ff5a30'],
rice:['Spoon food','spoon','stir hold show_plate',24,5.4,'Saffron Risotto Slow Pan|scallop|lemon|#ffb820;Mushroom Congee Calm|mushroom|scallion|#f0d8a0;Paella Under Pressure|shrimp|peas|#f8b030;Arroz Negro|squid|garlic|#5a4a58;Coconut Sticky Rice Star|mango|coconut|#ffc040;Barley and Beet Rhythm|beet|feta|#d83a70;Truffle Polenta Pour|truffle|corn|#ffd050;Bibimbap Sizzle|egg|carrot|#f0a040;Jollof Jackpot|tomato|chili|#e85a28;Crispy Tahdig Flip|pom|butter|#f0b838;Gold Leaf Congee|gold|egg|#ffd868'],
choc:['Chocolate drama','dome','layer glaze show_plate',0,6,'Molten Heart|cocoa|raspberry|#6a2e18;Salted Caramel Collapse|cocoa|honey|#8a4420;Black Forest Close-up|cherry|cocoa|#7a2030;White Chocolate Snowfall|whip|raspberry|#ffeccc;Hazelnut Mirror Dome|hazelnut|cocoa|#8a5028;Mint Curtain|mint|cocoa|#58a888;Orange Bitter Ending|orange|cocoa|#d87028;Chili Chocolate Dare|chili|cocoa|#7a2a18;Passion Truffle Bomb|passion|cocoa|#f0a828;Mocha Plot Twist|cinnamon|cocoa|#7a4a28;Gold Bar Heist|gold|cocoa|#ffc030'],
ice:['Frozen tricks','scoop','beat hold show_plate',8,6,'Smoking Berry Sorbet|raspberry|mint|#f04a7a;Dry Ice Mojito Scoop|lime|mint|#b8e870;Instant Nitro Vanilla|vanilla|honey|#ffe8a8;Snow Egg|coconut|mango|#ffecc8;Matcha Avalanche|pleaf|cbean|#98c858;Yuzu Snowball|lemon|petal|#ffe860;Peach Bellini Granita|peach|raspberry|#ffa070;Olive Oil Gelato Gamble|olive|orange|#d8d878;Baked Alaska Under Lights|strawberry|whip|#ffc8a0;Black Sesame Moonrise|sesame|cotton|#8a8098;Dragon Fruit Blizzard|dragonfruit|kiwi|#ff5aa8'],
rise:['Rise and pray','rise','beat layer hold',26,5.6,'Cheese Soufflé Cliffhanger|cheese|scallion|#ffc040;Raspberry Soufflé Sigh|raspberry|whip|#f05a7a;Dutch Baby Balloon|blueberry|lemon|#f0b040;Popover Pop|butter|rosemary|#e8a038;Yorkshire Giants|beefroll|onion|#d89038;Japanese Jiggle Cake|egg|honey|#ffd060;Gougère Gang|cheese|garlic|#f0b048;Chocolate Soufflé Finale|cocoa|cherry|#7a3a20;Pistachio Rise|nuts|raspberry|#b8c860;Spinach Soufflé Sprint|spinach|feta|#90b048;Passion Cloud|passion|banana|#ffc040'],
fruit:['Fruit art','art','cut trace show_plate',21,5.8,'Melon Swan|melon|grape|#ff8a68;Pineapple Boat|pineapple|kiwi|#ffc830;Mango Hedgehog|mango|coconut|#ffb028;Strawberry Roses|strawberry|petal|#f0405a;Apple Phoenix|apple|cinnamon|#e8583a;Kiwi Mandala|kiwi|blueberry|#98c840;Orange Lantern Trick|orange|anise|#ff9820;Poached Pear Portrait|pear|vanilla|#e8c060;Lychee Pearl Shell|lychee|raspberry|#ffc8c0;Pavlova in Plain Sight|passion|whip|#ffeccc;Star Fruit Galaxy|starfruit|blackberry|#ffe048'],
desk:['Desk to dessert','slice','knead layer show_plate',28,5.6,'Upside-down Pineapple|pineapple|cherry|#ffb830;Lemon Tart Smash|lemon|whip|#ffe050;Tiramisu Take Five|cocoa|whip|#c08a50;Basque Burnt Edges|cheese|cherry|#e0a050;Opera in Six Layers|cbean|cocoa|#7a4a28;Honey Cake Countdown|honey|walnut|#e8a838;Matcha Mille Crêpe|pleaf|strawberry|#a0c858;Banoffee Blooper|banana|honey|#f0c050;Carrot Cake Comeback|carrot|walnut|#e08a38;Raspberry Mirror|raspberry|petal|#f03a68;Peanut Butter Punchline|peanut|jelly|#d89038'],
mad:['Mad science','mad','show_flame beat show_plate',60,4.6,'Cola Caviar|ring|lemon|#a84a28;Edible Cloud|cotton|star|#ffc0e0;Spaghetti Made of Peach|peach|basil|#ff9a58;Popping Candy Prawn|shrimp|popcandy|#ff7a68;Bacon Fog in a Jar|bacon|honey|#d86a40;Transparent Pumpkin Pie|pumpkin|whip|#ffa838;Gravity-free Trifle|jelly|strawberry|#ff6a98;Cheese That Hums|bluecheese|honeycomb|#f0d8a0;Backwards Breakfast|egg|icecream|#ffc850;Lightning in a Lychee|lychee|rocket|#a8b0ff;The Unnameable Orb|dragonfruit|gold|#c060e0']};
const ali={goat:'cheese'},O={};Object.keys(F).forEach(f=>F[f][5].split(';').forEach((q,i)=>{const[n,k,k2,c]=q.split('|'),r=Math.min(112,Math.round(F[f][3]+i*F[f][4]));O[f+i]={id:f+i,f,n,k,k2:ali[k2]||k2,c,s:F[f][1],i,rank:r,v:Math.round(12*(1+r*.075+r*r*.0006)*10)/10}}));
PL_show.items=O;PL_show.fams=F;
// judges: name | animal | colour | loves | dislikes | how strict (0 kind, 1 fair, 2 strict) | what they say
PL_show.judges=`Dame Crumbleton|cat|#e8d0e8|pasta|crunch|1|I have eaten in every room of every castle.
Big Tuck|bear|#c89a78|burger|salad|0|Is there more of it? That is my whole review.
Professor Sip|mouse|#d8d0c0|soup|fire|1|Temperature is a flavour, my dear.
Lady Vinegar|frog|#b8d8a0|salad|choc|2|Sour is honest.
Sunny Side Sue|bunny|#ffe090|egg|steak|0|Breakfast is a state of mind!
Count Crunchula|panda|#e0d8e8|crunch|soup|1|If I cannot hear it, I cannot rate it.
Chili Chandra|cat|#ff9a70|curry|ice|1|I am not crying. That is applause from my eyes.
Old Smoke|bear|#a89088|fire|rise|2|I remember when fire was new.
Miss Meringue|bunny|#ffd8e8|rise|burger|1|Whisper to it. It can hear you.
Sir Sirloin|bear|#c87a60|steak|fruit|2|Hm. Hm? Hm!
Tilda Taco|frog|#a8e0b0|taco|dump|0|I judge with both hands.
Folded Fred|mouse|#e0c8a8|dump|taco|1|Eighteen pleats. I count.
The Velvet Spoon|cat|#c8a0d0|choc|roll|2|Darkness, but make it dessert.
Frosty Fiona|bunny|#c8ecff|ice|curry|1|Brrr-avo.
Captain Maki|frog|#80c8c0|roll|desk|1|A good roll holds together. So must we.
Grandpa Ladle|bear|#d8c8b8|rice|mad|0|In my day the judges washed up.
Sizzle Sam|panda|#ffe8d0|sear|soup|1|Give me ten seconds of silence and a hot pan.
Petunia Peel|mouse|#ffc8b0|fruit|fire|0|You carved this? With those paws?
Baron Batter|cat|#f0d090|desk|egg|2|The layers must agree with one another.
Doctor Fizz|frog|#a8f0e0|mad|pasta|0|Will it explode? Please say yes.
Whispering Wanda|mouse|#d0c8f0|rice|burger|2|…good.
Twice Tasted Theo|panda|#f0f0e0|taco|rise|1|Once for me, once for the notes.
Critic Noir|cat|#9088a8|steak|jelly|2|The night was dark. So was the gravy.
Bubbly Bea|bunny|#ffb0d0|choc|salad|0|TEN! Oh wait, I have not tasted it yet!
Admiral Anchovy|frog|#88a8d8|sear|desk|2|I have sailed for less than this sauce.
The Silent Panda|panda|#ffffff|dump|crunch|2|(raises one eyebrow)
Queen Umami|cat|#ffc870|soup|ice|2|I am looking for the fifth taste. And the sixth.
The Moon Palate|bunny|#e8e0ff|mad|steak|2|On the moon we have only cheese. I have grown picky.`.split('\n').map((q,i)=>{const[n,a,c,l,h,s,say]=q.split('|');return{n,a,c,l,h:h==='jelly'?'ice':h,s:+s,say,rank:i<4?0:Math.round((i-3)*3.6)}});
// rival chefs: name | animal | colour | best at | trick | line. They get better down the list
PL_show.rivals=`Wobbly Walter|mouse|#e8d8c8|egg|salt|I cooked for my goldfish once. He is fine.
Panini Pete|bear|#e0b088|burger|salt|Press it. Press it more.
Nervous Nora|bunny|#ffe0e8|pasta|lights|Is it on? Are we on? Hello?
Splashy Stan|frog|#90d8b0|soup|goose|Aprons are for cowards.
Dill Dillinger|cat|#b8d090|salad|salt|Guess the herb.
Captain Crisp|panda|#f0e0c8|crunch|fire|Oil is just warm water with ambition.
Saucy Sasha|cat|#f0a0a0|curry|lights|I do not measure. I feel.
Knuckles McDough|bear|#d8b890|dump|goose|I named every one of these dumplings.
The Garnish Twins|mouse|#d0f0c0|garden|salt|One leaf left. No, right. No, left.
Flash Fernando|frog|#ffb870|fire|fire|Done! Next! Done!
Tart Tamara|bunny|#ffd070|desk|lights|Sweet on the outside.
Wok Willow|panda|#d8e8e0|rice|fire|My wok has its own birthday.
Cool Kasper|frog|#b0e0ff|ice|lights|Chill. That is the recipe.
Madame Mille|cat|#e8c8f8|rise|goose|A thousand layers and I remember all of them.
Slicer Sid|mouse|#c8c8d0|steak|salt|Blink and the onion is gone.
Taco Tornado|bear|#ffc060|taco|goose|I spin, therefore I salsa.
Lola Lacquer|bunny|#ff98a8|sear|fire|Shiny food for shiny people.
Maki Mastermind|cat|#90b8d0|roll|lights|I planned this rice in March.
Sugar Shade|panda|#e0c0f0|choc|salt|You will not see dessert coming.
Peeler Persephone|mouse|#ffc8a0|fruit|goose|This apple is now a horse.
Iron Whisk Ivan|bear|#a8a8b8|rise|fire|My arm is stronger than your mixer.
Lady Ladle Lightning|frog|#e0f080|soup|lights|Before the thunder there is soup.
Chef Shadow|cat|#8078a0|mad|lights|You were not supposed to see me.
Grandma Unbeaten|mouse|#f0e8f0|dump|goose|Sit, dear. This will be quick.
Truffle Hunter Tor|bear|#a88868|pasta|salt|I smelled your plan at breakfast.
Neon Nakamura|panda|#a0f0f0|roll|fire|My knives glow. Emotionally.
Count Caramel|bunny|#f0b050|choc|goose|I have never once burnt it. I let it burn me.
The Golden Toque|cat|#ffd850|steak|fire|I won the first season. And all the others.`.split('\n').map((q,i)=>{const[n,a,c,f,sb,say]=q.split('|');return{n,a,c,f:f==='garden'?'salad':f,sb,say,sk:i/27,rank:i<3?0:Math.round((i-2)*3.4)}});
// trophies: name | which count | how many | what for | ingredient on top
PL_show.trophies=`First light|p|1|Plate your first dish|star;Busy hands|p|40|Plate 40 dishes|egg;Plate storm|p|250|Plate 250 dishes|shrimp;Thousand plates|p|1000|Plate 1,000 dishes|gold;Beginner’s luck|w|1|Win a round|cherry;Winning smile|w|10|Win 10 rounds|strawberry;Season winner|w|50|Win 50 rounds|orange;Living legend|w|200|Win 200 rounds|dragonfruit;Three in a row|sw|3|Win 3 rounds in a row|lemon;Unstoppable|sw|10|Win 10 rounds in a row|chili;Hi, mum|c|1|Look at the right camera once|peach;Camera friend|c|50|Look at the camera 50 times|pear;Born for the screen|c|400|Look at the camera 400 times|starfruit;Perfect ten|z|1|Get a 10 from any judge|honey;Full house|z|40|Get forty tens|pom;Judge whisperer|z|250|Get 250 tens|truffle;Nothing burns me|s|1|Fix a sabotage|garlic;Goose tamer|s|30|Fix 30 sabotages|corn;Untouchable|s|150|Fix 150 sabotages|reaper;Lucky paw|h|1|Spin the lucky wheel|kiwi;Wheel regular|h|40|Spin the wheel 40 times|ring;Golden touch|hg|10|Land on gold 10 times|honeycomb;Crowd pleaser|f|25|Make 25 fans happy|grape;Everybody’s favourite|f|500|Make 500 fans happy|petal;The whole street came|f|2500|Make 2,500 fans happy|popcorn;New enemies|b|5|Beat 5 different rivals|pickle;Rival collector|b|15|Beat 15 different rivals|octopus;The Golden Spoon Cup|b|28|Beat every rival chef|gummy;Basket brain|m|60|Use both basket things 60 times|carrot;Standing ovation|o|20|Fill the applause meter 20 times|cotton`.split(';').map(q=>{const[n,k,v,d,i]=q.split('|');return{n,k,v:+v,d,i}});
PL_show.sab={salt:['Somebody swapped salt and sugar','Swap it back'],fire:['Your towel is on fire','Blow!'],lights:['The lights went out','Flip the fuse'],goose:['A goose runs through your kitchen','Shoo!']};
PL_show.wheel=[['Everything!','#ffd23e','star'],['Ten more seconds','#7ad8c0','lemon'],['Golden ladle','#ffb060','honey'],['Judges in a good mood','#ff9ac0','heart'],['Trouble for the rival','#b090f0','chili'],['Wild applause','#8ac0ff','popcorn']];
WD.show={name:'Cooking show',ranks:['Extra number three','Kitchen runner','Warm-up act','Guest chef','Camera’s new friend','Studio favourite','Prime time cook','Season finalist','Star of the spatula','Living room legend','The face on the lunchbox'],
 jobs:{sous:'Plates a backup, fixes sabotage',fan:'Runs samples to the fans',cam:'Waves when you miss a camera',prop:'Fixes trouble on set',calm:'Warms up the crowd'},
 ups:{clock:['Bigger clock','More cooking time in every round',growth(320,2,10),l=>42+l*2+' seconds','s:clock'],stands:['More seats','More fans in the audience',growth(300,2.2,6),l=>4+l+' fans','popcorn'],sample:['Tasting spoons','More samples from every plate',growth(360,2.5,4),l=>2+l+' samples','s:plate'],look:['Red light training','More time to look at the camera',growth(220,1.9,8),l=>(2.6+l*.25).toFixed(1)+' seconds','s:camera'],
  pantry:['Secret pantry','More dishes to choose from',growth(420,2.4,3),l=>4+l+' dishes','s:counter'],price7:['Prime time slot','Prizes and fans pay more',growth(300,1.75,20),l=>'+'+l*4+'% money','star'],style7:['Food stylist','A little quality for every plate',growth(280,1.95,10),l=>l?'+'+(l*.8).toFixed(1)+' points':'No help','petal'],wheel2:['Oiled wheel','The golden field is wider',growth(300,2,8),l=>l?'+'+l*8+'% wider':'Small gold field','s:wheel'],
  guard:['Studio guard','Less sabotage',growth(260,2,8),l=>l?l*9+'% fewer tricks':'Tricks happen','garlic'],mood:['Dressing room snacks','Judges arrive in a better mood',growth(300,2,8),l=>l?'+'+l*5+'% good moods':'Normal moods','cookie'],ticket7:['Merchandise','Happy fans spend more',growth(260,1.85,12),l=>'+'+l*4+'% from fans','popcorn'],cheer:['Applause sign','The applause meter fills faster',growth(280,1.95,10),l=>'+'+l*7+'% applause','s:sign'],
  warm7:['Warm-up comedian','Fans wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','banana'],basket:['Fancy basket','Basket things are worth more',growth(260,1.9,10),l=>'+'+(10+l*3)+'% for basket dishes','s:basket'],lock:['Locker room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Late licence','A longer evening',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('show',`Take Two Tina|bunny|#ffd0d8|sous|If it burns, we call it caramel.
Clapper Clive|mouse|#d8d8e0|cam|Scene four! Clap! Oh, my thumb.
Snackrunner Rob|cat|#ffc890|fan|One sample for you, two for my pocket.
Gaffer Greg|bear|#c0b0a0|prop|If it moves and should not: tape.
Hype Hilda|frog|#a8f090|calm|Who is HUNGRY? I cannot HEAR you!
Second Spoon Sven|panda|#f0e8e0|sous|I am the plan B. B for beautiful.
Teleprompter Tess|mouse|#c8d8f8|cam|Say: hello. Do not say: say.
Autograph Andy|cat|#e8e0a0|fan|I have signed four sandwiches today.
Cue Card Quill|bunny|#e0c8f0|calm|LAUGH. Now stop. Now laugh.
Wardrobe Winnie|bear|#ffb8a8|prop|There is a pea on your collar. It suits you.
Sauce Stuntman|frog|#ff9a7a|sous|I do my own drips.
Boom Mic Boris|bear|#a8a0b8|cam|I heard the soup think.
Front Row Flo|panda|#ffe8f0|fan|Pass it back! Pass it BACK!
Director Dot|mouse|#ffd860|prop|Cut! No, not the carrot. The scene.
Laugh Track Lou|frog|#90e0d8|calm|Ha. Ha ha. See? It spreads.
The First Host|cat|#f0f0ff|sous|I opened this studio with one egg and a lamp.`),
 slots:slotList('counter:Kitchen islands:2.2,desk:Judges’ desks:2.2,curtain:Studio curtains:1.9,camera:Cameras:1.6,wheel:Lucky wheels:1.5,clock:Clocks:1,basket:Baskets:.9,plate:Plates:1,sign:Applause signs:1.2,wall:Walls:2.4,floor:Floors:2,apron:Staff outfits:1.5')};
STICK.push(['showwins','Cooking show rounds won',[1,10,50,200]],['lookcam','Looks at the right camera',[5,50,250,1000]],['showfans','Happy show fans',[10,100,500,2500]],['wheelspin','Lucky wheel spins',[1,15,60,250]]);
}
