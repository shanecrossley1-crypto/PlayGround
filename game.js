(() => {
  'use strict';
  const crops = [
    {id:'carrot',name:'Carrot-y Potter',emoji:'🥕',rarity:'Common',cost:100,sell:180,time:14,level:1,qty:6,desc:'A little magic in every bite.'},
    {id:'tomato',name:'Tomato Swift',emoji:'🍅',rarity:'Common',cost:160,sell:260,time:18,level:1,qty:4,desc:'A pop star in the salad bowl.'},
    {id:'corn',name:'Cornelius',emoji:'🌽',rarity:'Common',cost:220,sell:330,time:22,level:1,qty:3,desc:'Kernel Sanders’ favorite.'},
    {id:'strawberry',name:'Berry Potter',emoji:'🍓',rarity:'Common',cost:350,sell:380,time:24,level:2,qty:0,desc:'The chosen one of berries.'},
    {id:'potato',name:'Spud Lightyear',emoji:'🥔',rarity:'Common',cost:500,sell:480,time:26,level:2,qty:0,desc:'To starch-onomy and beyond!'},
    {id:'eggplant',name:'Aubergenius',emoji:'🍆',rarity:'Uncommon',cost:900,sell:820,time:35,level:3,qty:0,desc:'The eggplant with big ideas.'},
    {id:'watermelon',name:'Water-me-lon Musk',emoji:'🍉',rarity:'Uncommon',cost:1500,sell:1100,time:40,level:4,qty:0,desc:'Space-age juicy technology.'},
    {id:'pepper',name:'Pepperoni Stark',emoji:'🌶️',rarity:'Uncommon',cost:2500,sell:1280,time:44,level:4,qty:0,desc:'A hero with a spicy suit.'},
    {id:'pineapple',name:'Pineapple Express',emoji:'🍍',rarity:'Uncommon',cost:4000,sell:1660,time:50,level:5,qty:0,desc:'All aboard the tropical train.'},
    {id:'blueberry',name:'Blue-beary',emoji:'🫐',rarity:'Uncommon',cost:6500,sell:1900,time:52,level:6,qty:0,desc:'Tiny berry, enormous bear hug.'},
    {id:'pumpkin',name:'Pumpkin Spice Guy',emoji:'🎃',rarity:'Rare',cost:10000,sell:2550,time:60,level:7,qty:0,desc:'Basic? More like gourd-geous.'},
    {id:'lemon',name:'Lemondela',emoji:'🍋',rarity:'Rare',cost:25000,sell:3300,time:68,level:8,qty:0,desc:'A bright little citrus activist.'},
    {id:'peach',name:'Peachy Blinders',emoji:'🍑',rarity:'Rare',cost:75000,sell:4500,time:75,level:10,qty:0,desc:'No one messes with this fruit.'},
    {id:'mushroom',name:'Fun Guy',emoji:'🍄',rarity:'Rare',cost:500000,sell:5750,time:82,level:12,qty:0,desc:'Spore-tacular company.'},
    {id:'avocado',name:'Avo-cardio',emoji:'🥑',rarity:'Epic',cost:1000000,sell:7900,time:92,level:14,qty:0,desc:'The guac star of the show.'},
    {id:'mango',name:'Mango Unchained',emoji:'🥭',rarity:'Epic',cost:6000000,sell:10500,time:100,level:16,qty:0,desc:'A tropical fruit with a past.'},
    {id:'cherry',name:'Cherry Potter',emoji:'🍒',rarity:'Epic',cost:50000000,sell:13900,time:110,level:18,qty:0,desc:'Double trouble. Double delicious.'},
    {id:'dragonfruit',name:'Dragonfruit Z',emoji:'🐉',rarity:'Legendary',cost:250000000,sell:19500,time:125,level:21,qty:0,desc:'The ultimate legendary produce.'},
    {id:'starfruit',name:'Starry Potter',emoji:'⭐',rarity:'Legendary',cost:10000000000,sell:29000,time:145,level:25,qty:0,desc:'Wish upon a ripe one.'},
    {id:'goldenapple',name:'Golden Oldie',emoji:'🍎',rarity:'Mythical',cost:2000000000000,sell:47000,time:175,level:30,qty:0,desc:'One in a garden-illion.'}
  ];
  const pets = [
    {name:'Buzz Aldrin',emoji:'🐝',rarity:'Common',cost:125,boost:'Crops grow 10% faster.'},
    {name:'Pocket Mouse',emoji:'🐭',rarity:'Common',cost:180,boost:'Small bonus chance to find extra seeds.'},
    {name:'Garden Snail',emoji:'🐌',rarity:'Common',cost:240,boost:'Adds a gentle 5% harvest bonus.'},
    {name:'Sir Hops-a-Lot',emoji:'🐰',rarity:'Uncommon',cost:2600,boost:'Finds bonus seeds when you harvest.'},
    {name:'Puddle Duck',emoji:'🦆',rarity:'Uncommon',cost:4200,boost:'Watered crops finish 8% faster.'},
    {name:'Maple the Hamster',emoji:'🐹',rarity:'Uncommon',cost:6800,boost:'Adds 12% coins from carrot harvests.'},
    {name:'Foxy Clementine',emoji:'🦊',rarity:'Rare',cost:25000,boost:'15% better chance of mutations.'},
    {name:'Moonlit Moth',emoji:'🦋',rarity:'Rare',cost:48000,boost:'Adds 18% chance of weather bonuses.'},
    {name:'Tiny Green Dragon',emoji:'🐲',rarity:'Rare',cost:85000,boost:'Rare crops grow 12% faster.'},
    {name:'Moo-dini',emoji:'🐮',rarity:'Epic',cost:600000,boost:'Makes your crops grow extra giant.'},
    {name:'Velvet Panther',emoji:'🐈‍⬛',rarity:'Epic',cost:950000,boost:'Adds 25% coins to every harvest.'},
    {name:'Golden Phoenix',emoji:'🐦‍🔥',rarity:'Epic',cost:1500000,boost:'Giant and weather mutations become more common.'},
    {name:'Starry Stag',emoji:'🦌',rarity:'Legendary',cost:2500000,boost:'All crops grow 20% faster.'},
    {name:'Aurora Unicorn',emoji:'🦄',rarity:'Legendary',cost:3500000,boost:'Doubles rare mutation chance.'},
    {name:'Professor Hoot',emoji:'🦉',rarity:'Legendary',cost:4200000,boost:'Doubles coins from every harvest.'},
    {name:'Cosmic Owl',emoji:'🦉',rarity:'Mythical',cost:5000000,boost:'Triples harvest coins and grants 3× weather mutation luck.'},
    {name:'Garden Dragon',emoji:'🐉',rarity:'Mythical',cost:5000000,boost:'All crops grow 35% faster and harvests gain 2× value.'}
  ];
  const gear = [
    {name:'Little Drippy Can',emoji:'🪣',rarity:'Common',cost:100,desc:'Tier 1 watering can · 25% faster crop growth'},
    {name:'Copper Rain Can',emoji:'🫗',rarity:'Common',cost:750,desc:'Tier 2 watering can · 30% faster crop growth'},
    {name:'Bluebell Watering Can',emoji:'🚿',rarity:'Uncommon',cost:2400,desc:'Tier 3 watering can · 40% faster crop growth'},
    {name:'Silver Shower Can',emoji:'💧',rarity:'Rare',cost:35000,desc:'Tier 4 watering can · 50% faster crop growth'},
    {name:'Golden Watering Can',emoji:'🌟',rarity:'Epic',cost:2800000,desc:'Tier 5 watering can · 60% faster crop growth'},
    {name:'Celestial Tide Can',emoji:'🌊',rarity:'Legendary',cost:4200000,desc:'Tier 6 watering can · 70% faster crop growth'},
    {name:'Mythic Moonwell Can',emoji:'🌙',rarity:'Mythical',cost:5000000,desc:'Tier 7 watering can · 80% faster crop growth'},
    {name:'Copper Sprinkler',emoji:'🪴',rarity:'Common',cost:900,desc:'Automatic sprinkler · waters crops 20% faster'},
    {name:'Garden Sprinkler',emoji:'🚿',rarity:'Uncommon',cost:2700,desc:'Automatic sprinkler · waters crops 30% faster'},
    {name:'Silver Sprinkler',emoji:'💦',rarity:'Rare',cost:45000,desc:'Automatic sprinkler · waters crops 40% faster'},
    {name:'Golden Sprinkler',emoji:'✨',rarity:'Epic',cost:3000000,desc:'Automatic sprinkler · waters crops 55% faster'},
    {name:'Starlight Sprinkler',emoji:'🌟',rarity:'Legendary',cost:4200000,desc:'Automatic sprinkler · waters crops 70% faster'},
    {name:'Rainbow Myth Sprinkler',emoji:'🌈',rarity:'Mythical',cost:5000000,desc:'Automatic sprinkler · waters crops 85% faster'},
    {name:'Super Soil',emoji:'💩',rarity:'Common',cost:100,desc:'Fertilizer · +20% harvest value'},
    {name:'Compost Mix',emoji:'🍂',rarity:'Uncommon',cost:2500,desc:'Fertilizer · +35% value and 5% faster growth'},
    {name:'Silver Bloom Fertiliser',emoji:'🌿',rarity:'Rare',cost:40000,desc:'Fertilizer · +45% value and 7% faster growth'},
    {name:'Star Bloom Fertiliser',emoji:'✨',rarity:'Epic',cost:2600000,desc:'Fertilizer · +60% value and 10% faster growth'},
    {name:'Aurora Root Fertiliser',emoji:'🌌',rarity:'Legendary',cost:4200000,desc:'Fertilizer · +85% value and 15% faster growth'},
    {name:'Mythic Genesis Fertiliser',emoji:'🔮',rarity:'Mythical',cost:5000000,desc:'Fertilizer · doubles harvest value and growth speed'},
    {name:'Sprinkle Buddy',emoji:'🚿',rarity:'Rare',cost:18000,desc:'All crops grow 20% faster'},
    {name:'Golden Trowel',emoji:'🪏',rarity:'Epic',cost:2400000,desc:'Find more rare mutations'},
    {name:'Garden expansion',emoji:'🗺️',rarity:'Rare',cost:950000,desc:'Unlock 12 extra growing plots'},
    {name:'Garden Axe',emoji:'🪓',rarity:'Rare',cost:75000,desc:'One-time axe · chop planted trees'}
  ];
  const bobsExclusives = {
    pets:[
      {name:'Bobs’ Velvet Bumblebee',emoji:'🐝',rarity:'Epic',cost:1200000,boost:'Adds 30% coins to every harvest.'},
      {name:'Bobs’ Mooncake Fox',emoji:'🦊',rarity:'Legendary',cost:3200000,boost:'All crops grow 25% faster.'},
      {name:'Bobs’ Wishwing Dragon',emoji:'🐉',rarity:'Mythical',cost:5000000,boost:'Doubles harvest value and grants rare mutation luck.'}
    ],
    gear:[
      {name:'Bobs’ Golden Hour Can',emoji:'🌅',rarity:'Legendary',cost:3400000,desc:'Exclusive watering can · 75% faster crop growth'},
      {name:'Bobs’ Moonwell Can',emoji:'🌙',rarity:'Mythical',cost:5000000,desc:'Exclusive watering can · 90% faster crop growth'},
      {name:'Bobs’ Cloudburst Sprinkler',emoji:'🌧️',rarity:'Legendary',cost:3600000,desc:'Exclusive sprinkler · waters crops 80% faster'},
      {name:'Bobs’ Starfall Sprinkler',emoji:'🌠',rarity:'Mythical',cost:5000000,desc:'Exclusive sprinkler · waters crops 95% faster'}
    ],
    sweets:[
      {name:'Starlight Bonbon',emoji:'🍬',rarity:'Epic',cost:850000,desc:'A sweet treat that speeds every growing crop by 20%.'},
      {name:'Golden Honey Drops',emoji:'🍯',rarity:'Legendary',cost:2400000,desc:'A rare treat that speeds every growing crop by 35%.'},
      {name:'Mythic Garden Truffle',emoji:'🍫',rarity:'Mythical',cost:4800000,desc:'A legendary treat that speeds every growing crop by 50%.'}
    ]
  };
  const BOBS_INTERVAL_MS=3*60*1000;
  const defaults = {coins:250,xp:0,level:1,seeds:{carrot:6,tomato:4,corn:3},plots:30,crops:[],plantedTrees:[],treeSeeds:{},exclusivePets:[],exclusiveGear:[],exclusiveSweets:{},bobsOffers:[],bobsNextAt:0,pets:[],workers:[],workerShifts:{},tools:[],decor:[],sweets:{},workerNotifications:true,watered:0,mutationsFound:0,harvestTotal:0,selected:'carrot',zoom:1,seedVisits:0,weather:{name:'Sunny & bright',icon:'🌤️',mutation:'Normal',tier:1,nextAt:0}};
  let state;
  try { state={...defaults,...JSON.parse(localStorage.getItem('garden-life-save')||'{}')}; state.seeds={...defaults.seeds,...(state.seeds||{})};state.treeSeeds={...defaults.treeSeeds,...(state.treeSeeds||{})}; state.weather={...defaults.weather,...(state.weather||{})}; state.crops=Array.isArray(state.crops)?state.crops:[];state.plantedTrees=Array.isArray(state.plantedTrees)?state.plantedTrees:[];state.bobsOffers=Array.isArray(state.bobsOffers)?state.bobsOffers:[];state.exclusivePets=Array.isArray(state.exclusivePets)?state.exclusivePets:[];state.exclusiveGear=Array.isArray(state.exclusiveGear)?state.exclusiveGear:[];state.exclusiveSweets={...defaults.exclusiveSweets,...(state.exclusiveSweets||{})};state.pets=Array.isArray(state.pets)?state.pets:[];state.workers=Array.isArray(state.workers)?state.workers:[];state.tools=Array.isArray(state.tools)?state.tools:[];state.decor=Array.isArray(state.decor)?state.decor:[];state.sweets={...defaults.sweets,...(state.sweets||{})};state.workerShifts=state.workerShifts&&typeof state.workerShifts==='object'?state.workerShifts:{}; } catch { state={...defaults,seeds:{...defaults.seeds},treeSeeds:{},weather:{...defaults.weather},crops:[],plantedTrees:[],bobsOffers:[],exclusivePets:[],exclusiveGear:[],exclusiveSweets:{},pets:[],workers:[],workerShifts:{},tools:[],decor:[],sweets:{}}; }
  state.workers.forEach(name=>{if(!Number.isFinite(Number(state.workerShifts[name])))state.workerShifts[name]=Date.now()});
  const canvas=document.getElementById('gardenCanvas'),ctx=canvas.getContext('2d');
  let width=0,height=0,scale=1,hovered=-1,selectedShop='seeds',selectedTool=null,anim=0,busSeconds=168;
  const STOCK_REFRESH_MS=5*60*1000;
  const SEED_REFRESH_MS=60*1000;
  const workerOptions=[{name:'Penny the Planter',emoji:'👩🏻‍🌾',cost:280,desc:'Plants seeds in empty beds automatically.'},{name:'Wally Watercan',emoji:'🧑🏽‍🌾',cost:420,desc:'Keeps every growing crop watered.'},{name:'Harvest Hank',emoji:'👨🏼‍🌾',cost:600,desc:'Harvests ripe crops while you explore.'}];
  const decorationOptions=[{name:'Picket fence',emoji:'🪵',cost:90},{name:'Stepping stones',emoji:'🪨',cost:120},{name:'Pond & duck',emoji:'🦆',cost:220},{name:'Garden gnome',emoji:'🧙',cost:150},{name:'Tulip patch',emoji:'🌷',cost:100},{name:'Cozy treehouse',emoji:'🛖',cost:500}];
  let stock={seeds:[],pets:[],gear:[],watering:[],workers:[],decor:[],nextAt:0,seedNextAt:0};
  try {const savedStock=JSON.parse(localStorage.getItem('garden-life-stock')||'null');if(savedStock&&typeof savedStock==='object')stock={...stock,...savedStock};}catch(_){ }
  function shuffle(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
  function saveStock(){try{localStorage.setItem('garden-life-stock',JSON.stringify(stock))}catch(_){}}
  function refreshStock(){const now=Date.now();const normalValid=Number(stock.nextAt)>now&&stock.pets.length&&stock.gear.length&&stock.watering.length&&stock.workers.length&&stock.decor.length;if(!normalValid){stock={...stock,
    pets:shuffle(pets).slice(0,8).map(p=>p.name),
    gear:shuffle(gear).slice(0,9).map(g=>g.name),
    watering:shuffle(gear.filter(g=>/can|sprinkle|sprinkler/i.test(g.name)||/fertiliser/i.test(g.name)||/super soil/i.test(g.name))).slice(0,12).map(g=>g.name),
    workers:shuffle(workerOptions).slice(0,3).map(w=>w.name),
    decor:shuffle(decorationOptions).slice(0,6).map(d=>d.name),
    nextAt:now+STOCK_REFRESH_MS
  }}if(Number(stock.seedNextAt)<=now||!stock.seeds.length){stock.seeds=shuffle(crops).slice(0,8).map(c=>c.name);stock.seedNextAt=now+SEED_REFRESH_MS}saveStock();}
  function stockItems(kind,catalog){return (stock[kind]||[]).map(name=>catalog.find(item=>item.name===name)).filter(Boolean)}
  function stockCountdown(){const left=Math.max(0,Number(stock.nextAt||0)-Date.now());const minutes=Math.floor(left/60000),seconds=Math.floor((left%60000)/1000);return `${minutes}:${String(seconds).padStart(2,'0')}`}
  refreshStock();
  const toastStack=document.getElementById('toastStack'),modalBackdrop=document.getElementById('modalBackdrop'),modal=document.getElementById('modal');
  let audioCtx=null,ambientNodes=[],ambientMuted=true,ambientTimer=null;
  function ensureAudio(){if(!audioCtx){const AC=window.AudioContext||window.webkitAudioContext;if(AC)audioCtx=new AC()}if(audioCtx&&audioCtx.state==='suspended')audioCtx.resume();return audioCtx}
  function tone(freq,duration=.12,volume=.025,type='sine',delay=0){const ac=ensureAudio();if(!ac||ambientMuted)return;const osc=ac.createOscillator(),gain=ac.createGain(),now=ac.currentTime+delay;osc.type=type;osc.frequency.setValueAtTime(freq,now);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);osc.connect(gain);gain.connect(ac.destination);osc.start(now);osc.stop(now+duration+.03)}
  function playEffect(kind){if(ambientMuted)return;if(kind==='plant')tone(392,.16,.032,'sine');if(kind==='harvest'){tone(523,.12,.028,'triangle');tone(659,.14,.025,'triangle',.08);tone(784,.18,.022,'triangle',.16)}if(kind==='coin'){tone(880,.07,.018,'triangle');tone(1175,.09,.012,'triangle',.05)}if(kind==='weather')tone(state.weather.tier>=25?220:330,.55,.018,'sine')}
  function stopAmbient(){ambientNodes.forEach(n=>{try{n.osc.stop();n.osc.disconnect();n.gain.disconnect()}catch(_){} });ambientNodes=[];clearInterval(ambientTimer);ambientTimer=null}
  function startAmbient(){const ac=ensureAudio();if(!ac||ambientMuted)return;stopAmbient();const master=ac.createGain();master.gain.value=.012;master.connect(ac.destination);const freqs=[130.81,196,261.63,329.63];freqs.forEach((freq,i)=>{const osc=ac.createOscillator(),gain=ac.createGain(),lfo=ac.createOscillator(),lfoGain=ac.createGain();osc.type=i%2?'triangle':'sine';osc.frequency.value=freq;gain.gain.value=.32/(i+1);lfo.frequency.value=.025+i*.008;lfoGain.gain.value=.003;lfo.connect(lfoGain);lfoGain.connect(osc.frequency);osc.connect(gain);gain.connect(master);osc.start();lfo.start();ambientNodes.push({osc,gain,lfo,lfoGain,master});});let step=0;ambientTimer=setInterval(()=>{if(ambientMuted)return;const notes=[261.63,329.63,392,493.88,392,329.63,293.66,329.63];tone(notes[step++%notes.length],1.8,.018,'sine')},4200);tone(261.63,2.4,.018,'sine')}
  function setMuted(muted){ambientMuted=muted;try{localStorage.setItem('garden-life-muted',String(muted))}catch(_){};if(muted)stopAmbient();else{ensureAudio();startAmbient()};const button=document.getElementById('soundBtn');if(button){button.dataset.muted=String(muted);button.textContent=muted?'♪':'♫';button.setAttribute('aria-label',muted?'Turn music and sound on':'Mute music and sound');button.title=muted?'Music & sound off':'Music & sound on'} }
  function save(){localStorage.setItem('garden-life-save',JSON.stringify(state));}
  function workerNotificationsEnabled(){return state.workerNotifications!==false}
  function setWorkerNotifications(enabled){state.workerNotifications=enabled!==false;save();document.querySelectorAll('#workerNotifyBtn,[data-profile-notifications]').forEach(button=>{button.setAttribute('aria-checked',String(state.workerNotifications));button.classList.toggle('off',!state.workerNotifications);button.title=state.workerNotifications?'Worker job notifications on':'Worker job notifications off'});document.querySelectorAll('[data-profile-notification-label]').forEach(label=>{label.textContent=state.workerNotifications?'On':'Off'});toast(state.workerNotifications?'🔔 Planting and worker notifications on':'🔕 Planting and worker notifications off') }
  function gardenToast(message,error=false){if(workerNotificationsEnabled())toast(message,error)}
  function workerToast(message){gardenToast(message)}
  const WORKER_ACTIVE_MS=5*60*1000,WORKER_COOLDOWN_MS=60*60*1000,WORKER_CYCLE_MS=WORKER_ACTIVE_MS+WORKER_COOLDOWN_MS;
  function workerStatus(name,now=Date.now()){const started=Number(state.workerShifts[name])||now,phase=((now-started)%WORKER_CYCLE_MS+WORKER_CYCLE_MS)%WORKER_CYCLE_MS;return phase<WORKER_ACTIVE_MS?{active:true,remaining:WORKER_ACTIVE_MS-phase}:{active:false,remaining:WORKER_CYCLE_MS-phase}}
  function workerActive(name){return state.workers.includes(name)&&workerStatus(name).active}
  function activeWorkerCount(){return state.workers.filter(name=>workerActive(name)).length}
  function formatWorkerTime(ms){const seconds=Math.max(0,Math.ceil(ms/1000)),minutes=Math.floor(seconds/60),remaining=seconds%60;return `${String(minutes).padStart(2,'0')}:${String(remaining).padStart(2,'0')}`}
  function refreshWorkerStatuses(){modal.querySelectorAll('[data-worker-status]').forEach(el=>{const status=workerStatus(el.dataset.workerStatus);el.textContent=`${status.active?'Working':'Cooling down'} · ${formatWorkerTime(status.remaining)} ${status.active?'left':'remaining'}`;el.classList.toggle('cooling',!status.active)})}
  function toast(message,error=false){const el=document.createElement('div');el.className='toast'+(error?' error':'');el.textContent=message;toastStack.append(el);setTimeout(()=>el.remove(),2800)}
  const cropById=id=>crops.find(c=>c.id===id)||crops[0];
  function getLevel(){let xp=state.xp||0,lv=1;while(lv<30&&xp>=lv*100){xp-=lv*100;lv++;}state.level=lv;return {level:lv,xp,next:lv*100};}
  function gainXP(n){state.xp=(state.xp||0)+n;const before=state.level||1,{level}=getLevel();if(level>before){toast(`🎉 Level ${level}! New seeds unlocked!`);document.querySelector('.season-progress span').style.width=Math.min(100,level*5)+'%';} }
  function coins(n){state.coins=Math.max(0,Math.floor(state.coins+n));updateUI();save();}
  function canAfford(n){if(state.coins<n){toast('Not quite enough coins — harvest a few crops first!',true);return false}return true}
  function ownedPet(name){return state.pets.some(p=>p.name===name)}
  function highestOwned(names){for(let i=names.length-1;i>=0;i--)if(state.tools.includes(names[i]))return i+1;return 0}
  function wateringCanTier(){return highestOwned(['Little Drippy Can','Copper Rain Can','Bluebell Watering Can','Silver Shower Can','Golden Watering Can','Celestial Tide Can','Mythic Moonwell Can'])}
  function wateringFactor(){return [1,.75,.70,.60,.50,.40,.30,.20][wateringCanTier()]||1}
  function fertiliserTier(){return highestOwned(['Super Soil','Compost Mix','Silver Bloom Fertiliser','Star Bloom Fertiliser','Aurora Root Fertiliser','Mythic Genesis Fertiliser'])}
  function fertiliserValueFactor(tier){return [1,1.2,1.35,1.45,1.6,1.85,2][tier]||1}
  function fertiliserGrowthFactor(tier){return [1,.95,.95,.93,.90,.85,.5][tier]||1}
  function sprinklerTier(){return highestOwned(['Copper Sprinkler','Garden Sprinkler','Silver Sprinkler','Golden Sprinkler','Starlight Sprinkler','Rainbow Myth Sprinkler'])}
  function sprinklerFactor(){return [1,.80,.70,.60,.45,.30,.15][sprinklerTier()]||1}
  function growthMultiplier(){let m=1;if(state.tools.includes('Sprinkle Buddy'))m*=.8;if(ownedPet('Buzz Aldrin'))m*=.9;const working=activeWorkerCount();if(working)m*=Math.max(.52,1-working*.12);return m}
  function rarityColor(r){return ({Common:'#7c9b79',Uncommon:'#63a3a0',Rare:'#9377bc',Epic:'#dd8c55',Legendary:'#d0a638',Mythical:'#db74a9'})[r]||'#7c9b79'}
  function currentCrops(){return state.crops.filter(c=>c&&c.id&&cropById(c.id))}
  function isReady(c){return Date.now()>=c.readyAt}
  const weatherTypes=[
    {name:'Sunny & bright',icon:'🌤️',mutation:'Normal',tier:1},
    {name:'Golden rays',icon:'🌞',mutation:'Sunlit',tier:2},
    {name:'Rainbow drizzle',icon:'🌈',mutation:'Rainbow',tier:3},
    {name:'Crystal frost',icon:'❄️',mutation:'Frozen',tier:5},
    {name:'Electric breeze',icon:'⚡',mutation:'Electric',tier:10},
    {name:'Giant moonlight',icon:'🌕',mutation:'Giant',tier:25},
    {name:'Meteor shower',icon:'☄️',mutation:'Meteor',tier:50},
    {name:'Mythic storm',icon:'🌩️',mutation:'Mythic',tier:100}
  ];
  function nextWeatherDelayMs(){return (4+Math.floor(Math.random()*7))*60*1000}
  function changeWeather(){
    let next;
    do{next=weatherTypes[Math.floor(Math.random()*weatherTypes.length)]}while(next.name===state.weather.name&&weatherTypes.length>1);
    state.weather={...next,nextAt:Date.now()+nextWeatherDelayMs()};
    currentCrops().filter(c=>!isReady(c)).forEach(c=>{c.weather={name:next.name,icon:next.icon,mutation:next.mutation,tier:next.tier}});
    playEffect('weather');
    updateWeatherVisual();
    toast(`${next.icon} ${next.name}! Crops now have ${next.tier}× weather mutations!`,next.tier>=25);
    save();updateWeatherUI();
  }
  function ensureWeather(){
    if(!state.weather||!state.weather.nextAt||state.weather.nextAt<Date.now()-600000)state.weather={...weatherTypes[0],nextAt:Date.now()+nextWeatherDelayMs()};
    if(Date.now()>=state.weather.nextAt)changeWeather();
  }
  function weatherVisualKey(){const t=state.weather.tier||1,n=String(state.weather.name||'').toLowerCase();if(n.includes('rain')||n.includes('drizzle'))return 'rain';if(n.includes('frost')||n.includes('snow'))return 'frost';if(n.includes('electric')||n.includes('breeze'))return 'electric';if(n.includes('giant')||n.includes('moon'))return 'giant';if(n.includes('meteor'))return 'meteor';if(n.includes('mythic')||n.includes('storm'))return 'mythic';if(n.includes('golden')||n.includes('ray')||n.includes('sun'))return t>1?'golden':'sunny';return 'sunny'}
  function updateWeatherVisual(){const stage=document.getElementById('gardenStage');if(stage)stage.dataset.weather=weatherVisualKey()}
  function updateWeatherUI(){
    ensureWeather();
    const left=Math.max(0,Math.ceil((state.weather.nextAt-Date.now())/1000));
    const icon=document.getElementById('weatherIcon'),name=document.getElementById('weatherName'),detail=document.getElementById('weatherDetail'),chip=document.getElementById('weatherChip');
    if(icon)icon.textContent=state.weather.icon||'🌤️';
    if(name)name.textContent=state.weather.name||'Sunny & bright';
    if(detail)detail.textContent=`Next change 0:${String(left).padStart(2,'0')} · ${state.weather.tier||1}× ${state.weather.mutation||'Normal'}`;
    if(chip){chip.dataset.tier=String(state.weather.tier||1);chip.classList.toggle('weather-rare',Number(state.weather.tier||1)>=25)}
    updateWeatherVisual();
    const headingWeather=document.querySelector('.garden-weather');
    if(headingWeather)headingWeather.textContent=`${state.weather.icon||'☀️'} ${state.weather.name}`;
  }
  function cropMutation(c){
    if(c.mut)return c.mut;
    if(c.weather&&Number(c.weather.tier)>1)return c.weather.mutation;
    return null;
  }
  function cropMutationAndSize(c){
    let mut=cropMutation(c);
    if(!mut){let chance=.05+(state.tools.includes('Golden Trowel')?.05:0)+(ownedPet('Foxy Clementine')?.15:0)+(state.weather.tier>1?.08:0);if(Math.random()<chance)mut=['Golden','Rainbow','Frozen','Electric','Giant'][Math.floor(Math.random()*5)];}
    if(mut&&!c.mut){c.mut=mut;c.mutationsLocked=true}
    if(c.size){
      const lockedSize=Number(c.size);if(Number.isFinite(lockedSize)&&lockedSize>0)mut=mut||c.mut;
    }
    const sizeMap={Normal:.9,Sunlit:1.08,Golden:1.12,Rainbow:1.2,Frozen:1.18,Electric:1.28,Giant:1.5,Meteor:1.85,Mythic:2.25};
    const weatherTier=c.weather&&c.weather.tier?Number(c.weather.tier):1;
    let size=Number(c.size)||0;
    if(!size)size=mut?sizeMap[mut]||1:1;
    size=Math.max(size,sizeMap[c.weather&&c.weather.mutation]||1);
    if(weatherTier>=100)size=Math.max(size,2.25);
    else if(weatherTier>=50)size=Math.max(size,1.85);
    if(ownedPet('Moo-dini'))size*=1.2;
    size=Number(size.toFixed(2));
    c.size=size;
    c.mut=mut||c.mut||null;
    return {mutation:mut,size,weatherTier};
  }
  function cropValue(c){
    const data=cropById(c.id);const appearance=cropMutationAndSize(c);const mut=appearance.mutation;const mutMap={Golden:3,Rainbow:5,Frozen:2,Electric:4,Giant:3,Meteor:50,Mythic:100,Sunlit:2};
    const legacy=mutMap[mut]||1;
    const weatherTier=c.weather&&c.weather.tier?Number(c.weather.tier):Number(state.weather.tier||1);
    const mult=Math.max(legacy,weatherTier);
    const fertTier=Number(c.fertTier||((c.fert)?1:0));
    const sizeBonus=Math.max(1,appearance.size);
    let value=Math.round(data.sell*mult*sizeBonus*fertiliserValueFactor(fertTier)*(ownedPet('Professor Hoot')?2:1)*(ownedPet('Cosmic Owl')?3:1));
    return {value,mutation:mut,weatherTier,legacyMult:legacy,size:appearance.size};
  }
  function updateUI(){
    const lv=getLevel(),formattedCoins=state.coins.toLocaleString();document.getElementById('coinBalance').textContent=formattedCoins;['topCoinBalance','shopCoinBalance'].forEach(id=>{const el=document.getElementById(id);if(el&&el.textContent!==formattedCoins){el.textContent=formattedCoins;if(id==='topCoinBalance'){const wallet=document.getElementById('topWallet');if(wallet){wallet.classList.remove('coin-pop');void wallet.offsetWidth;wallet.classList.add('coin-pop')}}if(id==='shopCoinBalance'){const wallet=document.getElementById('shopWallet');if(wallet){wallet.classList.remove('shop-wallet-pop');void wallet.offsetWidth;wallet.classList.add('shop-wallet-pop')}}}});document.getElementById('levelValue').textContent=lv.level;document.getElementById('levelInline').textContent=lv.level;document.getElementById('xpValue').textContent=lv.xp;document.getElementById('xpNext').textContent=lv.next;document.getElementById('xpBar').style.width=Math.min(100,lv.xp/lv.next*100)+'%';document.getElementById('plotCount').textContent=state.plots;
    const growing=currentCrops().filter(c=>!isReady(c)).length,ready=currentCrops().filter(isReady).length;document.getElementById('growingCount').textContent=`${growing} crop${growing===1?'':'s'}`;document.getElementById('readyCount').textContent=`${ready} crop${ready===1?'':'s'}`;document.getElementById('harvestBadge').textContent=ready;document.getElementById('harvestAll').disabled=ready===0;
    const total=crops.reduce((n,c)=>n+(state.seeds[c.id]||0),0);document.getElementById('seedCountLabel').textContent=`${total} seed${total===1?'':'s'}`;
    renderSeeds();renderShop();
  }
  function renderSeeds(){const root=document.getElementById('seedList');const unlocked=crops.filter(c=>c.level<=state.level&&(state.seeds[c.id]||0)>0);if(!unlocked.some(c=>c.id===state.selected))state.selected=(unlocked[0]||crops[0]).id;root.innerHTML='';unlocked.slice(0,10).forEach(c=>{const el=document.createElement('button');el.className='seed-card'+(state.selected===c.id&&!selectedTool?' selected':'');el.innerHTML=`<span class="seed-art">${c.emoji}</span><span class="rarity" style="color:${rarityColor(c.rarity)}">${c.rarity}</span><span class="seed-name">${c.name}</span><span class="seed-qty">Seeds <b>×${state.seeds[c.id]||0}</b></span>`;el.title=`${c.desc} · sells for ${c.sell} coins`;el.onclick=()=>{selectedTool=null;state.selected=c.id;updateUI();toast(`${c.emoji} ${c.name} selected — tap a garden bed!`)};root.append(el)});if(!unlocked.length)root.innerHTML='<div class="empty-note">No seeds in your pouch yet — pop into the shop!</div>'}
  function renderShop(){const root=document.getElementById('shopContent');if(!root)return;refreshStock();root.innerHTML='';let items=[];if(selectedShop==='seeds'){const available=stockItems('seeds',crops).filter(c=>c.level<=state.level);items=available.length?available.slice(0,3).map(c=>({emoji:c.emoji,name:c.name,desc:`${c.rarity} · restock in ${seedStockCountdown()}`,cost:c.cost,onBuy:()=>buySeed(c),seed:c})):[];if(!available.length){root.innerHTML=`<div class="empty-note">Seeds out of stock — restocking in ${seedStockCountdown()}</div>`;return}}else if(selectedShop==='gear')items=stockItems('gear',gear).slice(0,3).map(g=>({emoji:g.emoji,name:g.name,desc:g.desc,cost:g.cost,onBuy:()=>buyGear(g)}));else items=stockItems('pets',pets).slice(0,3).map(p=>({emoji:p.emoji,name:p.name,desc:`${p.rarity} · ${p.boost}`,cost:p.cost,onBuy:()=>buyPet(p)}));items.forEach(item=>{const row=document.createElement('div');row.className='shop-item';const owned=(selectedShop==='gear'&&state.tools.includes(item.name))||(selectedShop==='pets'&&ownedPet(item.name));const unaffordable=!owned&&state.coins<item.cost;row.innerHTML=`<span class="shop-item-art">${item.emoji}</span><span class="shop-item-copy"><b>${item.name}</b><small>${item.desc}</small></span><button class="shop-price${unaffordable?' cannot-afford':''}" ${owned?'disabled':''}>${owned?'Owned ✓':`🪙 ${item.cost.toLocaleString()}${unaffordable?'<small>Need '+(item.cost-state.coins).toLocaleString()+' more</small>':''}`}</button>`;const button=row.querySelector('button');button.onclick=item.onBuy;if(item.seed){let holdTimer=null,holdDelay=null;const stopHold=()=>{clearTimeout(holdDelay);clearInterval(holdTimer);holdDelay=null;holdTimer=null};button.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button!==0||unaffordable)return;holdDelay=setTimeout(()=>{holdTimer=setInterval(()=>item.onBuy(),180)},480)};button.onpointerup=stopHold;button.onpointerleave=stopHold;button.onpointercancel=stopHold;}root.append(row)});}
  function seedStockCountdown(){const left=Math.max(0,Number(stock.seedNextAt||0)-Date.now()),minutes=Math.floor(left/60000),seconds=Math.floor((left%60000)/1000);return `${minutes}:${String(seconds).padStart(2,'0')}`}
  function buySeed(c,quantity=1){if(c.level>state.level){toast(`Unlocks at gardener level ${c.level}!`,true);return false}quantity=Math.max(1,Math.floor(quantity));const totalCost=c.cost*quantity;if(!canAfford(totalCost))return false;coins(-totalCost);state.seeds[c.id]=(state.seeds[c.id]||0)+quantity;state.selected=c.id;toast(quantity===1?`${c.emoji} ${c.name} added to your pouch!`:`+${quantity} ${c.emoji} ${c.name} seeds added!`);updateUI();save();return true}
  function buyGear(g){if(state.tools.includes(g.name)){toast(`${g.name} is already in your garden!`);return}if(!canAfford(g.cost))return;coins(-g.cost);if(g.name==='Garden expansion'){state.plots+=12;toast('🗺️ Garden expanded! 12 new plots are yours!')}else{state.tools.push(g.name);toast(`${g.emoji} ${g.name} added to your tools!`)}updateUI();draw();save()}
  function buyPet(p){if(ownedPet(p.name)){toast(`${p.name} already loves your garden!`);return}if(!canAfford(p.cost))return;coins(-p.cost);state.pets.push(p);gainXP(20);toast(`${p.emoji} ${p.name} joined your garden family!`);updateUI();save()}
  function openModal(title,subtitle,content){modal.innerHTML=`<div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><div class="modal-wallet" title="Your available coins"><span>🪙</span><div><small>BALANCE</small><b class="modalCoinBalance">${state.coins.toLocaleString()}</b></div></div><button class="modal-close" aria-label="Close">×</button></div>${content}`;modalBackdrop.classList.add('open');modal.querySelector('.modal-close').onclick=closeModal;modalBackdrop.onclick=e=>{if(e.target===modalBackdrop)closeModal()}}
  function closeModal(){modalBackdrop.classList.remove('open')}
  function catalog(){refreshStock();const available=stockItems('seeds',crops).filter(c=>c.level<=state.level);const locked=stockItems('seeds',crops).filter(c=>c.level>state.level);let list=[...available,...locked];openModal('The seed shelf','20 silly little seeds. Big dreams. Bigger vegetables.',`<div class="modal-grid">${list.map(c=>{const unavailable=c.level>state.level;return `<div class="catalog-item"><span class="catalog-art">${c.emoji}</span><div class="catalog-info"><b>${c.name}</b><small style="color:${rarityColor(c.rarity)}">${c.rarity} · ${c.time}s · sells ${c.sell}🪙</small><div class="seed-buy-options">${[1,5,10].map(q=>{const cost=c.cost*q,cannotAfford=!unavailable&&state.coins<cost;return `<button class="quantity-btn${cannotAfford?' cannot-afford':''}" data-seed="${c.id}" data-quantity="${q}" ${unavailable?'disabled':''}>×${q} · 🪙 ${cost.toLocaleString()}${cannotAfford?` · need ${(cost-state.coins).toLocaleString()} more`:''}</button>`}).join('')}<button class="quantity-btn quantity-max" data-seed="${c.id}" data-quantity="max" ${unavailable||state.coins<c.cost?'disabled':''}>Max · 🪙 ${(Math.floor(state.coins/c.cost)*c.cost).toLocaleString()}</button></div></div></div>`}).join('')}</div>`);modal.querySelectorAll('[data-seed][data-quantity]').forEach(b=>{const buy=()=>{const c=cropById(b.dataset.seed);const q=b.dataset.quantity==='max'?Math.floor(state.coins/c.cost):Number(b.dataset.quantity);buySeed(c,q);if(modalBackdrop.classList.contains('open'))catalog()};b.onclick=buy})}
  function showPets(){refreshStock();const own=state.pets;const stockPets=stockItems('pets',pets);openModal('Harold’s Pet Shop','Wild little pals, caught with care by Harold himself. · Stock refreshes in '+stockCountdown(),`<div class="character-card"><div class="character-face">🧔🏻</div><div><b>“These critters are garden-grown, honest!”</b><p>Every pet brings a special boost. Pick your favorite and give it a forever home.</p></div></div><div class="offer-row">${stockPets.length?stockPets.map(p=>`<div class="offer"><span>${p.emoji}</span><b>${p.name}</b><small style="color:${rarityColor(p.rarity)}">${p.rarity}</small><small>${p.boost}</small><button data-pet="${p.name}" ${ownedPet(p.name)?'disabled':''}>${ownedPet(p.name)?'Adopted ✓':`Adopt · 🪙 ${p.cost.toLocaleString()}`}</button></div>`).join(''):`<div class="empty-note">No pets available right now — restocking soon.</div>`}</div>${own.length?`<p style="font-size:10px;color:#819080;margin:14px 0 0">Your garden pals: ${own.map(p=>p.emoji+' '+p.name).join(' · ')}</p>`:''}`);modal.querySelectorAll('[data-pet]').forEach(b=>b.onclick=()=>{const pet=stockPets.find(p=>p.name===b.dataset.pet);if(pet){buyPet(pet);showPets()}})}
  function showWorkers(){refreshStock();const options=stockItems('workers',workerOptions);openModal('Worker bus stop','Hire helpers for repeating work shifts.',`<div class="character-card"><div class="character-face">🚌</div><div><b>5 minutes on · 1 hour off</b><p>Each helper works for five minutes, then rests for an hour before their next shift. Their schedule keeps running while you’re away.</p></div></div><div class="worker-list" style="margin-top:12px">${options.map(w=>{const hired=state.workers.includes(w.name);const status=hired?workerStatus(w.name):null;return `<div class="worker-option"><span>${w.emoji}</span><div><b>${w.name}</b><small>${w.desc}</small>${hired?`<small class="worker-shift-status${status.active?'':' cooling'}" data-worker-status="${w.name}"></small>`:''}</div><button data-worker="${w.name}" ${hired?'disabled':''}>${hired?'Hired ✓':`Hire · 🪙 ${w.cost}`}</button></div>`}).join('')}</div>${state.workers.length?`<p style="font-size:10px;color:#7d927d">🌱 ${state.workers.length} helper${state.workers.length===1?'':'s'} hired · only active helpers work and boost growth.</p>`:''}`);modal.querySelectorAll('[data-worker]').forEach(b=>b.onclick=()=>{const w=options.find(x=>x.name===b.dataset.worker);if(state.workers.includes(w.name))return;if(!canAfford(w.cost))return;coins(-w.cost);state.workers.push(w.name);state.workerShifts[w.name]=Date.now();gainXP(25);toast(`${w.emoji} ${w.name} is on the team!`);save();showWorkers()});refreshWorkerStatuses()}
  function showDecor(){refreshStock();const decorations=stockItems('decor',decorationOptions);openModal('Make it yours','A garden should feel like you. Pick a little something lovely.',`<div class="modal-grid">${decorations.map(d=>`<div class="catalog-item"><span class="catalog-art">${d.emoji}</span><div class="catalog-info"><b>${d.name}</b><small>${state.decor.includes(d.name)?'Looking lovely in your garden!':'Make your garden extra special'}</small><button class="catalog-buy" data-decor="${d.name}" ${state.decor.includes(d.name)?'disabled':''}>${state.decor.includes(d.name)?'Added ✓':`Add · 🪙 ${d.cost}`}</button></div></div>`).join('')}</div>`);modal.querySelectorAll('[data-decor]').forEach(b=>b.onclick=()=>{const d=decorations.find(x=>x.name===b.dataset.decor);if(!canAfford(d.cost))return;coins(-d.cost);state.decor.push(d.name);gainXP(8);toast(`${d.emoji} ${d.name} placed. Cute!`);save();showDecor()})}
  function showEvent(){openModal('🌷 Spring Bloom Festival','A whole season of sunshine, seedlings & surprises!','<div class="event-banner"><span>🌼 🐝 🌷</span><b>Let’s make Sunnyvale bloom!</b><p>Complete garden goals, earn petal points and unlock the exclusive Spring Chick companion.</p><div style="height:6px;background:#e4ead6;border-radius:8px;margin-top:12px"><i style="display:block;width:30%;height:100%;background:#e6bc57;border-radius:8px"></i></div><small style="font-size:9px;color:#89947d">3 of 10 garden tasks complete</small></div><div class="worker-option"><span>🐣</span><div><b>Spring Chick</b><small>Exclusive event pet · Earned at 10 petal points</small></div><button id="eventClaim">View tasks</button></div>');modal.querySelector('#eventClaim').onclick=()=>toast('Keep growing and harvesting to earn petal points!')}
  function showFriends(){openModal('Garden friends','Visit a neighbor, swap a seed, and spread some sunshine.',`<div class="friend-row"><span>🧑🏽‍🌾</span><div><b>Maple’s Meadow</b><small><i style="color:#70aa70">● </i>Online · Level 8 · 14 visits</small></div><button data-visit="Maple">Visit garden</button></div><div class="friend-row"><span>👩🏻‍🌾</span><div><b>Berry’s Backyard</b><small><i style="color:#70aa70">● </i>Online · Level 12 · 22 visits</small></div><button data-visit="Berry">Visit garden</button></div><div class="friend-row"><span>🧑🏼‍🌾</span><div><b>Fern’s Farm</b><small>Level 5 · 9 visits</small></div><button data-visit="Fern">Visit garden</button></div><button class="modal-action" id="tradeBtn">🔄 Trade seeds & pets</button>`);modal.querySelectorAll('[data-visit]').forEach(b=>b.onclick=()=>{toast(`🌻 Visiting ${b.dataset.visit}’s garden... so pretty!`);closeModal()});modal.querySelector('#tradeBtn').onclick=()=>showTrade()}
  function showTrade(){openModal('Friendly seed swap','A little kindness goes a long way 🌱',`<div class="character-card"><div class="character-face">🤝</div><div><b>Trade with a garden friend</b><p>Swap one of your extra seeds for a mystery seed. Fair trades, happy gardens!</p></div></div><div class="offer-row"><div class="offer"><span>🥕</span><b>Your offer</b><small>Carrot-y Potter ×1</small><button id="offerSeed">Offer seed</button></div><div class="offer"><span>🎁</span><b>Their offer</b><small>Mystery seed pack</small><button id="acceptTrade">Accept trade</button></div></div>`);modal.querySelector('#offerSeed').onclick=()=>toast('Carrot-y Potter is ready to trade!');modal.querySelector('#acceptTrade').onclick=()=>{if(!state.seeds.carrot){toast('You need a carrot seed to trade!',true);return}state.seeds.carrot--;const eligible=crops.filter(c=>c.level<=state.level);const got=eligible[Math.floor(Math.random()*eligible.length)];state.seeds[got.id]=(state.seeds[got.id]||0)+1;toast(`Trade complete! You got ${got.emoji} ${got.name}!`);gainXP(5);save();updateUI();showFriends()}}
  function showChallenge(){openModal('🌟 Weekly garden challenge','Grow together, compete for glory!',`<div class="event-banner"><span>🏆 🌱 🥕</span><b>Sunnyvale Harvest Festival</b><p>Harvest crops, discover mutations and help your neighbors. Your personal best: ${state.harvestTotal} crops!</p></div><div class="worker-option"><span>🎯</span><div><b>Harvest 10 crops</b><small>${Math.min(state.harvestTotal,10)} / 10 · Prize: 150 coins</small></div><button id="challengeClaim" ${state.harvestTotal<10?'disabled':''}>${state.harvestTotal>=10?'Claim 150🪙':'Keep going!'}</button></div>`);const btn=modal.querySelector('#challengeClaim');if(state.harvestTotal>=10)btn.onclick=()=>{coins(150);state.harvestTotal=0;toast('🏆 Challenge complete! +150 coins!');save();closeModal()}}
  function showProfile(){openModal('Your garden journal','A little look at everything you’ve grown.',`<div class="character-card"><div class="character-face">🧑‍🌾</div><div><b>Sprout Scout · Gardener level ${state.level}</b><p>Garden keeper since today · ${state.pets.length} garden pals · ${state.workers.length} helpful workers</p></div></div><div class="offer-row"><div class="offer"><span>🧺</span><b>${state.harvestTotal}</b><small>crops harvested</small></div><div class="offer"><span>✨</span><b>${state.mutationsFound}</b><small>mutations found</small></div><div class="offer"><span>🌱</span><b>${Object.values(state.seeds).reduce((a,b)=>a+b,0)}</b><small>seeds in pouch</small></div></div><div class="profile-settings"><div><span class="profile-setting-icon">🚌</span><div><b>Worker notifications</b><small>Show planting, watering and harvest updates</small></div></div><button class="profile-notify-toggle" data-profile-notifications role="switch" aria-checked="${workerNotificationsEnabled()}" title="${workerNotificationsEnabled()?'Worker job notifications on':'Worker job notifications off'}"><span data-profile-notification-label>${workerNotificationsEnabled()?'On':'Off'}</span><i></i></button></div><button class="modal-action" id="resetBtn" style="background:#f4ece8;color:#9b6c5c">Start a fresh garden</button>`);modal.querySelector('[data-profile-notifications]').onclick=()=>setWorkerNotifications(!workerNotificationsEnabled());modal.querySelector('#resetBtn').onclick=()=>{if(confirm('Start a fresh garden? Your saved garden will be reset.')){localStorage.removeItem('garden-life-save');location.reload()}}}
  function plant(index){if(index<0||index>=state.plots)return;const existing=currentCrops().find(c=>c.plot===index);if(existing){if(isReady(existing)){harvest(index);return}if(selectedTool==='water'||selectedTool===null){water(index,existing);return}return}if(selectedTool){toast('Choose an empty garden bed first!',true);return}const type=cropById(state.selected);if((state.seeds[type.id]||0)<1){toast(`No ${type.name} seeds left. Visit the seed shop!`,true);return}ensureWeather();state.seeds[type.id]--;const fertTier=fertiliserTier();const growSeconds=type.time*growthMultiplier()*fertiliserGrowthFactor(fertTier);const crop={id:type.id,plot:index,plantedAt:Date.now(),readyAt:Date.now()+growSeconds*1000,mut:null,weather:{name:state.weather.name,icon:state.weather.icon,mutation:state.weather.mutation,tier:Number(state.weather.tier||1)},fert:fertTier>0,fertTier};state.crops.push(crop);gainXP(3);playEffect('plant');tone(196,.09,.012,'triangle');toast(`${type.emoji} ${type.name} planted! Pop back in ${growSeconds<60?Math.ceil(growSeconds)+' sec':Math.ceil(growSeconds/60)+' min'} 🌱`);if(workerActive('Penny the Planter'))workerToast('👩🏻‍🌾 Penny says: “I’ll plant the rest!”');updateUI();draw();save()}
  function water(index,crop){const hasWateringCan=wateringCanTier()>0;if(!hasWateringCan){toast('Buy a Little Drippy Can from the gear shop to water crops!',true);return}if(crop.watered){toast('This little sprout is already watered! 💧');return}const factor=wateringFactor();crop.readyAt=Date.now()+Math.max(1000,(crop.readyAt-Date.now())*factor);crop.watered=true;state.watered++;gainXP(2);const speed=Math.round((1-factor)*100);toast(`💧 Splash! That crop is growing ${speed}% faster!`);save();updateUI();draw()}
  function harvest(index){const at=state.crops.findIndex(c=>c.plot===index);if(at<0)return;const c=state.crops[at],data=cropById(c.id);if(!isReady(c)){toast(`${data.emoji} Still growing! Give it a little more time 🌱`,true);return}const payout=cropValue(c),mutation=c.mut||payout.mutation;const value=payout.value;state.crops.splice(at,1);state.harvestTotal++;if(mutation||payout.weatherTier>1){state.mutationsFound++;const label=payout.weatherTier>1?`${c.weather?.icon||state.weather.icon||'✨'} ${mutation||c.weather?.mutation||'Weather'} · ${payout.weatherTier}×`:mutation;toast(`${label} ${data.name}! Worth ${value} coins!`)}else toast(`${data.emoji} ${data.name} harvested! +${value} coins`);coins(value);gainXP(10+Math.floor(value/25));if(ownedPet('Sir Hops-a-Lot')&&Math.random()<.2){const found=crops[Math.floor(Math.random()*Math.min(crops.length,state.level+2))];state.seeds[found.id]=(state.seeds[found.id]||0)+1;toast(`🐰 Hops found an extra ${found.name} seed!`)}if(workerActive('Harvest Hank'))workerToast('👨🏼‍🌾 Hank’s on harvest patrol!');updateUI();draw();save()}
  function harvestAll(){const ready=currentCrops().filter(isReady);if(!ready.length){toast('Nothing ready just yet — your crops are growing! 🌱');return}let total=0,maxTier=1;ready.forEach(c=>{const ix=state.crops.indexOf(c),payout=cropValue(c);total+=payout.value;maxTier=Math.max(maxTier,payout.weatherTier);if(c.mut||payout.mutation||payout.weatherTier>1)state.mutationsFound++;state.crops.splice(ix,1);state.harvestTotal++});coins(total);gainXP(ready.length*10+Math.floor(total/25));toast(`🧺 Harvested ${ready.length} crops for ${total} coins${maxTier>1?' · up to '+maxTier+'× mutation':''}!`);updateUI();draw();save()}

  // Soft, toy-like isometric garden illustration rendered entirely in canvas.
  function resize(){const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(2,window.devicePixelRatio||1);width=r.width;height=r.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
  function roundedRect(x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
  function ellipse(x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
  function polygon(points,fill,stroke){ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
  function drawTree(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(3,1,18,6,'#568c53');roundedRect(-3,-24,6,25,3,'#9a7045');ellipse(0,-30,19,22,'#73ac6a');ellipse(-11,-32,12,14,'#80b975');ellipse(9,-40,12,14,'#8cc57e');ellipse(8,-20,9,9,'#68a760');ellipse(-13,-19,3,3,'#f1bd61');ellipse(12,-33,3,3,'#e8a1a4');ctx.restore()}
  function drawFence(x1,y1,x2,y2){ctx.strokeStyle='#ead9ad';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.lineWidth=2;for(let i=0;i<=6;i++){const t=i/6,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;ctx.strokeStyle='#fff0ce';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y-7);ctx.lineTo(x,y+7);ctx.stroke();ctx.strokeStyle='#cfb989';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y-7);ctx.lineTo(x,y+7);ctx.stroke()}}
  function drawHouse(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ellipse(2,9,42,9,'#78a66c66');polygon([[-34,-4],[0,-34],[34,-4],[28,20],[-28,20]],'#fff5d9');polygon([[-39,-5],[0,-43],[39,-5],[30,-1],[0,-31],[-30,-1]],'#dc9274');roundedRect(-7,3,14,17,5,'#a16e52');roundedRect(-24,-5,11,10,3,'#a7d5d1');roundedRect(13,-5,11,10,3,'#a7d5d1');roundedRect(-4,-44,8,16,2,'#bc7d62');ctx.restore()}
  function getGeometry(){const cols=Math.min(state.plots<=30?6:7,7),rows=Math.ceil(state.plots/cols);const tw=Math.min(49,(width-28)/(cols+rows*.52));const th=tw*.48;const totalW=(cols+rows)*tw/2;const x0=width/2, y0=height*.39;return {cols,rows,tw,th,x0,y0,totalW}}
  function tilePos(i,g){const col=i%g.cols,row=Math.floor(i/g.cols);return {x:g.x0+(col-row)*g.tw/2,y:g.y0+(col+row)*g.th/2,col,row}}
  function draw(){if(!ctx||!width)return;anim+=.018;ctx.clearRect(0,0,width,height);const g=getGeometry();
    // Sunny farm sky and layered working-field landscape
    const sky=ctx.createLinearGradient(0,0,0,height*.68);sky.addColorStop(0,'#bfe4ef');sky.addColorStop(.72,'#edf3d2');sky.addColorStop(1,'#d9dfaa');ctx.fillStyle=sky;ctx.fillRect(0,0,width,height*.68);
    // Warm sun and soft clouds
    ellipse(width*.82,height*.13,18,18,'#ffe58a');ellipse(width*.82,height*.13,11,11,'#fff1a8');
    ellipse(width*.17,height*.15,27,7,'#ffffffcf');ellipse(width*.13,height*.145,14,10,'#ffffffe0');ellipse(width*.21,height*.14,17,9,'#ffffffe0');
    ellipse(width*.56,height*.1,22,6,'#ffffffb8');ellipse(width*.53,height*.095,12,8,'#ffffffcf');ellipse(width*.59,height*.095,14,7,'#ffffffcf');
    // Distant rolling fields
    ctx.fillStyle='#8ebd78';ctx.beginPath();ctx.moveTo(0,height*.43);ctx.bezierCurveTo(width*.15,height*.29,width*.29,height*.44,width*.43,height*.34);ctx.bezierCurveTo(width*.61,height*.22,width*.78,height*.42,width,height*.29);ctx.lineTo(width,height*.66);ctx.lineTo(0,height*.66);ctx.fill();
    ctx.fillStyle='#6da05f';ctx.beginPath();ctx.moveTo(0,height*.52);ctx.bezierCurveTo(width*.19,height*.39,width*.38,height*.54,width*.55,height*.43);ctx.bezierCurveTo(width*.73,height*.34,width*.84,height*.48,width,height*.39);ctx.lineTo(width,height*.7);ctx.lineTo(0,height*.7);ctx.fill();
    // Strip-cropped fields in the distance
    ctx.save();ctx.beginPath();ctx.moveTo(0,height*.46);ctx.lineTo(width,height*.35);ctx.lineTo(width,height*.66);ctx.lineTo(0,height*.66);ctx.closePath();ctx.clip();
    for(let i=-2;i<10;i++){const y=height*(.46+i*.025);ctx.strokeStyle=i%3===0?'#d9c56f':'#aaca73';ctx.lineWidth=height*.018;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(width*.35,y-height*.035,width*.65,y+height*.02,width,y-height*.025);ctx.stroke()}ctx.restore();
    // Farm buildings, windmill, and trees
    ctx.fillStyle='#547c4a';ctx.beginPath();ctx.moveTo(0,height*.49);ctx.bezierCurveTo(width*.1,height*.43,width*.18,height*.52,width*.28,height*.48);ctx.lineTo(width*.28,height*.58);ctx.lineTo(0,height*.58);ctx.fill();
    drawHouse(width*.78,height*.48,.56);drawTree(width*.12,height*.51,.78);drawTree(width*.91,height*.49,.7);drawTree(width*.94,height*.58,.58);
    // Red barn and silver silo
    ctx.save();ctx.translate(width*.67,height*.43);ctx.scale(.72,.72);polygon([[-38,-6],[0,-34],[38,-6],[38,24],[-38,24]],'#c7684f','#8f4c3c');polygon([[-44,-7],[0,-42],[44,-7],[36,-2],[0,-31],[-36,-2]],'#a84f3d','#7e3f34');polygon([[-10,24],[-10,5],[0,-3],[10,5],[10,24]],'#f2d9af','#8a5e43');ellipse(0,3,8,11,'#70513e');ctx.restore();
    ctx.save();ctx.translate(width*.71,height*.39);ellipse(0,18,15,5,'#73877566');roundedRect(-10,-15,20,33,7,'#aebbb1','#7d9082');polygon([[-12,-14],[0,-25],[12,-14]],'#bec6bc','#7d9082');ctx.restore();
    for(let i=0;i<13;i++){const x=(i*73+41)%Math.max(width,1),y=height*.46+((i*31)%75);if(x>width*.24&&x<width*.75)continue;ellipse(x,y,2,2,i%2?'#fff5c4':'#f7dfb5')}
    // Workable dirt lane and broad pasture ground around the vegetable patch
    const cx=g.x0,cy=g.y0;
    polygon([[cx-g.totalW*.48,height*.62],[cx-g.totalW*.12,height*.62],[cx-g.totalW*.02,height],[cx-g.totalW*.58,height]],'#d2be88');
    polygon([[cx-g.totalW*.38,height*.63],[cx-g.totalW*.17,height*.63],[cx-g.totalW*.09,height],[cx-g.totalW*.46,height]],'#bcaa78');
    // Tire ruts and scattered gravel
    ctx.strokeStyle='#a79a70';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx-g.totalW*.34,height*.67);ctx.quadraticCurveTo(cx-g.totalW*.29,height*.79,cx-g.totalW*.38,height*.98);ctx.stroke();ctx.beginPath();ctx.moveTo(cx-g.totalW*.22,height*.66);ctx.quadraticCurveTo(cx-g.totalW*.17,height*.79,cx-g.totalW*.25,height*.98);ctx.stroke();
    for(let i=0;i<24;i++){const x=(i*67+31)%width,y=height*(.64+(i*23%30)/100);ellipse(x,y,1.2,0.8,i%3?'#9b925f':'#c3b98c')}
    // Soft ground contact under the whole tilled patch (keeps beds on the floor)
    ellipse(cx+2,cy+g.rows*g.th/2+8,g.totalW*.58,g.rows*g.th*.72,'#6f844a18');
    // Furthest tiles first for crisp isometric overlap
    for(let sum=0;sum<g.cols+g.rows;sum++)for(let row=0;row<g.rows;row++){const col=sum-row,i=row*g.cols+col;if(col<0||col>=g.cols||i>=state.plots)continue;const p=tilePos(i,g),tw=g.tw,th=g.th;const hover=i===hovered;const top=[[p.x,p.y-th/2],[p.x+tw/2,p.y],[p.x,p.y+th/2],[p.x-tw/2,p.y]];
      // Flush soil beds: no raised 3D block, and a subtle low rim only
      polygon(top,hover?'#8f623d':'#98704a',hover?'#fffae0':'#b58b58');
      polygon([[p.x,p.y-th*.34],[p.x+tw*.38,p.y-th*.02],[p.x,p.y+th*.32],[p.x-tw*.38,p.y-th*.02]],hover?'#71533b':'#79583d');
      // Furrows
      for(let k=-1;k<=1;k++){ctx.strokeStyle='#9a7351';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x+k*tw*.12,p.y-th*.17);ctx.lineTo(p.x+k*tw*.12,p.y+th*.17);ctx.stroke()}
      const crop=currentCrops().find(c=>c.plot===i);if(crop){const d=cropById(crop.id),ready=isReady(crop),remain=Math.max(0,(crop.readyAt-Date.now())/(d.time*1000));let stage=ready?3:remain<.3?2:remain<.68?1:0;let bounce=Math.sin(anim*2+i)*1.7;ctx.save();ctx.translate(p.x,p.y-th*.1-bounce);const appearance=cropMutationAndSize(crop);const mutationSize=Number(crop.size||appearance.size||1);ctx.scale(Math.min(2.7,mutationSize),Math.min(2.7,mutationSize));if(stage===0){ellipse(0,0,4,2,'#527745');ctx.strokeStyle='#588d4e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,1);ctx.quadraticCurveTo(-2,-8,-1,-9);ctx.stroke();ellipse(-4,-7,4,2,'#8bc579');ellipse(3,-5,4,2,'#83b872')}else{const n=stage===1?2:stage===2?3:4;for(let j=0;j<n;j++){const angle=(j/n)*Math.PI*2,dx=Math.cos(angle)*5,dy=Math.sin(angle)*2-5;ctx.strokeStyle='#50834a';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(dx,dy);ctx.stroke();ellipse(dx,dy,3.5,2,'#80b974')}ctx.font=`${stage===1?13:stage===2?17:21}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';if(appearance.mutation){const glow={Sunlit:'#fff3a0',Golden:'#ffd45a',Rainbow:'#f1a7ff',Frozen:'#b9efff',Electric:'#ffe45c',Giant:'#b4e56f',Meteor:'#ff9b62',Mythic:'#d8a6ff'}[appearance.mutation];if(glow){ctx.save();ctx.globalAlpha=.38;ellipse(0,-8,9,7,glow);ctx.restore()}}ctx.fillText(d.emoji,0,-8)}if(crop.watered){ctx.font='9px serif';ctx.fillText('💧',8,-12)}if(ready){const badge= appearance.mutation?({'Sunlit':'☀️','Golden':'✨','Rainbow':'🌈','Frozen':'❄️','Electric':'⚡','Giant':'⭐','Meteor':'☄️','Mythic':'🌩️'}[appearance.mutation]||'✨'):'✨';ctx.font='11px serif';ctx.fillText(badge,11,-19+Math.sin(anim*4)*2)}ctx.restore()}
      else if(i===hovered&&!selectedTool){ctx.font='15px serif';ctx.textAlign='center';ctx.fillText(cropById(state.selected).emoji,p.x,p.y-6)}
      if(hover){ctx.strokeStyle='#fff8c7';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(...top[0]);top.slice(1).forEach(v=>ctx.lineTo(...v));ctx.closePath();ctx.stroke()}
    }
    // Wide wooden farm fences around the whole field
    drawFence(Math.max(8,cx-g.totalW*.62),cy+g.rows*g.th*.38,Math.max(8,cx-g.totalW*.25),cy+g.rows*g.th*.68);
    drawFence(Math.min(width-8,cx+g.totalW*.25),cy+g.rows*g.th*.68,Math.min(width-8,cx+g.totalW*.62),cy+g.rows*g.th*.38);
    if(state.decor.includes('Picket fence')){drawFence(cx-g.totalW*.42,cy+g.rows*g.th*.04,cx-g.totalW*.08,cy-g.rows*g.th*.28);drawFence(cx+g.totalW*.08,cy-g.rows*g.th*.28,cx+g.totalW*.42,cy+g.rows*g.th*.04)}
    // Foreground hay bales, watering trough, and a working tractor
    ctx.save();ctx.translate(width*.88,height*.78);roundedRect(-18,-11,36,13,3,'#d9ae52','#b78b39');roundedRect(-14,-8,28,7,2,'#edc95f');ctx.restore();
    ctx.save();ctx.translate(width*.91,height*.82);roundedRect(-18,-11,36,13,3,'#d9ae52','#b78b39');roundedRect(-14,-8,28,7,2,'#edc95f');ctx.restore();
    ctx.save();ctx.translate(width*.09,height*.78);roundedRect(-12,-7,24,14,5,'#b9cfd1','#7d9a9b');ctx.restore();
    ctx.save();ctx.translate(width*.17,height*.79);ellipse(-10,7,8,8,'#4a4a43');ellipse(12,8,6,6,'#4a4a43');roundedRect(-14,-9,20,16,4,'#67a36d','#47764d');polygon([[4,-8],[15,-8],[20,4],[4,4]],'#7fae72');roundedRect(5,-15,8,8,2,'#bce0de','#6f9692');ctx.restore();
    // Decorations, animated butterflies, happy bird
    if(state.decor.includes('Pond & duck')){ellipse(width*.12,height*.77,23,11,'#7fc6bf');ellipse(width*.12,height*.77,17,7,'#a6ddd2');ctx.font='13px serif';ctx.fillText('🦆',width*.12,height*.76)}if(state.decor.includes('Garden gnome')){ctx.font='20px serif';ctx.fillText('🧙',width*.89,height*.77)}if(state.decor.includes('Cozy treehouse')){ctx.font='23px serif';ctx.fillText('🛖',width*.15,height*.55)}if(state.pets.length){const pet=state.pets[0];ctx.font='19px serif';ctx.textAlign='center';ctx.fillText(pet.emoji,width*.16,height*.69+Math.sin(anim*2)*2)}
    if(state.decor.includes('Tulip patch')){ctx.font='13px serif';ctx.fillText('🌷 🌷',width*.85,height*.74)}
  }
  function canvasPoint(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
  function findTile(x,y){const g=getGeometry();let best=-1,dist=Infinity;for(let i=0;i<state.plots;i++){const p=tilePos(i,g),d=Math.abs(x-p.x)/(g.tw/2)+Math.abs(y-p.y)/(g.th/2);if(d<1.3&&d<dist){best=i;dist=d}}return best}
  canvas.addEventListener('pointermove',e=>{const q=canvasPoint(e);const t=findTile(q.x,q.y);if(t!==hovered){hovered=t;draw()}});canvas.addEventListener('pointerleave',()=>{hovered=-1;draw()});canvas.addEventListener('click',e=>{const p=canvasPoint(e);plant(findTile(p.x,p.y))});
  document.getElementById('harvestAll').onclick=harvestAll;document.getElementById('openShop').onclick=catalog;document.getElementById('allItems').onclick=()=>selectedShop==='seeds'?catalog():selectedShop==='pets'?showPets():showGearModal();
  function showGearModal(){openModal('Garden Centre','Watering cans, sprinklers, fertilizer and more.',`<div class="modal-grid">${gear.map(g=>`<div class="catalog-item"><span class="catalog-art">${g.emoji}</span><div class="catalog-info"><b>${g.name}</b><small>${g.desc}</small><button class="catalog-buy" data-gear="${g.name}" ${state.tools.includes(g.name)&&g.name!=='Garden expansion'?'disabled':''}>${state.tools.includes(g.name)&&g.name!=='Garden expansion'?'Owned ✓':`Buy · 🪙 ${g.cost}`}</button></div></div>`).join('')}</div>`);modal.querySelectorAll('[data-gear]').forEach(b=>b.onclick=()=>{const g=gear.find(x=>x.name===b.dataset.gear);buyGear(g);showGearModal()})}
  function showWateringShop(){const cans=gear.filter(g=>/can|sprinkle|sprinkler/i.test(g.name)||/wate/i.test(g.desc));openModal('Garden Centre','A splash of help for every thirsty crop.',`<div class="character-card"><div class="character-face">🚿</div><div><b>Choose your watering gear</b><p>Cans speed up individual crops. Sprinklers help water the whole garden automatically.</p></div></div><div class="modal-grid" style="margin-top:12px">${cans.map(g=>`<div class="catalog-item"><span class="catalog-art">${g.emoji}</span><div class="catalog-info"><b>${g.name}</b><small>${g.desc}</small><button class="catalog-buy" data-watering="${g.name}" ${state.tools.includes(g.name)?'disabled':''}>${state.tools.includes(g.name)?'Owned ✓':`Buy · 🪙 ${g.cost.toLocaleString()}`}</button></div></div>`).join('')}</div>`);modal.querySelectorAll('[data-watering]').forEach(b=>b.onclick=()=>{const g=cans.find(x=>x.name===b.dataset.watering);buyGear(g);showWateringShop()})}
  document.getElementById('haroldBtn').onclick=showPets;document.getElementById('busBtn').onclick=showWorkers;document.getElementById('eventBtn').onclick=showEvent;document.getElementById('visitBtn').onclick=showFriends;document.getElementById('profileBtn').onclick=showProfile;document.getElementById('shopCart').onclick=catalog;document.getElementById('walletMore').onclick=showChallenge;const claimDailyBonus=()=>{if(state.dailyBonus){toast('Your daily garden bonus is already collected 🌻');return}state.dailyBonus=true;coins(50);gainXP(5);toast('🌞 Daily sunshine bonus! +50 coins');save()};document.getElementById('earnCoins').onclick=claimDailyBonus;document.getElementById('topEarnCoins').onclick=e=>{e.stopPropagation();claimDailyBonus()};document.getElementById('topWallet').onclick=showChallenge;
  document.querySelectorAll('.shop-tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.shop-tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');selectedShop=b.dataset.shop;document.getElementById('allItems').textContent=`Browse all ${selectedShop} →`;renderShop()});
  function navAction(panel){document.querySelectorAll('.nav-item,.mobile-nav button').forEach(b=>b.classList.toggle('active',b.dataset.panel===panel));if(panel==='garden')closeModal();else if(panel==='watering')showWateringShop();else if(panel==='pets')showPets();else if(panel==='workers')showWorkers();else if(panel==='decorate')showDecor();else if(panel==='friends')showFriends()}
  document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>navAction(b.dataset.panel));
  document.getElementById('zoomIn').onclick=()=>{scale=Math.min(1.25,scale+.1);document.querySelector('.stage-controls span').textContent=Math.round(scale*100)+'%';canvas.style.transform=`scale(${scale})`;toast('A little closer 🌱')};document.getElementById('zoomOut').onclick=()=>{scale=Math.max(.8,scale-.1);document.querySelector('.stage-controls span').textContent=Math.round(scale*100)+'%';canvas.style.transform=`scale(${scale})`};document.getElementById('centerGarden').onclick=()=>{scale=1;canvas.style.transform='';document.querySelector('.stage-controls span').textContent='100%';toast('Garden centered!')};
  document.querySelector('.edit-name').onclick=()=>{const name=prompt('Give your garden a lovely name:','Sprout Scout’s Garden');if(name){document.querySelector('.garden-heading h1').innerHTML=`${name.replace(/[<>]/g,'')} <span class="edit-name" title="Rename garden">✎</span>`;document.querySelector('.garden-heading h1 .edit-name').onclick=()=>document.querySelector('.edit-name').click();toast('Garden renamed!')}};
  let lastWorkerAt=Date.now(),lastBusTick=Date.now();function tick(){const now=Date.now();ensureWeather();updateWeatherUI();refreshWorkerStatuses();if((activeWorkerCount()||sprinklerTier()>0)&&now-lastWorkerAt>4500){lastWorkerAt=now;const empty=Array.from({length:state.plots},(_,i)=>i).find(i=>!currentCrops().some(c=>c.plot===i)),available=crops.find(c=>(state.seeds[c.id]||0)>0&&c.level<=state.level);if(empty!==undefined&&available&&workerActive('Penny the Planter')){state.seeds[available.id]--;const fertTier=fertiliserTier();const growSeconds=available.time*growthMultiplier()*fertiliserGrowthFactor(fertTier);state.crops.push({id:available.id,plot:empty,plantedAt:now,readyAt:now+growSeconds*1000,mut:null,weather:{name:state.weather.name,icon:state.weather.icon,mutation:state.weather.mutation,tier:Number(state.weather.tier||1)},fert:fertTier>0,fertTier});workerToast(`👩🏻‍🌾 Penny planted ${available.name}!`);save()}if(workerActive('Wally Watercan'))currentCrops().filter(c=>!isReady(c)&&!c.watered).forEach(c=>{const factor=Math.min(wateringCanTier()>0?wateringFactor():.8,sprinklerTier()>0?sprinklerFactor():1);c.readyAt=now+Math.max(1000,(c.readyAt-now)*factor);c.watered=true});if(sprinklerTier()>0)currentCrops().filter(c=>!isReady(c)&&!c.watered).forEach(c=>{const factor=sprinklerFactor();c.readyAt=now+Math.max(1000,(c.readyAt-now)*factor);c.readyAt=now+Math.max(1000,(c.readyAt-now)*factor);c.watered=true});if(workerActive('Harvest Hank'))currentCrops().filter(isReady).forEach(c=>harvest(c.plot))}if(now-lastBusTick>=1000){const elapsed=Math.floor((now-lastBusTick)/1000);busSeconds-=elapsed;lastBusTick+=elapsed*1000;if(busSeconds<=0)busSeconds=180}const m=String(Math.floor(busSeconds/60)).padStart(2,'0'),s=String(busSeconds%60).padStart(2,'0');document.getElementById('busTimer').textContent=`${m}:${s}`;updateUI();draw();requestAnimationFrame(tick)}
  setWorkerNotifications(workerNotificationsEnabled());
  const storedMute=(()=>{try{return localStorage.getItem('garden-life-muted')}catch(_){return null}})();
  ambientMuted=storedMute!==null?storedMute==='true':true;
  const soundBtn=document.getElementById('soundBtn');
  if(soundBtn){soundBtn.dataset.muted=String(ambientMuted);soundBtn.textContent=ambientMuted?'♪':'♫';soundBtn.setAttribute('aria-label',ambientMuted?'Turn music and sound on':'Mute music and sound');soundBtn.title=ambientMuted?'Music & sound off':'Music & sound on'}
  soundBtn.onclick=()=>{setMuted(!ambientMuted);toast(ambientMuted?'Garden music & sounds muted 🔇':'Relaxing garden music on 🌿')};
  const activateAudio=()=>{if(!ambientMuted&&audioCtx&&audioCtx.state==='suspended')ensureAudio();document.removeEventListener('pointerdown',activateAudio);document.removeEventListener('keydown',activateAudio)};
  document.addEventListener('pointerdown',activateAudio,{once:true});document.addEventListener('keydown',activateAudio,{once:true});
  window.addEventListener('resize',resize);document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});resize();updateUI();tick();
})();
