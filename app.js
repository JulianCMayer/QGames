// Jedes Thema hat eigene Woerter und einen eigenen Abschluss-Satz. Die Spielregeln sind fuer alle gleich.
const themes = {
  safari: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'elephant', german: 'Elefant', emoji: '🐘' }, { english: 'tiger', german: 'Tiger', emoji: '🐅' },
      { english: 'monkey', german: 'Affe', emoji: '🐒' }, { english: 'mango', german: 'Mango', emoji: '🥭' },
      { english: 'sun', german: 'Sonne', emoji: '☀️', soundsLike: ['son'] }, { english: 'rain', german: 'Regen', emoji: '🌧️', soundsLike: ['reign', 'rein'] },
      { english: 'train', german: 'Zug', emoji: '🚂' }, { english: 'flower', german: 'Blume', emoji: '🌺', soundsLike: ['flour', 'flawer', 'flaver', 'flavour', 'flavor'] },
      { english: 'blue', german: 'Blau', emoji: '🔵', soundsLike: ['blew', 'blu', 'bloo', 'blow', 'below', 'glue', 'blau', 'flu'] }, { english: 'star', german: 'Stern', emoji: '⭐' },
      { english: 'snake', german: 'Schlange', emoji: '🐍', soundsLike: ['snack', 'snakes', 'sneak'] }, { english: 'parrot', german: 'Papagei', emoji: '🦜', soundsLike: ['carrot', 'parrots', 'perrot'] },
    ],
  },
  restaurant: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'table', german: 'Tisch', emoji: '', svg: 'table', soundsLike: ['tabel', 'tablet'] },
      { english: 'chair', german: 'Stuhl', emoji: '🪑', soundsLike: ['share', 'cher', 'chare', 'char', 'cheer', 'chain', 'chia'] },
      { english: 'waiter', german: 'Kellner', emoji: '🤵', soundsLike: ['water', 'wader', 'whiter'] },
      { english: 'chef', german: 'Koch', emoji: '🧑‍🍳', soundsLike: ['shef', 'sheff', 'jeff'] },
      { english: 'plate', german: 'Teller', emoji: '🍽️', soundsLike: ['played', 'plait'] },
      { english: 'spoon', german: 'Löffel', emoji: '🥄' },
      { english: 'cup', german: 'Tasse', emoji: '☕', soundsLike: ['cop'] },
      { english: 'pizza', german: 'Pizza', emoji: '🍕' },
      { english: 'soup', german: 'Suppe', emoji: '🍲', soundsLike: ['soop'] },
      { english: 'cake', german: 'Kuchen', emoji: '🍰' },
      { english: 'pasta', german: 'Nudeln', emoji: '🍝', soundsLike: ['paster', 'pastor'] },
      { english: 'juice', german: 'Saft', emoji: '🧃', soundsLike: ['juse', 'deuce', 'jews'] },
    ],
  },
  playground: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'slide', german: 'Rutsche', emoji: '🛝', soundsLike: ['slight', 'sly'] },
      { english: 'swing', german: 'Schaukel', emoji: '', svg: 'swing', soundsLike: ['swim', 'sweet'] },
      { english: 'ball', german: 'Ball', emoji: '⚽', soundsLike: ['bowl', 'bol'] },
      { english: 'bucket', german: 'Eimer', emoji: '🪣', soundsLike: ['bookit', 'backet'] },
      { english: 'kite', german: 'Drachen', emoji: '🪁', soundsLike: ['kyte', 'kait'] },
      { english: 'bike', german: 'Fahrrad', emoji: '🚲', soundsLike: ['bikes'] },
      { english: 'tree', german: 'Baum', emoji: '🌳', soundsLike: ['three', 'tea'] },
      { english: 'ladder', german: 'Leiter', emoji: '🪜', soundsLike: ['letter', 'later'] },
      { english: 'scooter', german: 'Roller', emoji: '🛴', soundsLike: ['scuter', 'shooter'] },
      { english: 'balloon', german: 'Luftballon', emoji: '🎈', soundsLike: ['baloon', 'ballon'] },
      { english: 'skateboard', german: 'Skateboard', emoji: '🛹', soundsLike: ['skate board', 'skateboards', 'skate'] },
      { english: 'bubbles', german: 'Seifenblasen', emoji: '🫧', soundsLike: ['bubble', 'babbles', 'bobbles'] },
    ],
  },
  shop: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'cart', german: 'Einkaufswagen', emoji: '🛒', soundsLike: ['card', 'kart', 'cut'] },
      { english: 'basket', german: 'Korb', emoji: '🧺', soundsLike: ['baskets'] },
      { english: 'money', german: 'Geld', emoji: '💶', soundsLike: ['many', 'mani'] },
      { english: 'bag', german: 'Tasche', emoji: '🛍️', soundsLike: ['back', 'beg'] },
      { english: 'shop', german: 'Laden', emoji: '🏪', soundsLike: ['chop', 'shops'] },
      { english: 'apple', german: 'Apfel', emoji: '🍎' },
      { english: 'banana', german: 'Banane', emoji: '🍌' },
      { english: 'milk', german: 'Milch', emoji: '🥛' },
      { english: 'bread', german: 'Brot', emoji: '🍞', soundsLike: ['bred'] },
      { english: 'egg', german: 'Ei', emoji: '🥚' },
      { english: 'cheese', german: 'Käse', emoji: '🧀', soundsLike: ['chees', 'cheeses', 'these'] },
      { english: 'carrot', german: 'Karotte', emoji: '🥕', soundsLike: ['carot', 'parrot', 'karotte'] },
    ],
  },
  teaparty: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'teapot', german: 'Teekanne', emoji: '🫖', soundsLike: ['tea pot', 'tipot', 'tea part'] },
      { english: 'cup', german: 'Tasse', emoji: '☕', soundsLike: ['cop'] },
      { english: 'milk', german: 'Milch', emoji: '🥛' },
      { english: 'cookie', german: 'Keks', emoji: '🍪', soundsLike: ['cooky', 'kooky', 'cooki'] },
      { english: 'cupcake', german: 'Törtchen', emoji: '🧁', soundsLike: ['cup cake', 'cubcake'] },
      { english: 'sandwich', german: 'Sandwich', emoji: '🥪', soundsLike: ['sand which', 'sandwhich', 'samwich'] },
      { english: 'strawberry', german: 'Erdbeere', emoji: '🍓', soundsLike: ['strawberries', 'straw berry', 'strobery'] },
      { english: 'teddy', german: 'Teddy', emoji: '🧸', soundsLike: ['tady', 'eddie', 'teddi', 'daddy'] },
      { english: 'hat', german: 'Hut', emoji: '🎩', soundsLike: ['hut', 'had', 'hot', 'hats'] },
      { english: 'honey', german: 'Honig', emoji: '🍯', soundsLike: ['hunny', 'hanni', 'money'] },
      { english: 'lemon', german: 'Zitrone', emoji: '🍋', soundsLike: ['lemmon', 'lemons', 'lemon tea'] },
      { english: 'cherry', german: 'Kirsche', emoji: '🍒', soundsLike: ['cherries', 'sherry', 'cheery', 'jerry'] },
    ],
  },
  zoo: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'zookeeper', german: 'Tierpfleger', emoji: '', svg: 'zookeeper', soundsLike: ['zoo keeper', 'keeper', 'zookeepers'] },
      { english: 'petting zoo', german: 'Streichelzoo', emoji: '', svg: 'pettingzoo', soundsLike: ['petting', 'betting zoo', 'petting too', 'pettingzoo'] },
      { english: 'fence', german: 'Zaun', emoji: '', svg: 'fence', soundsLike: ['fens', 'fences', 'pence', 'fents'] },
      { english: 'ticket', german: 'Eintrittskarte', emoji: '🎟️', soundsLike: ['tickets', 'tick it', 'tiket'] },
      { english: 'map', german: 'Lageplan', emoji: '🗺️', soundsLike: ['mop', 'mapp', 'nap', 'maps'] },
      { english: 'ice cream', german: 'Eis', emoji: '🍦', soundsLike: ['icecream', 'i scream', 'ice-cream', 'ice crime'] },
      { english: 'lion', german: 'Löwe', emoji: '🦁', soundsLike: ['lyon', 'line', 'lying'] },
      { english: 'giraffe', german: 'Giraffe', emoji: '🦒', soundsLike: ['giraf', 'draft', 'jiraf'] },
      { english: 'zebra', german: 'Zebra', emoji: '🦓', soundsLike: ['zibra', 'zeebra'] },
      { english: 'penguin', german: 'Pinguin', emoji: '🐧', soundsLike: ['pengwin', 'pinguin', 'pen win'] },
      { english: 'flamingo', german: 'Flamingo', emoji: '🦩', soundsLike: ['flamingos', 'flaming go', 'flamengo'] },
      { english: 'camera', german: 'Kamera', emoji: '📷', soundsLike: ['camra', 'cameras', 'kamera'] },
    ],
  },
  northpole: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'polar bear', german: 'Eisbär', emoji: '🐻‍❄️', soundsLike: ['polar', 'polarbear', 'pola bear', 'solar bear'] },
      { english: 'seal', german: 'Robbe', emoji: '🦭', soundsLike: ['zeal', 'seel', 'ceil', 'seals'] },
      { english: 'reindeer', german: 'Rentier', emoji: '🦌', soundsLike: ['rain deer', 'raindeer', 'rein deer', 'reindeers'] },
      { english: 'whale', german: 'Wal', emoji: '🐋', soundsLike: ['wale', 'wail', 'well', 'while', 'whales'] },
      { english: 'owl', german: 'Eule', emoji: '🦉', soundsLike: ['owls', 'howl', 'aul'] },
      { english: 'igloo', german: 'Iglu', emoji: '', svg: 'igloo', soundsLike: ['iglu', 'igloos', 'ig loo', 'eagle'] },
      { english: 'snowman', german: 'Schneemann', emoji: '⛄', soundsLike: ['snow man', 'snowmen', 'snowmann'] },
      { english: 'sled', german: 'Schlitten', emoji: '🛷', soundsLike: ['sledge', 'slad', 'slid', 'slade'] },
      { english: 'snowflake', german: 'Schneeflocke', emoji: '❄️', soundsLike: ['snow flake', 'snowflakes', 'snow'] },
      { english: 'Santa', german: 'Weihnachtsmann', emoji: '🎅', soundsLike: ['santa', 'santer', 'sander', 'center'] },
      { english: 'gloves', german: 'Handschuhe', emoji: '🧤', soundsLike: ['glove', 'globes', 'gloss'] },
      { english: 'scarf', german: 'Schal', emoji: '🧣', soundsLike: ['scar', 'skarf', 'scarves'] },
    ],
  },
  southsea: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'parrot', german: 'Papagei', emoji: '🦜', soundsLike: ['carrot', 'parrots', 'perrot'] },
      { english: 'palm tree', german: 'Palme', emoji: '🌴', soundsLike: ['palm', 'palmtree', 'pam tree', 'bomb tree'] },
      { english: 'coconut', german: 'Kokosnuss', emoji: '🥥', soundsLike: ['coco nut', 'coconuts', 'cocoanut', 'coco'] },
      { english: 'pineapple', german: 'Ananas', emoji: '🍍', soundsLike: ['pine apple', 'pinapple', 'pineapples'] },
      { english: 'turtle', german: 'Schildkröte', emoji: '🐢', soundsLike: ['turtles', 'tertle', 'turtel', 'total'] },
      { english: 'fish', german: 'Fisch', emoji: '🐠', soundsLike: ['fisch', 'fishes', 'fist'] },
      { english: 'shell', german: 'Muschel', emoji: '🐚', soundsLike: ['shall', 'shel', 'chell', 'shells'] },
      { english: 'crab', german: 'Krabbe', emoji: '🦀', soundsLike: ['crabs', 'grab', 'krab'] },
      { english: 'dolphin', german: 'Delfin', emoji: '🐬', soundsLike: ['dolfin', 'dolphins', 'dolfine'] },
      { english: 'boat', german: 'Boot', emoji: '⛵', soundsLike: ['boot', 'bout', 'vote', 'boats'] },
      { english: 'octopus', german: 'Krake', emoji: '🐙', soundsLike: ['octo', 'oktopus', 'octopuses'] },
      { english: 'wave', german: 'Welle', emoji: '🌊', soundsLike: ['waves', 'wafe', 'weave', 'wait'] },
    ],
  },
  house: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'bed', german: 'Bett', emoji: '🛏️', soundsLike: ['bad', 'bet', 'bett', 'beds'] },
      { english: 'sofa', german: 'Sofa', emoji: '', svg: 'sofa', soundsLike: ['sopha', 'sofer', 'so far', 'soda', 'sofas'] },
      { english: 'chair', german: 'Stuhl', emoji: '🪑', soundsLike: ['share', 'cher', 'chare', 'char', 'cheer', 'chain', 'chia'] },
      { english: 'table', german: 'Tisch', emoji: '', svg: 'table', soundsLike: ['tabel', 'tablet'] },
      { english: 'lamp', german: 'Lampe', emoji: '', svg: 'lamp', soundsLike: ['lamb', 'lump', 'lamps'] },
      { english: 'shelf', german: 'Regal', emoji: '', svg: 'shelf', soundsLike: ['shelves', 'self', 'shell', 'shelve'] },
      { english: 'pillow', german: 'Kissen', emoji: '', svg: 'pillow', soundsLike: ['pillows', 'pilo', 'billow', 'pillar'] },
      { english: 'mirror', german: 'Spiegel', emoji: '🪞', soundsLike: ['mirrors', 'mira', 'mirra', 'miller'] },
      { english: 'bath', german: 'Badewanne', emoji: '🛁', soundsLike: ['bathtub', 'path', 'bart', 'bass'] },
      { english: 'door', german: 'Tür', emoji: '🚪', soundsLike: ['dor', 'doors', 'dora'] },
      { english: 'window', german: 'Fenster', emoji: '🪟', soundsLike: ['windo', 'windows', 'when do'] },
    ],
  },
  icecream: {
    finish: 'Well done! You are a star!',
    words: [
      { english: 'ice cream', german: 'Eis', emoji: '🍦', soundsLike: ['icecream', 'i scream', 'ice-cream', 'ice crime'] },
      { english: 'cone', german: 'Waffeltüte', emoji: '', svg: 'cone', soundsLike: ['cones', 'cohn', 'phone', 'come', 'corn'] },
      { english: 'ice lolly', german: 'Eis am Stiel', emoji: '', svg: 'icelolly', soundsLike: ['lolly', 'ice lolli', 'ice lollies', 'popsicle', 'i lolly'] },
      { english: 'sprinkles', german: 'Streusel', emoji: '', svg: 'sprinkles', soundsLike: ['sprinkle', 'sprinkels', 'springles', 'wrinkles'] },
      { english: 'chocolate', german: 'Schokolade', emoji: '🍫', soundsLike: ['choclate', 'chocolat', 'chocolates', 'choco'] },
      { english: 'strawberry', german: 'Erdbeere', emoji: '🍓', soundsLike: ['strawberries', 'straw berry', 'strobery'] },
      { english: 'banana', german: 'Banane', emoji: '🍌', soundsLike: ['bananas', 'nana', 'banane'] },
      { english: 'lemon', german: 'Zitrone', emoji: '🍋', soundsLike: ['lemmon', 'lemons', 'melon'] },
      { english: 'cherry', german: 'Kirsche', emoji: '🍒', soundsLike: ['cherries', 'sherry', 'cheery', 'jerry'] },
      { english: 'cup', german: 'Becher', emoji: '', svg: 'icecup', soundsLike: ['cop', 'cups', 'cap', 'cub'] },
      { english: 'cold', german: 'kalt', emoji: '🥶', soundsLike: ['coled', 'colt', 'called', 'gold', 'cool'] },
      { english: 'spoon', german: 'Löffel', emoji: '🥄', soundsLike: ['spoons', 'spune', 'spoo'] },
    ],
  },
};
// Fuer Woerter ohne passendes Emoji (z. B. Tisch) gibt es eine kleine Zeichnung.
const drawings = {
  swing: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><path d="M10 92 L24 10 L76 10 L90 92" fill="none" stroke="#3db7a3" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M38 12 V62 M62 12 V62" stroke="#8a6a4a" stroke-width="3"/><rect x="31" y="60" width="38" height="9" rx="3" fill="#f68b33"/></svg>',
  table: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><rect x="6" y="30" width="88" height="12" rx="4" fill="#b5713a"/><rect x="6" y="30" width="88" height="5" rx="3" fill="#d08b4c"/><rect x="14" y="42" width="9" height="46" rx="3" fill="#99602f"/><rect x="77" y="42" width="9" height="46" rx="3" fill="#99602f"/><rect x="30" y="42" width="40" height="6" rx="2" fill="#99602f"/></svg>',
  // Tierpfleger: ganze Figur in Zoo-Kleidung mit Safarihut und Fischeimer, daneben wartet eine Robbe.
  zookeeper: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><ellipse cx="50" cy="95" rx="46" ry="4" fill="#9ed99a"/><path d="M29 66 H51 V90 H42 V72 H38 V90 H29 Z" fill="#3f7d4a"/><rect x="27" y="88" width="12" height="7" rx="3" fill="#7a4b28"/><rect x="41" y="88" width="12" height="7" rx="3" fill="#7a4b28"/><path d="M26 50 Q26 41 35 41 H45 Q54 41 54 50 V67 H26 Z" fill="#cdb27a"/><path d="M35 41 L40 49 L45 41" fill="#f2c29b" stroke="#a88d55" stroke-width="1.5"/><rect x="29" y="52" width="8" height="7" rx="1.5" fill="#b89a5f"/><circle cx="47" cy="55" r="3.2" fill="#2f9e57"/><path d="M28 47 Q20 56 24 66" fill="none" stroke="#cdb27a" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="67" r="3.6" fill="#f2c29b"/><path d="M52 47 Q60 54 62 62" fill="none" stroke="#cdb27a" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="63" r="3.6" fill="#f2c29b"/><path d="M57 66 H77 L74 85 H60 Z" fill="#3db7a3"/><rect x="56" y="64" width="22" height="4" rx="2" fill="#2a9886"/><path d="M58 65 Q67 52 76 65" fill="none" stroke="#7a6a5a" stroke-width="1.8"/><path d="M62 64 l-3 -6 l5 2 z M70 64 q2 -9 7 -10 l-1 5 l3 2 z" fill="#5aa0d8"/><circle cx="40" cy="30" r="11" fill="#f2c29b"/><path d="M29 27 Q30 21 34 21 L32 30 Z M51 27 Q50 21 46 21 L48 30 Z" fill="#6b4226"/><circle cx="36" cy="30" r="1.5" fill="#263238"/><circle cx="44" cy="30" r="1.5" fill="#263238"/><circle cx="33" cy="34" r="2" fill="#f4a0a0" opacity=".7"/><circle cx="47" cy="34" r="2" fill="#f4a0a0" opacity=".7"/><path d="M36.5 35 Q40 38.5 43.5 35" fill="none" stroke="#263238" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="40" cy="22" rx="18" ry="3.6" fill="#b8925a"/><path d="M29 22 Q29 9 40 9 Q51 9 51 22 Z" fill="#d8b57a"/><rect x="29.5" y="17" width="21" height="3.5" fill="#2f9e57"/><text x="88" y="95" font-size="24" text-anchor="middle">🦭</text></svg>',
  // Streichelzoo: Kind streichelt eine Ziege.
  pettingzoo: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><ellipse cx="50" cy="92" rx="48" ry="7" fill="#9ed99a"/><text x="68" y="92" font-size="68" text-anchor="middle">🐐</text><text x="22" y="90" font-size="52" text-anchor="middle">🧒</text><text x="42" y="28" font-size="26" text-anchor="middle">💕</text></svg>',
  // Iglu aus Schneebloecken mit dunklem Eingang.
  igloo: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><ellipse cx="50" cy="88" rx="48" ry="8" fill="#e8f4fb"/><path d="M8 86 Q8 26 50 26 Q92 26 92 86 Z" fill="#fff" stroke="#9cc8e3" stroke-width="3"/><g fill="none" stroke="#9cc8e3" stroke-width="2.5"><path d="M10 72 H90 M13 58 H87 M20 44 H80 M33 32 H67"/><path d="M30 86 V72 M70 86 V72 M22 72 V58 M48 72 V58 M78 72 V58 M35 58 V44 M62 58 V44 M50 44 V32"/></g><path d="M36 86 V72 Q36 58 50 58 Q64 58 64 72 V86 Z" fill="#9cc8e3"/><path d="M41 86 V73 Q41 64 50 64 Q59 64 59 73 V86 Z" fill="#2c4a63"/></svg>',
  // Tischlampe mit leuchtendem Schirm.
  lamp: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><path d="M50 50 L18 82 H82 Z" fill="#fff3b0" opacity=".55"/><path d="M30 12 H70 L82 46 H18 Z" fill="#f68b33"/><path d="M30 12 H70 L72 18 H28 Z" fill="#f9a85c"/><rect x="46" y="46" width="8" height="38" rx="3" fill="#8a6a4a"/><ellipse cx="50" cy="88" rx="22" ry="6" fill="#6b4f37"/><rect x="28" y="82" width="44" height="6" rx="3" fill="#8a6a4a"/><circle cx="50" cy="50" r="5" fill="#ffd66b"/></svg>',
  // Regal mit bunten Buechern und einer Pflanze.
  shelf: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><rect x="12" y="8" width="76" height="86" rx="3" fill="#99602f"/><rect x="17" y="13" width="66" height="76" fill="#f3e2c7"/><rect x="17" y="36" width="66" height="5" fill="#99602f"/><rect x="17" y="62" width="66" height="5" fill="#99602f"/><rect x="20" y="16" width="7" height="20" fill="#e4574f"/><rect x="28" y="19" width="6" height="17" fill="#3db7a3"/><rect x="35" y="17" width="8" height="19" fill="#5aa0d8"/><rect x="44" y="21" width="6" height="15" fill="#ffd66b"/><text x="70" y="35" font-size="18" text-anchor="middle">🪴</text><rect x="20" y="45" width="8" height="17" fill="#9b6bd6"/><path d="M30 62 L38 44 L44 47 L36 62 Z" fill="#f68b33"/><rect x="58" y="44" width="7" height="18" fill="#3db7a3"/><rect x="66" y="47" width="6" height="15" fill="#e4574f"/><rect x="73" y="45" width="7" height="17" fill="#ffd66b"/><rect x="22" y="72" width="22" height="17" rx="2" fill="#5aa0d8"/><rect x="50" y="70" width="7" height="19" fill="#f68b33"/><rect x="58" y="73" width="6" height="16" fill="#9b6bd6"/><rect x="65" y="71" width="8" height="18" fill="#e4574f"/></svg>',
  // Sofa ohne Lampe daneben (das Emoji zeigt eine Lampe, die mit "lamp" verwechselt werden koennte).
  sofa: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><rect x="18" y="30" width="64" height="30" rx="8" fill="#3d8fd8"/><rect x="20" y="54" width="60" height="18" rx="5" fill="#5aa0d8"/><path d="M50 56 V70" stroke="#3d8fd8" stroke-width="2"/><rect x="6" y="44" width="16" height="32" rx="7" fill="#2f78bd"/><rect x="78" y="44" width="16" height="32" rx="7" fill="#2f78bd"/><rect x="26" y="38" width="16" height="14" rx="4" fill="#ffd66b" transform="rotate(-8 34 45)"/><rect x="12" y="76" width="6" height="10" rx="2" fill="#7a4b28"/><rect x="82" y="76" width="6" height="10" rx="2" fill="#7a4b28"/></svg>',
  // Weiches Kissen mit Streifen.
  pillow: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><path d="M10 28 Q14 22 22 26 Q50 18 78 26 Q86 22 90 28 Q84 50 90 72 Q86 78 78 74 Q50 82 22 74 Q14 78 10 72 Q16 50 10 28 Z" fill="#bfe6fb" stroke="#5aa0d8" stroke-width="3" stroke-linejoin="round"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M22 40 Q50 34 78 40 M20 50 H80 M22 60 Q50 66 78 60"/></g><path d="M40 30 Q50 44 60 30" fill="none" stroke="#5aa0d8" stroke-width="2" opacity=".5"/></svg>',
  // Leere Waffeltuete mit Gittermuster (das Emoji zeigt schon Eis darauf, das waere "ice cream").
  cone: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><path d="M24 26 H76 L52 94 Q50 98 48 94 Z" fill="#e7b46a" stroke="#b9803c" stroke-width="3" stroke-linejoin="round"/><clipPath id="cone-clip"><path d="M24 26 H76 L52 94 Q50 98 48 94 Z"/></clipPath><g clip-path="url(#cone-clip)" stroke="#b9803c" stroke-width="2.5"><path d="M14 26 L60 96 M30 26 L70 86 M46 26 L78 74 M62 26 L82 56 M86 26 L40 96 M70 26 L30 86 M54 26 L22 74 M38 26 L18 56"/></g><rect x="20" y="18" width="60" height="12" rx="5" fill="#d99a4e" stroke="#b9803c" stroke-width="3"/></svg>',
  // Eisbecher aus Papier mit zwei Kugeln (das Tassen-Emoji zeigt Kaffee, das Becher-Emoji hat einen Strohhalm).
  icecup: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><circle cx="38" cy="44" r="17" fill="#f7a8bd"/><circle cx="62" cy="44" r="17" fill="#8a5a33"/><circle cx="50" cy="30" r="15" fill="#fff3e0"/><circle cx="50" cy="16" r="5" fill="#e4574f"/><path d="M18 52 H82 L72 94 H28 Z" fill="#7fd1e8" stroke="#4f9fc8" stroke-width="3" stroke-linejoin="round"/><path d="M16 50 H84 V58 H16 Z" fill="#4f9fc8"/><g fill="#fff"><circle cx="34" cy="70" r="4"/><circle cx="50" cy="78" r="4"/><circle cx="66" cy="70" r="4"/><circle cx="42" cy="86" r="3"/><circle cx="60" cy="86" r="3"/></g></svg>',
  // Eis am Stiel mit Biss und Holzstiel.
  icelolly: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><rect x="45" y="62" width="10" height="34" rx="5" fill="#d8a06a" stroke="#99602f" stroke-width="2"/><path d="M28 30 Q28 8 50 8 Q72 8 72 30 V64 Q72 70 66 70 H34 Q28 70 28 64 Z" fill="#f26d8f"/><path d="M28 46 H72 V64 Q72 70 66 70 H34 Q28 70 28 64 Z" fill="#ffd66b"/><path d="M28 30 Q28 8 50 8 Q72 8 72 30 V34 H28 Z" fill="#7fd1e8"/><circle cx="70" cy="14" r="9" fill="#fffdf5"/><path d="M36 18 Q38 14 42 14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></svg>',
  // Schale mit bunten Streuseln.
  sprinkles: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><path d="M10 50 H90 Q88 86 50 88 Q12 86 10 50 Z" fill="#8fd0f0" stroke="#4f9fc8" stroke-width="3"/><ellipse cx="50" cy="50" rx="40" ry="8" fill="#fff3e0"/><g stroke-width="5" stroke-linecap="round"><path d="M24 48 l6 -3" stroke="#e4574f"/><path d="M38 52 l5 3" stroke="#3db7a3"/><path d="M50 46 l6 2" stroke="#ffd66b"/><path d="M64 51 l5 -3" stroke="#9b6bd6"/><path d="M74 47 l4 3" stroke="#f68b33"/><path d="M44 30 l5 -4" stroke="#e4574f"/><path d="M58 22 l2 6" stroke="#3db7a3"/><path d="M34 16 l6 2" stroke="#9b6bd6"/><path d="M68 34 l4 -5" stroke="#ffd66b"/><path d="M28 34 l2 5" stroke="#f68b33"/><path d="M50 10 l-4 4" stroke="#f26d8f"/></g></svg>',
  // Zaun (Gehege): Baer hinter einem Holzzaun.
  fence: '<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><rect x="0" y="86" width="100" height="12" rx="4" fill="#7cc96f"/><text x="50" y="62" font-size="62" text-anchor="middle">🐻</text><g stroke="#99602f" stroke-width="6" stroke-linecap="round"><path d="M6 54 V96 M28 54 V96 M50 54 V96 M72 54 V96 M94 54 V96"/></g><g stroke="#c58a4f" stroke-width="6"><path d="M2 64 H98 M2 84 H98"/></g></svg>',
};
// ---------------------------------------------------------------------------
// First Sentences: wie First Words, aber mit kurzen Saetzen, die das Spielen mit anderen Kindern leichter machen.
// Level 1: Satz hoeren und das passende Bild antippen. Level 2: Bild sehen und den Satz selbst sagen.
// Ganze Saetze erkennt der Browser selten Wort fuer Wort richtig. Darum zaehlen nur die wichtigsten Woerter (need):
// Jede Gruppe in need muss vorkommen, und in einer Gruppe reicht eine der Schreibweisen.
// Die Saetze stehen bewusst nicht in `themes`, damit Bubbles, Find It! & Co. keine Saetze als Woerter benutzen.
const sentenceTopics = {
  sentences: {
    finish: 'Well done! Now you can play with everyone!',
    words: [
      { english: 'Can I play too?', german: 'Darf ich mitmachen?', svg: 'playtoo', need: [['can', 'could', 'may', 'ken'], ['play', 'pray', 'plate', 'blay']] },
      { english: 'What are you playing?', german: 'Was spielt ihr?', svg: 'whatplaying', need: [['what', 'wat', 'was'], ['playing', 'praying', 'plain', 'play']] },
      { english: "What's your name?", german: 'Wie heißt du?', svg: 'name', need: [['name', 'nam', 'naim', 'neighm']] },
      { english: 'Come with me!', german: 'Komm mit!', svg: 'comewithme', need: [['come', 'calm', 'cum', 'kam', 'come on'], ['with', 'me', 'wid']] },
      { english: 'Wait for me!', german: 'Warte auf mich!', svg: 'waitforme', need: [['wait', 'weight', 'wade', 'weigh'], ['me', 'for']] },
      { english: 'Can you talk slower, please?', german: 'Kannst du bitte langsamer sprechen?', svg: 'slower', need: [['slow', 'flower', 'lower', 'slower', 'solo']] },
      { english: "I don't like that.", german: 'Das mag ich nicht.', svg: 'dontlike', need: [['don', 'do not', 'didn', 'no'], ['like', 'lie', 'light']] },
      { english: 'I like that!', german: 'Das mag ich!', svg: 'like', need: [['like', 'lie', 'light', 'lick']], avoid: ['don', 'do not', 'didn', 'not'] },
      { english: "I'm sorry!", german: 'Entschuldigung!', svg: 'sorry', need: [['sorry', 'sorri', 'sari', 'sorrie', 'saudi']] },
      { english: "Let's play catch!", german: 'Lass uns Fangen spielen!', svg: 'catch', need: [['catch', 'cats', 'cash', 'ketch', 'kitsch']] },
      { english: "Let's play hide and seek!", german: 'Lass uns Verstecken spielen!', svg: 'hideseek', need: [['hide', 'hyde', 'height', 'seek', 'seak']] },
      { english: 'Bye! See you!', german: 'Tschüss! Bis bald!', svg: 'bye', need: [['bye', 'buy', 'bai', 'by', 'see you']] },
    ],
  },
};
// ---------------------------------------------------------------------------
// Let's Talk!: eine ganze kleine Unterhaltung. Eine Figur sagt einen kurzen Satz, das Kind hoert zu und
// waehlt aus drei Antworten die, die passt. Die Antwort wird vorgelesen, und die Unterhaltung waechst als
// Sprechblasen-Verlauf auf dem Bildschirm. Jede Runde ist ein Gespraech mit fuenf bis sechs Saetzen.
// Pro Zug: exchange(Satz der Figur, Uebersetzung (nur fuer Eltern/Statistik), richtige Antwort, falsche Antwort, falsche Antwort).
// Jede Antwort ist [Englisch, Deutsch, Emoji]. Falsche Antworten passen bewusst gar nicht, damit es nur eine richtige gibt.
// Die Saetze stehen nicht in `themes` und nicht in `sentenceTopics`, damit andere Spiele sie nicht als Woerter benutzen.
const talkReply = ([english, german, emoji], right) => ({ english, german, emoji, right });
// Das Kind kann noch nicht lesen: Figur und Antworten erscheinen nur als Emoji-Bilder (Schrift bleibt nur fuer Vorlesegeraete im aria-label).
const talkSayPics = {"Hello!": "👋😀", "What's your name?": "❓🏷️", "How are you?": "❓😊", "Do you want to play?": "⚽❓", "Let's play catch!": "🥎", "I have to go now. Bye!": "🏠👋", "Hello! What do you want?": "🍦❓", "Chocolate or strawberry?": "🍫🍓", "A cone or a cup?": "🍦🥤", "Here you go!": "🤲🍦", "Enjoy your ice cream!": "😋🍦", "Can I play too?": "🙋⚽", "What are we playing?": "🎲❓", "You hide. I count. 1, 2, 3…": "🙈🔢", "Found you! Ouch! I fell down!": "😣🩹", "Yes, I'm OK. Thank you!": "😊👍", "It is late. Bye!": "🌙👋"};
const exchange = (say, german, right, ...wrong) => ({ say, german, pic: talkSayPics[say], replies: [talkReply(right, true), ...wrong.map((reply) => talkReply(reply, false))] });
const talkScenes = [
  {
    key: 'friend', title: 'New Friend', who: '👧',
    turns: [
      exchange('Hello!', 'Hallo!', ['Hello!', 'Hallo!', '👋😀'], ['Goodbye!', 'Auf Wiedersehen!', '🚪'], ['Thank you!', 'Danke!', '🙏']),
      exchange("What's your name?", 'Wie heißt du?', ['My name is Sam.', 'Ich heiße Sam.', '🏷️🧒'], ["I'm hungry.", 'Ich habe Hunger.', '🍽️😋'], ['Strawberry, please.', 'Erdbeere, bitte.', '🍓']),
      exchange('How are you?', 'Wie geht es dir?', ["I'm fine, thank you!", 'Mir geht es gut, danke!', '😊👍'], ['My name is Sam.', 'Ich heiße Sam.', '🏷️🧒'], ['Bye! See you!', 'Tschüss! Bis bald!', '👋🌇']),
      exchange('Do you want to play?', 'Willst du spielen?', ['Yes, please!', 'Ja, gerne!', '👍'], ["I'm sorry.", 'Entschuldigung.', '😢'], ['Good night!', 'Gute Nacht!', '🌙😴']),
      exchange("Let's play catch!", 'Lass uns Fangen spielen!', ["OK! Let's go!", 'OK! Los geht’s!', '🏃💨'], ["I'm hungry.", 'Ich habe Hunger.', '🍽️😋'], ['Good night!', 'Gute Nacht!', '🌙😴']),
      exchange('I have to go now. Bye!', 'Ich muss jetzt gehen. Tschüss!', ['Bye! See you!', 'Tschüss! Bis bald!', '👋🌇'], ["What's your name?", 'Wie heißt du?', '❓🏷️'], ['Yes, please!', 'Ja, gerne!', '👍']),
    ],
  },
  {
    key: 'icecream', title: 'Ice Cream Shop', who: '🧑‍🍳',
    turns: [
      exchange('Hello! What do you want?', 'Hallo! Was möchtest du?', ['Ice cream, please.', 'Ein Eis, bitte.', '🍦'], ["I'm sorry.", 'Entschuldigung.', '😢'], ['Good night!', 'Gute Nacht!', '🌙😴']),
      exchange('Chocolate or strawberry?', 'Schokolade oder Erdbeere?', ['Strawberry, please.', 'Erdbeere, bitte.', '🍓'], ['Yes, please!', 'Ja, gerne!', '👍'], ['Hello!', 'Hallo!', '👋😀']),
      exchange('A cone or a cup?', 'In der Waffel oder im Becher?', ['A cone, please.', 'In der Waffel, bitte.', '🍦'], ["I'm five.", 'Ich bin fünf.', '🖐️'], ['My name is Sam.', 'Ich heiße Sam.', '🏷️🧒']),
      exchange('Here you go!', 'Bitte sehr!', ['Thank you!', 'Danke!', '🙏'], ['Hello!', 'Hallo!', '👋😀'], ["I'm sorry.", 'Entschuldigung.', '😢']),
      exchange('Enjoy your ice cream!', 'Lass es dir schmecken!', ['Thank you! Bye!', 'Danke! Tschüss!', '🙏👋'], ["What's your name?", 'Wie heißt du?', '❓🏷️'], ["Let's play catch!", 'Lass uns Fangen spielen!', '🥎']),
    ],
  },
  {
    key: 'hide', title: 'Playing Together', who: '🧒',
    turns: [
      exchange('Can I play too?', 'Darf ich mitmachen?', ['Yes! Come with me!', 'Ja! Komm mit!', '🙌👉'], ['Good night!', 'Gute Nacht!', '🌙😴'], ['Strawberry, please.', 'Erdbeere, bitte.', '🍓']),
      exchange('What are we playing?', 'Was spielen wir?', ["Let's play hide and seek!", 'Lass uns Verstecken spielen!', '🙈'], ['My name is Sam.', 'Ich heiße Sam.', '🏷️🧒'], ['A cone, please.', 'In der Waffel, bitte.', '🍦']),
      exchange('You hide. I count. 1, 2, 3…', 'Du versteckst dich. Ich zähle. 1, 2, 3…', ['OK! Wait for me!', 'OK! Warte auf mich!', '⏳'], ['Hello!', 'Hallo!', '👋😀'], ["I'm hungry.", 'Ich habe Hunger.', '🍽️😋']),
      exchange('Found you! Ouch! I fell down!', 'Gefunden! Aua! Ich bin hingefallen!', ['Are you OK?', 'Ist alles gut?', '🤕❓'], ['I like that!', 'Das mag ich!', '😍'], ['Good night!', 'Gute Nacht!', '🌙😴']),
      exchange("Yes, I'm OK. Thank you!", 'Ja, alles gut. Danke!', ["You're welcome!", 'Gern geschehen!', '🤗'], ['Hello!', 'Hallo!', '👋😀'], ['Ice cream, please.', 'Ein Eis, bitte.', '🍦']),
      exchange('It is late. Bye!', 'Es ist spät. Tschüss!', ['Bye! See you!', 'Tschüss! Bis bald!', '👋🌇'], ["What's your name?", 'Wie heißt du?', '❓🏷️'], ['Yes, please!', 'Ja, gerne!', '👍']),
    ],
  },
];
// Die richtigen Antworten, damit die Statistik sie zeigen kann (ohne doppelte).
const talkReplies = [...new Map(talkScenes.flatMap((scene) => scene.turns.map((turn) => turn.replies[0])).map((reply) => [reply.english, reply])).values()];
const talkTopics = { talk: { words: talkReplies } };
const allSentences = [...Object.values(sentenceTopics).flatMap((topic) => topic.words), ...talkReplies];
// Bilder fuer die Saetze: ein farbiges Kaertchen mit Emoji-Figuren, Sprechblasen und Pfeilen.
// Jedes Bild erzaehlt eine kleine Geschichte, damit das Kind den Satz auch ohne Lesen erkennt.
const sPic = (bg, body) => `<svg class="sentence-pic" viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="16" fill="${bg}"/>${body}</svg>`;
const sEmo = (emoji, x, y, size, flip = false) => `<text x="${flip ? -x : x}" y="${y}" font-size="${size}" text-anchor="middle"${flip ? ' transform="scale(-1 1)"' : ''}>${emoji}</text>`;
// Sprechblase mit Spitze nach unten (tail = x-Position der Spitze), darin Text oder Emoji.
const sBubble = (x, y, w, h, tail, content, size = 16) => `<path d="M${x + 6} ${y} H${x + w - 6} Q${x + w} ${y} ${x + w} ${y + 6} V${y + h - 6} Q${x + w} ${y + h} ${x + w - 6} ${y + h} H${tail + 5} L${tail - 3} ${y + h + 9} L${tail - 3} ${y + h} H${x + 6} Q${x} ${y + h} ${x} ${y + h - 6} V${y + 6} Q${x} ${y} ${x + 6} ${y} Z" fill="#fff" stroke="#f68b33" stroke-width="2.5" stroke-linejoin="round"/><text x="${x + w / 2}" y="${y + h / 2 + size * .36}" font-size="${size}" font-weight="bold" fill="#f68b33" text-anchor="middle" font-family="Arial, sans-serif">${content}</text>`;
const sGround = (color = '#9ed99a') => `<rect x="2" y="78" width="96" height="20" rx="0" fill="${color}"/><rect x="2" y="88" width="96" height="10" rx="8" fill="${color}"/>`;
const sArrow = (d, color = '#3db7a3') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
Object.assign(drawings, {
  // Darf ich mitmachen? Zwei Kinder spielen Ball, ein drittes meldet sich und fragt.
  playtoo: sPic('#e6f7ff', `${sGround()}${sEmo('🙋', 22, 86, 34)}${sBubble(6, 8, 30, 24, 20, '?', 20)}${sEmo('🧒', 60, 82, 24)}${sEmo('👧', 86, 82, 24, true)}${sEmo('⚽', 73, 92, 12)}`),
  // Was spielt ihr? Ein neugieriges Kind, in der Blase Spielsachen und ein Fragezeichen.
  whatplaying: sPic('#fff4d6', `${sGround()}${sEmo('🤔', 26, 88, 34)}<path d="M38 8 H92 Q96 8 96 12 V48 Q96 52 92 52 H50 L36 64 L42 52 H38 Q34 52 34 48 V12 Q34 8 38 8 Z" fill="#fff" stroke="#f68b33" stroke-width="2.5" stroke-linejoin="round"/>${sEmo('🎲', 50, 30, 15)}${sEmo('🧩', 78, 30, 15)}${sEmo('🪀', 64, 47, 13)}<text x="88" y="48" font-size="16" font-weight="bold" fill="#f68b33" text-anchor="middle" font-family="Arial, sans-serif">?</text>`),
  // Wie heisst du? Ein Kind winkt, das andere hat ein Namensschild mit Fragezeichen.
  name: sPic('#fff4d6', `${sGround()}${sEmo('🧒', 26, 84, 32)}${sEmo('👋', 44, 52, 14)}${sEmo('👧', 76, 84, 32, true)}<rect x="62" y="16" width="30" height="22" rx="4" fill="#fff" stroke="#e4574f" stroke-width="2.5"/><rect x="62" y="16" width="30" height="7" rx="3" fill="#e4574f"/><text x="77" y="35" font-size="12" font-weight="bold" fill="#e4574f" text-anchor="middle" font-family="Arial, sans-serif">???</text>${sArrow('M77 39 V46', '#e4574f')}`),
  // Komm mit! Ein Kind zeigt mit einem grossen Pfeil zur Rutsche.
  comewithme: sPic('#e6f7ff', `${sGround()}${sEmo('🧒', 22, 84, 32)}${sEmo('👉', 42, 58, 14)}${sArrow('M48 46 Q62 26 76 40')}<path d="M72 34 L78 42 L68 44 Z" fill="#3db7a3"/>${sEmo('🛝', 78, 88, 34)}`),
  // Warte auf mich! Ein Kind laeuft vorne weg, das andere ruft hinterher und hebt die Hand.
  waitforme: sPic('#eaf8e4', `${sGround()}${sEmo('🏃‍♀️', 78, 86, 40, true)}${sEmo('🏃', 26, 88, 36, true)}${sBubble(4, 8, 36, 26, 22, '✋', 16)}${sArrow('M48 56 H58', '#9ccbe8')}${sArrow('M46 66 H56', '#9ccbe8')}`),
  // Bitte langsamer (sprechen)! Ein Kind redet ganz schnell (bla bla bla), das andere bittet mit der Schnecke um langsameres Sprechen.
  slower: sPic('#e6f7ff', `${sGround()}${sBubble(4, 6, 50, 22, 18, 'blablabla', 10)}${sEmo('🧒', 20, 86, 30)}${sArrow('M60 12 H70', '#9ccbe8')}${sArrow('M60 22 H66', '#9ccbe8')}${sEmo('👧', 78, 86, 32, true)}<path d="M58 34 H92 Q96 34 96 38 V58 Q96 62 92 62 H84 L78 70 L76 62 H58 Q54 62 54 58 V38 Q54 34 58 34 Z" fill="#fff" stroke="#3db7a3" stroke-width="2.5" stroke-linejoin="round"/>${sEmo('🐌', 75, 56, 20)}`),
  // Das mag ich nicht. Ein unzufriedenes Gesicht mit Daumen nach unten.
  dontlike: sPic('#ffe4e4', `${sEmo('😖', 44, 66, 48)}${sEmo('👎', 78, 86, 26)}`),
  // Das mag ich! Ein strahlendes Gesicht mit Daumen nach oben (Gegenstueck zu "I don't like that.").
  like: sPic('#e3f6e0', `${sEmo('😍', 44, 66, 48)}${sEmo('👍', 78, 86, 26)}`),
  // Entschuldigung! Ein Kind weint, das andere bringt ein geheiltes Herz.
  sorry: sPic('#fdeaf2', `${sGround()}${sEmo('😢', 74, 62, 30)}${sEmo('🧒', 24, 84, 32)}${sEmo('❤️‍🩹', 50, 40, 22)}`),
  // Lass uns Fangen spielen! Ein Kind rennt lachend weg, das andere greift mit der Hand nach ihm.
  catch: sPic('#fff1c9', `${sGround()}${sEmo('🏃‍♀️', 26, 86, 36)}${sEmo('😆', 24, 34, 18)}${sEmo('🏃', 74, 86, 36)}${sEmo('🫲', 50, 60, 18)}${sArrow('M80 40 H90', '#f68b33')}${sArrow('M84 50 H94', '#f68b33')}`),
  // Lass uns Verstecken spielen! Ein Kind haelt sich die Augen zu und zaehlt, das andere versteckt sich hinter dem Busch.
  hideseek: sPic('#e6f7ff', `${sGround()}${sEmo('🙈', 22, 86, 30)}${sBubble(4, 8, 40, 24, 20, '1 2 3', 13)}${sEmo('🌳', 72, 88, 52)}${sEmo('👀', 90, 70, 12)}`),
  // Tschuess! Bis bald! Zwei Kinder winken sich zum Abschied, die Sonne geht unter.
  bye: sPic('#ffe0c2', `<circle cx="50" cy="76" r="17" fill="#ffb34d"/>${sGround()}${sEmo('🧒', 20, 86, 30)}${sEmo('👋', 38, 52, 20)}${sEmo('👧', 80, 86, 30, true)}${sEmo('👋', 62, 52, 20, true)}`),
});
function showPicture(element, word) {
  if (word.svg) element.innerHTML = drawings[word.svg]; else element.textContent = word.emoji;
}
let theme = themes.safari, words = theme.words;
const totalRounds = 8;
let deck = [], round = 0, score = 0, locked = false, level = 1, misses = 0;
// Nach so vielen erfolglosen Versuchen geht es ohne Stern zur naechsten Runde.
const MAX_MISSES = 3;
// Die Spracherkennung schreibt manche Woerter wie gleich klingende andere Woerter (flower -> flour).
// Bei Saetzen (need) muessen die wichtigsten Woerter vorkommen, jeweils als Wortanfang (sonst steckt "me" schon in "come").
const heardWord = (heard, form) => new RegExp(`(^|[^a-z])${form}`).test(heard);
// avoid: Woerter, die nicht vorkommen duerfen ("I like that!" darf nicht zu "I don't like that." passen).
const matches = (heard, word) => (word.need
  ? word.need.every((group) => group.some((form) => heardWord(heard, form))) && !(word.avoid || []).some((form) => heardWord(heard, form))
  : [word.english, ...(word.soundsLike || [])].some((form) => heard.includes(form)));
