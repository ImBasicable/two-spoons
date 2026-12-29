// ---------- content ----------
const CREAM='#fdf1d8', CORAL='#ee6c4d', GOLD='#f2b134', TEAL='#2f8f83';
// topping: [label, colour, drawing]
const MENUS=[
 {id:'pizza',name:'Pizza',xp:0,steps:['scatter','cook','pour','cut'],verb:'Bake',
  pours:{hot:['Hot honey','#e8891c'],garlic:['Garlic','#fff0c4'],pesto:['Pesto','#6f9c3c']},
  tops:{pep:['Pepperoni','#c43e2b','pepperoni'],mush:['Mushroom','#d9c3a0','mushroom'],olive:['Olive','#3d4a3a','olive'],basil:['Basil','#4d9a4a','basil']}},
 {id:'burger',name:'Burger',xp:280,raw:'#d9776a',base:{bread:'#e2a558',mid:'#c9685c',top:'dome'},steps:['cook','stack','pour'],flip:true,verb:'Grill',
  pours:{ket:['Ketchup','#d8301f'],must:['Mustard','#f2bd22'],house:['House sauce','#ee8a5a']},
  tops:{cheese:['Cheese','#f5b52e','cheese'],lett:['Lettuce','#7dbb4c','lettuce'],tom:['Tomato','#d9482f','tomato'],onion:['Onion','#e3cfe6','onion'],pickle:['Pickle','#5f8f3e','pickle']}},
 {id:'sundae',liquid:true,name:'Sundae',xp:700,steps:['pour','cook','scatter'],verb:'Blend',
  pours:{van:['Vanilla','#fff0c4'],berry:['Berry','#e88aa5'],choc:['Chocolate','#7b4a32']},
  tops:{cherry:['Cherry','#c2203c','cherry'],star:['Star candy','#f2b134','star'],wafer:['Wafer','#c98d4e','wafer'],mint:['Mint','#5cb58a','mint']}},
 {id:'pancake',name:'Pancakes',xp:1200,steps:['cook','scatter','pour'],flip:true,verb:'Griddle',
  pours:{maple:['Maple','#a4581c'],honey:['Honey','#eba92c'],cocoa:['Cocoa','#4f2d1f']},
  tops:{blue:['Blueberry','#4659a3','blueberry'],ban:['Banana','#f6e08c','banana'],butter:['Butter','#ffd95a','butter'],straw:['Strawberry','#df3f4f','strawberry']}},
 {id:'ramen',liquid:true,name:'Ramen',xp:1800,steps:['cook','pour','scatter'],verb:'Boil',
  pours:{shoyu:['Shoyu','#8a4f24'],miso:['Miso','#d9a256'],chili:['Chili','#c2391f']},
  tops:{egg:['Egg','#ffc64a','egg'],nori:['Nori','#24473c','nori'],corn:['Corn','#f7d046','corn'],scal:['Scallion','#66b04e','scallion']}},
 {id:'tostada',name:'Tostada',xp:2500,raw:'#f3d58d',base:{bread:'#f3d58d',brown:true},steps:['cook','stack'],verb:'Fry',
  tops:{bean:['Beans','#6e3b2a','beans'],avo:['Avocado','#9cc25a','avocado'],salsa:['Salsa','#d6452b','salsa'],queso:['Queso','#fff3cf','queso'],rad:['Radish','#e46a91','radish']}},
 {id:'hotdog',name:'Hot dog',xp:3200,steps:['cook','stack','pour'],flip:true,verb:'Grill',raw:'#d98272',base:{bread:'#e8b56c',mid:'#d0705a'},
  pours:{must:['Mustard','#e9b71f'],ket:['Ketchup','#c5301f'],chz:['Cheese','#f59f2c']},
  tops:{kraut:['Kraut','#efe6b0','kraut'],relish:['Relish','#7fa83c','relish'],pickle:['Pickle','#5f8f3e','pickle'],crisp:['Crispy onion','#c98a3f','crisp']}},
 {id:'wings',liquid:true,name:'Wings',xp:3900,steps:['cook','pour','scatter'],verb:'Fry',look:'bowl',rim:'#3f6f8f',fill:'wings',
  pours:{smoke:['Smoky','#7a2f1c'],garlic:['Garlic','#ecd9a0'],fire:['Fire','#e0441c']},
  tops:{celery:['Celery','#a5cf6a','celery'],lime:['Lime','#8cc63f','lime'],herb:['Herbs','#3f8f4a','basil'],chil:['Chili','#c2203c','chili']}},
 {id:'cupcake',name:'Cupcake',xp:4600,steps:['cook','pour','scatter'],verb:'Bake',look:'cake',raw:'#f7e3b0',rim:'#d98aa5',
  pours:{rose:['Rose icing','#f2a7bd'],cream:['Cream icing','#fff6e0'],teal:['Mint icing','#9fd8c4']},
  tops:{pearl:['Pearls','#ffffff','pearl'],star:['Star candy','#f2b134','star'],petal:['Petals','#e8607f','petal'],stick:['Biscuit','#c98d4e','biscuit']}},
 {id:'pasta',name:'Pasta',xp:5300,steps:['cook','pour','scatter'],verb:'Boil',lv:['Firm','Medium','Soft'],look:'bowl',rim:'#4d7f5c',fill:'noodles',
  pours:{red:['Tomato','#cc3f26'],white:['Cream','#f5e8c4'],green:['Pesto','#6f9c3c']},
  tops:{ball:['Meatball','#7d4a30','meatball'],basil:['Basil','#4d9a4a','basil'],shroom:['Mushroom','#d9c3a0','mushroom'],parm:['Parmesan','#ffe9a6','parmesan']}},
 {id:'donut',name:'Donut',xp:6000,steps:['cook','pour','scatter'],flip:true,verb:'Fry',look:'cake',raw:'#f5deb0',rim:'#e8f1ee',hole:true,
  pours:{pink:['Berry glaze','#ee8fb0'],choc:['Choc glaze','#6b3d28'],moon:['Moon glaze','#8fa4dd']},
  tops:{nut:['Nuts','#c08a4a','nuts'],star:['Star candy','#f2b134','star'],sprk:['Sprinkle','#4fb3a5','sprinkle'],coco:['Coconut','#fffaf0','coconut']}},
 {id:'sushi',name:'Pressed sushi',xp:6700,steps:['cook','stack','pour'],verb:'Steam',lv:['Firm','Medium','Soft'],raw:'#fffaf0',plain:true,base:{bread:'#fffaf0'},
  pours:{soy:['Soy','#4a2a1a'],citrus:['Citrus','#e3a93a'],spicy:['Spicy mayo','#ee8a5a']},
  tops:{salmon:['Salmon','#f58e6a','salmon'],tamago:['Omelette','#f9d65c','tamago'],nori:['Nori','#24473c','nori'],cuke:['Cucumber','#9ccc78','cucumber'],leafy:['Shiso','#4f9a5a','shiso']}},
 {id:'toastie',name:'Toastie',xp:7400,steps:['stack','cook'],flip:true,verb:'Toast',base:{bread:'#f0cf94',top:'flat'},
  tops:{ched:['Cheddar','#f5a52e','cheese'],ham:['Ham','#ee9c9c','ham'],tom:['Tomato','#d9482f','tomato'],spin:['Spinach','#4f8f46','spinach']}},
 {id:'cheesecake',name:'Cheesecake',xp:8100,steps:['cook','pour','scatter','cut'],verb:'Bake',look:'cake',raw:'#fff0c0',rim:'#a8703c',
  pours:{berry:['Berry','#b83260'],caramel:['Caramel','#cf8428'],lemon:['Lemon','#f4d850']},
  tops:{rasp:['Raspberry','#d43a5e','raspberry'],kiwi:['Kiwi','#78a83c','kiwi'],mint:['Mint','#5cb58a','mint']}},
 {id:'coffee',name:'Coffee',xp:8800,steps:['cook','pour','scatter'],verb:'Brew',look:'bowl',rim:'#5b7fa3',under:'#5a3422',
  pours:{milk:['Milk foam','#f6e6cc'],oat:['Oat foam','#dcc096'],cocoa:['Cocoa foam','#a06a48']},
  tops:{cinn:['Cinnamon','#a5562a','cinnamon'],marsh:['Marshmallow','#ffffff','marshmallow'],bean:['Coffee bean','#3b2218','cbean'],star:['Star candy','#f2b134','star']}},
 {id:'pie',liquid:true,name:'Pie',xp:9500,steps:['pour','scatter','cook','cut'],verb:'Bake',look:'cake',raw:'#f6dda6',rim:'#c0c9cc',
  pours:{apple:['Apple','#d9a03c'],cherry:['Cherry','#b3243c'],blue:['Blueberry','#4b4a94']},
  tops:{leaf:['Pastry leaf','#e6b56a','pleaf'],star:['Pastry star','#eec27c','pstar'],lat:['Lattice','#dca55a','lattice']}},
 {id:'icepop',liquid:true,name:'Ice pop',xp:10200,steps:['pour','cook','scatter'],verb:'Freeze',lv:['Quick','Medium','Long'],look:'pop',
  pours:{mango:['Mango','#f7a531'],melon:['Melon','#ef6277'],lime:['Lime','#9fd45a']},
  tops:{seed:['Seeds','#3d2f2a','seeds'],kiwi:['Kiwi','#78a83c','kiwi'],coco:['Coconut','#fffaf0','coconut']}},
 {id:'crispy',name:'Crispy chicken',xp:11000,steps:['cook','stack'],flip:true,verb:'Fry',raw:'#f5dca0',base:{bread:'#dca04e',mid:'#efc877',top:'dome'},
  tops:{slaw:['Slaw','#dfe8b0','slaw'],pickle:['Pickle','#5f8f3e','pickle'],honey:['Hot honey','#e08a1e','honey'],cheese:['Cheese','#f5b52e','cheese'],lett:['Lettuce','#7dbb4c','lettuce']}},
 // more regular dishes
 {id:'dumpling',name:'Dumplings',xp:12000,steps:['cook','scatter','pour'],verb:'Steam',lv:['Firm','Medium','Soft'],look:'bowl',rim:'#c98a5a',fill:'dumplings',
  pours:{soy:['Soy','#4a2a1a'],chil:['Chili oil','#d8381f'],vin:['Black vinegar','#5a3040']},
  tops:{scal:['Scallion','#66b04e','scallion'],ses:['Sesame','#f0dcae','sesame'],chil:['Chili','#c2203c','chili'],shroom:['Mushroom','#d9c3a0','mushroom']}},
 {id:'curry',liquid:true,name:'Curry rice',xp:13000,steps:['cook','pour','scatter'],verb:'Simmer',lv:['Quick','Medium','Long'],look:'bowl',rim:'#4a7a9a',fill:'rice',
  pours:{gold:['Golden curry','#e0992a'],green:['Green curry','#8fae4a'],red:['Red curry','#c8482a']},
  tops:{egg:['Egg','#ffc64a','egg'],pot:['Potato','#f0cf7a','potato'],car:['Carrot','#f08a3a','carrot'],spin:['Spinach','#4f8f46','spinach']}},
 {id:'waffle',name:'Waffle',xp:14000,steps:['cook','scatter','pour'],flip:true,verb:'Press',look:'cake',raw:'#f7dfa0',rim:'#e8f1ee',waffle:true,
  pours:{maple:['Maple','#a4581c'],choc:['Chocolate','#5a3020'],cream:['Cream','#fff6e0']},
  tops:{straw:['Strawberry','#df3f4f','strawberry'],blue:['Blueberry','#4659a3','blueberry'],ban:['Banana','#f6e08c','banana'],butter:['Butter','#ffd95a','butter']}},
 {id:'bao',name:'Bao bun',xp:15000,steps:['cook','stack'],verb:'Steam',lv:['Firm','Medium','Soft'],raw:'#fff6ea',plain:true,base:{bread:'#fff6ea',mid:'#a8573a',top:'dome'},
  tops:{cuke:['Cucumber','#9ccc78','cucumber'],slaw:['Slaw','#dfe8b0','slaw'],nut:['Nuts','#c08a4a','nuts'],herb:['Herbs','#3f8f4a','basil'],chil:['Chili','#c2203c','chili']}},
 // fusion dishes: cook both parents enough times, then combine them in the Fusion Lab
 {id:'ramenburger',name:'Ramen burger',from:['ramen','burger'],about:'Crisp noodle buns around a juicy patty. A real street-food hit.',steps:['cook','stack','pour'],flip:true,verb:'Sear',raw:'#f3d777',base:{bread:'#f3d070',mid:'#8f4a38',top:'noodle',noodle:true},
  pours:{shoyu:['Shoyu glaze','#7a4020'],spicy:['Spicy mayo','#ee8a5a']},
  tops:{egg:['Egg','#ffc64a','egg'],scal:['Scallion','#66b04e','scallion'],nori:['Nori','#24473c','nori'],cheese:['Cheese','#f5b52e','cheese']}},
 {id:'sushitostada',name:'Sushi tostada',from:['sushi','tostada'],about:'Mexican crunch meets Japanese raw fish on one crisp shell.',steps:['cook','stack','pour'],verb:'Fry',raw:'#f3d58d',base:{bread:'#f3d58d',brown:true},
  pours:{citrus:['Citrus','#e3a93a'],spicy:['Spicy mayo','#ee8a5a']},
  tops:{salmon:['Salmon','#f58e6a','salmon'],avo:['Avocado','#9cc25a','avocado'],nori:['Nori','#24473c','nori'],rad:['Radish','#e46a91','radish']}},
 {id:'affogato',liquid:true,name:'Affogato',from:['sundae','coffee'],about:'An Italian classic: hot coffee poured over cold ice cream.',steps:['cook','pour','scatter'],verb:'Brew',look:'bowl',rim:'#b88a6a',under:'#fff6e0',fill:'scoops',
  pours:{shot:['Espresso','#4a2818'],mocha:['Mocha','#7a4a30']},
  tops:{wafer:['Wafer','#c98d4e','wafer'],bean:['Coffee bean','#3b2218','cbean'],nut:['Nuts','#c08a4a','nuts'],cherry:['Cherry','#c2203c','cherry']}},
 {id:'chickpan',name:'Chicken pancakes',from:['crispy','pancake'],about:'Crispy chicken on fluffy pancakes, sweet and salty at once.',steps:['cook','stack','pour'],flip:true,verb:'Fry',raw:'#f5dca0',base:{bread:'#e0a85c',mid:'#efc877'},
  pours:{maple:['Maple','#a4581c'],honey:['Hot honey','#e08a1e']},
  tops:{butter:['Butter','#ffd95a','butter'],pickle:['Pickle','#5f8f3e','pickle'],slaw:['Slaw','#dfe8b0','slaw'],chil:['Chili','#c2203c','chili']}},
 {id:'donutsand',name:'Donut ice cream sandwich',from:['donut','sundae'],about:'A warm donut hugging a cold scoop.',steps:['cook','stack','pour'],verb:'Fry',flip:true,raw:'#f5deb0',base:{bread:'#e6ad62',mid:'#fff0cf',top:'dome'},
  pours:{pink:['Berry glaze','#ee8fb0'],choc:['Choc glaze','#6b3d28']},
  tops:{straw:['Strawberry','#df3f4f','strawberry'],sprk:['Sprinkle','#4fb3a5','sprinkle'],ban:['Banana','#f6e08c','banana'],nut:['Nuts','#c08a4a','nuts']}},
 {id:'wingpizza',name:'Buffalo pizza',from:['wings','pizza'],about:'Spicy wing flavour on a cheesy pizza.',steps:['pour','scatter','cook','cut'],verb:'Bake',look:'cake',raw:'#f3d9a0',rim:'#e0b070',
  pours:{fire:['Buffalo','#e8602a'],garlic:['Garlic','#f0dfae']},
  tops:{chick:['Crispy chicken','#d9934a','chicken'],celery:['Celery','#a5cf6a','celery'],cheese:['Cheese','#f5b52e','cheese'],onion:['Onion','#e3cfe6','onion']}},
 {id:'piecake',name:'Pie cake',from:['pie','cheesecake'],about:'Cheesecake baked inside a pie. No regrets.',steps:['cook','pour','scatter','cut'],verb:'Bake',look:'cake',raw:'#fff0c0',rim:'#c98a4a',
  pours:{cherry:['Cherry','#b3243c'],caramel:['Caramel','#cf8428']},
  tops:{pstar:['Pastry star','#eec27c','pstar'],rasp:['Raspberry','#d43a5e','raspberry'],mint:['Mint','#5cb58a','mint']}},
 {id:'pastatoastie',name:'Spaghetti toastie',from:['pasta','toastie'],about:'Saucy pasta pressed inside cheesy toast.',steps:['stack','cook'],flip:true,verb:'Toast',base:{bread:'#f0cf94',mid:'#e8b04a',top:'flat'},
  tops:{cheese:['Cheese','#f5a52e','cheese'],ball:['Meatball','#7d4a30','meatball'],basil:['Basil','#4d9a4a','basil'],tom:['Tomato','#d9482f','tomato']}},
 {id:'noridog',name:'Nori dog',from:['hotdog','sushi'],about:'A Japanese-style hot dog with seaweed and mayo.',steps:['cook','stack','pour'],flip:true,verb:'Grill',raw:'#d98272',base:{bread:'#e8b56c',mid:'#d0705a'},
  pours:{mayo:['Mayo','#fff0c8'],teri:['Teriyaki','#6a3418']},
  tops:{nori:['Nori','#24473c','nori'],tamago:['Omelette','#f9d65c','tamago'],rad:['Radish','#e46a91','radish'],crisp:['Crispy onion','#c98a3f','crisp']}},
 {id:'icecupcake',liquid:true,name:'Ice cream cupcake',from:['cupcake','icepop'],about:'A frozen scoop wearing a cupcake for a hat.',steps:['pour','cook','scatter'],verb:'Freeze',lv:['Quick','Medium','Long'],look:'cake',raw:'#f7e3b0',rim:'#8fc4d8',cold:true,
  pours:{mango:['Mango','#f7a531'],melon:['Melon','#ef6277'],mintc:['Mint','#9fd8c4']},
  tops:{star:['Star candy','#f2b134','star'],sprk:['Sprinkle','#4fb3a5','sprinkle'],coco:['Coconut','#fffaf0','coconut'],kiwi:['Kiwi','#78a83c','kiwi']}}
];
const LEVEL=['Light','Medium','Dark'], SECS=[6,10,14,3,17.4], FUSE_NEED=4;
const menuById=id=>MENUS.find(m=>m.id===id);
const NAMES=['Marmalade','Juniper','Bog','Smokey','Waffles','Otis','Clementine','Fig','Bramble','Zuzu','Pickle','Biscotti','Mochi','Pepper'];
const KINDS=['cat','bunny','frog','cat','cat','bunny','cat','bunny','cat','frog','cat','bunny','cat','cat'];
const COLS=['#ffab5e','#dcb8ec','#8ed68c','#a3b0d4','#f3cf8a','#c9a68c','#ff9f8a','#b7a0e0','#8f7a86','#7fcfc0','#fff0dc','#e0b48a','#f7c6d2','#6f6a86'];
const WEAR=['scarf','bow','','apron','bow','scarf','apron','scarf','bow','','scarf','apron','bow','scarf'];
// upgrades have levels; old saves with one level keep it
const UPS={
 burner:{name:'Bigger appliances',about:'One more space on every appliance',cost:[60,260]},
 trays:{name:'Deeper trays',about:'Toppings last longer before a refill',cost:[40,120,300]},
 stool:{name:'Comfy stools',about:'Customers stay patient for longer',cost:[70,180,420]},
 bell:{name:'Kitchen bell',about:'Rings when food is perfectly cooked',cost:[40]},
 steady:{name:'Steady heat',about:'The perfect cooking zone gets wider',cost:[90,220,480]},
 jar:{name:'Tip jar',about:'Every tip is 10% bigger per level',cost:[100,250,520]},
 sign:{name:'Bright sign',about:'One more customer each day',cost:[120,340]}};
