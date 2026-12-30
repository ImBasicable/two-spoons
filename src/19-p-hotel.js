// ---------- room service: dishes, guests with stories, room themes ----------
const PL_hotel={};
{
MODES.hotel=['Room service',144,'Ring ring! Load the trolley, ride the lift, knock softly.'];WKEYS.push('hotel');
tour('hotel',`
1|midclub|Midnight club stew|USA|stew|hob|#c86a30|Gravy#7a3a1c,Tomato#d8402a+Cheese#ffc84a,Pepper cream#ffe0a8|chicken carrot potato mushroom+bacon corn truffle|For people who cannot sleep and will not say why.
9|minibarcubes|Minibar crunch cubes|Sweden|cubes|freezer|#d8a060|Dark chocolate#4a2418,Honey#f0a830+White chocolate#ffeccc,Raspberry#e03a68|nuts walnut cookie+pretzel marshmallow cherry|Five coins each. We counted them.
19|bellhopsoup|Bellhop barley soup|Austria|soup|hob|#d89850|Clear broth#e8b860,Pumpkin#f08a2a+Cream#fff0d0,Beet#c82a58|wheat carrot celery mushroom+sausage egg leek|It has been up and down the stairs all day.
32|pillowpuffs|Pillow puffs|Turkey|dumpling|hob|#ffe0b0|Butter#ffd050,Yogurt#fff8ec+Chili butter#e8501f,Mint#8ad0a0|cheese mint butter garlic+feta spinach pom|So soft that a guest once slept on one.
50|silverlid|Under the silver lid|France|cutlet|oven|#c86a38|Pan gravy#7a3a1a,Mustard cream#f0c848+Red wine#8a1a34,Truffle#c8a878|duckm orange rosemary potato+truffle fig cherry|You lift the lid. There is a small drum roll.
72|penthousepie|Penthouse pie|UK|pie|oven|#e8a848|Cheese#ffc84a,Leek cream#d0dc90+Lobster#ff8248,Gold butter#ffc83a|lobster leek potato egg+scallop gold shrimp|Served on the top floor only, because of the view.
98|dreamramen|Dreaming ramen|Japan|ramen|hob|#ffcf70|Miso#d8963a,Milky broth#fff0d8+Black garlic#4a3440,Moon butter#ffe070|egg scallion nori corn+crab honeycomb star|You order it asleep and find the bowl in the morning.`,'minibarcubes');
tourD('hotel',`
5|lobbylemon|Lobby lemonade|Italy|tall|*|#ffe860|Lemon#ffe23a,Orange#ffa52e+Peach#ffb070,Raspberry#f04a7a|lemon mint+orange raspberry|Free while you wait. So everybody waits.
40|nightcapmilk|Nightcap milk|Netherlands|mug|kettle|#fff0d8|Honey#ffc84a,Cinnamon#d8905a+Lavender#c8a8f0,Cocoa#8a5238|honey cinnamon+lavender cocoa|Two sips and the lights go out by themselves.
82|rooftopsunset|Rooftop sunset|Greece|coupe|shaker*|#ff8a5a|Peach#ff9a5a,Blood orange#f0482a+Fig#a04a78,Honeydew#c8e88a|orange petal+fig honeycomb|Best when the sky is showing off too.`);
// family: [name, shape, hand jobs, first rank, rank step, dishes: name|main|second|colour]
const F={
toast:['Midnight toasts','toast','cut glaze',0,5,'Honey Butter Slab|honey|butter|#ffc850;Avocado Night Toast|avocado|egg|#98c848;Cinnamon Sleepwalker|cinnamon|butter|#d88a48;Mushroom Moon Toast|mushroom|garlic|#c89858;Jam and Cream Raft|strawberry|whip|#f04a68;Pesto Lullaby|basil|tomato|#88b840;Banana Peanut Pillow|banana|peanut|#e8b860;Smoked Salmon Blanket|salmon|lemon|#ff9068;Fig and Blue Dream|fig|bluecheese|#a8507a;Crab Toast Deluxe|crab|scallion|#ff9858;Truffle Butter Hush|truffle|butter|#e0b868'],
omel:['Fluffy omelettes','omel','beat flip',1,5.2,'Three Cheese Fold|cheese|parmesan|#ffd040;Spinach Night Fold|spinach|feta|#ffd050;Ham and Chive Hug|ham|scallion|#ffcc48;Tomato Basil Slipper|tomato|basil|#ffc840;Mushroom Duvet|mushroom|cheese|#f8c850;Shrimp Bathrobe|shrimp|mint|#ffc858;Potato Sunday Fold|potato|onion|#f8c040;Smoky Pepper Envelope|bellpep|chorizo|#ffb838;Crab Cloud Omelette|crab|scallion|#ffd460;Truffle Suite Omelette|truffle|parmesan|#ffd048;Golden Key Omelette|gold|roe|#ffc428'],
club:['Club sandwiches','club','layer cut',2,5.2,'Classic Night Club|bacon|tomato|#e8b060;Tuna Lift Club|tuna|cucumber|#e8b868;Egg Salad Bellboy|egg|lettuce|#ffd878;Turkey Cranberry Club|chicken|cranberry|#e0a058;Veggie Rooftop Club|avocado|carrot|#a8c050;Ham Cheese Concierge|ham|cheese|#f0b058;Halloumi Porter|paneer|bellpep|#f0c060;Prawn Lobby Club|shrimp|lettuce|#ff9a70;Pickle Lover’s Tower|pickle|cheese|#c0c050;Lobster Chandelier Club|lobster|butter|#ff8050;The Tall Manager|beefroll|onion|#c87040'],
pancake:['Pancake piles','pile','flip layer',4,5.2,'Maple Morning Pile|butter|honey|#f0b050;Blueberry Snooze|blueberry|butter|#e8a850;Banana Bellhop|banana|walnut|#f0b458;Strawberry Breakfast in Bed|strawberry|whip|#f0a858;Chocolate Chip Slippers|cocoa|whip|#c88040;Lemon Ricotta Clouds|lemon|raspberry|#ffd060;Pumpkin Robe Pile|pumpkin|cinnamon|#f09838;Coconut Beach Pile|coconut|mango|#f8c868;Apple Pie Pile|apple|cinnamon|#e8a048;Matcha Garden Pile|pleaf|strawberry|#a8c850;Royal Cherry Pile|cherry|gold|#f0a048'],
soup:['Soups under a lid','tureen','stir banquetx',5,5.4,'Chicken Noodle Comfort|chicken|carrot|#ffc858;Tomato Velvet Tureen|tomato|basil|#f05028;Onion Soup Gratin|onion|cheese|#c87830;Pumpkin Fireplace Soup|pumpkin|seeds|#ff9430;Pea and Ham Blanket|peas|ham|#98c048;Mushroom Forest Cream|mushroom|garlic|#c89458;Clam Chowder Harbour|clam|potato|#ffe0a0;Hot and Sour Night Shift|tofu|chili|#d86028;Corn Silk Soup|corn|crab|#ffd048;Lobster Bisque Suite|lobster|butter|#ff7c40;Midnight Miso|nori|tofu|#d8a048'],
fries:['Fries and dips','basket','cut hold',3,5.2,'Skinny Salted Fries|potato|garlic|#ffc840;Cheese Rain Fries|potato|cheese|#ffb830;Sweet Potato Sunset|carrot|chili|#ff8c30;Truffle Night Fries|truffle|parmesan|#f8c848;Curly Corridor Fries|onion|chili|#f0a030;Loaded Bacon Basket|bacon|scallion|#f0b040;Zucchini Sticks|cucumber|lemon|#c8c050;Polenta Bars|corn|rosemary|#ffc838;Fish Finger Fort|herring|lemon|#e8a840;Onion Ring Bracelets|ring|onion|#e8a038;Halloumi Matchsticks|paneer|honey|#f8c050'],
noodle:['Noodle boxes','box','stir pick',7,5.2,'Soy Garlic Box|garlic|scallion|#e0a048;Peanut Pillow Noodles|peanut|cucumber|#d89848;Chili Night Bus Box|chili|egg|#e06028;Prawn Pad Porter|shrimp|lime|#f0a048;Veggie Rainbow Box|bellpep|broccoli|#e8b048;Black Bean Beef Box|beefroll|beans|#a86030;Lemon Udon Hush|lemon|nori|#ffe070;Duck Midnight Box|duckm|scallion|#b86838;Tofu Sesame Slurp|tofu|sesame|#e8b860;Kimchi Wake-up Box|kimchi|egg|#e85830;Crab Yellow Box|crab|corn|#ffc040'],
pizza:['Pillow pizzas','pizza','knead layer',8,5.4,'Margherita Minor|tomato|basil|#ffc850;Four Cheese Quilt|cheese|bluecheese|#ffd058;Pepperoni Pajama|pepperoni|cheese|#ffb040;Mushroom Mattress|mushroom|garlic|#f8c868;Pineapple Argument|pineapple|ham|#ffc040;Olive Elevator|olive|feta|#ffc858;Spinach Egg Sunrise|spinach|egg|#ffd050;Nduja Night Fire|nduja|honey|#ff9038;Potato Rosemary Sheet|potato|rosemary|#ffd878;Prawn Balcony Pizza|shrimp|lemon|#ffb858;Dessert Pizza Dream|strawberry|cocoa|#d89050'],
melt:['Melted things','melt','hold pull',10,5.4,'Triple Cheese Pull|cheese|butter|#ffb828;Tuna Melt Tide|tuna|cheese|#f8b848;Mushroom Swiss Slide|mushroom|cheese|#f0b858;Jalapeño Popper Melt|jalapeno|cheese|#ffb030;Apple Cheddar Hug|apple|cheese|#ffbc48;Quesadilla Quilt|queso|beans|#ffc040;Raclette Night Pour|potato|pickle|#ffc850;Kimchi Cheese Lava|kimchi|cheese|#ff8838;Caprese Drip|tomato|basil|#ffc060;Short Rib Melt|ribs|onion|#e09040;Truffle Fontina Flood|truffle|cheese|#ffcc50'],
skillet:['Little skillets','skillet','stir hold',12,5.4,'Mac and Cheese Night|cheese|parmesan|#ffb828;Baked Beans Bedtime|beans|bacon|#c85028;Sizzling Fajita Pan|bellpep|onion|#e88838;Shakshuka Slippers|egg|tomato|#e85028;Gnocchi Bath|potato|basil|#ffb060;Sausage Hash Pan|sausage|potato|#e09040;Paneer Butter Pan|paneer|butter|#f88030;Lasagna for One|tomato|cheese|#e86028;Garlic Shrimp Sizzle|shrimp|garlic|#ff9850;Moussaka Mini|aubergine|feta|#c87040;Cassoulet Corner|duckm|beans|#c07838'],
porr:['Warm bowls','porr','stir hotel_top',6,5.4,'Oats and Honey Hug|honey|walnut|#ffe0a0;Congee Night Nurse|egg|scallion|#fff0c8;Rice Pudding Robe|cinnamon|cherry|#fff0d0;Coconut Quinoa Lull|coconut|mango|#ffe8b8;Berry Porridge Sunrise|blueberry|raspberry|#f0c8d8;Polenta with Mushrooms|mushroom|parmesan|#ffd050;Pumpkin Spice Bowl|pumpkin|seeds|#ffa848;Chocolate Porridge Secret|cocoa|banana|#a86838;Dal in a Blanket|chickpea|mint|#ffc040;Barley Beet Bowl|beet|feta|#e85a88;Golden Milk Oats|ginger|gold|#ffcc48'],
board:['Bedside boards','board','cut hotel_top',14,5.4,'Cheddar and Grapes|cheese|grape|#ffc048;Olive Terrace Board|olive|feta|#f8e0b0;Picnic on the Carpet|ham|pickle|#ffb0a0;Smoked Fish Plank|salmon|lemon|#ff9870;Hummus Halo Board|chickpea|carrot|#f0c878;Fruit and Nut Library|apple|nuts|#ffb880;Blue Midnight Board|bluecheese|pear|#f0ecd8;Honeycomb Room Board|honeycomb|cheese|#ffc030;Sushi Bedside Plank|salmon|avocado|#ffa078;Chocolate Tasting Board|cocoa|cherry|#a86038;Caviar Bathtub Board|roe|egg|#ff8848'],
steam:['Steam baskets','steam','knead hold',16,5.4,'Pork Bao Buttons|ham|scallion|#fff0d0;Prawn Crystal Basket|shrimp|bokchoy|#ffd8c8;Custard Bun Sleepers|egg|honey|#ffe080;Spinach Jade Basket|spinach|garlic|#b8d880;Truffle Soup Dumplings|truffle|chicken|#f8e0b0;Red Bean Slipper Buns|beans|sesame|#f0b8a8;Scallop Siu Mai|scallop|roe|#ffe098;Chive Pockets|scallion|egg|#c8e090;Lotus Leaf Parcel|lotus|mushroom|#d8c080;Sweet Taro Buns|taro|coconut|#d8b8f0;Crab Roe Pearls|crab|tobiko|#ffb880'],
silver:['Silver lid dinners','silver','flip glaze',18,5.4,'Roast Chicken for One|chicken|rosemary|#d88838;Steak and Butter Coin|beefroll|butter|#a84c28;Salmon on Silver|salmon|asparagus|#ff8a58;Duck à la Lift|duckm|orange|#b85c28;Glazed Ham Heart|ham|pineapple|#ff8a6a;Stuffed Pepper Pair|bellpep|rice|#f05a30;Aubergine Parmigiana|aubergine|cheese|#c04838;Lobster Room Service|lobster|lemon|#f04a28;Lamb with Mint Jelly|lambroll|mint|#a85830;Whole Trout Whisper|herring|lemon|#d8a060;Wellington of the West Wing|mushroom|beefroll|#d89048'],
waffle:['Waffle corner','waffle','hold hotel_top',11,5.4,'Berry Grid|strawberry|blueberry|#f0b048;Chicken and Waffle Lift|chicken|honey|#e8a840;Banana Split Waffle|banana|cocoa|#f0b450;Ice Cream Pocket|icecream|cherry|#f0b050;Savoury Cheese Waffle|cheese|bacon|#f8b838;Peach Melba Grid|peach|raspberry|#ffb058;Lemon Curd Lattice|lemon|whip|#ffd050;Bubble Waffle Cone|kiwi|mango|#f8c058;Nutty Praline Grid|hazelnut|cocoa|#d89048;Rose Garden Waffle|petal|raspberry|#ffb0a0;Gold Dust Waffle|gold|honey|#ffc030'],
pie:['Slices and puddings','wedge','layer hotel_top',9,5.6,'Apple Pie Slice|apple|cinnamon|#e8a040;Sticky Toffee Lift|honey|whip|#a85c28;Cherry Cheesecake Wedge|cherry|cheese|#ffd890;Chocolate Midnight Cake|cocoa|raspberry|#6a3420;Key Lime Room Key|lime|whip|#c8e060;Carrot Cake Corner|carrot|walnut|#d88838;Blueberry Pie Slice|blueberry|whip|#7a70d8;Banana Cream Cloud|banana|whip|#ffe080;Red Velvet Curtain|strawberry|whip|#d02a40;Coconut Dream Slice|coconut|pineapple|#ffeab8;Pecan Penthouse Pie|walnut|honey|#b86a28'],
sundae:['Sundaes at 2 am','sundae','beat hotel_top',13,5.6,'Hot Fudge Elevator|cocoa|cherry|#fff0d0;Strawberry Shortcake Sundae|strawberry|cookie|#ffa0b0;Salted Honey Tower|honey|pretzel|#ffd070;Mint Chip Bathrobe|mint|cocoa|#a0e8c0;Mango Balcony Sundae|mango|coconut|#ffb838;Banana Royale|banana|cherry|#ffe890;Cookie Dough Checkout|cookie|cocoa|#f0c888;Matcha Red Bean Rise|pleaf|beans|#a8d068;Peanut Butter Pajamas|peanut|banana|#e8b060;Black Cherry Suite|cherry|cocoa|#d84868;Rainbow Checkout Sundae|sprinkle|marshmallow|#ffb0e0'],
cookie:['Cookies and milk','cookies','knead cut',2,5.8,'Warm Chocolate Chip|cocoa|cookie|#d89848;Oat and Raisin Hush|grape|nuts|#c88c48;Peanut Butter Criss-cross|peanut|cookie|#e0a048;Ginger Night Light|ginger|cinnamon|#b86a30;Raspberry Window Cookies|raspberry|petal|#f0b868;Snickerdoodle Snore|cinnamon|butter|#f0c070;Double Dark Do-not-disturb|cocoa|cherry|#6a3820;Lemon Pillow Cookies|lemon|butter|#ffe078;Pistachio Porters|nuts|pleaf|#b8c860;Marshmallow Mattress Cookies|marshmallow|cocoa|#e0b070;Star Butter Cookies|star|honey|#ffd058'],
cocoa:['Hot cups','cup','stir hotel_pour',0,5.8,'Classic Hot Cocoa|cocoa|marshmallow|#8a4c28;Orange Fireplace Cocoa|orange|cocoa|#a85c28;White Snow Cocoa|whip|vanilla|#fff0cc;Mint Pillow Cocoa|mint|cocoa|#7a5038;Lavender Sleepy Milk|lavender|honey|#e0c8f8;Turmeric Bath Milk|ginger|cinnamon|#ffc038;Rose Balcony Latte|petal|raspberry|#ffb8b0;Chai for the Night Shift|anise|cinnamon|#d89858;Matcha Morning Call|pleaf|whip|#a0cc58;Maple Walnut Mug|walnut|honey|#c88848;Truffle Cocoa Suite|truffle|cocoa|#6a3828'],
odd:['Odd midnight cravings','odd','pick hotel_top',22,4.8,'Pickles in Honey|pickle|honey|#c0c840;Cereal with Orange Juice|puffs|orange|#ffb038;Sardine Sundae|herring|icecream|#ffd8c0;Spaghetti on Toast on Pizza|pepperoni|cheese|#f08038;Blue Cheese Popcorn Bath|popcorn|bluecheese|#ffe8a0;Cold Pizza, Warmed, Cooled|tomato|cheese|#f8b048;Banana in Gravy|banana|sausage|#c88848;Nine Small Eggs|qegg|scallion|#ffe8b0;Chili Ice Cubes|chili|jelly|#ff6a4a;Toothpaste-green Pudding|mint|jelly|#88e0b0;A Lemon, Whole, on a Throne|lemon|gold|#ffe030']};
const O={},fx={banquetx:'hotel_pour',pull:'hotel_pull'};
Object.keys(F).forEach(f=>{F[f][2]=F[f][2].split(' ').map(j=>fx[j]||j).join(' ');F[f][5].split(';').forEach((q,i)=>{const[n,k,k2,c]=q.split('|'),r=Math.min(112,Math.round(F[f][3]+i*F[f][4]*(.8+i*.09)));O[f+i]={id:f+i,f,n,k,k2,c,s:F[f][1],i,rank:r,v:Math.round(12*(1+r*.075+r*r*.0006)*10)/10}})});
PL_hotel.items=O;PL_hotel.fams=F;
// guests: name | animal | colour | loves (family) | first visit | after 3 visits | after 6 visits
PL_hotel.guests=`Mrs. Umbrella|cat|#c8d0f0|cocoa|Checks the sky before every sip.|She once forgot her umbrella and it did not rain for a year.|Now she forgets it on purpose, for the farmers.
Captain Pillow|bear|#e0c8a8|toast|Builds a fort before he unpacks.|He has never slept in a bed that did not have walls.|He asked us to be the first officer of the fort.
Miss Teaspoon|mouse|#ffe0e8|cookie|Smaller than her suitcase.|The suitcase is full of thank-you letters she has not sent.|She sent the first one. It was to our lift.
The Whistler|frog|#a8e0b0|noodle|Whistles in the corridor at noon.|He writes songs for doors that creak.|Door nine has stopped creaking. It hums.
Professor Doze|panda|#e8e8f0|porr|Falls asleep in the middle of a w|He studies naps. He is his own best data.|He finished a sentence today. It was worth it.
Ada Lightfoot|bunny|#ffd8c0|club|Races the lift by the stairs.|She was a postwoman for forty years and never took a lift.|Today she took it. She says it is slow but friendly.
Two Coats Tom|cat|#b89880|soup|Wears two coats, even in July.|The second coat belonged to his brother.|His brother came to visit. There is one coat each now.
Lady Lampshade|frog|#f0e0a0|board|Rearranges every lamp.|She is afraid of one very specific shadow.|It was a coat hook. They are friends now.
Little Moss|mouse|#b8d0a0|pancake|Travels with a potted fern.|The fern has its own passport.|The fern has seen eleven countries and likes ours best.
Big Quiet|bear|#a8a8b8|silver|Says one word a day.|Yesterday’s word was “butter”.|Today’s word was “friend”.
The Honeymooners|bunny|#ffc0d0|sundae|Order everything with two spoons.|They have been on honeymoon for thirty years.|They only ever unpacked once.
Inspector Crumb|panda|#d8d8c8|toast|Looks under every plate.|He lost a sandwich in 1988 and still has questions.|Case closed. It was in his hat.
Nana Zoom|mouse|#e8c8f8|melt|Drives a very fast scooter.|She delivers soup to three towns before breakfast.|She let us sit on the scooter. We did not start it.
Postcard Paul|cat|#ffd890|fries|Buys forty postcards at once.|He writes to people from the phone book.|Somebody wrote back.
Velvet Vera|bunny|#c8a0d8|pie|Sings only in the bath.|She used to fill opera houses.|She sang in the lift. All six floors cried a little.
Mister Tuesday|frog|#98c8d8|omel|Arrives only on Tuesdays.|He is a different person on Wednesdays, he says.|We met him on a Thursday. He was lovely too.
The Night Painter|panda|#e0d0ff|cocoa|Leaves blue fingerprints.|Paints the same window every night.|In the last painting the window is open.
Uncle Anchor|bear|#88a8c8|noodle|Walks as if the floor moves.|He sold his boat and kept the sway.|The boat’s new owner sent him the bell.
Pia Paperclip|mouse|#d8e8f0|club|Can fix anything with one clip.|She held a bridge together once, for a day.|She gave us the clip.
Sir Slippers|cat|#e8b8a0|waffle|Has a pair of slippers for each room.|He walks quietly because he grew up over a bakery.|He still wakes at four. Now he bakes for the porter.
Dottie Double|bunny|#fff0b8|cookie|Asks for two of everything.|She has a twin who never travels.|The twin came. They ordered four of everything.
Doctor Hush|frog|#c0e8e0|soup|Speaks in a whisper.|He is a doctor for tired radios.|Our lobby radio plays again. Very softly.
The Kite Family|panda|#ffd8d8|pizza|Five of them and one string.|The string is for finding each other at stations.|They left the string here so they can find their way back.
Olga Overnight|bear|#d0b0a0|skillet|Always leaves before dawn.|She lights the lamps at the harbour.|This time she stayed for the sunrise.
Button|mouse|#ffe8c8|steam|Very small. Very serious.|Button is on a mission. It is secret.|The mission was to try every bed. Mission done.
The Retired Magician|cat|#a890c8|sundae|Pulls the bill out of your ear.|His last trick went wrong and the rabbit retired as well.|The rabbit sends postcards. From everywhere.
Marigold March|bunny|#ffc070|porr|Smells like spring.|She plants one seed in every town she visits.|There is a flower in our gutter now.
Sleepy Sten|bear|#c0c8d8|pancake|Orders breakfast at midnight.|He works nights watching a mountain.|He says the mountain moved. A little. It waved.
Rosa Radio|frog|#ffb0b8|fries|Talks to her microphone all night.|Her show has one listener.|The listener is Big Quiet. He called in. One word.
Gentleman Hat|panda|#c8c0b0|board|Never takes off the hat.|There is a smaller hat under it.|And under that, a very nice haircut.
Fern and Fin|frog|#90d8c0|pizza|Argue about which side is the left.|They have been lost in nineteen cities together.|They got lost on purpose this time.
Baroness Bubble|bunny|#ffc8f0|silver|Takes three baths a day.|She grew up in a desert.|She sent her grandmother a bottle of our bath foam.
The Clockmaker|mouse|#d0c0a0|toast|Winds up everything he sees.|He made a clock that runs backwards, for his wife.|It is her favourite. She gets younger every tea time.
Lonely Leo|bear|#e8c078|melt|Eats at the window.|He is waiting for a letter.|It came. He read it to the whole lobby.
Star Counter Suki|cat|#b0b8f0|steam|Asks for the darkest room.|She has counted nine thousand and two stars.|Nine thousand and three. She named it after our trolley.
Mama Suitcase|panda|#ffe0b0|soup|Packs food for everyone but herself.|Her seven children live in seven countries.|All seven came. We ran out of chairs.
The Quiet Drummer|bunny|#d8b8a8|noodle|Drums on tables with two fingers.|His neighbours asked him to stop, so he travels.|We gave him the laundry room. The machines keep time.
Tiny Thunder|mouse|#b0c8e0|skillet|Very loud for the size.|Comes from a family of whisperers.|They came to visit. We heard nothing. It was wonderful.
Madame Mothwing|cat|#d8c8b0|cocoa|Only comes out after dark.|She knits scarves for street lamps.|The lamp outside our door looks very warm.
Harold the Lost|bear|#b8d0c0|club|Looking for a different hotel.|He has been looking for it since spring.|He stopped looking.
Jam Jar Jill|bunny|#ff9ab0|waffle|Brings her own jam.|Every jar has a year on it and a secret.|She opened the jar from the year they met.
The Snow Brothers|panda|#e0f0ff|sundae|Ask to turn the heating off.|They have never seen a beach.|They saw one. They want to try it again, slowly.
Agent Maple|cat|#d89060|pancake|Checks the maple syrup very carefully.|A secret agent of the syrup office.|We passed. There is a small golden sticker.
Polly Post-it|mouse|#fff080|odd|Leaves little notes everywhere.|The notes are for her to find next year.|One said: “You were happy here.”
Granddad Gravel|bear|#a8a098|silver|Sounds like a road.|He built half the roads to this town.|He walked the other half today.
The Tall Child|bunny|#c8e8b0|fries|Nobody asks how old.|He is seven. He is tired of basketball questions.|He wants to be a gardener for giraffes.
Contessa Cricket|frog|#b8e078|pie|Chirps when she is happy.|She has not chirped since the move.|Chirp.
Wandering Wok|panda|#e8a888|noodle|Carries a wok on his back.|It is also his umbrella, his drum and his pillow.|He let us cook in it. A great honour.
Lullaby Lou|cat|#d0d8ff|porr|Sings babies to sleep on the phone.|His own baby is grown up and calls him now.|She sang. He slept.
Fourth Floor Fiona|bunny|#f8d0a8|omel|Wants the fourth floor or nothing.|She was born on a fourth floor, in a storm.|She opened the window and let the rain in.
The Mapmaker|mouse|#e0d8b8|board|Draws the corridor again and again.|Her maps leave out everything sad.|She put us in the middle.
Bruno Bathrobe|bear|#ffe8e0|melt|Has never been seen in a suit.|He was the head of a very big bank.|He says he laughs more in a bathrobe.
Echo|frog|#c8f0e8|cookie|Repeats the last word. Word.|Echo grew up alone in a valley. Valley.|Now somebody says things back.
Miss Matchstick|cat|#ff9878|skillet|Lights every candle.|She was afraid of the dark until she was sixty.|She blew them all out and laughed.
The Chess Pair|panda|#e8e8e8|toast|One game, twenty years.|Neither of them remembers whose turn it is.|They started a new one. It took four minutes.
Cousin Comet|bunny|#a0c0ff|odd|Comes by once every few years.|Always in a hurry, always glowing a little.|Stayed for a second breakfast. A record.
Barnaby Bell|mouse|#ffd050|club|Rings the desk bell and hides.|He was a bellboy here long, long ago.|We gave him his old cap. It still fits.
The Sock Collector|frog|#d8a8e0|steam|Only takes the left ones.|Somebody else in the world collects right ones.|They are getting married in spring.
Winter Rose|cat|#ffe0f0|silver|Arrives with the first snow.|She keeps a snowball in our freezer.|She threw it. At us. We have never been happier.
Judge Jellybean|bear|#f0b0c0|sundae|Very strict about naps.|Once sent himself to bed for a week.|Case dismissed. Everybody gets dessert.
The Ghost in Nine|bunny|#f0f8ff|odd|Orders soup but leaves the spoon.|There is nobody registered in room nine.|The tip is always exactly right.
Marta Moonlight|panda|#c8c8f8|cocoa|Dances alone in the hall.|She is practising for somebody.|Somebody came. The lift music was just right.
Old Key Keeper|mouse|#d8b878|pie|Knows every lock by its first name.|He made the keys for this very hotel.|One key opens nothing. He gave it to us anyway.
The Founder|cat|#fff0d0|silver|Looks at the ceiling a lot.|There was once a tiny inn here with one bed and one pot.|“You kept the pot,” said the Founder.`.split('\n').map((q,i)=>{const[n,a,c,l,s0,s1,s2]=q.split('|');return{n,a,c,l,st:[s0,s1,s2],rank:i<8?0:Math.round((i-7)*1.7)}});
// room themes: name | ingredient | wall | floor | accent | bed | rank
PL_hotel.themes=`Plain and cosy|cherry|#ffe4cc|#d8a878|#f08a7a|#fff4ea|0
Seaside window|clam|#c8ecf4|#e8d0a0|#4ab0c8|#ffffff|2
Forest cabin|mushroom|#d8c8a0|#9a7048|#6a9a50|#f0e8d0|5
Candy stripes|cane|#ffd8e8|#f0b0c8|#ff6a90|#fff0f6|9
Library corner|cinnamon|#c8a888|#8a5a40|#a83a3a|#f0dcc0|13
Moon room|star|#6a70b0|#4a4878|#ffe07a|#d8d8ff|17
Lemon garden|lemon|#fff2b0|#c8d890|#f0c020|#ffffff|21
Tea house|pleaf|#e8e8c8|#c8a870|#7aa850|#f8f4e0|25
Circus tent|popcorn|#ffd8b0|#e8a878|#e8403a|#fff4d0|29
Snow globe|cotton|#e0f0ff|#c8d8f0|#7ab0e8|#ffffff|33
Desert lantern|fig|#ffcf98|#d89058|#c0502a|#ffe8c8|37
Jungle bath|kiwi|#b0dca0|#7aa070|#ff9a4a|#e8f8d8|41
Jazz club|cbean|#7a4a68|#5a3448|#ffb84a|#e8c8d8|45
Rose palace|petal|#ffd0d8|#d8909a|#d84a70|#fff0f2|49
Rocket cabin|rocket|#c8d0e8|#8890b0|#ff6a4a|#f0f4ff|53
Pumpkin farm|pumpkin|#ffdca8|#c88848|#e87820|#fff0d8|58
Coral cave|crab|#ffc8b8|#58a8a8|#ff7a68|#e0fff8|63
Lavender field|lavender|#e0d0f8|#a890c0|#8a68c8|#f8f0ff|68
Blueberry night|blueberry|#8a90d8|#585898|#c8d0ff|#e0e4ff|73
Honey hive|honeycomb|#ffe490|#d8a040|#e8901a|#fff8d8|79
Dragon den|dragonfruit|#f0a8c0|#7a4a6a|#ff4a8a|#ffe0f0|85
Pearl harbour|pearl|#f0ecf8|#a8b0c8|#98a8d8|#ffffff|91
Northern lights|mint|#4a8088|#385868|#8affc0|#d0fff0|98
Royal suite|gold|#d84a5a|#8a2a40|#ffd23e|#fff4d8|106`.split('\n').map((q,i)=>{const[n,k,a,b,c,d,r]=q.split('|');return{n,k,a,b,c,d,rank:+r,p:i?Math.round(260*Math.pow(1.42,i)/10)*10:0}});
// odd things people ask for at midnight: what they say | what it is
PL_hotel.odds=`A friend for my goldfish|clam;Something round and lucky|orange;A star, please. A small one|star;One flower, no vase|petal;A hat for a boiled egg|mushroom;Something that crunches loudly|pretzel;A paddle for the bathtub|cane;A very sour surprise|lemon;Something to scare a dream away|garlic;A cloud I can eat|cotton;One key-shaped thing. Bone is fine|ribs;A tiny umbrella for my drink|umbrella;Something gold. Do not ask|gold;A snail. He knows why|snail;Feet for my snowman|carrot;Ammunition for a pillow fight|marshmallow;A green rock that is not a rock|avocado;A rocket. It is urgent|rocket;A quiet bell|bellpep;An eye mask for a cat|cucumber;Something with eight arms|octopus;The heart of a palm. Or any heart|strawberry;Teddy needs a honey pot|honeycomb;A crown for a very small king|pom`.split(';').map(q=>q.split('|'));
WD.hotel={name:'Room service',ranks:['New at the back door','Tray balancer','Lift apprentice','Night porter','Silver lid polisher','Bell captain','Corridor whisperer','Head of the third floor','Keeper of the keys','Grand concierge','Legend of the lobby'],
 jobs:{cook:'Cooks orders on the night shift',porter:'Takes a tray up the stairs',maid:'Tidies messy rooms',desk:'Finds odd midnight things',calm:'Calms waiting guests by phone'},
 ups:{floors:['Open a new floor','Four more rooms to serve',growth(520,2.9,3),l=>3+l+' floors','s:lift'],trol:['Longer trolley','More trays in one ride',growth(320,2.4,3),l=>3+l+' trays','s:trolley'],speed:['Oiled cables','A faster lift',growth(280,2,8),l=>'+'+l*9+'% speed','ring'],lids:['Thicker silver lids','Food under a lid stays hot longer',growth(240,1.95,8),l=>l?'+'+l*9+'% heat kept':'Normal lids','s:lid'],
  warm8:['Warm counter','Food waits hot in the kitchen',growth(220,1.9,6),l=>l?'+'+l*14+'% heat kept':'Cold marble','s:counter'],doors:['Wider lift doors','Doors open even if you stop a bit off',growth(260,2,5),l=>l?'+'+l*8+'% margin':'Normal doors','butter'],price8:['Grand price list','Guests pay more',growth(300,1.75,20),l=>'+'+l*4+'% money','star'],tips8:['Mints on the pillow','Bigger tips after tidying',growth(260,1.85,12),l=>'+'+l*8+'% pillow tips','mint'],
  music:['Lift music','Everyone gets happier',growth(260,1.95,10),l=>'+'+l*7+'% happiness','s:bell'],cook8:['Chef’s notes','A little quality for every dish',growth(280,1.95,10),l=>l?'+'+(l*.8).toFixed(1)+' points':'No help','cinnamon'],phone:['More phone lines','More orders at the same time',growth(300,2.1,5),l=>4+l+' orders','s:phone'],slip:['Soft slippers','Quiet rooms are easier',growth(200,1.9,6),l=>l?'+'+l*2+' points':'Squeaky shoes','lavender'],
  story:['Guest book','Guests open up sooner and tip more',growth(280,2,8),l=>l?'+'+l*3+'% from regulars':'Empty pages','petal'],robe:['Fluffy bathrobes','Guests wait longer',growth(180,1.85,14),l=>l?Math.round((1-.95**l)*100)+'% slower impatience':'Normal patience','cotton'],lock:['Staff room','More staff on duty',growth(700,2.4,6),l=>2+l+' workers','s:apron'],late:['Night licence','A longer night',growth(600,2.1,8),l=>200+l*15+' seconds','star']},
 staff:crewList('hotel',`Porter Pom|bear|#d8b8a0|porter|Up is just down with ambition.
Chef Nightlight|cat|#ffd8a0|cook|I cook better when it is quiet. Shh, onions.
Feather Duster Dee|mouse|#e8d8f0|maid|There is a crumb. I can feel it.
Front Desk Frank|frog|#b0d8b8|desk|Everything is somewhere, sir.
Telephone Thea|bunny|#ffd0e0|calm|Please hold. I will hum.
Stairs Steve|panda|#e8e8e0|porter|I do not trust boxes that go up.
Omelette Olaf|bear|#ffe090|cook|One egg is lonely. Three is a party.
Sheet Corner Shirin|cat|#e0f0ff|maid|Forty-five degrees. Always.
Lost and Found Lars|mouse|#c8c0b0|desk|We have eleven left gloves and one tuba.
Lullaby Lin|panda|#d8d0ff|calm|Your soup is on its way. Close your eyes.
Double Tray Dora|bunny|#ffb8a0|porter|One tray is just warming up.
Sauce at Midnight Sal|frog|#ff9a78|cook|The moon tells me when it is done.
Pillow Fluffer Phil|bear|#fff0f0|maid|I hit them because I care.
Concierge Quince|cat|#e8d078|desk|A trombone by four? Of course.
Violet Voicemail|mouse|#c8a8f0|calm|Beep. Hello, dear.
The Grand Porter|panda|#ffe8b0|porter|I carried the first suitcase ever.`),
 slots:slotList('lift:Lift cabins:2.2,trolley:Trolleys:1.8,lid:Silver lids:1.3,bed:Beds:2.2,door:Room doors:1.6,phone:Telephones:1,lamp:Bedside lamps:1.2,bell:Desk bells:.9,counter:Kitchen counters:2,wall:Walls:2.4,floor:Floors:2,apron:Staff outfits:1.5')};
STICK.push(['trays','Trays delivered to rooms',[10,120,800,4000]],['hotstops','Perfect lift stops',[10,100,600,3000]],['tidied','Rooms tidied by hand',[5,60,300,1500]],['oddies','Odd midnight wishes',[3,30,150,600]]);
}