const $ = (id) => document.getElementById(id);
// Fisher-Yates: jede Reihenfolge ist gleich wahrscheinlich (sort mit Zufall laesst Eintraege oft nah am alten Platz).
function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  return list;
}
// Die laufende Ansage wird hier festgehalten. Sonst kann Chrome sie vorzeitig wegraeumen
// und meldet ihr Ende nie.
let currentUtterance = null;
// Die Vorleserin oben links zeigt, was die Stimme gerade tut: idle, thinking (Ansage wird vorbereitet), speaking.
function setNarrator(state) { const n = $('narrator'); n.classList.toggle('thinking', state === 'thinking'); n.classList.toggle('speaking', state === 'speaking'); }
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// Liefert ein Promise, das erfuellt ist, sobald die Ansage zu Ende ist.
// Waehrend die App spricht, ist das Mikrofon aus, damit es die Ansage nicht als Antwort hoert.
// Browser-Stimme (vor allem iPad/Safari): Das Spiel sucht eine warme englische Frauenstimme, passend zur Vorleserin.
// Bessere Qualitaet zuerst (Premium vor Erweitert vor Standard), indisches und britisches Englisch bevorzugt.
// Antippen der Vorleserin wechselt zur naechsten passenden Stimme; die Wahl merkt sich der Browser.
// Im Claude-Artefakt spricht stattdessen die Claude-Stimme (claude-voice.js setzt window.claudeVoiceActive).
const FEMALE_VOICES = /veena|isha|lekha|sangeeta|kalpana|martha|serena|kate|stephanie|fiona|moira|karen|catherine|matilda|tessa|samantha|ava|allison|susan|zoe|nicky|victoria|joelle|kathy|noelle|female|frau/i;
const ODD_VOICES = /eloquence|grandma|grandpa|whisper|bad news|bells|bubbles|cellos|jester|organ|superstar|trinoids|zarvox|boing|wobble|albert|good news|junior|ralph|fred|reed|rocko|sandy|shelley|flo|eddy/i;
const VOICE_KEY = 'qsgame-browser-voice';
function voiceScore(v) {
  const id = `${v.voiceURI} ${v.name}`.toLowerCase();
  return (/premium/.test(id) ? 40 : /enhanced|erweitert|natural|neural/.test(id) ? 20 : 0)
    + (/en[-_]in/i.test(v.lang) ? 15 : /en[-_]gb/i.test(v.lang) ? 8 : 0) + (v.localService ? 1 : 0);
}
function niceVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices()
    .filter((v) => /^en/i.test(v.lang) && FEMALE_VOICES.test(v.name) && !ODD_VOICES.test(`${v.voiceURI} ${v.name}`))
    .sort((a, b) => voiceScore(b) - voiceScore(a));
}
function chosenVoice() {
  const list = niceVoices(); if (!list.length) return null;
  let saved = ''; try { saved = localStorage.getItem(VOICE_KEY) || ''; } catch (error) { /* egal */ }
  return list.find((v) => v.voiceURI === saved) || list[0];
}
function nextVoice() {
  const list = niceVoices(); if (list.length < 2) return chosenVoice();
  const v = list[(list.indexOf(chosenVoice()) + 1) % list.length];
  try { localStorage.setItem(VOICE_KEY, v.voiceURI); } catch (error) { /* egal */ }
  return v;
}
function showBrowserVoice() {
  if (window.claudeVoiceActive) return;
  const v = chosenVoice(), footer = document.querySelector('footer'); if (!footer) return;
  let el = $('browser-voice');
  if (!el) { el = document.createElement('small'); el.id = 'browser-voice'; footer.append(el); }
  el.textContent = v ? `Stimme: ${v.name.replace(/\s*\(.*\)$/, '')} (Vorleserin antippen zum Wechseln)` : '';
}
if ('speechSynthesis' in window) {
  speechSynthesis.addEventListener?.('voiceschanged', showBrowserVoice);
  setTimeout(showBrowserVoice, 600);
}
function say(text, lang = 'en-IN') {
  pauseListening();
  if (!('speechSynthesis' in window)) return Promise.resolve();
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = .72; u.pitch = 1;
  const voice = chosenVoice(); if (voice) { try { u.voice = voice; u.lang = voice.lang; } catch (error) { /* dann die Standardstimme */ } }
  currentUtterance = u; setNarrator('thinking');
  return new Promise((resolve) => {
    const done = () => { if (currentUtterance === u) { currentUtterance = null; setNarrator('idle'); } resolve(); };
    u.onstart = () => { if (currentUtterance === u) setNarrator('speaking'); };
    u.onend = done; u.onerror = done; speechSynthesis.speak(u);
  });
}
// Erst weitermachen, wenn die Ansage fertig ist (sonst wird sie mitten im Wort abgeschnitten),
// aber mindestens minMs warten und hoechstens 6 Sekunden, falls der Browser das Ende nie meldet.
function sayThen(text, minMs, then) {
  Promise.all([Promise.race([say(text), wait(6000)]), wait(minMs)]).then(then);
}
// Es ist immer genau eine Karte sichtbar: Startseite, Themenwahl, Spiel, Wimmelbild oder Abschluss.
// Das Wimmelbild braucht mehr Breite als die anderen Karten.
function showCard(id) {
  stopListening(); if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (id !== 'pet-card') petStop();
  if (id === 'home-card') markPlayable();
  ['home-card', 'menu-card', 'scene-card', 'game-card', 'hunt-card', 'play-card', 'pet-card', 'colors-level-card', 'colors-card', 'stats-card', 'finish-card'].forEach((card) => $(card).classList.toggle('hidden', card !== id));
  document.querySelector('.game-shell').classList.toggle('wide', id === 'hunt-card');
}
// Welches Spiel zuletzt lief, damit "Nochmal" und "Haus" am Ende zum richtigen Ort fuehren.
let mode = 'words';
function showHome() { showCard('home-card'); }
function showMenu() { showCard('menu-card'); }
// Zurueck: First Words zur Themenwahl, First Sentences (keine Themen) zur Startseite.
function showTopics() { if (mode === 'sentences') showHome(); else showMenu(); }
const gameTitles = { words: 'First Words', bubbles: 'Bubbles', missing: "What's Missing?", pack: 'Pack It!', match: 'Match It!' };
// Nur First Words hat eine Themenwahl. Bubbles, What's Missing? und Pack It! starten direkt mit den gelernten
// Woertern aus allen Themen und brauchen mindestens drei davon (drei Bilder pro Runde).
const PLAY_MIN_WORDS = 3;
function openGame(game, tile) {
  if (game === 'words') { showMenu(); return; }
  if (game === 'sentences') { chooseSentences('sentences'); return; }
  if (game === 'talk') { startTalk(); return; }
  if (startPlay(game) === false) notLearnedYet(tile);
}
// Startseite: Spiele ausgrauen, fuer die noch nicht genug gelernte Woerter da sind. First Words geht immer.
function playable(game) {
  if (game === 'words' || game === 'sentences' || game === 'talk' || game === 'colors' || game === 'pet') return true;
  if (game === 'hunt') return Object.keys(scenes).some((key) => sceneKnown(key) > 0);
  const pool = knownWords(uniqueWords);
  if (game === 'match') return matchSetup(pool).deck.length >= PLAY_MIN_WORDS;
  return (game === 'pack' ? packSetup(pool).items : pool).length >= PLAY_MIN_WORDS;
}
function markPlayable() {
  document.querySelectorAll('#home-card [data-open]').forEach((tile) => tile.classList.toggle('locked', !playable(tile.dataset.open)));
}
function notLearnedYet(tile) { wiggle(tile); say('Play First Words first!'); }
function chooseTheme(themeKey) { theme = themes[themeKey]; words = theme.words; start(); }
function chooseSentences(key) { theme = sentenceTopics[key]; words = theme.words; start('sentences'); }
// Was die Vorleserin sagt: bei Woertern "Find the apple.", bei Saetzen den ganzen Satz.
const isSentences = () => mode === 'sentences';
const asSaid = (word) => (/[.!?]$/.test(word.english) ? word.english : `${word.english}.`);
const findText = (word, first) => (isSentences() ? (first ? `Find the picture. ${asSaid(word)}` : asSaid(word)) : `Find the ${word.english}.`);
const sayText = (word) => (isSentences() ? `Say: ${asSaid(word)}` : `Say: ${word.english}.`);
// First Sentences: nur vier Saetze pro Durchgang (ein Satz ist viel mehr als ein Wort). Eine Warteschlange im Browser
// (qsgame-sentence-rotation) sorgt dafuer, dass der Reihe nach alle Saetze drankommen, bevor sich einer wiederholt.
const SENTENCE_ROUNDS = 4, SENTENCE_ROTATION_KEY = 'qsgame-sentence-rotation';
function sentenceDeck() {
  const all = words.map((w) => w.english);
  let queue = []; try { queue = JSON.parse(localStorage.getItem(SENTENCE_ROTATION_KEY)) || []; } catch (error) { /* neu anfangen */ }
  queue = queue.filter((english, i) => all.includes(english) && queue.indexOf(english) === i);
  const picked = [];
  while (picked.length < Math.min(SENTENCE_ROUNDS, all.length)) {
    if (!queue.length) queue = shuffle(all.filter((english) => !picked.includes(english)));
    const english = queue.shift(); if (!picked.includes(english)) picked.push(english);
  }
  try { localStorage.setItem(SENTENCE_ROTATION_KEY, JSON.stringify(queue)); } catch (error) { /* egal */ }
  return picked.map((english) => words.find((w) => w.english === english));
}
function start(kind = 'words') { mode = kind; showCard('game-card'); deck = kind === 'sentences' ? sentenceDeck() : shuffle(words).slice(0, totalRounds); round = 0; score = 0; level = 1; $('score').textContent = score; showRound(); }
function showRound() {
  if (!wordsRunning()) return;
  locked = false; misses = 0; const word = deck[round]; if (level === 2) showPicture($('picture'), word); else $('picture').textContent = '👂'; $('picture').setAttribute('aria-label', word.german);
  $('round-label').textContent = `Runde ${round + 1} von ${deck.length}`; $('progress-fill').style.width = `${((round + 1) / deck.length) * 100}%`; $('feedback').textContent = '';
  $('hint').textContent = isSentences() && level === 2 ? word.german : '';
  $('speak-button').classList.toggle('hidden', level !== 2); $('skip-button').classList.toggle('hidden', level !== 1); $('answers').classList.toggle('hidden', level === 2);
  if (level === 1) {
    const choices = shuffle([word, ...shuffle(words.filter((item) => item.english !== word.english)).slice(0, 2)]);
    $('answers').replaceChildren(...choices.map((choice) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'answer'; showPicture(b, choice); b.setAttribute('aria-label', choice.english); b.addEventListener('click', () => choose(choice, word, b)); return b; }));
    setTimeout(() => say(findText(word, round === 0)), 200);
  } else {
    hear = { word, button: $('speak-button'), feedback: $('feedback'), active: () => wordsRunning() && level === 2 && !locked, hit: celebrate, miss: missed };
    listenAfter(round === 0 ? say(isSentences() ? 'Your turn! What do you say?' : 'Your turn! What is this?') : Promise.resolve());
  }
}
// Level 2 mischt neu, damit das Kind die Woerter nicht aus der Reihenfolge erraet. Die zuletzt gehoerten
// Woerter kommen nicht gleich am Anfang, sonst waeren sie noch im Ohr und das Erinnern zu leicht.
const recentGap = 3;
function reshuffleForLevel2() {
  const early = shuffle(deck.slice(0, -recentGap));
  deck = [...early.slice(0, recentGap), ...shuffle([...early.slice(recentGap), ...deck.slice(-recentGap)])];
}
// Laeuft First Words noch? Nach dem Zurueck-Pfeil sollen spaete Ansagen nichts mehr weiterschalten.
const wordsRunning = () => (mode === 'words' || mode === 'sentences') && !$('game-card').classList.contains('hidden');
function next() { if (!wordsRunning()) return; round += 1; if (round === deck.length) { if (level === 1) { level = 2; round = 0; reshuffleForLevel2(); sayThen(isSentences() ? 'Now look and say it.' : 'Now look and say the word.', 1700, showRound); } else finish(); } else showRound(); }
// Pfeil oben rechts: Level 1 ueberspringen und gleich mit dem Sprechen (Level 2) anfangen.
function skipToSpeaking() {
  if (!wordsRunning() || level !== 1 || locked) return;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  level = 2; round = 0; reshuffleForLevel2(); showRound();
}
// Lob nach einer richtigen Antwort: erst das Wort, dann ein kurzes, immer gleiches Lob, damit das Kind
// auch diese Woerter lernt. Gesprochen und gleich beim ersten Versuch richtig: "Perfect!",
// gesprochen mit Anlauf: "Well spoken!", angetippt oder gefunden: "Well done!".
function praise(word, firstTry, spoken) {
  const words = spoken ? (firstTry ? 'Perfect!' : 'Well spoken!') : 'Well done!';
  return `${isSentences() ? asSaid(word) : `${word.english}!`} ${words}`;
}
function celebrate(word) { record(level === 1 ? 'hear' : 'speak', word, misses ? 'h' : 'g'); locked = true; score += 1; $('score').textContent = score; $('feedback').textContent = '⭐'; $('celebration').classList.add('active'); sayThen(praise(word, !misses, level === 2), 1400, () => { $('celebration').classList.remove('active'); next(); }); }
function choose(choice, word, button) { if (locked) return; if (choice.english !== word.english) { misses += 1; button.classList.add('wrong'); $('feedback').textContent = '👂'; say(isSentences() ? `Listen. ${asSaid(word)}` : `Listen. Find the ${word.english}.`); setTimeout(() => button.classList.remove('wrong'), 600); return; } button.classList.add('correct'); $('answers').querySelectorAll('button').forEach((b) => b.disabled = true); celebrate(word); }
// Level 2: Nach jeder Ansage hoert das Mikrofon von selbst zu, bis das Kind etwas gesagt hat.
// Jede Antwort bekommt eine eigene, kurze Erkennung. So mischen sich keine alten Woerter
// oder Ansagen in die Auswertung.
// Worauf gerade gehoert wird: das erwartete Wort, Mikrofon-Knopf und Rueckmeldezeile der aktiven Karte,
// ob noch zugehoert werden soll (active) und was bei Treffer (hit) oder falschem Wort (miss) passiert.
// ignore (nur What's Missing?): Woerter, die beim Vergleich nicht zaehlen, weil die Bilder noch zu sehen sind.
// So nutzen First Words (Level 2) und What's Missing? dieselbe Erkennung.
let recognition = null, listenTurn = 0, micBlocked = false, hear = null;
// Sprache der Erkennung. Kennt das Geraet indisches Englisch nicht (z. B. manche iPhones), nimmt es amerikanisches.
let listenLang = 'en-IN';
// Meldet ein Mikrofon-Problem klein unten auf der Seite, damit Eltern sehen, was los ist. Leerer Text blendet es aus.
const MIC_PROBLEMS = {
  'not-allowed': 'Mikrofon nicht erlaubt. Bitte in den Browser-Einstellungen das Mikrofon für diese Seite erlauben.',
  'service-not-allowed': 'Spracherkennung nicht erlaubt. iPhone/iPad: Diktierfunktion einschalten und das Spiel in Safari öffnen (nicht über das App-Symbol).',
  'audio-capture': 'Kein Mikrofon gefunden oder es wird gerade von einer anderen App benutzt.',
  'network': 'Spracherkennung braucht Internet. Bitte Verbindung prüfen.',
  'language-not-supported': 'Dieses Gerät erkennt kein Englisch. Bitte Englisch als Diktiersprache hinzufügen.',
};
// iPhone/iPad im Vollbild-Modus (gestartet ueber ein Symbol, das als Web-App angelegt wurde): Gleich beim Start
// unten einen Hinweis zeigen, denn dort klappt Apples Spracherkennung oft nicht.
if (navigator.standalone === true) {
  const note = document.createElement('small'); note.id = 'standalone-note'; note.style.cssText = 'display:block;margin-top:6px;font-weight:normal';
  note.textContent = '🎙️ Das Spiel läuft im Vollbild-Modus. Hier klappt die Spracherkennung auf dem iPhone oft nicht. Besser direkt in der Safari-App öffnen.';
  document.querySelector('footer')?.append(note);
}
function showMicProblem(error) {
  if ($('mic-status')) return; // Claude-Artefakt: dort zeigt claude-voice.js den Mikrofon-Zustand selbst.
  let el = $('mic-problem');
  if (!el) { el = document.createElement('small'); el.id = 'mic-problem'; el.style.cssText = 'display:block;margin-top:6px;font-weight:normal'; document.querySelector('footer').append(el); }
  // iPhone/iPad, gestartet ueber das Symbol auf dem Home-Bildschirm: dort klappt Apples Spracherkennung oft nicht.
  const homeScreen = navigator.standalone === true ? ' Tipp: Das Symbol löschen und neu anlegen, dabei „Als Web-App öffnen“ ausschalten. Oder das Spiel direkt in der Safari-App öffnen.' : '';
  el.textContent = error ? `🎙️ ${MIC_PROBLEMS[error] || `Mikrofon-Fehler: ${error}`}${homeScreen} Danach auf 🎙️ tippen.` : '';
}
const canListen = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
function setMicState(on) { if (!hear) return; hear.button.classList.toggle('listening', on); if (on && hear.active()) hear.feedback.textContent = '🎙️'; }
function pauseListening() {
  listenTurn += 1;
  if (recognition) { const r = recognition; recognition = null; r.onend = null; r.onresult = null; r.abort(); }
  setMicState(false);
}
// Zuhoeren, sobald die Ansage vorbei ist (hoechstens 6 Sekunden warten, falls Chrome das Ende nicht meldet).
function listenAfter(speech) {
  const turn = listenTurn;
  Promise.race([speech, wait(6000)]).then(() => wait(300)).then(() => { if (turn === listenTurn) listen(); });
}
// Entfernt ganze Woerter (auch mit Mehrzahl-s) aus dem Gehoerten. What's Missing? nimmt so die Namen der
// noch sichtbaren Bilder heraus: Wer "balloon" sagt, obwohl der Ballon noch da ist und "ball" fehlt,
// hat nicht das fehlende Bild genannt ("ball" steckt nur zufaellig in "balloon").
function withoutWords(heard, names = []) {
  return names.reduce((text, name) => text.replace(new RegExp(`(^|[^a-z])${name.toLowerCase()}(e?s)?(?![a-z])`, 'g'), '$1 '), heard);
}
function listen() {
  const ctx = hear;
  if (recognition || !ctx || !ctx.active()) return;
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { say('Please use Chrome or Edge for the speaking game.', 'en-GB'); return; }
  const word = ctx.word, turn = listenTurn, r = new Recognition();
  let heard = '';
  recognition = r; r.lang = listenLang; r.continuous = false; r.interimResults = true; r.maxAlternatives = 3;
  r.onstart = () => { setMicState(true); showMicProblem(''); };
  r.onresult = (event) => {
    heard = [...event.results].map((result) => [...result].map((answer) => answer.transcript.toLowerCase()).join(' ')).join(' ').trim();
    if (matches(withoutWords(heard, ctx.ignore), word)) ctx.hit(word);
  };
  r.onerror = (event) => {
    if (event.error === 'no-speech' || event.error === 'aborted') return;
    console.warn('Mikrofon-Fehler:', event.error);
    // Andere Sprache probieren, das Zuhoeren geht dann von selbst weiter.
    if (event.error === 'language-not-supported' && listenLang !== 'en-US') { listenLang = 'en-US'; return; }
    // Jeder andere Fehler wuerde sich beim stillen Neustart nur wiederholen: anhalten, Grund zeigen, 🎙️ zum Neuversuch.
    micBlocked = true; showMicProblem(event.error);
  };
  r.onend = () => {
    if (recognition === r) recognition = null;
    setMicState(false);
    if (turn !== listenTurn || hear !== ctx || !ctx.active()) return;
    if (micBlocked) { console.info('Mikrofon blockiert, bitte 🎙️ antippen'); ctx.feedback.textContent = '🎙️'; return; }
    if (heard) { console.info('Gehoert:', heard, '| erwartet:', word.english); ctx.miss(word); return; }
    // Niemand hat etwas gesagt: einfach weiter zuhoeren.
    setTimeout(() => { if (turn === listenTurn) listen(); }, 300);
  };
  // Sicherheitsnetz, falls Chrome die Erkennung nie beendet.
  setTimeout(() => { if (recognition === r) r.abort(); }, 15000);
  try { r.start(); } catch (error) { console.warn('Mikrofon-Start fehlgeschlagen:', error); recognition = null; setMicState(false); }
}
function stopListening() { pauseListening(); }
function missed(word) {
  misses += 1; $('feedback').textContent = '👂';
  if (misses < MAX_MISSES) { listenAfter(say(`Almost! ${sayText(word)}`)); return; }
  record('speak', word, 'n'); locked = true; sayThen(`Good try! ${isSentences() ? asSaid(word) : `${word.english}.`} Let's go on.`, 1400, next);
}
function listenForWord() { if (!hear || !hear.active()) return; micBlocked = false; pauseListening(); listen(); }
function finish(text = theme.finish) { showCard('finish-card'); $('finish-text').textContent = '⭐ ⭐ ⭐'; say(text); }