// decorations: [name, spot, price, currency: c coins / s golden spoons]. Each one owned adds charm.
const SPOTS={lights:'Lights',awning:'Awning',counter:'Counter',friend:'Little friend',wall:'Kitchen wall'};
const DECOR={
 paper:['Paper lanterns','lights',0,'c'],fairy:['Fairy lights','lights',80,'c'],stars:['Paper stars','lights',220,'c'],hearts:['Glowing hearts','lights',6,'s'],
 coral:['Coral stripes','awning',0,'c'],mintaw:['Mint stripes','awning',70,'c'],berry:['Berry stripes','awning',160,'c'],goldaw:['Golden stripes','awning',8,'s'],
 peach:['Peach wood','counter',0,'c'],walnut:['Walnut','counter',90,'c'],marble:['Marble','counter',260,'c'],rose:['Rose tile','counter',7,'s'],
 none:['No friend yet','friend',0,'c'],cactus:['Cactus','friend',50,'c'],fish:['Goldfish','friend',180,'c'],kitten:['Sleepy kitten','friend',12,'s'],
 brick:['Peach brick','wall',0,'c'],sky:['Sky tile','wall',90,'c'],matcha:['Matcha tile','wall',90,'c'],night:['Starry night','wall',9,'s']};
const FREE={lights:'paper',awning:'coral',counter:'peach',friend:'none',wall:'brick'};
const GOALS={great:['Score 80% or more',n=>n+' dishes',[3,4,5]],perfect:['Score 95% or more',n=>n+(n>1?' dishes':' dish'),[1,2]],streak:['Good dishes in a row',n=>'streak of '+n,[3,4]],care:['Do the mid-cook job',n=>n+' times',[2,3]],special:['Serve the daily special',n=>n+(n>1?' times':' time'),[1,2]]};
const GEAR={oven:['Deck oven','Turn'],grill:['Flat-top grill','Flip'],fryer:['Fryer','Shake'],hob:['Gas range','Stir'],blender:['Blender','Pulse'],brew:['Coffee machine','Swirl'],freezer:['Freezer','Turn']};
const ON={pizza:'oven',burger:'grill',sundae:'blender',pancake:'grill',ramen:'hob',tostada:'fryer',hotdog:'grill',wings:'fryer',cupcake:'oven',pasta:'hob',donut:'fryer',sushi:'hob',toastie:'grill',cheesecake:'oven',coffee:'brew',pie:'oven',icepop:'freezer',crispy:'fryer',dumpling:'hob',curry:'hob',waffle:'grill',bao:'hob',ramenburger:'grill',sushitostada:'fryer',affogato:'brew',chickpan:'fryer',donutsand:'fryer',wingpizza:'oven',piecake:'oven',pastatoastie:'grill',noridog:'grill',icecupcake:'freezer'};
const NONE={pour:'No sauce',scatter:'No toppings',stack:'No fillings',cut:'Do not slice'};
const stepName=(m,s)=>({scatter:'Toppings',stack:'Stacking',pour:m.liquid?'Pouring':'Sauce',cut:'Slicing',cook:m.verb,ice:'Ice'})[s];
// sauce drawings a customer can ask for, as points around the middle of the food
const SHAPES={heart:'a heart',star:'a star',smile:'a smile',swirl:'a swirl'};
const shapeLines=k=>{const L=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),A=Math.PI*2;
  if(k==='heart')return[L(48,t=>{const a=t*A;return[72*Math.sin(a)**3,-(58*Math.cos(a)-22*Math.cos(2*a)-9*Math.cos(3*a)-4*Math.cos(4*a))]})];
  if(k==='star')return[L(50,t=>{const v=t*10,i=Math.floor(v),f=v-i,p=j=>{const r=j%2?32:78,a=j*A/10;return[Math.sin(a)*r,-Math.cos(a)*r]},a=p(i),b=p(i+1);return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]})];
  if(k==='smile')return[L(5,t=>[-30,-42+t*22]),L(5,t=>[30,-42+t*22]),L(24,t=>[Math.cos(.35+t*2.44)*62,Math.sin(.35+t*2.44)*56-2])];
  return[L(60,t=>[Math.cos(t*A*2.3)*(8+t*68),Math.sin(t*A*2.3)*(8+t*68)])]};