// ---------------------------------------------------------------------------
// Statistik fuer die Eltern, nur aus First Words: Fuer jedes Wort merkt sich die App die letzten Ergebnisse,
// getrennt nach Hoeren (Level 1: Bild zum gehoerten Wort finden) und Sprechen (Level 2: Wort sagen). Ergebnis pro Runde:
// g = gleich richtig, h = mit Fehlversuchen richtig, n = nicht geschafft (Loesung gezeigt).
// Gespeichert wird im Browser (localStorage), nur die letzten STATS_KEEP Ergebnisse pro Wort zaehlen,
// damit Fortschritte sichtbar werden.
const STATS_KEY = 'qsgame-stats', STATS_KEEP = 10;
const statPoints = { g: 1, h: .5, n: 0 };
function loadStats() {
  try { const data = JSON.parse(localStorage.getItem(STATS_KEY)); if (data && data.hear && data.speak) return { days: {}, ...data }; } catch (error) { /* leer oder kaputt */ }
  return { hear: {}, speak: {}, days: {} };
}
// Gedaechtnis: Wann wurde ein Wort in First Words zuletzt geschafft (last, auch mit Hilfe), und an welchen
// Tagen gleich beim ersten Versuch (solid)? Kurzzeit: heute oder gestern geschafft. Dauerhaft: an
// LONG_TERM_DAYS verschiedenen Tagen ohne Hilfe geschafft, dann bleibt es fuer immer. Die anderen vier Spiele nehmen nur Woerter aus Kurzzeit oder Dauerhaft.
const LONG_TERM_DAYS = 3;
const dayKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
function recentDays() { const now = new Date(); return [dayKey(now), dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))]; }
// 'long', 'short', 'again' (frueher geschafft, aber nicht heute oder gestern) oder null (noch nie geschafft).
function dayInfo(stats, english) {
  const info = stats.days[english];
  // Fruehere Version: Liste aller Tage ohne Unterscheidung, ob mit Hilfe. Die zaehlen nicht fuer Dauerhaft.
  if (Array.isArray(info)) return info.length ? { last: info[info.length - 1], solid: [] } : null;
  return info || null;
}
function memoryOf(word, stats = loadStats()) {
  const info = dayInfo(stats, word.english);
  if (!info) return null;
  if (info.solid.length >= LONG_TERM_DAYS) return 'long';
  return recentDays().includes(info.last) ? 'short' : 'again';
}
function knownWords(list) { const stats = loadStats(); return list.filter((word) => ['long', 'short'].includes(memoryOf(word, stats))); }
function record(skill, word, result) {
  if (!skill || !word) return;
  const stats = loadStats(), entry = stats[skill][word.english] || { last: '', total: 0 };
  entry.last = (entry.last + result).slice(-STATS_KEEP); entry.total += 1;
  stats[skill][word.english] = entry;
  if (result !== 'n') {
    const info = dayInfo(stats, word.english) || { last: '', solid: [] }, today = recentDays()[0];
    info.last = today;
    if (result === 'g' && info.solid.length < LONG_TERM_DAYS && !info.solid.includes(today)) info.solid.push(today);
    stats.days[word.english] = info;
  }
  try { localStorage.setItem(STATS_KEY, JSON.stringify(stats)); } catch (error) { console.warn('Statistik nicht gespeichert:', error); }
}
let statsSkill = 'hear', statsTheme = 'all';
const statGroups = [
  { key: 'bad', title: 'Not yet', test: (rate) => rate < .5 },
  { key: 'mid', title: 'Getting there', test: (rate) => rate < .8 },
  { key: 'good', title: 'Got it', test: () => true },
];
function themeName(key) { const tile = document.querySelector(`[data-theme="${key}"]`); return tile ? tile.getAttribute('aria-label').replace(/^Play /, '') : key; }
function showStats() {
  const select = $('stats-theme');
  if (!select.options.length) {
    select.append(new Option('All topics', 'all'), ...Object.keys(themes).map((key) => new Option(themeName(key), key)),
      new Option('First Sentences', 'sentences'), new Option("Let's Talk!", 'talk'));
  }
  select.value = statsTheme;
  showCard('stats-card');
  renderStats();
}
const statsHelp = {
  hear: 'Results from First Words, First Sentences and Let\'s Talk!. Listening: find the picture for the word you hear (level 1), or the right answer in a conversation. Each word counts its last 10 tries.',
  speak: 'Results from First Words and First Sentences. Speaking: say the word or sentence (level 2). Each word counts its last 10 tries.',
  memory: `A word counts as learned on a day when your child gets it right in First Words. Short-term: learned today or yesterday. Long-term: right on the first try on ${LONG_TERM_DAYS} different days, it stays for good. The dots show these days. Find It!, Bubbles, What's Missing? and Pack It! only use short-term and long-term words.`,
};
const memoryGroups = [
  { key: 'good', memory: 'long', title: 'Long-term' },
  { key: 'mid', memory: 'short', title: 'Short-term' },
  { key: 'bad', memory: 'again', title: 'Practise again' },
];
function renderStats() {
  document.querySelectorAll('[data-skill]').forEach((b) => b.classList.toggle('active', b.dataset.skill === statsSkill));
  $('stats-help').textContent = statsHelp[statsSkill];
  $('stats-legend').classList.toggle('hidden', statsSkill === 'memory');
  // Woerter, die in mehreren Themen vorkommen, nur einmal zeigen.
  const pool = statsTheme === 'all' ? [...allWords, ...allSentences] : (themes[statsTheme] || sentenceTopics[statsTheme] || talkTopics[statsTheme]).words;
  if (statsSkill === 'memory') { renderMemory(pool); return; }
  const data = loadStats()[statsSkill];
  const seen = new Set(), list = [];
  pool.forEach((word) => { if (seen.has(word.english)) return; seen.add(word.english); if (data[word.english]) list.push({ word, ...data[word.english] }); });
  list.forEach((item) => { item.rate = [...item.last].reduce((sum, r) => sum + statPoints[r], 0) / item.last.length; });
  list.sort((a, b) => a.rate - b.rate || b.total - a.total);
  const untried = seen.size - list.length;
  const box = $('stats-list');
  if (!list.length) { box.innerHTML = '<p class="stats-empty">No results yet. Just play a few rounds!</p>'; }
  else {
    const left = [...list];
    box.replaceChildren(...statGroups.flatMap((group) => {
      const rows = []; while (left.length && group.test(left[0].rate)) rows.push(left.shift());
      if (!rows.length) return [];
      const head = document.createElement('h2'); head.className = `stats-group ${group.key}`; head.textContent = `${group.title} (${rows.length})`;
      return [head, ...rows.map(statRow)];
    }));
  }
  $('stats-untried').textContent = untried ? `${untried} ${untried === 1 ? 'word has' : 'words have'} not been practised yet.` : '';
}
function renderMemory(pool) {
  const stats = loadStats(), seen = new Set(), groups = { long: [], short: [], again: [] };
  pool.forEach((word) => { if (seen.has(word.english)) return; seen.add(word.english); const m = memoryOf(word, stats); if (m) groups[m].push({ word, ...dayInfo(stats, word.english) }); });
  const count = groups.long.length + groups.short.length + groups.again.length;
  const box = $('stats-list');
  if (!count) box.innerHTML = '<p class="stats-empty">No words learned yet. Play First Words to start!</p>';
  else box.replaceChildren(...memoryGroups.flatMap((group) => {
    const rows = groups[group.memory].sort((a, b) => b.solid.length - a.solid.length || a.word.english.localeCompare(b.word.english));
    if (!rows.length) return [];
    const head = document.createElement('h2'); head.className = `stats-group ${group.key}`; head.textContent = `${group.title} (${rows.length})`;
    return [head, ...rows.map(memoryRow)];
  }));
  const untried = seen.size - count;
  $('stats-untried').textContent = untried ? `${untried} ${untried === 1 ? 'word has' : 'words have'} not been learned yet.` : '';
}
function lastDayText(day) {
  const [today, yesterday] = recentDays();
  if (day === today) return 'today'; if (day === yesterday) return 'yesterday';
  const [y, m, d] = day.split('-'); return `${d}.${m}.`;
}
function memoryRow(item) {
  const row = document.createElement('div'); row.className = 'stats-row';
  const pic = document.createElement('span'); pic.className = 'stats-pic'; showPicture(pic, item.word);
  const name = document.createElement('span'); name.className = 'stats-name';
  name.innerHTML = `<b></b><small></small>`; name.firstChild.textContent = item.word.english; name.lastChild.textContent = item.word.german;
  const dots = document.createElement('span'); dots.className = 'stats-dots';
  dots.setAttribute('aria-label', `First try on ${item.solid.length} of ${LONG_TERM_DAYS} days`);
  for (let i = 0; i < LONG_TERM_DAYS; i += 1) { const d = document.createElement('i'); d.className = i < item.solid.length ? 'g' : 'empty'; dots.append(d); }
  const last = document.createElement('span'); last.className = 'stats-pct'; last.textContent = lastDayText(item.last);
  last.title = item.solid.length ? `First try on: ${item.solid.map(lastDayText).join(', ')}` : 'Not yet on the first try';
  row.append(pic, name, dots, last); row.addEventListener('click', () => say(item.word.english));
  return row;
}
function statRow(item) {
  const row = document.createElement('div'); row.className = 'stats-row';
  const pic = document.createElement('span'); pic.className = 'stats-pic'; showPicture(pic, item.word);
  const name = document.createElement('span'); name.className = 'stats-name';
  name.innerHTML = `<b></b><small></small>`; name.firstChild.textContent = item.word.english; name.lastChild.textContent = item.word.german;
  const dots = document.createElement('span'); dots.className = 'stats-dots';
  dots.setAttribute('aria-label', `Last tries: ${[...item.last].map((r) => ({ g: 'first try', h: 'with help', n: 'not yet' })[r]).join(', ')}`);
  dots.append(...[...item.last].map((r) => { const d = document.createElement('i'); d.className = r; return d; }));
  const pct = document.createElement('span'); pct.className = 'stats-pct'; pct.textContent = `${Math.round(item.rate * 100)} %`;
  pct.title = `${item.total} tries in total`;
  row.append(pic, name, dots, pct); row.addEventListener('click', () => say(item.word.english));
  return row;
}
function resetStats() {
  if (!confirm('Clear all results? This cannot be undone.')) return;
  try { localStorage.removeItem(STATS_KEY); } catch (error) { /* nichts zu tun */ }
  renderStats();
}
// ---------------------------------------------------------------------------
// Find It! (Wimmelbild): Rechts stehen bis zu acht Lautsprecher, einer pro gelerntem Wort. Ein Klick sagt das Wort,
// dann sucht das Kind das passende Bild im Wimmelbild. Gefundene Woerter zeigen statt
// des Lautsprechers das Bild und sagen das Wort beim Antippen erneut.
// Die gesuchten Woerter kommen aus allen First-Words-Themen. Jede Szene hat mehr moegliche
// Woerter als gesucht werden; pro Spiel werden zufaellig `count` davon ausgewaehlt, die
// anderen bleiben als normale Bilder im Bild. Positionen und Groessen beziehen sich auf
// eine Flaeche von 400 x 300.
const scenes = {
  park: {
    count: 8,
    width: 800, height: 560,
    // Alle Bilder werden um diesen Faktor groesser gezeichnet als unten angegeben.
    scale: 1.2,
    finish: 'Well done! You found everything!',
    background: `
      <defs>
        <linearGradient id="park-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6fb"/><stop offset="1" stop-color="#e3f5ff"/></linearGradient>
        <pattern id="picnic" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="6" height="6" fill="#e4574f"/><rect x="6" y="6" width="6" height="6" fill="#e4574f"/></pattern>
        <pattern id="awning-red" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#e4574f"/></pattern>
        <pattern id="awning-blue" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#4a90d9"/></pattern>
        <pattern id="awning-green" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#3db7a3"/></pattern>
      </defs>
      <rect width="800" height="560" fill="url(#park-sky)"/>
      <g fill="#fff"><ellipse cx="190" cy="60" rx="46" ry="16"/><ellipse cx="222" cy="48" rx="30" ry="18"/><ellipse cx="620" cy="36" rx="40" ry="13"/><ellipse cx="646" cy="28" rx="24" ry="14"/><ellipse cx="400" cy="96" rx="34" ry="11"/></g>
      <path d="M0 150 Q120 102 260 134 T520 124 T800 128 V560 H0Z" fill="#a6dc8f"/>
      <path d="M0 158 H800" stroke="#8a6a4a" stroke-width="4"/><path d="M0 162 H800" stroke="#6b4a2f" stroke-width="5" stroke-dasharray="3 9"/>
      <path d="M0 176 Q200 162 400 172 T800 168 V560 H0Z" fill="#8fd07a"/>
      <path d="M330 560 Q350 460 400 405 Q440 352 418 266 H524 Q540 350 502 410 Q462 470 472 560Z" fill="#f3e2b8"/>
      <path d="M0 404 Q200 390 380 408 L386 438 Q200 420 0 434Z" fill="#f3e2b8"/>
      <ellipse cx="715" cy="388" rx="74" ry="20" fill="#6cc3e8"/>
      <ellipse cx="205" cy="510" rx="72" ry="28" fill="#f3d58b"/>
      <path d="M590 450 H700 L716 502 H574Z" fill="url(#picnic)"/>
      <!-- Haus zum Hineinschauen: vier Zimmer -->
      <rect x="160" y="146" width="16" height="34" fill="#a24b3f"/>
      <polygon points="10,205 115,138 220,205" fill="#e4574f"/>
      <rect x="20" y="202" width="95" height="90" fill="#dbeffd"/><rect x="115" y="202" width="95" height="90" fill="#fde2ea"/>
      <rect x="20" y="292" width="95" height="92" fill="#fff1c2"/><rect x="115" y="292" width="95" height="92" fill="#e2f5dc"/>
      <rect x="20" y="202" width="190" height="182" fill="none" stroke="#b9875a" stroke-width="4"/>
      <path d="M20 292 H210 M115 202 V384" stroke="#b9875a" stroke-width="4"/>
      <rect x="26" y="352" width="78" height="10" rx="2" fill="#b5713a"/>
      <!-- drei Marktstaende -->
      <g>
        <rect x="240" y="232" width="90" height="30" fill="#c58a4f"/><path d="M244 200 V232 M326 200 V232" stroke="#8a5a33" stroke-width="4"/><rect x="236" y="192" width="98" height="16" fill="url(#awning-red)"/>
        <rect x="345" y="232" width="90" height="30" fill="#c58a4f"/><path d="M349 200 V232 M431 200 V232" stroke="#8a5a33" stroke-width="4"/><rect x="341" y="192" width="98" height="16" fill="url(#awning-green)"/>
        <rect x="455" y="232" width="90" height="30" fill="#c58a4f"/><path d="M459 200 V232 M541 200 V232" stroke="#8a5a33" stroke-width="4"/><rect x="451" y="192" width="98" height="16" fill="url(#awning-blue)"/>
      </g>
      <!-- Cafe mit Terrasse -->
      <rect x="600" y="182" width="190" height="118" fill="#ffe6bd" stroke="#b9875a" stroke-width="3"/>
      <rect x="610" y="226" width="34" height="74" fill="#8a5a33"/>
      <rect x="660" y="202" width="50" height="38" fill="#a9dcf2" stroke="#fff" stroke-width="3"/><rect x="728" y="202" width="50" height="38" fill="#a9dcf2" stroke="#fff" stroke-width="3"/>
      <rect x="596" y="176" width="198" height="16" fill="url(#awning-red)"/>
      <rect x="596" y="300" width="198" height="44" fill="#e9d3b0"/>
      <ellipse cx="650" cy="320" rx="24" ry="6" fill="#fff" stroke="#b9875a" stroke-width="2"/><path d="M650 326 V342" stroke="#8a5a33" stroke-width="4"/>
      <ellipse cx="748" cy="320" rx="30" ry="6" fill="#fff" stroke="#b9875a" stroke-width="2"/><path d="M748 326 V342" stroke="#8a5a33" stroke-width="4"/>
      <!-- Kartenhaeuschen, Wegweiser, Bank -->
      <rect x="510" y="330" width="34" height="30" fill="#f68b33"/><polygon points="506,330 527,314 548,330" fill="#e4574f"/>
      <rect x="382" y="292" width="5" height="40" fill="#8a5a33"/><rect x="368" y="274" width="34" height="26" rx="3" fill="#c58a4f"/>
      <rect x="500" y="484" width="56" height="7" rx="2" fill="#a86b3c"/><path d="M506 491 V502 M550 491 V502" stroke="#7a4b28" stroke-width="4"/>`,
    // Moegliche gesuchte Woerter aus allen Themen, jedes genau einmal im Bild.
    // Sie sind bewusst eher klein, damit das Suchen fuer Fuenfjaehrige spannend bleibt.
    items: [
      { word: 'sun', x: 740, y: 50, size: 46 }, { word: 'kite', x: 520, y: 70, size: 34 }, { word: 'train', x: 300, y: 144, size: 34 },
      { word: 'balloon', x: 300, y: 300, size: 26 }, { word: 'teddy', x: 96, y: 258, size: 20 }, { word: 'teapot', x: 56, y: 340, size: 22 },
      { word: 'ice cream', x: 270, y: 222, size: 22 }, { word: 'banana', x: 370, y: 224, size: 20 }, { word: 'cupcake', x: 472, y: 224, size: 20 },
      { word: 'bag', x: 432, y: 288, size: 20 }, { word: 'chef', x: 627, y: 262, size: 30 }, { word: 'waiter', x: 700, y: 300, size: 30 },
      { word: 'cake', x: 650, y: 311, size: 16 }, { word: 'pizza', x: 736, y: 311, size: 18 }, { word: 'cup', x: 762, y: 312, size: 14 },
      { word: 'ticket', x: 527, y: 342, size: 18 }, { word: 'map', x: 385, y: 287, size: 22 }, { word: 'hat', x: 562, y: 398, size: 20 },
      { word: 'swing', x: 70, y: 458, size: 80 }, { word: 'slide', x: 158, y: 466, size: 54 }, { word: 'bucket', x: 192, y: 506, size: 22 },
      { word: 'ball', x: 272, y: 470, size: 22 }, { word: 'scooter', x: 334, y: 526, size: 32 }, { word: 'bike', x: 474, y: 474, size: 40 },
      { word: 'basket', x: 600, y: 470, size: 26 }, { word: 'apple', x: 628, y: 482, size: 16 }, { word: 'sandwich', x: 656, y: 468, size: 18 },
    ],
    // Fest platzierte Fuellbilder (Moebel, Verkaeufer, Teich ...). Nie gesucht.
    extras: [
      { emoji: '✈️', x: 110, y: 36, size: 24 },
      { emoji: '🛏️', x: 62, y: 270, size: 46 }, { emoji: '🖼️', x: 60, y: 222, size: 20 }, { emoji: '🛁', x: 162, y: 272, size: 38 },
      { emoji: '🪞', x: 192, y: 230, size: 20 }, { emoji: '🧼', x: 198, y: 282, size: 14 }, { emoji: '🍳', x: 86, y: 342, size: 18 },
      { emoji: '👩‍🦱', x: 40, y: 368, size: 28 }, { emoji: '🛋️', x: 165, y: 368, size: 40 }, { emoji: '📺', x: 150, y: 320, size: 24 },
      { emoji: '🪴', x: 200, y: 366, size: 20 }, { emoji: '👴', x: 132, y: 352, size: 24 },
      { emoji: '🧑', x: 300, y: 208, size: 22 }, { emoji: '👩‍🦳', x: 410, y: 208, size: 22 }, { emoji: '🧔', x: 512, y: 208, size: 22 },
      { emoji: '🍇', x: 395, y: 224, size: 18 }, { emoji: '🍊', x: 416, y: 226, size: 16 }, { emoji: '🍐', x: 352, y: 226, size: 14 },
      { emoji: '🥨', x: 496, y: 224, size: 18 }, { emoji: '🥐', x: 520, y: 224, size: 18 }, { emoji: '🍩', x: 539, y: 226, size: 14 },
      { emoji: '🍭', x: 252, y: 224, size: 16 }, { emoji: '🍬', x: 312, y: 226, size: 14 },
      { emoji: '👩', x: 622, y: 322, size: 24 }, { emoji: '👨', x: 784, y: 322, size: 22 }, { emoji: '🥤', x: 668, y: 312, size: 12 },
      { emoji: '🎠', x: 452, y: 332, size: 70 }, { emoji: '🤹', x: 588, y: 372, size: 30 },
      { emoji: '🦆', x: 680, y: 384, size: 18 }, { emoji: '🦢', x: 732, y: 386, size: 20 }, { emoji: '⛵', x: 764, y: 380, size: 16 }, { emoji: '🐸', x: 652, y: 398, size: 12 },
      { emoji: '👵', x: 524, y: 472, size: 26 }, { emoji: '🏰', x: 232, y: 500, size: 24 }, { emoji: '👶', x: 168, y: 524, size: 22 },
      { emoji: '🤸', x: 116, y: 522, size: 24 }, { emoji: '👩', x: 700, y: 476, size: 24 }, { emoji: '👦', x: 682, y: 498, size: 20 },
    ],
    // Hier fuellt das Spiel die freien Flaechen automatisch mit Leuten, Tieren und Blumen.
    // Gleicher Startwert = jedes Mal dasselbe Bild. In `blocks` kommt nichts hinein.
    seed: 7,
    blocks: [
      { x: 10, y: 136, w: 212, h: 252 }, { x: 234, y: 186, w: 316, h: 78 }, { x: 592, y: 172, w: 206, h: 174 },
      { x: 638, y: 366, w: 154, h: 42 }, { x: 570, y: 446, w: 150, h: 60 }, { x: 504, y: 310, w: 46, h: 54 }, { x: 364, y: 270, w: 42, h: 64 },
    ],
    fill: [
      { x: 0, y: 8, w: 800, h: 100, count: 9, size: [12, 18], emojis: ['🐦', '🕊️', '🐦', '🦅'] },
      { x: 200, y: 166, w: 400, h: 22, count: 12, size: [13, 16], emojis: ['🚶', '🚶‍♀️', '🧍', '🏃', '🐕', '👫'] },
      { x: 230, y: 268, w: 350, h: 132, count: 34, size: [22, 30], emojis: 'people' },
      { x: 280, y: 430, w: 280, h: 125, count: 18, size: [22, 30], emojis: 'people' },
      { x: 560, y: 410, w: 235, h: 145, count: 14, size: [22, 28], emojis: 'people' },
      { x: 8, y: 388, w: 360, h: 50, count: 12, size: [22, 28], emojis: 'people' },
      { x: 0, y: 170, w: 800, h: 390, count: 60, size: [10, 14], emojis: ['🌼', '🌷', '🌸', '🍄', '🐞', '🐌', '🦋', '🐝', '🪨', '🌿', '☘️', '🐛', '🐜', '🐿️', '🦔', '🐇'] },
    ],
  },
  beach: {
    count: 8,
    width: 800, height: 560,
    scale: 1.2,
    finish: 'Well done! You found everything!',
    background: `
      <defs>
        <linearGradient id="beach-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcfb"/><stop offset="1" stop-color="#e6f7ff"/></linearGradient>
        <linearGradient id="beach-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9fd6"/><stop offset="1" stop-color="#7fd6e8"/></linearGradient>
        <pattern id="beach-awning" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#f26d8f"/></pattern>
        <pattern id="beach-towel1" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="12" height="6" fill="#3db7a3"/></pattern>
        <pattern id="beach-towel2" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#ffd66b"/><rect width="6" height="12" fill="#f68b33"/></pattern>
        <pattern id="beach-towel3" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="12" height="6" fill="#9b6bd6"/></pattern>
      </defs>
      <rect width="800" height="560" fill="url(#beach-sky)"/>
      <g fill="#fff"><ellipse cx="160" cy="56" rx="44" ry="15"/><ellipse cx="190" cy="44" rx="28" ry="17"/><ellipse cx="600" cy="34" rx="38" ry="12"/><ellipse cx="624" cy="26" rx="22" ry="13"/><ellipse cx="340" cy="100" rx="30" ry="10"/></g>
      <!-- Meer mit Bucht -->
      <rect y="150" width="800" height="250" fill="url(#beach-sea)"/>
      <path d="M0 150 H800" stroke="#1f86bd" stroke-width="3"/>
      <g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6">
        <path d="M40 180 q10 -6 20 0 M330 172 q10 -6 20 0 M520 200 q10 -6 20 0 M120 270 q10 -6 20 0 M380 250 q10 -6 20 0 M30 300 q10 -6 20 0 M220 230 q10 -6 20 0"/>
      </g>
      <!-- kleine Insel -->
      <ellipse cx="200" cy="206" rx="74" ry="16" fill="#f3d58b"/>
      <path d="M150 204 Q180 184 214 192 Q240 196 256 206 Z" fill="#6cbf68"/>
      <ellipse cx="248" cy="210" rx="12" ry="6" fill="#a9a29a"/>
      <!-- Strand: nasser Sand, Schaumkante, trockener Sand -->
      <path d="M800 152 L650 152 Q572 168 570 226 Q566 300 478 322 Q320 352 170 344 Q70 340 0 362 V560 H800 Z" fill="#e8c27e"/>
      <path d="M800 152 L650 152 Q572 168 570 226 Q566 300 478 322 Q320 352 170 344 Q70 340 0 362" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M800 162 L660 162 Q590 176 586 230 Q582 312 486 336 Q320 366 170 358 Q70 354 0 376 V560 H800 Z" fill="#f6dfa6"/>
      <!-- Steg -->
      <g>
        <path d="M444 222 V340 M470 222 V340" stroke="#7a4b28" stroke-width="5"/>
        <rect x="436" y="214" width="42" height="118" fill="#c58a4f"/>
        <path d="M436 228 H478 M436 244 H478 M436 260 H478 M436 276 H478 M436 292 H478 M436 308 H478 M436 324 H478" stroke="#99602f" stroke-width="2"/>
        <path d="M438 214 V198 M476 214 V198" stroke="#7a4b28" stroke-width="4"/>
      </g>
      <!-- Ring fuer das frierende Kind im Wasser -->
      <ellipse cx="300" cy="270" rx="20" ry="7" fill="none" stroke="#e4574f" stroke-width="5" stroke-dasharray="8 6"/>
      <ellipse cx="300" cy="270" rx="28" ry="9" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
      <!-- Eisdiele -->
      <rect x="664" y="128" width="72" height="22" rx="6" fill="#fff" stroke="#f26d8f" stroke-width="3"/>
      <text x="700" y="144" font-size="13" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#f26d8f">GELATO</text>
      <rect x="616" y="178" width="172" height="116" fill="#fde2ea" stroke="#d9a0b4" stroke-width="3"/>
      <rect x="628" y="194" width="148" height="56" fill="#fff8ec" stroke="#d9a0b4" stroke-width="2"/>
      <rect x="628" y="222" width="40" height="4" fill="#d9a0b4"/><rect x="736" y="222" width="40" height="4" fill="#d9a0b4"/>
      <rect x="610" y="160" width="184" height="20" fill="url(#beach-awning)"/>
      <path d="M610 180 q11.5 10 23 0 q11.5 10 23 0 q11.5 10 23 0 q11.5 10 23 0 q11.5 10 23 0 q11.5 10 23 0 q11.5 10 23 0 q11.5 10 23 0 Z" fill="#f26d8f"/>
      <rect x="616" y="252" width="172" height="12" rx="3" fill="#c58a4f"/>
      <rect x="616" y="264" width="172" height="30" fill="#f7c6d4"/>
      <!-- Aufsteller links an der Eisdiele -->
      <path d="M576 300 L590 238 L604 300" fill="none" stroke="#8a5a33" stroke-width="4"/>
      <rect x="575" y="236" width="30" height="40" rx="4" fill="#fff" stroke="#8a5a33" stroke-width="2"/>
      <path d="M596 210 Q594 230 592 238" stroke="#7a6a5a" stroke-width="1.5" fill="none"/>
      <!-- Strandbar mit Strohdach -->
      <path d="M630 384 V470 M780 384 V470" stroke="#8a5a33" stroke-width="6"/>
      <rect x="628" y="388" width="154" height="36" fill="#e6c79a" opacity=".7"/>
      <rect x="636" y="408" width="44" height="4" fill="#8a5a33"/>
      <polygon points="604,388 705,330 806,388" fill="#d8a84e"/>
      <g stroke="#b3843a" stroke-width="2"><path d="M620 388 L705 334 M650 388 L705 338 M680 388 L705 340 M730 388 L705 340 M760 388 L705 338 M790 388 L705 334"/></g>
      <path d="M604 388 H806" stroke="#b3843a" stroke-width="4"/>
      <rect x="622" y="448" width="166" height="26" rx="3" fill="#a86b3c"/>
      <rect x="618" y="444" width="174" height="8" rx="3" fill="#c58a4f"/>
      <!-- Sandburgen -->
      <g fill="#d9b06a" stroke="#b88a46" stroke-width="2">
        <rect x="268" y="420" width="58" height="30"/>
        <rect x="262" y="404" width="16" height="46"/><rect x="316" y="404" width="16" height="46"/><rect x="288" y="398" width="18" height="24"/>
        <path d="M262 404 h4 v-4 h4 v4 h4 v-4 h4 v4 M316 404 h4 v-4 h4 v4 h4 v-4 h4 v4 M288 398 h4 v-4 h5 v4 h4 v-4 h5 v4" fill="none"/>
        <rect x="140" y="486" width="34" height="20"/><rect x="146" y="474" width="14" height="14"/>
      </g>
      <rect x="290" y="432" width="14" height="18" rx="7" fill="#8a6a40"/>
      <path d="M297 398 V380" stroke="#7a4b28" stroke-width="2"/><path d="M297 380 L310 385 L297 390 Z" fill="#e4574f"/>
      <!-- Handtuecher -->
      <rect x="64" y="410" width="104" height="44" rx="4" fill="url(#beach-towel1)"/>
      <rect x="410" y="452" width="96" height="44" rx="4" fill="url(#beach-towel2)" transform="rotate(-6 458 474)"/>
      <rect x="536" y="370" width="44" height="90" rx="4" fill="url(#beach-towel3)"/>
      <!-- Holzsteg ganz unten -->
      <rect y="524" width="800" height="36" fill="#c58a4f"/>
      <path d="M0 524 H800" stroke="#99602f" stroke-width="3"/>
      <path d="M40 524 V560 M100 524 V560 M160 524 V560 M220 524 V560 M280 524 V560 M340 524 V560 M400 524 V560 M460 524 V560 M520 524 V560 M580 524 V560 M640 524 V560 M700 524 V560 M760 524 V560" stroke="#a86b3c" stroke-width="2"/>`,
    // Moegliche gesuchte Woerter, jedes genau einmal im Bild.
    items: [
      { word: 'sun', x: 740, y: 52, size: 44 }, { word: 'kite', x: 470, y: 64, size: 30 },
      // im Meer
      { word: 'boat', x: 380, y: 186, size: 44 }, { word: 'palm tree', x: 198, y: 170, size: 56 }, { word: 'dolphin', x: 80, y: 222, size: 30 },
      { word: 'cold', x: 300, y: 262, size: 18 }, { word: 'octopus', x: 406, y: 300, size: 22 }, { word: 'fish', x: 510, y: 262, size: 18 },
      { word: 'wave', x: 56, y: 330, size: 30 }, { word: 'turtle', x: 210, y: 300, size: 22 },
      // Eisdiele
      { word: 'balloon', x: 596, y: 196, size: 22 }, { word: 'ice lolly', x: 590, y: 256, size: 20 },
      { word: 'sprinkles', x: 644, y: 210, size: 20 }, { word: 'cone', x: 672, y: 212, size: 16 }, { word: 'chocolate', x: 756, y: 210, size: 18 },
      { word: 'ice cream', x: 638, y: 240, size: 20 }, { word: 'cup', x: 670, y: 241, size: 18 }, { word: 'spoon', x: 698, y: 243, size: 14 },
      { word: 'cherry', x: 726, y: 243, size: 14 }, { word: 'strawberry', x: 758, y: 241, size: 17 },
      // Strandbar
      { word: 'parrot', x: 705, y: 320, size: 20 }, { word: 'banana', x: 652, y: 398, size: 16 },
      { word: 'juice', x: 642, y: 432, size: 18 }, { word: 'mango', x: 672, y: 434, size: 16 }, { word: 'pineapple', x: 704, y: 428, size: 22 },
      { word: 'coconut', x: 738, y: 434, size: 16 }, { word: 'lemon', x: 768, y: 435, size: 14 },
      // Strand
      { word: 'shell', x: 420, y: 362, size: 14 }, { word: 'crab', x: 520, y: 352, size: 18 }, { word: 'bucket', x: 348, y: 440, size: 20 },
      { word: 'sandwich', x: 136, y: 432, size: 18 }, { word: 'ball', x: 232, y: 482, size: 20 }, { word: 'bubbles', x: 70, y: 482, size: 22 },
      { word: 'skateboard', x: 420, y: 544, size: 24 },
    ],
    // Fest platzierte Fuellbilder. Nie gesucht (nichts davon sieht aus wie ein Wort).
    extras: [
      { emoji: '🧍', x: 458, y: 206, size: 20 }, { emoji: '🏊', x: 120, y: 296, size: 22 },
      { emoji: '👩', x: 704, y: 212, size: 24 }, { emoji: '👨🏾', x: 736, y: 402, size: 22 },
      { emoji: '⛱️', x: 50, y: 400, size: 44 }, { emoji: '⛱️', x: 390, y: 420, size: 40 }, { emoji: '⛱️', x: 590, y: 352, size: 36 },
      { emoji: '🧒', x: 36, y: 500, size: 26 }, { emoji: '🕶️', x: 100, y: 440, size: 16 }, { emoji: '🧴', x: 494, y: 470, size: 14 },
      { emoji: '🏰', x: 157, y: 488, size: 18 }, { emoji: '🧒🏽', x: 300, y: 466, size: 22 }, { emoji: '🍉', x: 438, y: 474, size: 16 },
      { emoji: '🧘', x: 558, y: 412, size: 24 }, { emoji: '🛟', x: 520, y: 300, size: 18 },
    ],
    seed: 11,
    blocks: [
      { x: 120, y: 132, w: 156, h: 92 }, { x: 430, y: 196, w: 54, h: 146 }, { x: 570, y: 120, w: 226, h: 180 },
      { x: 600, y: 300, w: 200, h: 176 }, { x: 255, y: 380, w: 82, h: 74 }, { x: 60, y: 405, w: 112, h: 54 },
      { x: 405, y: 445, w: 106, h: 60 }, { x: 530, y: 364, w: 56, h: 100 },
    ],
    fill: [
      { x: 0, y: 10, w: 660, h: 110, count: 9, size: [12, 18], emojis: ['🐦', '🕊️', '🐦', '🦅'] },
      { x: 0, y: 165, w: 560, h: 150, count: 9, size: [16, 22], emojis: ['🏊', '🏊‍♀️', '🏊🏽', '🏊🏿‍♀️', '🛟', '🦦'] },
      { x: 0, y: 370, w: 600, h: 140, count: 22, size: [22, 28], emojis: 'people' },
      { x: 10, y: 534, w: 780, h: 12, count: 9, size: [20, 24], emojis: ['🚶', '🚶‍♀️', '🏃', '🏃🏿‍♀️', '🚶🏽', '👫', '🐕', '🦮', '👩‍🦽'] },
      { x: 0, y: 360, w: 800, h: 150, count: 26, size: [10, 13], emojis: ['🪨', '👣', '🪶', '🐾', '🪸'] },
    ],
  },
  zoo: {
    count: 8,
    width: 800, height: 560,
    scale: 1.2,
    finish: 'Well done! You found everything!',
    // Gehege haben Mauern, Glas oder Hecken: der einzige Holzzaun im Bild ist das gesuchte Wort "fence".
    background: `
      <defs>
        <linearGradient id="zoo-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6fb"/><stop offset="1" stop-color="#e3f5ff"/></linearGradient>
        <pattern id="zoo-awning" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#f68b33"/></pattern>
        <pattern id="zoo-net" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#d6f0d0"/><path d="M0 0 L12 12 M12 0 L0 12" stroke="#9bbf95" stroke-width="1"/></pattern>
        <pattern id="zoo-stone" width="20" height="10" patternUnits="userSpaceOnUse"><rect width="20" height="10" fill="#c9bfae"/><path d="M0 5 H20 M6 0 V5 M16 5 V10" stroke="#a89c86" stroke-width="1.2"/></pattern>
      </defs>
      <rect width="800" height="560" fill="url(#zoo-sky)"/>
      <g fill="#fff"><ellipse cx="200" cy="52" rx="44" ry="15"/><ellipse cx="228" cy="42" rx="28" ry="16"/><ellipse cx="560" cy="34" rx="38" ry="12"/><ellipse cx="584" cy="26" rx="22" ry="13"/><ellipse cx="400" cy="74" rx="30" ry="10"/></g>
      <g fill="#7cc96f"><circle cx="20" cy="108" r="18"/><circle cx="160" cy="104" r="16"/><circle cx="520" cy="104" r="18"/><circle cx="790" cy="102" r="20"/><circle cx="740" cy="110" r="14"/></g>
      <path d="M0 110 Q200 96 400 106 T800 104 V560 H0Z" fill="#a6dc8f"/>
      <!-- Wege: Eingangsweg, Hauptweg, Querweg, unterer Weg -->
      <path d="M34 140 H90 L96 262 H28Z" fill="#f3e2b8"/>
      <path d="M0 262 Q200 248 400 258 T800 254 V308 Q600 318 400 306 T0 312Z" fill="#f3e2b8"/>
      <path d="M354 300 H380 L384 452 H350Z" fill="#f3e2b8"/>
      <path d="M508 300 H612 V452 H508Z" fill="#f3e2b8"/>
      <path d="M0 450 Q200 440 400 452 T800 448 V484 Q600 494 400 482 T0 488Z" fill="#f3e2b8"/>
      <!-- Eingangstor mit Kassenhaeuschen -->
      <rect x="12" y="124" width="20" height="120" fill="#c58a4f"/><rect x="92" y="124" width="20" height="120" fill="#c58a4f"/>
      <rect x="9" y="238" width="26" height="8" fill="#99602f"/><rect x="89" y="238" width="26" height="8" fill="#99602f"/>
      <path d="M6 136 Q62 92 118 136 V150 Q62 108 6 150Z" fill="#3db7a3"/>
      <text x="62" y="128" font-size="20" font-weight="bold" fill="#fff" text-anchor="middle" font-family="sans-serif">ZOO</text>
      <rect x="120" y="166" width="44" height="60" fill="#f68b33"/><polygon points="114,168 142,146 170,168" fill="#e4574f"/>
      <rect x="126" y="176" width="32" height="22" fill="#bfe6fb" stroke="#fff" stroke-width="2"/><rect x="122" y="198" width="40" height="5" fill="#8a5a33"/>
      <!-- Savanne: Sand, Wasserloch, Felsen, niedrige Steinmauer -->
      <path d="M170 118 Q330 104 506 116 V244 H170Z" fill="#eed98f"/>
      <g stroke="#c9b25a" stroke-width="2" stroke-linecap="round"><path d="M300 140 l-3 -7 M304 140 l0 -8 M308 140 l3 -7 M380 132 l-3 -6 M384 132 l2 -7 M486 196 l-3 -7 M490 196 l2 -7 M196 232 l-2 -6 M200 232 l2 -6"/></g>
      <ellipse cx="292" cy="230" rx="46" ry="9" fill="#6cc3e8"/>
      <ellipse cx="456" cy="168" rx="30" ry="10" fill="#b0a38a"/><ellipse cx="450" cy="164" rx="20" ry="7" fill="#c4b89f"/>
      <rect x="168" y="240" width="340" height="12" fill="url(#zoo-stone)"/>
      <!-- Affenhaus mit Netz, Kletterseilen und Ast -->
      <rect x="520" y="130" width="196" height="114" fill="#e9c48f"/>
      <path d="M510 134 Q618 80 726 134Z" fill="#a24b3f"/>
      <rect x="530" y="144" width="176" height="94" fill="url(#zoo-net)" stroke="#8a5a33" stroke-width="4"/>
      <path d="M534 160 Q600 150 704 166" stroke="#8a5a33" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M560 158 Q566 190 556 214 M620 156 Q612 176 622 196" stroke="#c58a4f" stroke-width="2.5" fill="none"/>
      <path d="M640 186 H690" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/><path d="M688 186 V236" stroke="#8a5a33" stroke-width="4"/>
      <rect x="530" y="230" width="176" height="8" fill="#c9a26a"/>
      <!-- Eisbaeren- und Pinguinbecken mit Glasscheibe -->
      <rect x="10" y="318" width="196" height="122" rx="10" fill="#e3f3fb"/>
      <path d="M10 330 Q60 316 110 326 T206 322 V360 Q150 350 110 356 T10 362Z" fill="#fff"/>
      <ellipse cx="110" cy="398" rx="88" ry="34" fill="#6cc3e8"/>
      <g fill="#fff" opacity=".6"><path d="M50 392 q10 -5 20 0 M140 410 q10 -5 20 0 M80 418 q8 -4 16 0" stroke="#fff" stroke-width="2" fill="none"/></g>
      <ellipse cx="112" cy="408" rx="26" ry="6" fill="#fff"/>
      <rect x="10" y="430" width="196" height="12" rx="3" fill="#bfe6fb" stroke="#fff" stroke-width="2" opacity=".85"/>
      <!-- Flamingoteich mit Schilf und Hecke -->
      <rect x="214" y="320" width="136" height="120" rx="8" fill="#9bd68a"/>
      <ellipse cx="282" cy="392" rx="60" ry="26" fill="#7fcfe8"/>
      <g stroke="#5a8f3e" stroke-width="2.5" stroke-linecap="round"><path d="M226 372 V352 M232 374 V348 M238 372 V356 M332 412 V394 M338 410 V390"/></g>
      <g fill="#5fae4e"><circle cx="222" cy="438" r="9"/><circle cx="240" cy="440" r="9"/><circle cx="258" cy="438" r="9"/><circle cx="276" cy="440" r="9"/><circle cx="294" cy="438" r="9"/><circle cx="312" cy="440" r="9"/><circle cx="330" cy="438" r="9"/><circle cx="344" cy="440" r="8"/></g>
      <!-- Tigergehege mit Felsen, Hoehle und Glaswand -->
      <rect x="384" y="320" width="122" height="120" rx="8" fill="#7cbf62"/>
      <path d="M392 346 Q402 326 424 330 Q446 324 452 344 Z" fill="#9a8f80"/><path d="M412 346 Q418 334 428 340 V346Z" fill="#5c5348"/>
      <ellipse cx="480" cy="414" rx="18" ry="7" fill="#9a8f80"/><rect x="396" y="406" width="34" height="8" rx="4" fill="#8a5a33"/>
      <rect x="384" y="428" width="122" height="12" rx="3" fill="#bfe6fb" stroke="#fff" stroke-width="2" opacity=".85"/>
      <!-- Kiosk -->
      <rect x="518" y="330" width="86" height="34" fill="#fff1c2" stroke="#b9875a" stroke-width="2"/>
      <rect x="512" y="316" width="98" height="16" fill="url(#zoo-awning)"/>
      <rect x="514" y="362" width="94" height="10" fill="#c58a4f"/><rect x="518" y="372" width="86" height="12" fill="#e9b876"/>
      <ellipse cx="552" cy="414" rx="24" ry="6" fill="#fff" stroke="#b9875a" stroke-width="2"/><path d="M552 420 V434" stroke="#8a5a33" stroke-width="4"/>
      <!-- Reptilienhaus mit Terrarien und Aquarium -->
      <rect x="616" y="322" width="176" height="118" fill="#cfe3a6" stroke="#7a9a4a" stroke-width="3"/>
      <rect x="610" y="310" width="188" height="16" rx="4" fill="#5a8f3e"/>
      <rect x="626" y="342" width="50" height="44" rx="4" fill="#b6e3a0" stroke="#fff" stroke-width="3"/>
      <rect x="680" y="342" width="50" height="44" rx="4" fill="#f1dca0" stroke="#fff" stroke-width="3"/>
      <rect x="734" y="342" width="50" height="44" rx="4" fill="#8fd3f0" stroke="#fff" stroke-width="3"/>
      <path d="M738 376 q6 -8 12 0 q6 -8 12 0" stroke="#3db7a3" stroke-width="2" fill="none"/>
      <rect x="626" y="394" width="76" height="40" rx="4" fill="#a9d9b9" stroke="#fff" stroke-width="3"/>
      <rect x="708" y="394" width="76" height="40" rx="4" fill="#f1dca0" stroke="#fff" stroke-width="3"/>
      <!-- Streichelzoo mit Heckenrand und Heuballen -->
      <rect x="8" y="492" width="214" height="64" rx="8" fill="#c6e8a8"/>
      <g fill="#5fae4e"><circle cx="16" cy="494" r="8"/><circle cx="34" cy="492" r="8"/><circle cx="52" cy="494" r="8"/><circle cx="70" cy="492" r="8"/><circle cx="130" cy="492" r="8"/><circle cx="148" cy="494" r="8"/><circle cx="166" cy="492" r="8"/><circle cx="184" cy="494" r="8"/><circle cx="202" cy="492" r="8"/><circle cx="218" cy="494" r="8"/></g>
      <rect x="182" y="512" width="30" height="18" rx="4" fill="#e9cf6a"/><path d="M186 518 H208 M186 524 H208" stroke="#c9a83a" stroke-width="1.5"/>
      <!-- Bank am Hauptweg, Kartentafel, Sitzstange fuer die Eule -->
      <rect x="452" y="302" width="64" height="7" rx="2" fill="#a86b3c"/><path d="M458 309 V318 M510 309 V318" stroke="#7a4b28" stroke-width="4"/>
      <rect x="176" y="292" width="5" height="26" fill="#8a5a33"/><rect x="160" y="262" width="38" height="32" rx="3" fill="#c58a4f"/>
      <path d="M368 514 H392 M380 514 V548" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>
      <!-- Spielplatzecke im Sand -->
      <ellipse cx="700" cy="522" rx="98" ry="32" fill="#f3d58b"/>`,
    items: [
      { word: 'sun', x: 748, y: 46, size: 46 },
      { word: 'ticket', x: 142, y: 214, size: 16 },
      { word: 'giraffe', x: 256, y: 168, size: 54 }, { word: 'elephant', x: 340, y: 198, size: 50 },
      { word: 'lion', x: 452, y: 148, size: 30 }, { word: 'zebra', x: 448, y: 218, size: 30 },
      { word: 'monkey', x: 588, y: 182, size: 26 }, { word: 'parrot', x: 664, y: 172, size: 22 }, { word: 'mango', x: 624, y: 220, size: 16 },
      { word: 'tree', x: 190, y: 176, size: 40 },
      { word: 'map', x: 179, y: 278, size: 22 }, { word: 'camera', x: 336, y: 282, size: 16 },
      { word: 'hat', x: 468, y: 293, size: 16 }, { word: 'bag', x: 500, y: 293, size: 16 },
      { word: 'polar bear', x: 54, y: 346, size: 32 }, { word: 'penguin', x: 168, y: 344, size: 24 }, { word: 'seal', x: 112, y: 398, size: 26 },
      { word: 'flamingo', x: 270, y: 374, size: 34 }, { word: 'flower', x: 330, y: 344, size: 18 },
      { word: 'tiger', x: 450, y: 380, size: 34 },
      { word: 'ice cream', x: 532, y: 350, size: 18 }, { word: 'ice lolly', x: 592, y: 350, size: 18 }, { word: 'juice', x: 564, y: 404, size: 14 },
      { word: 'snake', x: 651, y: 364, size: 24 }, { word: 'turtle', x: 705, y: 368, size: 24 }, { word: 'fish', x: 759, y: 360, size: 20 },
      { word: 'balloon', x: 452, y: 462, size: 22 },
      { word: 'petting zoo', x: 92, y: 520, size: 46 }, { word: 'fence', x: 290, y: 516, size: 48 },
      { word: 'owl', x: 380, y: 500, size: 20 }, { word: 'zookeeper', x: 530, y: 514, size: 42 },
      { word: 'slide', x: 652, y: 514, size: 46 }, { word: 'swing', x: 744, y: 508, size: 60 },
    ],
    // Feste Fuellbilder (Kassierer, Verkaeufer, Tiere ohne Suchwort). Nie gesucht.
    extras: [
      { emoji: '✈️', x: 96, y: 40, size: 22 },
      { emoji: '🧑', x: 142, y: 186, size: 16 },
      { emoji: '🦏', x: 388, y: 224, size: 26 },
      { emoji: '🦥', x: 548, y: 196, size: 20 }, { emoji: '🍉', x: 660, y: 224, size: 12 }, { emoji: '🦚', x: 760, y: 212, size: 24 },
      { emoji: '🧍‍♀️', x: 306, y: 280, size: 26 },
      { emoji: '🧊', x: 36, y: 404, size: 14 },
      { emoji: '🦆', x: 310, y: 402, size: 16 },
      { emoji: '👨', x: 562, y: 344, size: 22 }, { emoji: '🌭', x: 540, y: 405, size: 13 },
      { emoji: '🐊', x: 664, y: 416, size: 24 }, { emoji: '🦎', x: 732, y: 418, size: 16 }, { emoji: '🌵', x: 764, y: 414, size: 18 },
      { emoji: '🐑', x: 158, y: 522, size: 24 }, { emoji: '🐓', x: 196, y: 546, size: 16 }, { emoji: '🐖', x: 30, y: 538, size: 18 }, { emoji: '🐇', x: 136, y: 546, size: 12 },
      { emoji: '🧒', x: 466, y: 494, size: 22 },
    ],
    seed: 11,
    blocks: [
      { x: 4, y: 96, w: 112, h: 52 }, { x: 4, y: 120, w: 32, h: 130 }, { x: 88, y: 120, w: 78, h: 130 },
      { x: 166, y: 106, w: 344, h: 148 }, { x: 508, y: 94, w: 222, h: 152 },
      { x: 158, y: 260, w: 42, h: 60 }, { x: 450, y: 284, w: 70, h: 36 },
      { x: 6, y: 314, w: 204, h: 132 }, { x: 210, y: 316, w: 144, h: 130 }, { x: 380, y: 316, w: 130, h: 128 },
      { x: 508, y: 308, w: 104, h: 80 }, { x: 524, y: 396, w: 56, h: 40 }, { x: 606, y: 304, w: 194, h: 140 },
      { x: 4, y: 484, w: 222, h: 76 }, { x: 362, y: 486, w: 34, h: 66 },
    ],
    fill: [
      { x: 0, y: 8, w: 700, h: 80, count: 7, size: [12, 16], emojis: ['🐦', '🕊️', '🐦', '🦅'] },
      { x: 0, y: 252, w: 800, h: 58, count: 24, size: [22, 28], emojis: 'people' },
      { x: 30, y: 150, w: 66, h: 100, count: 4, size: [20, 26], emojis: 'people' },
      { x: 0, y: 444, w: 800, h: 44, count: 12, size: [22, 28], emojis: 'people' },
      { x: 230, y: 486, w: 370, h: 70, count: 8, size: [22, 28], emojis: 'people' },
      { x: 604, y: 488, w: 192, h: 68, count: 4, size: [20, 26], emojis: 'people' },
      { x: 508, y: 386, w: 104, h: 62, count: 3, size: [20, 26], emojis: 'people' },
      { x: 0, y: 110, w: 800, h: 450, count: 40, size: [10, 13], emojis: ['🌿', '☘️', '🍄', '🐞', '🦋', '🐌', '🪨', '🐜', '🐿️', '🦔'] },
    ],
  },
  home: {
    count: 8,
    width: 800, height: 560,
    scale: 1.2,
    finish: 'Well done! You found everything!',
    // Puppenhaus im Querschnitt: Dachboden, oben Schlafzimmer, Kinderzimmer, Bad,
    // unten Wohnzimmer und Kueche mit Essplatz, dazu Garten links, rechts und vorne.
    // Moebel, die selbst Woerter sind (Bett, Tisch, Stuhl ...), gibt es nur als gesuchtes Bild.
    background: `
      <defs>
        <linearGradient id="home-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6fb"/><stop offset="1" stop-color="#e3f5ff"/></linearGradient>
        <pattern id="home-tiles" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#bfe9e2"/><path d="M0 0 H12 V12" fill="none" stroke="#fff" stroke-width="1.5"/></pattern>
        <pattern id="home-boards" width="20" height="6" patternUnits="userSpaceOnUse"><rect width="20" height="6" fill="#d9a86c"/><path d="M0 0 H20 M10 0 V6" stroke="#b9875a" stroke-width="1"/></pattern>
        <pattern id="home-picnic" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><rect width="6" height="6" fill="#4a90d9"/><rect x="6" y="6" width="6" height="6" fill="#4a90d9"/></pattern>
        <pattern id="home-stones" width="24" height="14" patternUnits="userSpaceOnUse"><rect width="24" height="14" fill="#b8b0a4"/><path d="M0 0 H24 M0 7 H24 M8 0 V7 M20 7 V14" stroke="#9a9184" stroke-width="1.5"/></pattern>
      </defs>
      <rect width="800" height="560" fill="url(#home-sky)"/>
      <g fill="#fff"><ellipse cx="60" cy="40" rx="40" ry="13"/><ellipse cx="84" cy="30" rx="24" ry="14"/><ellipse cx="640" cy="120" rx="36" ry="11"/><ellipse cx="662" cy="112" rx="22" ry="12"/><ellipse cx="250" cy="34" rx="34" ry="10"/></g>
      <path d="M0 444 Q200 430 400 440 T800 438 V560 H0Z" fill="#8fd07a"/>
      <!-- Garten vorne: Weg, Gemuesebeet, Picknickdecke -->
      <path d="M148 462 H178 Q190 510 172 560 H132 Q156 510 148 462Z" fill="#f3e2b8"/>
      <rect x="16" y="500" width="96" height="44" rx="6" fill="#9a6a3c"/>
      <path d="M22 512 H106 M22 524 H106 M22 536 H106" stroke="#7a4b28" stroke-width="2" stroke-dasharray="6 4"/>
      <path d="M528 486 H700 L716 538 H512Z" fill="url(#home-picnic)"/>
      <!-- Hundehuette und Waeschleine rechts -->
      <path d="M688 446 V408 L712 388 L736 408 V446Z" fill="#c58a4f"/><path d="M684 410 L712 384 L740 410" fill="none" stroke="#a24b3f" stroke-width="6" stroke-linecap="round"/>
      <path d="M702 446 V424 Q712 412 722 424 V446Z" fill="#5c3a20"/>
      <path d="M694 300 V440 M792 300 V440" stroke="#8a5a33" stroke-width="4"/>
      <path d="M694 304 Q743 322 792 304" fill="none" stroke="#fff" stroke-width="2"/>
      <!-- Drachenschnur -->
      <path d="M78 130 Q60 300 112 466" fill="none" stroke="#6b4a2f" stroke-width="1.2"/>
      <!-- Haus: Schornstein, Dach, Dachboden -->
      <rect x="540" y="56" width="26" height="70" fill="#a24b3f"/><rect x="536" y="50" width="34" height="10" fill="#8a3a30"/>
      <polygon points="108,170 400,24 692,170" fill="#e4574f"/>
      <polygon points="150,162 400,48 650,162" fill="#f3dcb6"/>
      <path d="M400 48 V162 M275 105 V162 M525 105 V162" stroke="#d8b88a" stroke-width="5"/>
      <rect x="296" y="138" width="46" height="24" rx="3" fill="#8a5a33"/><rect x="296" y="138" width="46" height="7" rx="3" fill="#a86b3c"/><rect x="315" y="144" width="8" height="7" fill="#ffd66b"/>
      <!-- Hauswand und Zimmer -->
      <rect x="130" y="160" width="540" height="290" fill="#b9875a"/>
      <rect x="136" y="168" width="150" height="124" fill="#dbeffd"/>
      <rect x="292" y="168" width="210" height="124" fill="#fde2ea"/>
      <rect x="508" y="168" width="156" height="124" fill="#e9f8f5"/>
      <rect x="508" y="236" width="156" height="56" fill="url(#home-tiles)"/>
      <rect x="136" y="304" width="226" height="140" fill="#fff1c2"/>
      <rect x="368" y="304" width="296" height="140" fill="#e2f5dc"/>
      <rect x="136" y="288" width="528" height="8" fill="url(#home-boards)"/>
      <rect x="136" y="440" width="528" height="8" fill="url(#home-boards)"/>
      <rect x="124" y="448" width="552" height="16" fill="url(#home-stones)"/>
      <!-- Schlafzimmer: Nachttisch, Tapetenpunkte -->
      <g fill="#c4e2f7"><circle cx="150" cy="186" r="3"/><circle cx="190" cy="196" r="3"/><circle cx="250" cy="182" r="3"/><circle cx="270" cy="230" r="3"/><circle cx="196" cy="226" r="3"/></g>
      <rect x="262" y="272" width="22" height="18" rx="2" fill="#a86b3c"/><rect x="265" y="278" width="16" height="2" fill="#7a4b28"/>
      <!-- Kinderzimmer: Wimpelkette, Regenbogenposter, Teppich -->
      <path d="M296 180 Q397 202 498 180" fill="none" stroke="#8a5a33" stroke-width="1.5"/>
      <g><polygon points="306,183 318,186 311,198" fill="#e4574f"/><polygon points="330,189 342,191 335,203" fill="#ffd66b"/><polygon points="356,192 368,193 361,206" fill="#3db7a3"/><polygon points="382,194 394,194 388,207" fill="#4a90d9"/><polygon points="408,194 420,193 413,207" fill="#f68b33"/><polygon points="434,193 446,191 440,205" fill="#e4574f"/><polygon points="460,190 472,188 466,202" fill="#ffd66b"/></g>
      <rect x="340" y="214" width="56" height="34" rx="3" fill="#fff" stroke="#f3b6c8" stroke-width="2"/>
      <g fill="none" stroke-width="3"><path d="M350 242 A18 18 0 0 1 386 242" stroke="#e4574f"/><path d="M355 242 A13 13 0 0 1 381 242" stroke="#ffd66b"/><path d="M360 242 A8 8 0 0 1 376 242" stroke="#3db7a3"/></g>
      <ellipse cx="400" cy="286" rx="96" ry="9" fill="#f6c453"/><ellipse cx="400" cy="286" rx="84" ry="6" fill="none" stroke="#e4574f" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M484 222 Q490 250 496 288" fill="none" stroke="#8a6a4a" stroke-width="1.2"/>
      <!-- Bad: Waschbecken, Handtuch -->
      <rect x="594" y="258" width="8" height="32" fill="#fff" stroke="#b9c4cc" stroke-width="1.5"/>
      <path d="M580 252 H616 Q614 264 598 264 Q582 264 580 252Z" fill="#fff" stroke="#b9c4cc" stroke-width="1.5"/>
      <path d="M512 206 H530" stroke="#8a8f99" stroke-width="3" stroke-linecap="round"/><rect x="514" y="206" width="14" height="22" rx="2" fill="#f68b33"/>
      <!-- Wohnzimmer: Bild ueber dem Sofa, Fernseh-Brett -->
      <rect x="264" y="330" width="44" height="30" rx="2" fill="#fff" stroke="#c58a4f" stroke-width="3"/><path d="M268 356 L280 342 L290 352 L296 346 L304 356Z" fill="#8fd07a"/><circle cx="296" cy="338" r="4" fill="#ffd66b"/>
      <rect x="190" y="342" width="44" height="5" fill="#8a5a33"/>
      <!-- Kueche: Kuehlschrank, Oberschraenke, Arbeitsplatte mit Herd, Haken-Leiste -->
      <rect x="374" y="352" width="34" height="90" rx="4" fill="#fff" stroke="#b9c4cc" stroke-width="2"/><path d="M374 384 H408" stroke="#b9c4cc" stroke-width="2"/><path d="M402 362 V376 M402 392 V410" stroke="#8a8f99" stroke-width="3" stroke-linecap="round"/>
      <rect x="444" y="316" width="98" height="30" rx="2" fill="#c58a4f"/><path d="M493 316 V346" stroke="#99602f" stroke-width="2"/><circle cx="488" cy="331" r="2" fill="#ffd66b"/><circle cx="498" cy="331" r="2" fill="#ffd66b"/>
      <path d="M444 356 H542" stroke="#8a8f99" stroke-width="2"/>
      <rect x="442" y="410" width="102" height="32" fill="#c58a4f"/><rect x="440" y="404" width="106" height="7" rx="2" fill="#e9d3b0"/>
      <path d="M493 414 V442" stroke="#99602f" stroke-width="2"/><circle cx="488" cy="426" r="2" fill="#ffd66b"/><circle cx="498" cy="426" r="2" fill="#ffd66b"/>
      <rect x="518" y="401" width="24" height="4" rx="1" fill="#4a4a4a"/>`,
    items: [
      // Draussen
      { word: 'sun', x: 752, y: 52, size: 44 }, { word: 'kite', x: 74, y: 112, size: 30 }, { word: 'tree', x: 58, y: 400, size: 58 },
      { word: 'flower', x: 24, y: 474, size: 18 }, { word: 'carrot', x: 46, y: 521, size: 18 }, { word: 'bag', x: 206, y: 486, size: 18 },
      { word: 'ball', x: 300, y: 526, size: 20 }, { word: 'bubbles', x: 424, y: 482, size: 22 }, { word: 'scooter', x: 468, y: 532, size: 26 },
      { word: 'sandwich', x: 552, y: 499, size: 16 }, { word: 'strawberry', x: 582, y: 499, size: 15 }, { word: 'cherry', x: 612, y: 499, size: 15 },
      { word: 'apple', x: 642, y: 499, size: 15 }, { word: 'cake', x: 566, y: 524, size: 16 }, { word: 'banana', x: 597, y: 524, size: 16 },
      { word: 'lemon', x: 627, y: 524, size: 15 }, { word: 'cookie', x: 658, y: 524, size: 15 },
      // Dachboden
      { word: 'hat', x: 319, y: 125, size: 18 }, { word: 'skateboard', x: 404, y: 151, size: 22 }, { word: 'cheese', x: 474, y: 153, size: 13 },
      // Schlafzimmer
      { word: 'window', x: 222, y: 210, size: 24 }, { word: 'bed', x: 231, y: 270, size: 40 },
      { word: 'lamp', x: 273, y: 259, size: 22 },
      // Kinderzimmer mit Teeparty
      { word: 'teddy', x: 346, y: 271, size: 24 }, { word: 'teapot', x: 378, y: 277, size: 18 }, { word: 'cup', x: 404, y: 281, size: 14 },
      { word: 'cupcake', x: 428, y: 281, size: 14 }, { word: 'milk', x: 452, y: 280, size: 14 }, { word: 'honey', x: 476, y: 281, size: 14 },
      { word: 'balloon', x: 480, y: 210, size: 22 },
      // Bad
      { word: 'bath', x: 550, y: 270, size: 40 }, { word: 'mirror', x: 598, y: 224, size: 22 },
      // Wohnzimmer
      { word: 'door', x: 162, y: 418, size: 40 }, { word: 'shelf', x: 212, y: 416, size: 50 }, { word: 'sofa', x: 290, y: 415, size: 66 },
      { word: 'pillow', x: 346, y: 434, size: 18 },
      // Kueche und Essplatz
      { word: 'juice', x: 391, y: 340, size: 16 }, { word: 'bread', x: 456, y: 394, size: 16 }, { word: 'egg', x: 480, y: 395, size: 13 },
      { word: 'soup', x: 530, y: 392, size: 16 }, { word: 'spoon', x: 506, y: 368, size: 14 },
      { word: 'table', x: 618, y: 406, size: 84 }, { word: 'plate', x: 592, y: 377, size: 16 }, { word: 'pasta', x: 618, y: 377, size: 16 },
      { word: 'pizza', x: 644, y: 378, size: 15 }, { word: 'chair', x: 559, y: 427, size: 26 },
    ],
    // Fest platzierte Fuellbilder: Familie, Haustiere, Kram. Nie gesucht.
    extras: [
      { emoji: '📦', x: 214, y: 150, size: 18 }, { emoji: '📦', x: 244, y: 146, size: 22 }, { emoji: '🧳', x: 556, y: 148, size: 20 },
      { emoji: '🕸️', x: 372, y: 80, size: 16 }, { emoji: '🐭', x: 498, y: 154, size: 12 }, { emoji: '🐈', x: 600, y: 152, size: 16 },
      { emoji: '🕰️', x: 160, y: 196, size: 14 },
      { emoji: '🧎‍♀️', x: 314, y: 270, size: 26 },
      { emoji: '🚽', x: 642, y: 276, size: 24 }, { emoji: '🧴', x: 606, y: 246, size: 10 }, { emoji: '🧻', x: 650, y: 240, size: 10 },
      { emoji: '📺', x: 212, y: 330, size: 20 }, { emoji: '🪴', x: 342, y: 330, size: 16 },
      { emoji: '🧍‍♀️', x: 424, y: 422, size: 30 }, { emoji: '🍳', x: 456, y: 368, size: 14 }, { emoji: '🧂', x: 506, y: 396, size: 11 },
      { emoji: '🕰️', x: 600, y: 330, size: 14 },
      { emoji: '👕', x: 718, y: 326, size: 18 }, { emoji: '👗', x: 750, y: 330, size: 18 }, { emoji: '🧦', x: 778, y: 322, size: 13 },
      { emoji: '🐕', x: 760, y: 436, size: 22 }, { emoji: '🏃', x: 114, y: 472, size: 24 }, { emoji: '🥦', x: 84, y: 521, size: 14 },
      { emoji: '🚶‍♀️', x: 232, y: 492, size: 28 }, { emoji: '🧍', x: 402, y: 506, size: 26 },
      { emoji: '🧘‍♂️', x: 500, y: 510, size: 24 }, { emoji: '🧎', x: 692, y: 506, size: 26 },
    ],
    seed: 11,
    // Ins Haus kommen keine Fuellbilder (dort ist alles fest platziert), nur draussen.
    blocks: [
      { x: 104, y: 20, w: 592, h: 448 }, { x: 680, y: 296, w: 120, h: 150 }, { x: 508, y: 482, w: 212, h: 60 },
      { x: 10, y: 494, w: 108, h: 56 }, { x: 126, y: 460, w: 70, h: 100 }, { x: 52, y: 90, w: 46, h: 46 },
    ],
    fill: [
      { x: 0, y: 10, w: 800, h: 140, count: 6, size: [12, 16], emojis: ['🐦', '🕊️', '🐦', '🦅'] },
      { x: 200, y: 468, w: 320, h: 86, count: 5, size: [22, 28], emojis: 'people' },
      { x: 700, y: 470, w: 100, h: 86, count: 2, size: [22, 26], emojis: 'people' },
      { x: 0, y: 440, w: 800, h: 120, count: 26, size: [10, 14], emojis: ['🍄', '🐞', '🐌', '🦋', '🐝', '🪨', '🌿', '☘️', '🐛', '🐜', '🐿️', '🦔', '🐇'] },
    ],
  },
  street: {
    count: 8,
    width: 800, height: 560,
    scale: 1.2,
    finish: 'Well done! You found everything!',
    background: `
      <defs>
        <linearGradient id="street-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6fb"/><stop offset="1" stop-color="#e3f5ff"/></linearGradient>
        <pattern id="street-awning-green" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#3db7a3"/></pattern>
        <pattern id="street-awning-red" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#e4574f"/></pattern>
        <pattern id="street-awning-pink" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#f26d8f"/></pattern>
        <pattern id="street-awning-blue" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#4a90d9"/></pattern>
        <pattern id="street-awning-yellow" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#f6b93b"/></pattern>
        <pattern id="street-check" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><rect width="4" height="4" fill="#e4574f"/><rect x="4" y="4" width="4" height="4" fill="#e4574f"/></pattern>
        <pattern id="street-tiles" width="24" height="18" patternUnits="userSpaceOnUse"><rect width="24" height="18" fill="#dcd8d0"/><path d="M0 0.5 H24 M0.5 0 V18" stroke="#c9c4ba" stroke-width="1.5"/></pattern>
        <pattern id="street-cobble" width="20" height="12" patternUnits="userSpaceOnUse"><rect width="20" height="12" fill="#efdfbf"/><path d="M0 0.5 H20 M0 6.5 H20 M5 0 V6 M15 6 V12" stroke="#dcc79e" stroke-width="1.5"/></pattern>
      </defs>
      <rect width="800" height="560" fill="url(#street-sky)"/>
      <g fill="#fff"><ellipse cx="150" cy="34" rx="40" ry="13"/><ellipse cx="176" cy="25" rx="24" ry="14"/><ellipse cx="560" cy="40" rx="36" ry="12"/><ellipse cx="584" cy="31" rx="22" ry="13"/></g>
      <!-- Haeuser in der Ferne -->
      <g fill="#c7d9e6"><rect x="236" y="70" width="40" height="40"/><rect x="470" y="84" width="60" height="30"/><rect x="618" y="62" width="40" height="50"/><polygon points="616,64 638,36 660,64"/></g>
      <!-- Lebensmittelladen: offene Front mit Regal und Kasse -->
      <rect x="10" y="92" width="244" height="208" fill="#fdf1d6" stroke="#b9875a" stroke-width="3"/>
      <rect x="4" y="84" width="256" height="10" rx="2" fill="#8a5a33"/>
      <g fill="#a9dcf2" stroke="#fff" stroke-width="3"><rect x="30" y="106" width="44" height="34"/><rect x="110" y="106" width="44" height="34"/><rect x="190" y="106" width="44" height="34"/></g>
      <rect x="26" y="140" width="52" height="5" fill="#b9875a"/><rect x="106" y="140" width="52" height="5" fill="#b9875a"/><rect x="186" y="140" width="52" height="5" fill="#b9875a"/>
      <rect x="62" y="152" width="140" height="24" rx="5" fill="#3db7a3"/><text x="132" y="170" font-size="15" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#fff">SHOP</text>
      <rect x="4" y="182" width="256" height="16" fill="url(#street-awning-green)"/>
      <rect x="16" y="198" width="232" height="102" fill="#fff8e6"/>
      <rect x="18" y="204" width="134" height="96" fill="#ecd3a8"/>
      <rect x="18" y="234" width="134" height="5" fill="#8a5a33"/><rect x="18" y="270" width="134" height="5" fill="#8a5a33"/>
      <rect x="158" y="262" width="88" height="38" rx="3" fill="#9aa7b0"/><rect x="158" y="262" width="88" height="5" rx="2" fill="#c7d0d6"/>
      <rect x="224" y="246" width="20" height="17" rx="2" fill="#4a5a66"/><rect x="227" y="249" width="14" height="6" fill="#9fe0a8"/>
      <!-- Restaurant mit Kueche und Pizzaofen -->
      <rect x="254" y="94" width="4" height="206" fill="#c9b79c"/>
      <rect x="258" y="76" width="242" height="224" fill="#f4c9a8" stroke="#b9875a" stroke-width="3"/>
      <rect x="252" y="68" width="254" height="10" rx="2" fill="#a24b3f"/>
      <g fill="#a9dcf2" stroke="#fff" stroke-width="3"><rect x="278" y="92" width="40" height="44"/><rect x="360" y="92" width="40" height="44"/><rect x="442" y="92" width="40" height="44"/></g>
      <g fill="#6fbf5a"><rect x="274" y="136" width="48" height="7" rx="2"/><rect x="356" y="136" width="48" height="7" rx="2"/><rect x="438" y="136" width="48" height="7" rx="2"/></g>
      <rect x="304" y="152" width="152" height="24" rx="5" fill="#e4574f"/><text x="380" y="169" font-size="13" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#fff">RESTAURANT</text>
      <rect x="252" y="182" width="254" height="16" fill="url(#street-awning-red)"/>
      <rect x="268" y="206" width="160" height="64" fill="#fff3d6" stroke="#8a5a33" stroke-width="4"/>
      <rect x="270" y="262" width="156" height="6" fill="#b9875a"/>
      <path d="M368 262 Q368 220 396 220 Q424 220 424 262 Z" fill="#c0623f"/><path d="M384 262 Q384 244 396 244 Q408 244 408 262 Z" fill="#2b1a12"/><ellipse cx="396" cy="258" rx="8" ry="4" fill="#f68b33"/>
      <rect x="440" y="212" width="36" height="88" rx="3" fill="#8a5a33"/><circle cx="469" cy="258" r="3" fill="#ffd66b"/>
      <!-- Eisdiele mit Theke -->
      <rect x="500" y="110" width="8" height="190" fill="#c9b79c"/>
      <rect x="508" y="104" width="132" height="196" fill="#fde2ea" stroke="#b9875a" stroke-width="3"/>
      <rect x="502" y="96" width="144" height="10" rx="2" fill="#f26d8f"/>
      <g fill="#a9dcf2" stroke="#fff" stroke-width="3"><circle cx="545" cy="126" r="15"/><circle cx="603" cy="126" r="15"/></g>
      <rect x="520" y="152" width="108" height="24" rx="5" fill="#f26d8f"/><text x="574" y="169" font-size="12" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#fff">ICE CREAM</text>
      <rect x="502" y="182" width="144" height="16" fill="url(#street-awning-pink)"/>
      <rect x="514" y="198" width="120" height="102" fill="#fff7fa"/>
      <rect x="514" y="228" width="120" height="5" fill="#c58a4f"/>
      <rect x="514" y="264" width="120" height="36" rx="3" fill="#bfe6fb" stroke="#7fb8d8" stroke-width="2"/>
      <g><rect x="522" y="276" width="18" height="12" rx="2" fill="#f7a8bd"/><rect x="544" y="276" width="18" height="12" rx="2" fill="#8a5a33"/><rect x="566" y="276" width="18" height="12" rx="2" fill="#fff3e0"/><rect x="588" y="276" width="18" height="12" rx="2" fill="#b8e08a"/><rect x="610" y="276" width="18" height="12" rx="2" fill="#ffd66b"/></g>
      <!-- Cafe -->
      <rect x="640" y="96" width="8" height="204" fill="#c9b79c"/>
      <rect x="648" y="88" width="146" height="212" fill="#e2efd6" stroke="#b9875a" stroke-width="3"/>
      <rect x="642" y="80" width="156" height="10" rx="2" fill="#4a6a8a"/>
      <g fill="#a9dcf2" stroke="#fff" stroke-width="3"><rect x="664" y="102" width="42" height="38"/><rect x="734" y="102" width="42" height="38"/></g>
      <rect x="672" y="152" width="100" height="24" rx="5" fill="#4a90d9"/><text x="722" y="169" font-size="14" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#fff">CAFE</text>
      <rect x="642" y="182" width="156" height="16" fill="url(#street-awning-blue)"/>
      <rect x="656" y="206" width="84" height="60" fill="#a9dcf2" stroke="#fff" stroke-width="3"/><rect x="658" y="248" width="80" height="5" fill="#b9875a"/>
      <rect x="752" y="212" width="32" height="88" rx="3" fill="#4a6a8a"/><circle cx="777" cy="258" r="3" fill="#ffd66b"/>
      <!-- Gehweg, Strasse, Marktplatz -->
      <rect y="300" width="800" height="70" fill="url(#street-tiles)"/>
      <rect y="368" width="800" height="6" fill="#b5b0a6"/>
      <rect y="374" width="800" height="52" fill="#6b6f76"/>
      <path d="M0 400 H800" stroke="#fff" stroke-width="3" stroke-dasharray="24 18"/>
      <rect y="426" width="800" height="6" fill="#b5b0a6"/>
      <rect y="432" width="800" height="20" fill="url(#street-tiles)"/>
      <rect y="452" width="800" height="108" fill="url(#street-cobble)"/>
      <!-- Tische vor Restaurant und Cafe -->
      <ellipse cx="420" cy="338" rx="22" ry="5" fill="url(#street-check)" stroke="#b9875a" stroke-width="1.5"/><path d="M420 343 V366" stroke="#8a5a33" stroke-width="4"/>
      <ellipse cx="474" cy="338" rx="22" ry="5" fill="url(#street-check)" stroke="#b9875a" stroke-width="1.5"/><path d="M474 343 V366" stroke="#8a5a33" stroke-width="4"/>
      <ellipse cx="690" cy="338" rx="24" ry="5" fill="#fff" stroke="#b9875a" stroke-width="1.5"/><path d="M690 343 V366" stroke="#8a5a33" stroke-width="4"/>
      <ellipse cx="764" cy="338" rx="22" ry="5" fill="#fff" stroke="#b9875a" stroke-width="1.5"/><path d="M764 343 V366" stroke="#8a5a33" stroke-width="4"/>
      <!-- Eistruhe vor der Eisdiele -->
      <rect x="534" y="320" width="52" height="34" rx="4" fill="#fff" stroke="#7fb8d8" stroke-width="2"/><rect x="534" y="320" width="52" height="7" rx="3" fill="#bfe6fb"/><rect x="548" y="336" width="24" height="9" rx="2" fill="#f26d8f"/>
      <!-- Bushaltestelle und Fahrradstaender -->
      <path d="M18 400 V452 M96 400 V452" stroke="#4a5a66" stroke-width="4"/>
      <rect x="20" y="404" width="74" height="38" fill="#cfeaf7" opacity=".75"/>
      <rect x="12" y="396" width="90" height="8" rx="2" fill="#4a90d9"/>
      <rect x="28" y="438" width="58" height="5" rx="2" fill="#a86b3c"/>
      <circle cx="80" cy="414" r="8" fill="#f6b93b"/><text x="80" y="418" font-size="10" font-weight="bold" font-family="sans-serif" text-anchor="middle" fill="#fff">H</text>
      <path d="M106 452 H152" stroke="#7a8a96" stroke-width="3"/>
      <!-- drei Marktstaende -->
      <g>
        <rect x="170" y="504" width="116" height="30" fill="#c58a4f"/><path d="M174 470 V504 M282 470 V504" stroke="#8a5a33" stroke-width="4"/><rect x="166" y="460" width="124" height="16" fill="url(#street-awning-red)"/>
        <rect x="310" y="504" width="116" height="30" fill="#c58a4f"/><path d="M314 470 V504 M422 470 V504" stroke="#8a5a33" stroke-width="4"/><rect x="306" y="460" width="124" height="16" fill="url(#street-awning-green)"/>
        <rect x="450" y="504" width="116" height="30" fill="#c58a4f"/><path d="M454 470 V504 M562 470 V504" stroke="#8a5a33" stroke-width="4"/><rect x="446" y="460" width="124" height="16" fill="url(#street-awning-yellow)"/>
      </g>
      <!-- Brunnen -->
      <ellipse cx="630" cy="522" rx="42" ry="14" fill="#6cc3e8" stroke="#b5b0a6" stroke-width="5"/>
      <rect x="625" y="490" width="10" height="30" fill="#c7d0d6"/><ellipse cx="630" cy="490" rx="15" ry="4" fill="#c7d0d6"/>
      <path d="M630 486 Q618 470 610 494 M630 486 Q642 470 650 494" fill="none" stroke="#9fd8f0" stroke-width="3"/>
      <ellipse cx="712" cy="502" rx="22" ry="6" fill="#8fd07a"/>`,
    // Gesuchte Woerter: Laden, Restaurant und Eisdiele, dazu Fahrrad, Roller, Ballon und Baum.
    items: [
      { word: 'milk', x: 34, y: 222, size: 18 }, { word: 'cheese', x: 92, y: 224, size: 16 }, { word: 'egg', x: 34, y: 260, size: 14 },
      { word: 'basket', x: 134, y: 290, size: 16 }, { word: 'money', x: 180, y: 254, size: 14 },
      { word: 'cart', x: 50, y: 330, size: 28 }, { word: 'bag', x: 106, y: 340, size: 18 },
      { word: 'chef', x: 300, y: 238, size: 28 }, { word: 'soup', x: 340, y: 252, size: 16 },
      { word: 'table', x: 290, y: 344, size: 36 }, { word: 'plate', x: 290, y: 327, size: 14 }, { word: 'chair', x: 334, y: 346, size: 24 },
      { word: 'waiter', x: 372, y: 330, size: 28 }, { word: 'pizza', x: 408, y: 328, size: 16 }, { word: 'juice', x: 432, y: 328, size: 12 },
      { word: 'pasta', x: 464, y: 328, size: 16 }, { word: 'spoon', x: 488, y: 334, size: 14 },
      { word: 'strawberry', x: 528, y: 218, size: 14 }, { word: 'cherry', x: 552, y: 218, size: 14 }, { word: 'chocolate', x: 604, y: 218, size: 14 },
      { word: 'lemon', x: 626, y: 218, size: 12 }, { word: 'cone', x: 524, y: 254, size: 16 }, { word: 'ice cream', x: 550, y: 254, size: 16 },
      { word: 'sprinkles', x: 610, y: 256, size: 16 }, { word: 'ice lolly', x: 560, y: 312, size: 20 },
      { word: 'cup', x: 680, y: 328, size: 14 }, { word: 'cake', x: 702, y: 328, size: 14 },
      { word: 'bike', x: 128, y: 444, size: 32 }, { word: 'balloon', x: 70, y: 494, size: 24 }, { word: 'scooter', x: 120, y: 528, size: 26 },
      { word: 'apple', x: 186, y: 496, size: 16 }, { word: 'banana', x: 246, y: 496, size: 18 }, { word: 'carrot', x: 328, y: 496, size: 16 },
      { word: 'bread', x: 470, y: 496, size: 16 }, { word: 'tree', x: 712, y: 476, size: 44 }, { word: 'shop', x: 764, y: 530, size: 34 },
    ],
    // Fest platzierte Fuellbilder (Waren, Verkaeufer, Autos ...). Nie gesucht.
    extras: [
      { emoji: '🐈', x: 132, y: 132, size: 14 },
      { emoji: '🥫', x: 62, y: 224, size: 13 }, { emoji: '🫙', x: 122, y: 222, size: 14 },
      { emoji: '🧂', x: 58, y: 260, size: 12 }, { emoji: '🥫', x: 82, y: 260, size: 13 }, { emoji: '🧴', x: 110, y: 258, size: 14 },
      { emoji: '👩', x: 206, y: 242, size: 22 }, { emoji: '🧑', x: 578, y: 240, size: 22 },
      { emoji: '🥐', x: 678, y: 238, size: 14 }, { emoji: '🍩', x: 702, y: 238, size: 14 }, { emoji: '🥨', x: 724, y: 238, size: 13 },
      { emoji: '👩', x: 652, y: 340, size: 22 }, { emoji: '👴', x: 734, y: 340, size: 22 }, { emoji: '🥞', x: 766, y: 328, size: 14 },
      { emoji: '🚌', x: 240, y: 398, size: 44 }, { emoji: '🚗', x: 600, y: 402, size: 28 },
      { emoji: '🧔', x: 214, y: 478, size: 22 }, { emoji: '🍇', x: 274, y: 498, size: 14 },
      { emoji: '🧑‍🌾', x: 360, y: 478, size: 22 }, { emoji: '🥦', x: 394, y: 498, size: 14 }, { emoji: '🌽', x: 416, y: 498, size: 14 },
      { emoji: '👵', x: 500, y: 478, size: 22 }, { emoji: '🥨', x: 530, y: 498, size: 14 }, { emoji: '🥐', x: 552, y: 498, size: 14 },
    ],
    seed: 11,
    blocks: [
      { x: 0, y: 60, w: 800, h: 240 }, { x: 0, y: 372, w: 800, h: 58 }, { x: 8, y: 390, w: 98, h: 64 },
      { x: 162, y: 456, w: 412, h: 82 }, { x: 584, y: 466, w: 92, h: 72 }, { x: 686, y: 448, w: 54, h: 62 }, { x: 738, y: 504, w: 54, h: 50 },
      { x: 396, y: 316, w: 104, h: 52 }, { x: 662, y: 316, w: 128, h: 52 }, { x: 530, y: 298, w: 60, h: 58 }, { x: 104, y: 424, w: 50, h: 44 },
    ],
    fill: [
      { x: 0, y: 4, w: 800, h: 56, count: 7, size: [12, 16], emojis: ['🐦', '🕊️', '🐦'] },
      { x: 0, y: 300, w: 800, h: 66, count: 16, size: [22, 28], emojis: 'people' },
      { x: 0, y: 436, w: 800, h: 100, count: 20, size: [22, 28], emojis: 'people' },
      { x: 0, y: 452, w: 800, h: 96, count: 10, size: [10, 14], emojis: ['🕊️', '🐦', '🐞', '🦋', '🐌'] },
    ],
  },
  winter: {
    count: 8,
    width: 800, height: 560,
    scale: 1.2,
    finish: 'Well done! You found everything!',
    // Winterwunderland am Nordpol: Abendhimmel mit Polarlicht, Rodelberg, Werkstatt vom Weihnachtsmann,
    // Eismeer mit Schollen, Iglu-Lager, zugefrorener Teich und kleiner Weihnachtsmarkt.
    // Schneeflocken sind nur weisse Punkte (das Emoji waere das Wort "snowflake").
    background: `
      <defs>
        <linearGradient id="winter-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101d47"/><stop offset=".6" stop-color="#2c4c88"/><stop offset="1" stop-color="#6f8fc2"/></linearGradient>
        <linearGradient id="winter-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5f92"/><stop offset="1" stop-color="#173e68"/></linearGradient>
        <radialGradient id="winter-pond" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#d9f0fb"/><stop offset="1" stop-color="#8fc3e6"/></radialGradient>
        <pattern id="winter-awning-red" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#d8443c"/></pattern>
        <pattern id="winter-awning-green" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#2f9e57"/></pattern>
        <pattern id="winter-awning-gold" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#fff"/><rect width="8" height="10" fill="#e8a92e"/></pattern>
        <pattern id="winter-pole" width="10" height="12" patternUnits="userSpaceOnUse"><rect width="10" height="12" fill="#fff"/><rect width="10" height="6" fill="#d8443c"/></pattern>
      </defs>
      <rect width="800" height="560" fill="url(#winter-sky)"/>
      <!-- Polarlicht und kleine Sternpunkte -->
      <path d="M-10 92 Q120 40 260 78 T520 56 T810 74" fill="none" stroke="#6fe3b0" stroke-width="26" stroke-linecap="round" opacity=".28"/>
      <path d="M-10 112 Q140 70 300 100 T600 84 T810 98" fill="none" stroke="#b58ee8" stroke-width="14" stroke-linecap="round" opacity=".22"/>
      <g fill="#fff" opacity=".75"><circle cx="0" cy="99" r="1.3"/><circle cx="235" cy="100" r="0.7"/><circle cx="188" cy="59" r="1.0"/><circle cx="539" cy="138" r="1.1"/><circle cx="124" cy="26" r="0.8"/><circle cx="519" cy="53" r="0.6"/><circle cx="734" cy="50" r="0.7"/><circle cx="347" cy="142" r="1.2"/><circle cx="185" cy="95" r="1.0"/><circle cx="216" cy="12" r="1.1"/><circle cx="441" cy="122" r="0.9"/><circle cx="190" cy="102" r="1.2"/><circle cx="131" cy="117" r="1.5"/><circle cx="661" cy="35" r="1.4"/><circle cx="491" cy="115" r="0.8"/><circle cx="291" cy="24" r="1.0"/><circle cx="291" cy="27" r="1.3"/><circle cx="311" cy="28" r="0.9"/><circle cx="637" cy="125" r="1.0"/><circle cx="391" cy="82" r="0.9"/><circle cx="419" cy="78" r="1.1"/><circle cx="476" cy="140" r="1.0"/><circle cx="265" cy="68" r="1.3"/><circle cx="295" cy="76" r="1.4"/><circle cx="308" cy="85" r="1.2"/><circle cx="258" cy="106" r="0.8"/><circle cx="646" cy="128" r="0.7"/><circle cx="501" cy="12" r="1.0"/><circle cx="273" cy="22" r="1.2"/><circle cx="502" cy="150" r="1.0"/><circle cx="133" cy="80" r="1.3"/><circle cx="453" cy="143" r="0.8"/><circle cx="48" cy="31" r="0.9"/><circle cx="62" cy="103" r="0.9"/><circle cx="349" cy="134" r="1.3"/><circle cx="687" cy="2" r="0.7"/><circle cx="538" cy="74" r="1.3"/><circle cx="593" cy="116" r="1.0"/><circle cx="99" cy="32" r="1.3"/><circle cx="51" cy="86" r="1.2"/></g>
      <!-- Berge am Horizont -->
      <path d="M0 214 L70 170 L120 196 L190 150 L262 204 L330 168 L400 206 L470 176 L540 204 L620 162 L700 200 L760 174 L800 192 V240 H0Z" fill="#b9cfe8"/>
      <path d="M190 150 L210 165 L200 168 L190 162 L178 170 L172 164Z M620 162 L640 178 L628 180 L620 174 L608 182 L602 176Z M470 176 L484 186 L470 188 L460 186Z" fill="#fff"/>
      <!-- Schneeboden -->
      <path d="M0 218 Q200 204 420 214 T800 210 V560 H0Z" fill="#edf4fb"/>
      <path d="M0 300 Q200 286 420 298 T800 296" fill="none" stroke="#d8e6f3" stroke-width="6"/>
      <!-- Eismeer mit Schollen -->
      <path d="M470 208 H800 V316 Q720 300 640 314 Q560 324 500 306 Q468 288 474 250 Z" fill="url(#winter-sea)"/>
      <g fill="none" stroke="#5f8fbd" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M560 222 h22 M690 212 h18 M700 300 h24 M520 290 h16 M610 290 h18"/></g>
      <g fill="#e4f1fa" stroke="#a9c9e2" stroke-width="2"><ellipse cx="540" cy="257" rx="28" ry="6"/><ellipse cx="655" cy="286" rx="34" ry="7"/><ellipse cx="770" cy="292" rx="18" ry="5"/><ellipse cx="636" cy="226" rx="12" ry="4"/></g>
      <ellipse cx="600" cy="240" rx="14" ry="4" fill="none" stroke="#9cc8e3" stroke-width="2"/>
      <!-- Rodelberg mit Spuren -->
      <path d="M0 336 V178 Q60 148 122 172 Q190 200 236 286 Q248 312 262 336 Z" fill="#fbfdff" stroke="#c3d9ec" stroke-width="3"/>
      <path d="M122 172 Q190 200 236 286 Q248 312 262 336 H200 Q206 270 150 196 Z" fill="#dce9f5"/>
      <g fill="none" stroke="#b6cfe6" stroke-width="2"><path d="M90 168 Q160 196 196 256 Q212 290 222 330"/><path d="M98 172 Q166 202 204 262 Q218 294 230 330"/></g>
      <!-- Werkstatt vom Weihnachtsmann -->
      <rect x="378" y="142" width="18" height="40" fill="#8a3a32"/><rect x="374" y="138" width="26" height="8" rx="3" fill="#fff"/>
      <g fill="#c8d4e4" opacity=".8"><circle cx="390" cy="126" r="7"/><circle cx="398" cy="112" r="9"/><circle cx="410" cy="96" r="11"/></g>
      <rect x="268" y="196" width="150" height="88" fill="#b8473d"/>
      <g stroke="#9a3a32" stroke-width="2"><path d="M268 214 H418 M268 232 H418 M268 250 H418 M268 268 H418"/></g>
      <polygon points="254,202 343,136 432,202" fill="#fff" stroke="#a9c9e2" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="270,198 343,146 416,198" fill="#e3eef8"/>
      <g fill="#cfe8f8"><path d="M262 204 l4 10 l4 -10Z M290 204 l3 8 l3 -8Z M380 204 l4 11 l4 -11Z M408 204 l3 8 l3 -8Z"/></g>
      <path d="M262 284 H424 Q430 292 418 294 H262 Q254 292 262 284Z" fill="#fff"/>
      <!-- Gleise fuer den kleinen Zug -->
      <path d="M0 390 Q200 384 456 388" fill="none" stroke="#dfe9f3" stroke-width="10"/>
      <g fill="#8a6a4a"><rect x="6" y="386" width="12" height="5" rx="1.5"/><rect x="24" y="386" width="12" height="5" rx="1.5"/><rect x="42" y="386" width="12" height="5" rx="1.5"/><rect x="60" y="386" width="12" height="5" rx="1.5"/><rect x="78" y="386" width="12" height="5" rx="1.5"/><rect x="96" y="386" width="12" height="5" rx="1.5"/><rect x="114" y="386" width="12" height="5" rx="1.5"/><rect x="132" y="386" width="12" height="5" rx="1.5"/><rect x="150" y="386" width="12" height="5" rx="1.5"/><rect x="168" y="386" width="12" height="5" rx="1.5"/><rect x="186" y="386" width="12" height="5" rx="1.5"/><rect x="204" y="386" width="12" height="5" rx="1.5"/><rect x="222" y="386" width="12" height="5" rx="1.5"/><rect x="240" y="386" width="12" height="5" rx="1.5"/><rect x="258" y="386" width="12" height="5" rx="1.5"/><rect x="276" y="386" width="12" height="5" rx="1.5"/><rect x="294" y="386" width="12" height="5" rx="1.5"/><rect x="312" y="386" width="12" height="5" rx="1.5"/><rect x="330" y="386" width="12" height="5" rx="1.5"/><rect x="348" y="386" width="12" height="5" rx="1.5"/><rect x="366" y="386" width="12" height="5" rx="1.5"/><rect x="384" y="386" width="12" height="5" rx="1.5"/><rect x="402" y="386" width="12" height="5" rx="1.5"/><rect x="420" y="386" width="12" height="5" rx="1.5"/><rect x="438" y="386" width="12" height="5" rx="1.5"/></g>
      <path d="M0 385 H456" stroke="#6b7684" stroke-width="3"/>
      <rect x="452" y="378" width="8" height="12" rx="2" fill="#d8443c"/>
      <!-- Nordpol-Pfahl (darauf sitzt die Eule) -->
      <rect x="511" y="318" width="9" height="66" fill="url(#winter-pole)" stroke="#b0b8c4" stroke-width="1"/>
      <ellipse cx="515" cy="386" rx="16" ry="4" fill="#d0e0ef"/>
      <!-- Iglu-Lager: dunkler Schatten, damit das weisse Iglu gut zu sehen ist -->
      <ellipse cx="640" cy="388" rx="64" ry="16" fill="#c6dbee"/>
      <ellipse cx="740" cy="368" rx="34" ry="8" fill="#d2e2f1"/>
      <!-- Zugefrorener Teich -->
      <ellipse cx="160" cy="474" rx="142" ry="52" fill="url(#winter-pond)" stroke="#fff" stroke-width="4"/>
      <g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"><path d="M70 452 q30 -6 52 4 M180 500 q34 6 60 -6 M200 446 q20 -4 34 2"/></g>
      <!-- Bank am Teich -->
      <rect x="298" y="406" width="64" height="5" rx="2" fill="#8a5a33"/>
      <rect x="298" y="424" width="64" height="6" rx="2" fill="#a86b3c"/>
      <path d="M304 411 V424 M356 411 V424 M304 430 V442 M356 430 V442" stroke="#7a4b28" stroke-width="4"/>
      <!-- Schneewehe hinter dem Schneemann -->
      <path d="M296 528 Q300 500 314 496 Q318 474 336 470 Q352 466 360 482 Q378 484 382 504 Q390 514 388 528Z" fill="#b3cde6"/><path d="M300 528 Q330 516 386 528Z" fill="#9dbcdb"/>
      <!-- Weihnachtsmarkt: drei Buden mit Lichterkette -->
      <g>
        <rect x="390" y="482" width="130" height="26" fill="#c58a4f"/><rect x="390" y="482" width="130" height="5" fill="#d8a06a"/><path d="M396 418 V482 M514 418 V482" stroke="#8a5a33" stroke-width="5"/><rect x="384" y="410" width="142" height="16" fill="url(#winter-awning-red)"/><rect x="382" y="404" width="146" height="8" rx="4" fill="#fff"/>
        <rect x="532" y="482" width="130" height="26" fill="#c58a4f"/><rect x="532" y="482" width="130" height="5" fill="#d8a06a"/><path d="M538 418 V482 M656 418 V482" stroke="#8a5a33" stroke-width="5"/><rect x="526" y="410" width="142" height="16" fill="url(#winter-awning-green)"/><rect x="524" y="404" width="146" height="8" rx="4" fill="#fff"/>
        <rect x="674" y="482" width="122" height="26" fill="#c58a4f"/><rect x="674" y="482" width="122" height="5" fill="#d8a06a"/><path d="M680 418 V482 M790 418 V482" stroke="#8a5a33" stroke-width="5"/><rect x="668" y="410" width="132" height="16" fill="url(#winter-awning-gold)"/><rect x="666" y="404" width="136" height="8" rx="4" fill="#fff"/>
      </g>
      <path d="M396 430 Q456 446 514 430 M538 430 Q598 446 656 430 M680 430 Q735 446 790 430" fill="none" stroke="#5a4a3a" stroke-width="1.2"/>
      <g><circle cx="416" cy="435" r="2.5" fill="#ffd66b"/><circle cx="440" cy="439" r="2.5" fill="#e4574f"/><circle cx="470" cy="439" r="2.5" fill="#6fe3b0"/><circle cx="496" cy="435" r="2.5" fill="#ffd66b"/>
        <circle cx="558" cy="435" r="2.5" fill="#e4574f"/><circle cx="582" cy="439" r="2.5" fill="#ffd66b"/><circle cx="612" cy="439" r="2.5" fill="#6fe3b0"/><circle cx="638" cy="435" r="2.5" fill="#e4574f"/>
        <circle cx="700" cy="435" r="2.5" fill="#6fe3b0"/><circle cx="724" cy="439" r="2.5" fill="#e4574f"/><circle cx="750" cy="439" r="2.5" fill="#ffd66b"/><circle cx="772" cy="435" r="2.5" fill="#6fe3b0"/></g>
      <path d="M786 396 Q790 404 788 410" fill="none" stroke="#5a4a3a" stroke-width="1.2"/>
      <!-- fallender Schnee -->
      <g fill="#fff" opacity=".85"><circle cx="0" cy="250" r="1.7"/><circle cx="36" cy="482" r="1.9"/><circle cx="414" cy="262" r="2.0"/><circle cx="225" cy="122" r="2.3"/><circle cx="112" cy="213" r="2.1"/><circle cx="661" cy="214" r="1.3"/><circle cx="174" cy="412" r="2.1"/><circle cx="444" cy="268" r="1.6"/><circle cx="246" cy="446" r="1.2"/><circle cx="154" cy="323" r="2.3"/><circle cx="11" cy="215" r="2.6"/><circle cx="418" cy="54" r="2.2"/><circle cx="767" cy="179" r="2.6"/><circle cx="15" cy="402" r="2.5"/><circle cx="759" cy="161" r="1.5"/><circle cx="640" cy="531" r="2.4"/><circle cx="800" cy="448" r="1.9"/><circle cx="204" cy="345" r="1.2"/><circle cx="762" cy="466" r="1.8"/><circle cx="699" cy="1" r="2.3"/><circle cx="761" cy="308" r="2.3"/><circle cx="407" cy="478" r="1.9"/><circle cx="742" cy="559" r="1.9"/><circle cx="649" cy="284" r="1.6"/><circle cx="38" cy="29" r="2.5"/><circle cx="87" cy="196" r="2.1"/><circle cx="301" cy="264" r="1.4"/><circle cx="303" cy="98" r="2.1"/><circle cx="441" cy="518" r="1.4"/><circle cx="784" cy="557" r="2.4"/><circle cx="452" cy="207" r="2.6"/><circle cx="517" cy="281" r="1.7"/><circle cx="426" cy="144" r="2.7"/><circle cx="455" cy="510" r="1.4"/><circle cx="127" cy="538" r="2.3"/><circle cx="231" cy="463" r="1.8"/><circle cx="703" cy="271" r="2.0"/><circle cx="185" cy="56" r="2.5"/><circle cx="699" cy="147" r="2.4"/><circle cx="272" cy="483" r="1.9"/><circle cx="1" cy="11" r="1.3"/><circle cx="446" cy="166" r="2.5"/><circle cx="253" cy="358" r="2.8"/><circle cx="394" cy="424" r="1.5"/><circle cx="523" cy="277" r="1.6"/><circle cx="212" cy="278" r="2.2"/><circle cx="367" cy="169" r="2.0"/><circle cx="408" cy="66" r="2.2"/><circle cx="653" cy="278" r="2.1"/><circle cx="171" cy="433" r="1.8"/><circle cx="83" cy="320" r="1.8"/><circle cx="158" cy="287" r="2.7"/><circle cx="315" cy="92" r="2.5"/><circle cx="667" cy="407" r="1.6"/><circle cx="226" cy="132" r="1.7"/><circle cx="735" cy="387" r="2.1"/><circle cx="338" cy="288" r="1.9"/><circle cx="594" cy="8" r="2.5"/><circle cx="625" cy="10" r="2.5"/><circle cx="389" cy="344" r="1.2"/><circle cx="676" cy="546" r="2.6"/><circle cx="199" cy="94" r="1.8"/><circle cx="380" cy="559" r="2.4"/><circle cx="376" cy="103" r="2.1"/><circle cx="483" cy="556" r="1.7"/><circle cx="68" cy="260" r="2.7"/><circle cx="666" cy="40" r="2.1"/><circle cx="579" cy="481" r="2.0"/><circle cx="291" cy="102" r="2.7"/><circle cx="527" cy="77" r="2.1"/></g>`,
    // Jedes Wort genau einmal. Weisse Tiere stehen vor dunklem Wasser oder Schatten.
    items: [
      { word: 'star', x: 590, y: 38, size: 20 }, { word: 'snowflake', x: 300, y: 62, size: 20 },
      { word: 'sled', x: 176, y: 206, size: 26 }, { word: 'window', x: 296, y: 234, size: 22 }, { word: 'door', x: 345, y: 264, size: 30 },
      { word: 'Santa', x: 394, y: 264, size: 28 }, { word: 'reindeer', x: 446, y: 266, size: 30 },
      { word: 'seal', x: 540, y: 244, size: 24 }, { word: 'cold', x: 600, y: 232, size: 18 }, { word: 'fish', x: 704, y: 232, size: 14 },
      { word: 'whale', x: 752, y: 248, size: 34 }, { word: 'polar bear', x: 655, y: 268, size: 30 },
      { word: 'owl', x: 515, y: 306, size: 20 }, { word: 'train', x: 232, y: 368, size: 30 },
      { word: 'igloo', x: 640, y: 356, size: 56 }, { word: 'map', x: 700, y: 384, size: 18 }, { word: 'balloon', x: 784, y: 382, size: 20 },
      { word: 'gloves', x: 314, y: 416, size: 14 }, { word: 'scarf', x: 346, y: 414, size: 16 }, { word: 'snowman', x: 340, y: 500, size: 30 },
      { word: 'teapot', x: 410, y: 472, size: 18 }, { word: 'cup', x: 434, y: 474, size: 13 }, { word: 'milk', x: 456, y: 472, size: 15 },
      { word: 'honey', x: 478, y: 472, size: 15 }, { word: 'chocolate', x: 502, y: 474, size: 14 },
      { word: 'cookie', x: 552, y: 474, size: 14 }, { word: 'cupcake', x: 580, y: 472, size: 16 }, { word: 'bread', x: 608, y: 473, size: 16 },
      { word: 'apple', x: 636, y: 474, size: 14 },
      { word: 'teddy', x: 696, y: 471, size: 18 }, { word: 'hat', x: 726, y: 473, size: 16 }, { word: 'camera', x: 756, y: 474, size: 14 },
      { word: 'bag', x: 470, y: 528, size: 18 },
    ],
    // Fest platzierte Fuellbilder. Nie gesucht, und keins sieht aus wie ein Wort.
    extras: [
      { emoji: '🌙', x: 722, y: 46, size: 28 },
      { emoji: '⛷️', x: 66, y: 146, size: 20 }, { emoji: '🏂', x: 222, y: 262, size: 20 },
      { emoji: '🔔', x: 343, y: 214, size: 14 },
      { emoji: '🧝', x: 300, y: 318, size: 22 }, { emoji: '🎁', x: 330, y: 326, size: 14 }, { emoji: '🧝‍♀️', x: 368, y: 316, size: 20 },
      { emoji: '🎁', x: 400, y: 328, size: 16 }, { emoji: '🎁', x: 268, y: 328, size: 12 },
      { emoji: '🦊', x: 60, y: 352, size: 18 }, { emoji: '🐇', x: 140, y: 344, size: 14 },
      { emoji: '⛺', x: 740, y: 346, size: 30 },
      { emoji: '🥌', x: 92, y: 500, size: 12 },
      { emoji: '👩', x: 456, y: 444, size: 20 }, { emoji: '👨', x: 594, y: 444, size: 20 }, { emoji: '👵', x: 740, y: 444, size: 20 },
      { emoji: '🕯️', x: 524, y: 470, size: 10 }, { emoji: '🧦', x: 780, y: 474, size: 12 },
    ],
    seed: 12,
    blocks: [
      { x: 254, y: 130, w: 180, h: 166 }, { x: 466, y: 204, w: 334, h: 120 }, { x: 380, y: 400, w: 420, h: 110 },
      { x: 294, y: 400, w: 72, h: 46 }, { x: 304, y: 470, w: 72, h: 58 }, { x: 500, y: 300, w: 30, h: 90 },
      { x: 0, y: 0, w: 800, h: 140 }, { x: 204, y: 340, w: 60, h: 54 }, { x: 686, y: 370, w: 28, h: 28 },
    ],
    fill: [
      { x: 14, y: 200, w: 150, h: 96, count: 6, size: [16, 20], emojis: ['⛷️', '🏂', '🚶', '🧍', '🐕'] },
      { x: 30, y: 438, w: 260, h: 78, count: 9, size: [18, 24], emojis: ['💃', '🕺', '🤸', '🚶', '🚶‍♀️', '👫', '👭', '🧍‍♀️', '🏃'] },
      { x: 385, y: 512, w: 410, h: 32, count: 14, size: [22, 28], emojis: 'people' },
      { x: 240, y: 300, w: 250, h: 70, count: 5, size: [18, 24], emojis: 'people' },
      { x: 540, y: 334, w: 62, h: 56, count: 2, size: [16, 22], emojis: ['🚶', '🧍', '🐕'] },
      { x: 0, y: 296, w: 800, h: 264, count: 26, size: [10, 13], emojis: ['🐾', '🐾', '🐇', '🦊', '🪨'] },
    ],
  },
};
// Leute und Tiere fuer die Menge: nur ganze Figuren (keine schwebenden Koepfe), in
// verschiedenen Hautfarben. Nichts davon sieht aus wie ein Wort aus First Words.
const crowd = ['🚶', '🚶‍♀️', '🧍', '🧍‍♀️', '🏃', '🏃‍♀️', '👫', '👭', '👬', '👩‍🦽', '👨‍🦼', '👨‍🦯', '💃', '🕺', '🤸', '🧘', '🧎',
  '🚶🏽', '🚶🏿‍♀️', '🧍🏾', '🧍🏻‍♀️', '🏃🏿', '🏃🏼‍♀️', '👫🏾', '👭🏻', '💃🏽', '🕺🏿', '🤸🏼', '🧘🏾', '🚶🏻', '🧍🏽‍♀️',
  '🐕', '🐩', '🐈', '🦮', '🐕‍🦺'];
// Kleiner Zufallsgenerator mit festem Startwert (immer dieselbe Folge).
function seededRandom(seed) {
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Verteilt die Fuellbilder einer Szene so, dass sie nichts ueberdecken. Ergebnis wird gemerkt.
function sceneFill(scene) {
  if (scene.filled) return scene.filled;
  const rand = seededRandom(scene.seed), k = scene.scale || 1, out = [];
  const placed = [...scene.items, ...scene.extras].map((p) => ({ x: p.x, y: p.y, size: p.size * k }));
  const inBlock = (x, y, r) => scene.blocks.some((b) => x > b.x - r && x < b.x + b.w + r && y > b.y - r && y < b.y + b.h + r);
  scene.fill.forEach((zone) => {
    const emojis = zone.emojis === 'people' ? crowd : zone.emojis;
    for (let n = 0; n < zone.count; n += 1) {
      for (let tries = 0; tries < 60; tries += 1) {
        const size = (zone.size[0] + rand() * (zone.size[1] - zone.size[0])) * k;
        const x = zone.x + rand() * zone.w, y = zone.y + rand() * zone.h;
        if (inBlock(x, y, size / 2) || placed.some((p) => Math.hypot(p.x - x, p.y - y) < (p.size + size) / 2 * .9)) continue;
        const pic = { emoji: emojis[Math.floor(rand() * emojis.length)], x: Math.round(x), y: Math.round(y), size: Math.round(size) };
        // Gemerkt wird die Groesse ohne Faktor, gezeichnet wird wie alle anderen mit Faktor.
        out.push({ ...pic, size: size / k });
        placed.push(pic); break;
      }
    }
  });
  scene.filled = out;
  return out;
}
let hunt = null;
const svgNS = 'http://www.w3.org/2000/svg';
// Ein Bild an Stelle (x, y) in die Szene setzen: Emoji als Text, Zeichnungen als eingebettetes SVG.
function scenePicture(picture, x, y, size) {
  if (picture.svg) {
    const holder = document.createElementNS(svgNS, 'g');
    holder.innerHTML = drawings[picture.svg].replace('width="1em" height="1em"', `x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}"`);
    return holder.firstElementChild;
  }
  const text = document.createElementNS(svgNS, 'text');
  Object.entries({ x, y, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central' }).forEach(([k, v]) => text.setAttribute(k, v));
  text.textContent = picture.emoji;
  return text;
}
// Nach so vielen falschen Versuchen fuer ein Wort zeigt das Spiel das Bild einfach an (ohne Stern).
const HUNT_MAX_MISSES = 3;
const allWords = Object.values(themes).flatMap((t) => t.words);
// Jedes Wort nur einmal, auch wenn es in mehreren Themen vorkommt.
const uniqueWords = allWords.filter((word, i) => allWords.findIndex((w) => w.english === word.english) === i);
function huntExtra(picture, x, y, size) {
  const pic = scenePicture(picture, x, y, size); pic.classList.add('hunt-extra');
  pic.addEventListener('click', () => tapScene(null, pic)); return pic;
}
// Szenenwahl: Szenen ohne gelernte Woerter sind grau und starten nicht.
const sceneKnown = (key) => knownWords(scenes[key].items.map((item) => allWords.find((w) => w.english === item.word))).length;
let lastScene = 'park';
function showScenes() {
  const tiles = [...document.querySelectorAll('[data-scene]')];
  if (!tiles.some((tile) => sceneKnown(tile.dataset.scene))) return false;
  tiles.forEach((tile) => tile.classList.toggle('locked', !sceneKnown(tile.dataset.scene)));
  showCard('scene-card');
}
function chooseScene(tile) {
  if (startHunt(tile.dataset.scene) === false) notLearnedYet(tile);
}
function startHunt(sceneKey = lastScene) {
  const scene = scenes[sceneKey];
  // Gesucht werden nur gelernte Woerter (Kurzzeit oder dauerhaft), hoechstens scene.count davon.
  const all = scene.items.map((item) => ({ ...item, word: allWords.find((w) => w.english === item.word), misses: 0 }));
  const known = new Set(knownWords(all.map((item) => item.word)));
  const pool = [...shuffle(all.filter((item) => known.has(item.word))), ...shuffle(all.filter((item) => !known.has(item.word)))];
  const count = Math.min(scene.count, known.size);
  if (!count) return false;
  mode = 'hunt'; lastScene = sceneKey;
  // done: gefundene oder nach drei Fehlversuchen gezeigte Woerter.
  hunt = { scene, active: null, done: new Set(), busy: false, items: pool.slice(0, count) };
  score = 0; showHuntScore();
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${scene.width} ${scene.height}`); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Wimmelbild');
  svg.innerHTML = scene.background;
  // Nicht ausgewaehlte Woerter stehen diesmal als normale Bilder im Bild.
  const k = scene.scale || 1;
  const pictures = [
    ...[...scene.extras, ...sceneFill(scene)].map((extra) => ({ y: extra.y, make: () => huntExtra(extra, extra.x, extra.y, extra.size * k) })),
    ...pool.slice(count).map((item) => ({ y: item.y, make: () => huntExtra(item.word, item.x, item.y, item.size * k) })),
    ...hunt.items.map((item) => ({ y: item.y, make: () => {
      const group = document.createElementNS(svgNS, 'g');
      group.classList.add('hunt-item');
      // Unsichtbarer Kreis als groessere Tippflaeche.
      const hit = document.createElementNS(svgNS, 'circle');
      Object.entries({ cx: item.x, cy: item.y, r: Math.max(item.size * k * .62, 15), class: 'hit' }).forEach(([k, v]) => hit.setAttribute(k, v));
      group.append(hit, scenePicture(item.word, item.x, item.y, item.size * k));
      group.addEventListener('click', () => tapScene(item, group));
      item.element = group; return group;
    } })),
  ];
  // Nach unten sortiert zeichnen: Weiter vorne Stehendes verdeckt weiter hinten Stehendes.
  pictures.sort((a, b) => a.y - b.y).forEach((picture) => svg.append(picture.make()));
  $('hunt-scene').replaceChildren(svg);
  $('hunt-speakers').replaceChildren(...shuffle(hunt.items).map((item) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'hunt-speaker'; b.textContent = '🔊';
    b.setAttribute('aria-label', 'Wort anhören');
    b.addEventListener('click', () => tapSpeaker(item));
    item.speaker = b; return b;
  }));
  showCard('hunt-card');
  // Auf dem Handy hochkant ist das Bild breiter als der Bildschirm: in der Mitte beginnen.
  const box = $('hunt-scene'); box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
  say('Tap a speaker. Then find the picture.');
}
function tapSpeaker(item) {
  if (hunt.done.has(item)) {
    // Schon erledigt: Wort noch einmal hoeren, das Bild im Wimmelbild huepft kurz.
    say(`${item.word.english}!`);
    hopInScene(item.element);
    return;
  }
  hunt.active = item;
  hunt.items.forEach((other) => other.speaker.classList.toggle('active', other === item));
  say(`Find the ${item.word.english}.`);
}
// Die Sterne stehen beim Wimmelbild in der Titelzeile (die Kopfzeile ist ausgeblendet).
function showHuntScore() { $('score').textContent = score; $('hunt-score').textContent = score; }
// Huepfendes Bild im Wimmelbild: Ist das Bild breiter als der Bildschirm (Handy hochkant), erst dorthin schieben.
function hopInScene(element) {
  const box = $('hunt-scene');
  if (box.scrollWidth > box.clientWidth + 1) element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  hop(element);
}
function hop(element) { element.classList.remove('hop'); void element.getBoundingClientRect(); element.classList.add('hop'); }
function wiggle(element) { element.classList.remove('wrong'); void element.getBoundingClientRect(); element.classList.add('wrong'); setTimeout(() => element.classList.remove('wrong'), 600); }
// Ein Wort ist erledigt: Bild statt Lautsprecher zeigen, im Wimmelbild huepfen lassen.
function completeHuntItem(item, found) {
  hunt.done.add(item); hunt.active = null; hunt.busy = true;
  hopInScene(item.element);
  item.speaker.classList.remove('active'); item.speaker.classList.add('found');
  showPicture(item.speaker, item.word); item.speaker.setAttribute('aria-label', item.word.english);
  if (found) { score += 1; showHuntScore(); $('hunt-celebration').classList.add('active'); }
  sayThen(found ? praise(item.word, true, false) : `Here is the ${item.word.english}!`, found ? 1100 : 1800, () => {
    $('hunt-celebration').classList.remove('active'); hunt.busy = false;
    if ($('hunt-card').classList.contains('hidden')) return;
    if (hunt.done.size === hunt.items.length) finish(hunt.scene.finish);
  });
}
function tapScene(item, element) {
  if (hunt.busy) return;
  if (item && hunt.done.has(item)) { say(`${item.word.english}!`); hop(element); return; }
  if (!hunt.active) {
    // Noch kein Wort gewaehlt: die Lautsprecher wackeln als Hinweis.
    $('hunt-speakers').classList.remove('nudge'); void $('hunt-speakers').offsetWidth; $('hunt-speakers').classList.add('nudge');
    return;
  }
  const wanted = hunt.active;
  if (item === wanted) { completeHuntItem(wanted, true); return; }
  wiggle(element);
  wanted.misses += 1;
  if (wanted.misses >= HUNT_MAX_MISSES) completeHuntItem(wanted, false);
  else say(`Find the ${wanted.word.english}.`);
}

// ---------------------------------------------------------------------------
// Drei Spiele mit den Woertern eines Themas: Bubbles (die richtige Seifenblase antippen),
// What's Missing? (drei Bilder, eins verschwindet, das Kind sagt welches) und Pack It!
// (das richtige Bild in den Korb ziehen). Alle haben acht Runden wie First Words und
// teilen sich die Karte play-card. Nach drei Fehlversuchen zeigt das Spiel die Loesung
// und geht ohne Stern weiter.
const PLAY_MAX_MISSES = 3;
let play = null;
// Andere Bilder fuer eine Runde: zuerst gelernte Woerter, nur wenn die nicht reichen (What's Missing? ohne Mikrofon) weitere.
function others(word, count, skip = []) {
  const free = (list) => shuffle(list.filter((item) => item !== word && !skip.includes(item)));
  return [...free(play.pool), ...free(uniqueWords.filter((item) => !play.pool.includes(item)))].slice(0, count);
}
// Acht Runden aus den gelernten Woertern. Eine Warteschlange (im Browser gespeichert, gilt fuer alle drei Spiele)
// sorgt dafuer, dass der Reihe nach alle gelernten Woerter drankommen, bevor sich eines wiederholt. Nie zweimal hintereinander.
const ROTATION_KEY = 'qsgame-rotation';
function playDeck(pool) {
  let queue = [];
  try { queue = JSON.parse(localStorage.getItem(ROTATION_KEY)) || []; } catch (error) { /* leer */ }
  queue = queue.map((english) => pool.find((word) => word.english === english)).filter(Boolean);
  const deck = [];
  while (deck.length < totalRounds) {
    if (!queue.length) queue = shuffle(pool);
    let i = queue.findIndex((word) => word !== deck[deck.length - 1]);
    if (i < 0) { queue = [...shuffle(pool.filter((word) => !queue.includes(word))), ...queue]; i = 0; }
    deck.push(queue.splice(i, 1)[0]);
  }
  try { localStorage.setItem(ROTATION_KEY, JSON.stringify(queue.map((word) => word.english))); } catch (error) { /* egal */ }
  return deck;
}
// Laeuft dieses Spiel noch? Ansagen enden erst nach Sekunden, inzwischen kann das Kind die Karte verlassen haben.
const playing = (game) => play === game && !$('play-card').classList.contains('hidden');
function startPlay(game) {
  mode = game;
  const pool = knownWords(uniqueWords);
  if (pool.length < PLAY_MIN_WORDS) return false;
  let items = pool, containers = [];
  let deck = null, anchors = [];
  if (game === 'pack') ({ items, containers } = packSetup(pool));
  if (game === 'match') ({ deck, anchors } = matchSetup(pool));
  if ((deck || items).length < PLAY_MIN_WORDS) return false;
  play = { game, pool: items, deck: deck || playDeck(items), anchors, round: 0, misses: 0, busy: false, containers, packed: new Map(containers.map((c) => [c, []])) };
  score = 0; $('score').textContent = score;
  $('play-title').textContent = gameTitles[game];
  $('play-card').dataset.game = game;
  showCard('play-card');
  playRound();
}
function playRound() {
  const game = play, word = game.deck[game.round];
  game.misses = 0; game.busy = false; game.word = word;
  $('play-feedback').textContent = '';
  $('play-progress').style.width = `${((game.round + 1) / totalRounds) * 100}%`;
  $('play-speak').classList.add('hidden');
  playGames[game.game].round(game, word);
}
function playNext(game) {
  if (!playing(game)) return;
  game.round += 1;
  if (game.round === totalRounds) finish('Well done! You are a star!'); else playRound();
}
function playWin(game, word) {
  game.busy = true; score += 1; $('score').textContent = score; $('play-feedback').textContent = '⭐';
  $('play-celebration').classList.add('active');
  sayThen(praise(word, !game.misses, game.game === 'missing' && canListen), 1400, () => { $('play-celebration').classList.remove('active'); playNext(game); });
}
function playGiveUp(game, text) { game.busy = true; sayThen(text, 1800, () => playNext(game)); }
// Zaehlt einen Fehlversuch. true heisst: das waren zu viele, die Loesung wird gezeigt.
function playMiss(game) { game.misses += 1; $('play-feedback').textContent = '👂'; return game.misses >= PLAY_MAX_MISSES; }
function pictureButton(word, className) {
  const b = document.createElement('button'); b.type = 'button'; b.className = className;
  const inner = document.createElement('span'); inner.className = 'pic'; showPicture(inner, word); b.append(inner);
  b.setAttribute('aria-label', word.english); return b;
}

// Bubbles: drei Seifenblasen steigen langsam auf und kommen unten wieder, bis die richtige angetippt ist.
function bubbleRound(game, word) {
  const lanes = shuffle([0, 1, 2]);
  $('play-stage').replaceChildren(...shuffle([word, ...others(word, 2)]).map((item, i) => {
    const b = pictureButton(item, 'bubble');
    b.style.left = `${4 + lanes[i] * 32 + Math.random() * 4}%`;
    b.style.animationDuration = `${9 + Math.random() * 3}s`;
    // Negative Verzoegerung: die Blasen sind gleich auf verschiedenen Hoehen zu sehen.
    b.style.animationDelay = `${-(2 + i * 2.5 + Math.random())}s`;
    b.addEventListener('click', () => tapBubble(game, item, b));
    return b;
  }));
  say(`Pop the ${word.english}!`);
}
function popBubble(b) { b.style.animationPlayState = 'paused'; b.classList.add('pop'); }
function tapBubble(game, item, b) {
  if (game.busy) return;
  const word = game.word;
  if (item === word) { popBubble(b); playWin(game, word); return; }
  wiggle(b.firstElementChild);
  if (!playMiss(game)) { say(`That is the ${item.english}. Pop the ${word.english}!`); return; }
  const target = [...$('play-stage').children].find((bubble) => bubble.getAttribute('aria-label') === word.english);
  target.style.animationPlayState = 'paused'; target.classList.add('hint');
  playGiveUp(game, `Here is the ${word.english}!`);
  setTimeout(() => popBubble(target), 1500);
}

// What's Missing?: Das Spiel zeigt drei Bilder und sagt sie an. Ein Vorhang geht zu, ein Bild
// verschwindet, und das Kind sagt, welches fehlt. Ohne Spracherkennung (z. B. Firefox) tippt es
// stattdessen auf eines von drei Bildern.
async function missingRound(game, word) {
  game.busy = true;
  const shown = shuffle([word, ...others(word, 2)]);
  const slots = shown.map((item) => { const slot = pictureButton(item, 'missing-slot'); slot.addEventListener('click', () => { if (!game.busy && slot !== game.empty) say(item.english); }); return slot; });
  const row = document.createElement('div'); row.className = 'missing-row'; row.append(...slots);
  const curtain = document.createElement('div'); curtain.className = 'curtain';
  const box = document.createElement('div'); box.className = 'missing-box'; box.append(row, curtain);
  const choices = document.createElement('div'); choices.className = 'answers missing-choices hidden';
  $('play-stage').replaceChildren(box, choices);
  await Promise.race([say(game.round === 0 ? 'Look and listen!' : 'Look!'), wait(3000)]);
  for (const [i, item] of shown.entries()) {
    if (!playing(game)) return;
    slots[i].classList.add('lit');
    await Promise.all([Promise.race([say(item.english), wait(3000)]), wait(900)]);
    slots[i].classList.remove('lit');
  }
  if (!playing(game)) return;
  box.classList.add('closed');
  await Promise.all([Promise.race([say('Close your eyes!'), wait(3000)]), wait(1200)]);
  if (!playing(game)) return;
  const empty = slots[shown.indexOf(word)];
  empty.classList.add('empty'); empty.firstElementChild.textContent = '❓'; empty.setAttribute('aria-label', 'Was fehlt?'); game.empty = empty;
  await wait(400);
  box.classList.remove('closed');
  await wait(700);
  if (!playing(game)) return;
  game.busy = false;
  if (canListen) {
    $('play-speak').classList.remove('hidden');
    hear = { word, button: $('play-speak'), feedback: $('play-feedback'), active: () => playing(game) && !game.busy, hit: () => missingFound(game, true), miss: () => missingMissed(game), ignore: shown.filter((item) => item !== word).map((item) => item.english) };
    listenAfter(say('What is missing?'));
  } else {
    choices.replaceChildren(...shuffle([word, ...others(word, 2, shown)]).map((item) => {
      const b = pictureButton(item, 'answer');
      b.addEventListener('click', () => { if (game.busy) return; if (item === word) { b.classList.add('correct'); missingFound(game, true); } else { wiggle(b); if (playMiss(game)) missingFound(game, false); else say(`That is the ${item.english}. What is missing?`); } });
      return b;
    }));
    choices.classList.remove('hidden');
    say('What is missing?');
  }
}
// Das fehlende Bild kommt zurueck: mit Stern, wenn das Kind es erkannt hat, sonst ohne.
function missingFound(game, found) {
  game.busy = true;
  const slot = game.empty; showPicture(slot.firstElementChild, game.word); slot.classList.remove('empty'); slot.setAttribute('aria-label', game.word.english); hop(slot);
  $('play-speak').classList.add('hidden');
  if (found) playWin(game, game.word); else playGiveUp(game, `It was the ${game.word.english}!`);
}
function missingMissed(game) {
  if (playMiss(game)) { missingFound(game, false); return; }
  listenAfter(say(game.misses === 1 ? 'Try again! What is missing?' : `Listen: ${game.word.english}. What is missing?`));
}

// Match It!: Oben steht ein Bild, daneben ein Fragezeichen. Das Kind sagt, welches der drei Bilder darunter dazu
// gehoert ("What goes with the spoon?" - "soup"). Antippen geht immer auch, das ist der Ausweg, wenn das Mikrofon
// nicht klappt (z. B. auf dem iPad im Vollbild-Modus). Nur Paare, bei denen das Kind beide Woerter schon gelernt hat.
// Jedes Paar geht in beide Richtungen: aus "spoon, soup" wird "spoon -> soup" oder "soup -> spoon".
const MATCH_PAIRS = [
  ['spoon', 'soup'], ['cup', 'milk'], ['plate', 'pizza'], ['teapot', 'cup'], ['bread', 'cheese'], ['bread', 'honey'],
  ['cookie', 'milk'], ['cupcake', 'sprinkles'], ['cake', 'strawberry'], ['ice cream', 'cone'], ['apple', 'tree'],
  ['banana', 'monkey'], ['carrot', 'snowman'], ['snowman', 'scarf'], ['gloves', 'scarf'], ['reindeer', 'sled'],
  ['penguin', 'fish'], ['seal', 'fish'], ['polar bear', 'igloo'], ['turtle', 'shell'], ['crab', 'shell'],
  ['whale', 'wave'], ['dolphin', 'wave'], ['coconut', 'palm tree'], ['pillow', 'bed'], ['lamp', 'table'],
  ['chair', 'table'], ['sofa', 'pillow'], ['shop', 'money'], ['shop', 'bag'], ['zookeeper', 'petting zoo'],
  ['train', 'ticket'], ['sun', 'flower'], ['bath', 'bubbles'],
];
function matchSetup(pool) {
  const by = (english) => pool.find((word) => word.english === english);
  const pairs = MATCH_PAIRS.map(([a, b]) => [by(a), by(b)]).filter(([a, b]) => a && b);
  if (pairs.length < PLAY_MIN_WORDS) return { deck: [], anchors: [] };
  const deck = [], anchors = [];
  let queue = [];
  while (deck.length < totalRounds) {
    if (!queue.length) queue = shuffle(pairs);
    const i = queue.findIndex(([a, b]) => !anchors.length || (a !== anchors[anchors.length - 1] && b !== anchors[anchors.length - 1] && a !== deck[deck.length - 1]));
    const [x, y] = queue.splice(Math.max(i, 0), 1)[0];
    const flip = Math.random() < .5;
    anchors.push(flip ? y : x); deck.push(flip ? x : y);
  }
  return { deck, anchors };
}
const matchSay = (game) => say(`What goes with the ${game.anchors[game.round].english}?`);
// say() haelt das Zuhoeren an. Nach jeder Ansage mitten in der Runde (Wort vorlesen, falsches Bild) wieder zuhoeren.
function matchTalk(game, text) { const speech = say(text); if (canListen && !game.busy) listenAfter(speech); return speech; }
function matchRound(game, word) {
  const anchor = game.anchors[game.round];
  // Falsche Antworten: gelernte Woerter, die nicht zum Bild oben passen.
  const partners = MATCH_PAIRS.filter((pair) => pair.includes(anchor.english)).flat();
  const wrong = shuffle(game.pool.filter((item) => item !== word && item !== anchor && !partners.includes(item.english))).slice(0, 2);
  const top = document.createElement('div'); top.className = 'match-top';
  const left = pictureButton(anchor, 'missing-slot'); left.addEventListener('click', () => { if (!game.busy) matchTalk(game, anchor.english); });
  const plus = document.createElement('span'); plus.className = 'match-plus'; plus.textContent = '+';
  const slot = document.createElement('div'); slot.className = 'missing-slot empty match-slot';
  slot.innerHTML = '<span class="pic">❓</span>'; game.slot = slot;
  top.append(left, plus, slot);
  const choices = document.createElement('div'); choices.className = 'answers match-choices';
  choices.append(...shuffle([word, ...wrong]).map((item) => {
    const b = pictureButton(item, 'answer');
    b.addEventListener('click', () => {
      if (game.busy) return;
      if (item === word) { b.classList.add('correct'); matchFound(game, true); return; }
      wiggle(b);
      if (playMiss(game)) matchFound(game, false); else matchTalk(game, `That is the ${item.english}. What goes with the ${anchor.english}?`);
    });
    return b;
  }));
  $('play-stage').replaceChildren(top, choices);
  if (canListen) {
    $('play-speak').classList.remove('hidden');
    hear = { word, button: $('play-speak'), feedback: $('play-feedback'), active: () => playing(game) && !game.busy, hit: () => matchFound(game, true), miss: () => matchMissed(game), ignore: [anchor.english] };
    listenAfter(matchSay(game));
  } else matchSay(game);
}
function matchFound(game, found) {
  game.busy = true; pauseListening();
  const slot = game.slot; slot.classList.remove('empty'); slot.firstElementChild.replaceChildren(); showPicture(slot.firstElementChild, game.word); slot.setAttribute('aria-label', game.word.english); hop(slot);
  $('play-speak').classList.add('hidden');
  if (found) playWin(game, game.word); else playGiveUp(game, `${game.anchors[game.round].english} and ${game.word.english} go together!`);
}
function matchMissed(game) {
  if (playMiss(game)) { matchFound(game, false); return; }
  listenAfter(say(game.misses === 1 ? `Try again! What goes with the ${game.anchors[game.round].english}?` : `Listen: ${game.word.english}. What goes with the ${game.anchors[game.round].english}?`));
}

// Let's Talk!: Die Figur spricht, das Kind waehlt die passende Antwort. Dieselbe Karte wie Bubbles & Co.
// (play-card). Der Verlauf aller Sprechblasen bleibt stehen, so entsteht Satz fuer Satz ein ganzes Gespraech.
// Nach drei falschen Antworten zeigt das Spiel die richtige (ohne Stern). Die Reihenfolge der Gespraeche wechselt reihum.
const TALK_KEY = 'qsgame-talk-next';
function talkLine(who, pic, label, you) {
  const line = document.createElement('div'); line.className = `talk-line${you ? ' you' : ''}`;
  const face = document.createElement('span'); face.className = 'talk-who'; face.textContent = who; face.setAttribute('aria-hidden', 'true');
  const bubble = document.createElement('div'); bubble.className = 'talk-bubble';
  bubble.textContent = pic; bubble.setAttribute('aria-label', label);
  line.append(face, bubble);
  const log = $('talk-log'); log.append(line); log.scrollTop = log.scrollHeight;
  return bubble;
}
function startTalk() {
  mode = 'talk';
  let index = 0;
  try { index = (Number(localStorage.getItem(TALK_KEY)) || 0) % talkScenes.length; localStorage.setItem(TALK_KEY, String((index + 1) % talkScenes.length)); } catch (error) { /* egal */ }
  const scene = talkScenes[index];
  play = { game: 'talk', scene, round: 0, misses: 0, busy: true, turn: null };
  score = 0; $('score').textContent = score;
  $('play-title').textContent = scene.title;
  $('play-card').dataset.game = 'talk';
  showCard('play-card');
  $('play-speak').classList.add('hidden');
  const log = document.createElement('div'); log.id = 'talk-log'; log.className = 'talk-log'; log.setAttribute('role', 'log');
  const choices = document.createElement('div'); choices.id = 'talk-choices'; choices.className = 'answers talk-choices';
  $('play-stage').replaceChildren(log, choices);
  talkTurn(play);
}
function talkTurn(game) {
  const turn = game.scene.turns[game.round];
  game.turn = turn; game.misses = 0; game.busy = true;
  $('play-feedback').textContent = '';
  $('play-progress').style.width = `${((game.round + 1) / game.scene.turns.length) * 100}%`;
  talkLine(game.scene.who, turn.pic, turn.german, false).addEventListener('click', () => { if (!game.busy && game.turn === turn) say(turn.say); });
  $('talk-choices').replaceChildren();
  // Die Antworten erscheinen erst, wenn die Figur ausgesprochen hat.
  Promise.race([say(turn.say), wait(6000)]).then(() => {
    if (!playing(game) || game.turn !== turn) return;
    $('talk-choices').replaceChildren(...shuffle(turn.replies).map((reply) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'answer talk-option';
      const pic = document.createElement('span'); pic.className = 'pic'; pic.textContent = reply.emoji;
      b.append(pic); b.setAttribute('aria-label', reply.german);
      b.addEventListener('click', () => talkChoose(game, reply, b));
      return b;
    }));
    game.busy = false;
  });
}
function talkChoose(game, reply, button) {
  if (game.busy) return;
  const turn = game.turn;
  if (!reply.right) {
    game.misses += 1; $('play-feedback').textContent = '👂'; wiggle(button);
    if (game.misses >= PLAY_MAX_MISSES) {
      game.busy = true; record('hear', turn.replies[0], 'n');
      const right = [...$('talk-choices').children].find((b) => b.getAttribute('aria-label') === turn.replies[0].german);
      if (right) right.classList.add('correct');
      $('talk-choices').querySelectorAll('button').forEach((b) => b.disabled = true);
      talkLine('🧒', turn.replies[0].emoji, turn.replies[0].german, true);
      sayThen(`Listen. ${turn.replies[0].english}`, 1800, () => talkNext(game));
      return;
    }
    say(`${reply.english} Hmm? ${turn.say}`);
    return;
  }
  game.busy = true; record('hear', reply, game.misses ? 'h' : 'g');
  button.classList.add('correct');
  $('talk-choices').querySelectorAll('button').forEach((b) => b.disabled = true);
  score += 1; $('score').textContent = score; $('play-feedback').textContent = '⭐';
  $('play-celebration').classList.add('active');
  talkLine('🧒', reply.emoji, reply.german, true);
  sayThen(reply.english, 1400, () => { $('play-celebration').classList.remove('active'); talkNext(game); });
}
function talkNext(game) {
  if (!playing(game)) return;
  game.round += 1;
  if (game.round === game.scene.turns.length) finish('Well done! What a nice talk!'); else talkTurn(game);
}

// Pack It!: Drei Bilder liegen oben, unten stehen ein bis drei Behaelter. Das Kind zieht das gesuchte Bild
// in den genannten Behaelter ("Put the apple in the cart!"). Behaelter sind gelernte Woerter aus PACK_CONTAINERS;
// kennt das Kind mehrere, stehen bis zu drei da, damit es auch beim Behaelter genau hinhoeren muss. Ohne
// gelernten Behaelter ist das Spiel gesperrt. Kurz antippen sagt das Wort. Eingepacktes bleibt fuer alle Runden im Behaelter.
const PACK_CONTAINERS = ['basket', 'cart', 'bag', 'bucket', 'plate', 'shelf'];
function packSetup(pool) {
  let containers = shuffle(pool.filter((word) => PACK_CONTAINERS.includes(word.english))).slice(0, 3);
  const rest = () => pool.filter((word) => !containers.includes(word));
  // Es muessen genug andere Woerter zum Einpacken bleiben.
  while (containers.length && rest().length < PLAY_MIN_WORDS) containers = containers.slice(0, -1);
  // Ohne gelernten Behaelter geht Pack It! nicht (die Kachel auf der Startseite ist dann grau).
  return { items: containers.length ? rest() : [], containers };
}
const packSay = (game) => `Put the ${game.word.english} in the ${game.target.english}!`;
function packRound(game, word) {
  game.target = game.containers[Math.floor(Math.random() * game.containers.length)];
  const items = document.createElement('div'); items.className = 'pack-items';
  items.append(...shuffle([word, ...others(word, 2)]).map((item) => {
    const b = pictureButton(item, 'pack-item');
    dragPicture(b, game, () => say(item.english), (x, y) => dropPicture(game, item, b, x, y));
    return b;
  }));
  const row = document.createElement('div'); row.className = `baskets${game.containers.length > 1 ? ' many' : ''}`;
  row.append(...game.containers.map((container) => {
    const basket = document.createElement('div'); basket.className = 'basket'; basket.setAttribute('aria-label', container.english);
    const inside = document.createElement('div'); inside.className = 'basket-inside';
    game.packed.get(container).forEach((item) => { const pic = document.createElement('span'); showPicture(pic, item); inside.append(pic); });
    const front = document.createElement('div'); front.className = 'basket-front'; showPicture(front, container);
    basket.append(inside, front);
    basket.addEventListener('click', () => { if (!game.busy) say(container.english); });
    container.element = basket;
    return basket;
  }));
  $('play-stage').replaceChildren(items, row);
  say(packSay(game));
}
// Ziehen mit Maus oder Finger. Bewegt sich der Zeiger kaum, zaehlt es als Antippen.
function dragPicture(el, game, onTap, onDrop) {
  el.addEventListener('pointerdown', (event) => {
    if (game.busy) return;
    event.preventDefault(); el.setPointerCapture(event.pointerId);
    const startX = event.clientX, startY = event.clientY; let moved = false;
    el.classList.add('dragging');
    const move = (e) => { const dx = e.clientX - startX, dy = e.clientY - startY; if (Math.hypot(dx, dy) > 10) moved = true; el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`; };
    const up = (e) => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      el.classList.remove('dragging');
      if (!moved) { el.style.transform = ''; onTap(); return; }
      onDrop(e.clientX, e.clientY);
    };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  });
}
function dropPicture(game, item, el, x, y) {
  // Bei mehreren Behaeltern nur wenig Rand, damit klar ist, in welchen das Bild gefallen ist.
  const pad = game.containers.length > 1 ? 8 : 30;
  const container = game.containers.find((c) => { const r = c.element.getBoundingClientRect(); return x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad; });
  if (!container || game.busy) { el.style.transform = ''; return; }
  const word = game.word, target = game.target;
  if (item === word && container === target) { packIt(game, el, word, target); playWin(game, word); return; }
  el.style.transform = ''; wiggle(el.firstElementChild);
  if (!playMiss(game)) { say(`That is the ${(item === word ? container : item).english}. ${packSay(game)}`); return; }
  const picture = [...document.querySelectorAll('.pack-item')].find((b) => b.getAttribute('aria-label') === word.english);
  hop(picture); hop(target.element);
  playGiveUp(game, `The ${word.english} goes in the ${target.english}!`);
  setTimeout(() => { if (playing(game)) packIt(game, picture, word, target); }, 1600);
}
function packIt(game, el, word, container) {
  el.classList.add('packed');
  game.packed.get(container).push(word);
  const pic = document.createElement('span'); showPicture(pic, word);
  container.element.querySelector('.basket-inside').append(pic);
  hop(container.element);
}
// ---------------------------------------------------------------------------
// Sudoku: 4x4 mit Farben statt Zahlen. Jede Farbe kommt in jeder Reihe, jeder Spalte und jedem
// 2x2-Block genau einmal vor. Das Kind zieht oben eine Farbe in ein leeres Feld (das Spiel sagt ihren
// englischen Namen). Vorgegebene Felder haben einen weissen Punkt und lassen sich nicht aendern.
// Die Schwierigkeit bestimmt, wie viele Felder vorgegeben sind; jedes Raetsel hat genau eine Loesung.
const COLORS = [
  { name: 'red', fill: '#e4574f' }, { name: 'blue', fill: '#3d8be0' },
  { name: 'yellow', fill: '#ffd23f' }, { name: 'green', fill: '#4cbb5a' },
];
const COLOR_LEVELS = { easy: { givens: 10, dots: '●○○' }, medium: { givens: 7, dots: '●●○' }, hard: { givens: 5, dots: '●●●' } };
let colors = null;
// Loesung wuerfeln: eine gueltige Grundloesung, dann Farben tauschen, Reihen/Spalten innerhalb der Bloecke
// und ganze Blockreihen/-spalten tauschen und eventuell spiegeln. Das bleibt immer ein gueltiges Sudoku.
function colorSolution() {
  let g = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]];
  const pick = () => Math.random() < .5;
  const order = () => { const bands = pick() ? [0, 2] : [2, 0]; return bands.flatMap((b) => (pick() ? [b, b + 1] : [b + 1, b])); };
  const rows = order(), cols = order(), paint = shuffle([0, 1, 2, 3]);
  g = rows.map((r) => cols.map((c) => paint[g[r][c]]));
  if (pick()) g = g[0].map((_, c) => g.map((row) => row[c]));
  return g.flat();
}
const colorPeers = [...Array(16).keys()].map((i) => [...Array(16).keys()].filter((j) => j !== i && (
  Math.floor(j / 4) === Math.floor(i / 4) || j % 4 === i % 4 ||
  (Math.floor(j / 8) === Math.floor(i / 8) && Math.floor((j % 4) / 2) === Math.floor((i % 4) / 2)))));
// Zaehlt Loesungen (hoechstens bis 2), -1 heisst leer.
function colorSolutions(cells, limit = 2) {
  const i = cells.indexOf(-1);
  if (i < 0) return 1;
  let count = 0;
  for (let c = 0; c < 4 && count < limit; c += 1) {
    if (colorPeers[i].some((j) => cells[j] === c)) continue;
    cells[i] = c; count += colorSolutions(cells, limit - count); cells[i] = -1;
  }
  return count;
}
// Felder in zufaelliger Reihenfolge leeren, solange die Loesung eindeutig bleibt.
function colorPuzzle(level) {
  const solution = colorSolution(), cells = [...solution];
  let givens = 16;
  for (const i of shuffle([...Array(16).keys()])) {
    if (givens <= COLOR_LEVELS[level].givens) break;
    cells[i] = -1;
    if (colorSolutions([...cells]) === 1) givens -= 1; else cells[i] = solution[i];
  }
  return { solution, cells, given: cells.map((c) => c >= 0) };
}
// Kleines Vorschau-Gitter fuer die Stufenwahl, im selben Tabellen-Look wie das Spiel: duenne Linien zwischen
// den Feldern, dicke um die 2x2-Quadrate. Mehr bunte Felder heisst leichter.
function colorMiniGrid(svg, givens) {
  const filled = new Set(shuffle([...Array(16).keys()]).slice(0, givens)), sol = colorSolution();
  const pos = [4, 32, 62, 90];
  svg.innerHTML = '<rect width="120" height="120" rx="7" fill="#263238"/>' +
    [[4, 4], [62, 4], [4, 62], [62, 62]].map(([x, y]) => `<rect x="${x}" y="${y}" width="54" height="54" fill="#b9b2a3"/>`).join('') +
    sol.map((c, i) => {
      const x = pos[i % 4], y = pos[Math.floor(i / 4)];
      const cell = `<rect x="${x}" y="${y}" width="26" height="26" fill="${filled.has(i) ? COLORS[c].fill : '#fff'}"/>`;
      return filled.has(i) ? `${cell}<circle cx="${x + 13}" cy="${y + 13}" r="3" fill="rgba(255,255,255,.85)"/>` : cell;
    }).join('');
}
function showColorLevels() {
  mode = 'colors';
  document.querySelectorAll('#colors-level-card [data-level]').forEach((tile) => colorMiniGrid(tile.querySelector('svg'), COLOR_LEVELS[tile.dataset.level].givens));
  showCard('colors-level-card');
}
function startColors(level = colors?.level || 'easy') {
  mode = 'colors';
  colors = { level, ...colorPuzzle(level), done: false };
  score = 0; $('score').textContent = score;
  $('colors-dots').textContent = COLOR_LEVELS[level].dots;
  $('colors-palette').replaceChildren(...COLORS.map((color, c) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'color-pick';
    b.style.background = color.fill; b.setAttribute('aria-label', color.name);
    dragColor(b, c);
    return b;
  }));
  // Die vier 2x2-Bloecke sind eigene Kaesten mit Rahmen und abwechselnder Farbe, damit gut zu sehen ist,
  // in welchem Quadrat jede Farbe einmal vorkommen muss.
  colors.els = colors.cells.map((_, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'color-cell';
    b.addEventListener('click', () => clearColor(i));
    return b;
  });
  $('colors-grid').replaceChildren(...[0, 2, 8, 10].map((start) => {
    const box = document.createElement('div'); box.className = 'color-box';
    box.append(...[start, start + 1, start + 4, start + 5].map((i) => colors.els[i]));
    return box;
  }));
  showCard('colors-card');
  drawColors();
}
function colorClashes() {
  const cells = colors.cells;
  return new Set(cells.flatMap((c, i) => (c >= 0 && colorPeers[i].some((j) => cells[j] === c) ? [i] : [])));
}
function drawColors() {
  const clashes = colorClashes();
  colors.els.forEach((b, i) => {
    const c = colors.cells[i];
    b.style.background = c >= 0 ? COLORS[c].fill : '';
    b.classList.toggle('empty', c < 0);
    b.classList.toggle('given', colors.given[i]);
    b.classList.toggle('clash', clashes.has(i));
    b.setAttribute('aria-label', c >= 0 ? COLORS[c].name : 'empty');
  });
}
// Wie bei Pack It!: Farbe oben greifen und ins Feld ziehen. Kurz antippen sagt nur den Namen der Farbe.
// Beim Ziehen haengt ein Farbkreis am Finger, das Feld darunter leuchtet auf.
function colorCellAt(x, y) {
  return colors.els.findIndex((el) => { const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
}
function dragColor(button, c) {
  button.addEventListener('pointerdown', (event) => {
    if (colors.done) return;
    event.preventDefault(); button.setPointerCapture(event.pointerId);
    const startX = event.clientX, startY = event.clientY; let moved = false, over = -1, ghost = null;
    const mark = (i) => { if (over >= 0) colors.els[over].classList.remove('drop-target'); over = i; if (i >= 0 && !colors.given[i]) colors.els[i].classList.add('drop-target'); };
    const move = (e) => {
      if (!moved && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
        moved = true; ghost = document.createElement('div'); ghost.className = 'color-ghost'; ghost.style.background = COLORS[c].fill;
        document.body.append(ghost); button.classList.add('dragging');
      }
      if (!moved) return;
      ghost.style.left = `${e.clientX}px`; ghost.style.top = `${e.clientY}px`;
      mark(colorCellAt(e.clientX, e.clientY));
    };
    const up = (e) => {
      button.removeEventListener('pointermove', move); button.removeEventListener('pointerup', up); button.removeEventListener('pointercancel', up);
      button.classList.remove('dragging'); mark(-1); if (ghost) ghost.remove();
      if (!moved) { hop(button); say(COLORS[c].name); return; }
      const i = e.type === 'pointerup' ? colorCellAt(e.clientX, e.clientY) : -1;
      if (i >= 0) placeColor(i, c);
    };
    button.addEventListener('pointermove', move); button.addEventListener('pointerup', up); button.addEventListener('pointercancel', up);
  });
}
// Ein selbst gefuelltes Feld antippen macht es wieder leer.
function clearColor(i) {
  if (colors.done || colors.cells[i] < 0) return;
  if (colors.given[i]) { wiggle(colors.els[i]); return; }
  colors.cells[i] = -1; drawColors();
}
function placeColor(i, c) {
  if (colors.done) return;
  const cell = colors.els[i];
  if (colors.given[i]) { wiggle(cell); return; }
  colors.cells[i] = c;
  drawColors();
  hop(cell);
  if (colorClashes().has(i)) { say(`Oh! Two ${COLORS[c].name}s.`); return; }
  say(COLORS[c].name);
  if (colors.cells.every((c, j) => c === colors.solution[j])) {
    colors.done = true; score += 1; $('score').textContent = score;
    $('colors-celebration').classList.add('active');
    const game = colors;
    sayThen('Well done!', 1600, () => {
      $('colors-celebration').classList.remove('active');
      if (colors === game && !$('colors-card').classList.contains('hidden')) finish('Well done! You are a star!');
    });
  }
}

const playGames = { bubbles: { round: bubbleRound }, missing: { round: missingRound }, pack: { round: packRound }, match: { round: matchRound } };
function repeatPlay() {
  if (!play || play.busy) return;
  const word = play.word;
  if (play.game === 'talk') say(play.turn.say);
  else if (play.game === 'bubbles') say(`Pop the ${word.english}!`);
  else if (play.game === 'pack') say(packSay(play));
  else if (play.game === 'match') { const ask = matchSay(play); if (canListen) listenAfter(ask); }
  else if (canListen) listenAfter(say('What is missing?')); else say('What is missing?');
}
$('listen-button').addEventListener('click', () => { if (level === 1) say(findText(deck[round], false)); else if (!locked) listenAfter(say(sayText(deck[round]))); });
$('speak-button').addEventListener('click', listenForWord);
$('again-button').addEventListener('click', () => { if (mode === 'colors') startColors(); else if (mode === 'hunt') { if (startHunt() === false && showScenes() === false) showHome(); } else if (mode === 'words' || mode === 'sentences') start(mode); else if (mode === 'talk') startTalk(); else if (startPlay(mode) === false) showHome(); });
$('menu-button').addEventListener('click', () => { if (mode === 'colors') showColorLevels(); else if (mode === 'words' || mode === 'sentences') showTopics(); else if (mode !== 'hunt' || showScenes() === false) showHome(); });
$('back-button').addEventListener('click', showHome);
['words', 'sentences', 'talk', 'bubbles', 'missing', 'pack', 'match'].forEach((game) => document.querySelector(`[data-open="${game}"]`).addEventListener('click', (event) => openGame(game, event.currentTarget)));
$('play-back-button').addEventListener('click', showHome);
$('narrator').addEventListener('click', () => { if (!window.claudeVoiceActive) { nextVoice(); showBrowserVoice(); } say('Hello! I will read to you.'); });
// iPad und iPhone spielen Sprache erst ab, wenn beim ersten Tippen schon einmal etwas gesprochen wurde.
// Die Ansagen kommen aber kurz nach dem Tippen. Darum beim ersten Tippen eine stumme, leere Ansage starten.
function unlockSpeech() {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u);
}
['touchend', 'click', 'keydown'].forEach((type) => document.addEventListener(type, unlockSpeech, { capture: true, once: true }));
$('game-back-button').addEventListener('click', showTopics);
 $('skip-button').addEventListener('click', skipToSpeaking);
$('play-listen').addEventListener('click', repeatPlay);
$('play-speak').addEventListener('click', listenForWord);
document.querySelector('[data-open="hunt"]').addEventListener('click', (event) => { if (showScenes() === false) notLearnedYet(event.currentTarget); });
$('hunt-back-button').addEventListener('click', () => { if (showScenes() === false) showHome(); });
$('scene-back-button').addEventListener('click', showHome);
document.querySelector('[data-open="colors"]').addEventListener('click', showColorLevels);
$('colors-level-back-button').addEventListener('click', showHome);
$('colors-back-button').addEventListener('click', showColorLevels);
$('colors-new').addEventListener('click', () => startColors());
document.querySelectorAll('[data-level]').forEach((tile) => tile.addEventListener('click', () => startColors(tile.dataset.level)));
document.querySelectorAll('[data-scene]').forEach((tile) => tile.addEventListener('click', () => chooseScene(tile)));
// Nur auf der Startseite, damit das Kind nicht mitten im Spiel in der Statistik landet.
$('stats-button').addEventListener('click', () => { if (!$('home-card').classList.contains('hidden')) showStats(); });
$('stats-back-button').addEventListener('click', showHome);
document.querySelectorAll('[data-skill]').forEach((b) => b.addEventListener('click', () => { statsSkill = b.dataset.skill; renderStats(); }));
$('stats-theme').addEventListener('change', (event) => { statsTheme = event.target.value; renderStats(); });
$('stats-reset').addEventListener('click', resetStats);
document.querySelectorAll('[data-theme]').forEach((button) => button.addEventListener('click', () => chooseTheme(button.dataset.theme)));
// ---------- Mein Tier (Tamagotchi): Spiel ganz ohne Schrift ----------
// Das Tier sagt nur per Sprache (Englisch), was es braucht. Dann erscheinen unten drei Dinge, die das Beduerfnis stillen;
// das Kind waehlt eines. Oben stehen die Beduerfnisbalken: voll = alles gut, leer = braucht Hilfe.
// Das Tier kann nicht sterben: ist ihm etwas zu lange egal, wird es nur traurig und ruft weiter.
const PET_NEEDS = {
  hungry: { icon: '🍎', ask: "I'm hungry!", done: 'Yummy!', rate: 1.5, options: [['🍎', 'An apple'], ['🍌', 'A banana'], ['🍞', 'Bread']] },
  thirsty: { icon: '🥤', ask: "I'm thirsty!", done: 'Ahh, so good!', rate: 1.7, options: [['💧', 'Water'], ['🥛', 'Milk'], ['🧃', 'Juice']] },
  pee: { icon: '🚽', ask: 'I need to pee!', done: 'Phew!', rate: 0.5, options: [['🚽', 'The toilet'], ['🪣', 'The potty'], ['🚻', 'The bathroom']] },
  play: { icon: '⚽', ask: 'I want to play!', done: 'Yay, so fun!', rate: 1.3, options: [['⚽', 'A ball'], ['🪁', 'A kite'], ['🧩', 'A puzzle']] },
  cuddle: { icon: '🤗', ask: 'I want a cuddle!', done: 'I love you!', rate: 1.1, options: [['🤗', 'A hug'], ['🧸', 'A teddy'], ['😘', 'A kiss']] },
  sleepy: { icon: '🛏️', ask: "I'm sleepy!", done: 'Good night!', rate: 0.9, options: [['🛏️', 'The bed'], ['🛋️', 'The sofa'], ['🌙', 'Sleep tight']] },
  dirty: { icon: '🛁', ask: "I'm dirty!", done: 'Squeaky clean!', rate: 0.8, options: [['🛁', 'A bath'], ['🚿', 'A shower'], ['🧼', 'Soap']] },
};
const PET_CALL_BELOW = 40; // darunter ruft das Tier
const PET_REPEAT_MS = 25000; // so lange wartet es, bis es nochmal ruft
const pet = { levels: {}, call: null, busy: false, timer: null, calledAt: 0, timeouts: [] };
const petClamp = (n) => Math.max(0, Math.min(100, n));
function petLater(fn, ms) { pet.timeouts.push(setTimeout(fn, ms)); }
function petMood(mood) { $('pet-svg').dataset.mood = mood; }
function petAverage() { const v = Object.values(pet.levels); return v.reduce((a, b) => a + b, 0) / v.length; }
function petRestMood() { petMood(pet.call || petAverage() < 35 ? 'sad' : 'smile'); }
function petFx(emoji, className, x) {
  const el = document.createElement('span'); el.className = `pet-fx-item ${className}`; el.textContent = emoji;
  if (x !== undefined) el.style.left = `${x}%`;
  $('pet-fx').append(el); setTimeout(() => el.remove(), 3000);
}
function petRenderMeters() {
  Object.keys(PET_NEEDS).forEach((key) => {
    const item = document.querySelector(`[data-pet="${key}"]`); const level = pet.levels[key];
    item.querySelector('i').style.width = `${level}%`;
    item.classList.toggle('low', level < PET_CALL_BELOW); item.classList.toggle('mid', level >= PET_CALL_BELOW && level < 65);
  });
  const avg = petAverage(); const full = avg >= 75 ? 3 : avg >= 55 ? 2 : avg >= 35 ? 1 : 0;
  $('pet-hearts').textContent = '❤️'.repeat(full) + '🤍'.repeat(3 - full);
}
// Drei Auswahlknoepfe fuer das, was das Tier gerade will (null = keine zeigen).
function petShowChoices(key) {
  const box = $('pet-choices'); box.textContent = '';
  if (!key) return;
  PET_NEEDS[key].options.forEach(([icon, name]) => {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'pet-choice'; button.textContent = icon;
    button.setAttribute('aria-label', name); button.addEventListener('click', () => petAct(key, icon, name)); box.append(button);
  });
}
// Das Tier ruft: Symbol in der Sprechblase, der passende Knopf wackelt, und es sagt den Satz.
function petCallOut(key) {
  pet.call = key; pet.calledAt = Date.now(); petShowChoices(key); petRenderMeters();
  if (!pet.busy) { petRestMood(); say(PET_NEEDS[key].ask); }
}
function petTick() {
  if (pet.busy) return;
  Object.keys(PET_NEEDS).forEach((key) => { pet.levels[key] = petClamp(pet.levels[key] - PET_NEEDS[key].rate); });
  const neediest = Object.keys(PET_NEEDS).sort((a, b) => pet.levels[a] - pet.levels[b])[0];
  if (pet.levels[neediest] < PET_CALL_BELOW) {
    if (!pet.call) petCallOut(neediest);
    else if (Date.now() - pet.calledAt > PET_REPEAT_MS) petCallOut(pet.call);
  }
  petRenderMeters(); petRestMood();
}
function petStart() {
  petStop();
  const keys = Object.keys(PET_NEEDS);
  keys.forEach((key) => { pet.levels[key] = 70 + Math.floor(Math.random() * 30); });
  pet.levels[keys[Math.floor(Math.random() * keys.length)]] = 36; // gleich am Anfang ruft das Tier einmal
  pet.call = null; pet.busy = false; $('pet-stage').className = 'pet-stage'; $('pet-fx').textContent = '';
  petShowChoices(null); petRenderMeters(); petMood('happy');
  petLater(() => { petRestMood(); petTick(); }, 1200);
  pet.timer = setInterval(petTick, 1000);
}
function petStop() {
  clearInterval(pet.timer); pet.timer = null; pet.timeouts.forEach(clearTimeout); pet.timeouts = [];
  pet.busy = false;
}
// Nach einer Handlung: Werte anpassen, die Folgen zeigen (Trinken fuellt die Blase, Spielen macht schmutzig und muede).
function petApply(key) {
  const L = pet.levels; const add = (k, n) => { L[k] = petClamp(L[k] + n); };
  if (key === 'hungry') { add('hungry', 70); add('thirsty', -8); add('dirty', -8); }
  if (key === 'thirsty') { add('thirsty', 70); add('pee', -22); }
  if (key === 'pee') L.pee = 100;
  if (key === 'play') { add('play', 70); add('hungry', -10); add('thirsty', -10); add('sleepy', -10); add('dirty', -12); }
  if (key === 'cuddle') add('cuddle', 70);
  if (key === 'sleepy') { L.sleepy = 100; add('hungry', -10); }
  if (key === 'dirty') L.dirty = 100;
}
function petAct(key, icon, name) {
  if (pet.busy || pet.call !== key) return;
  const stage = $('pet-stage'); const need = PET_NEEDS[key];
  pet.busy = true; pet.call = null; petShowChoices(null); petApply(key);
  let length = 2200;
  if (key === 'hungry') { petMood('eat'); stage.classList.add('chew'); petFx(icon, 'to-mouth'); petFx(icon, 'to-mouth late'); }
  if (key === 'thirsty') { petMood('eat'); stage.classList.add('chew'); petFx(icon, 'to-mouth'); petFx(icon, 'to-mouth late'); }
  if (key === 'pee') { petMood('smile'); stage.classList.add('hide'); petFx(icon, 'toilet'); length = 2600; }
  if (key === 'play') { petMood('happy'); stage.classList.add('jump'); petFx(icon, 'ball'); length = 2600; }
  if (key === 'cuddle') { petMood('happy'); stage.classList.add('hug'); petFx(icon, 'rise', 50); for (let i = 0; i < 4; i += 1) petFx('❤️', 'rise', 20 + i * 18); }
  if (key === 'sleepy') { petMood('sleep'); stage.classList.add('night'); petFx('💤', 'rise', 60); petFx('💤', 'rise late', 40); length = 3400; }
  if (key === 'dirty') { petMood('happy'); stage.classList.add('wash'); petFx(icon, 'rise', 50); for (let i = 0; i < 6; i += 1) petFx('🫧', 'rise', 15 + i * 13); length = 2600; }
  petRenderMeters();
  petLater(() => { say(`${name}! ${need.done}`); if (key !== 'sleepy') petMood('happy'); }, 500);
  petLater(() => {
    ['chew', 'hide', 'jump', 'hug', 'night', 'wash'].forEach((c) => stage.classList.remove(c));
    pet.busy = false; petMood('happy');
    score += 1; $('score').textContent = score; $('pet-celebration').classList.add('active'); petLater(() => $('pet-celebration').classList.remove('active'), 900);
    petLater(petRestMood, 900);
  }, length);
}
function startPet() { showCard('pet-card'); petStart(); }
(function buildPetMeters() {
  const row = $('pet-meters');
  Object.keys(PET_NEEDS).forEach((key) => {
    const item = document.createElement('span'); item.className = 'pet-meter-item'; item.dataset.pet = key;
    item.innerHTML = `<span class="pet-icon">${PET_NEEDS[key].icon}</span><span class="pet-meter"><i></i></span>`; row.append(item);
  });
})();
document.querySelector('[data-open="pet"]').addEventListener('click', startPet);
$('pet-back-button').addEventListener('click', showHome);
// Aufs Tier tippen: es wiederholt, was es braucht, oder kichert.
$('pet-body').addEventListener('click', () => {
  if (pet.busy) return;
  if (pet.call) { say(PET_NEEDS[pet.call].ask); return; }
  petMood('happy'); petFx('❤️', 'rise', 50); say('Hehe!'); petLater(petRestMood, 1200);
});
showHome();
// Beim Laden steht schon die Startseite da: gleich ausgrauen, was noch nicht geht.
markPlayable();
