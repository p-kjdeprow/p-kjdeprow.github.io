const stops = [
  ['Tokyo',2,692,118,'Days 2–4 and return connection on day 12',0,-58],
  ['Naha',5,160,602,'Days 5–7',65,-6],
  ['Kerama Islands',6,144,602,'Day 6',-8,-58],
  ['Osaka',7,506,167,'Days 7–9, 11–12',55,39],
  ['Kyoto',8,519,153,'Day 8',0,-53],
  ['Hiroshima',10,371,184,'Day 10',-57,-54],
  ['Miyajima',11,365,193,'Day 11',-42,53]
];
const stays = [
  ['Tokyo','Hotel Tavinos Asakusa','June 4–7','A short walk to Sensō-ji for lanterns at night and snacks in the morning.','https://hoteltavinos.com/en/asakusa/'],
  ['Naha','Hotel Art Stay Naha Kokusai-Dori','June 7–9','Five minutes on foot from Miebashi Station.','https://www.resorts.co.jp/artstaynaha/rooms'],
  ['Osaka','APA Hotel Namba Ekihigashi','June 9–12 & 13–14','Our base for Kyoto and Universal, with Dōtonbori close by for late-night eats.','https://www.google.com/maps/search/?api=1&query=APA+Hotel+Namba+Ekihigashi'],
  ['Hiroshima','Mitsui Garden Hotel Hiroshima','June 12–13','Near Peace Memorial Park, with a night here before our island ferry.','https://www.gardenhotels.co.jp/hiroshima/eng/']
];
const select = selector => document.querySelector(selector);
const departure = Date.parse('2027-06-03T07:40:00-05:00');
const digits = document.querySelectorAll('[role=timer] b');
function tick() {
  const seconds = Math.max(0, Math.ceil((departure - Date.now()) / 1000));
  const remaining = [Math.floor(seconds/86400), Math.floor(seconds/3600)%24,
                     Math.floor(seconds/60)%60, seconds%60];
  remaining.forEach((value,i) => {
    digits[i].textContent = String(value).padStart(2,'0');
  });
  if (seconds) setTimeout(tick, 1000 - Date.now()%1000);
  else select('.clock').textContent = 'Japan, June 2027';
}
tick();

const photos = ['Wing at sunset','Kaminarimon, Asakusa','Shibuya Crossing',
  'teamLab Borderless','Kokusai Street','Kerama Islands','Dōtonbori',
  'Fushimi Inari','Super Nintendo World','Atomic Bomb Dome',
  'Itsukushima Shrine','Kansai International Airport'];
const nights = [0,1,1,1,2,2,3,3,3,4,3,0];
const threads = [
  [
    "https://www.reddit.com/r/JapanTravelTips/comments/1yrusgp/",
    "https://www.reddit.com/r/TokyoTravel/comments/1sj6y7i/"
  ],
  [
    "https://www.reddit.com/r/JapanTravel/comments/1uhehim/",
    "https://www.reddit.com/r/TokyoTravel/comments/1rhhq52/"
  ],
  [
    "https://www.reddit.com/r/JapanTravelTips/comments/1xf3ntn/",
    "https://www.reddit.com/r/JapaneseFood/comments/1rv3h48/"
  ],
  [
    "https://www.reddit.com/r/JapanTravelTips/comments/1rc3yzb/",
    "https://www.reddit.com/r/okinawa/comments/1xdjzea/"
  ],
  [
    "https://www.reddit.com/r/scuba/comments/1st8skm/",
    "https://www.reddit.com/r/okinawa/comments/1pnzhv9/"
  ],
  [
    "https://www.reddit.com/r/OsakaTravel/comments/1y1x8zu/",
    "https://www.reddit.com/r/FilipinoTravel/comments/1rsl35t/"
  ],
  [
    "https://www.reddit.com/r/KyotoTravel/comments/1y3y9pl/",
    "https://www.reddit.com/r/KyotoTravel/comments/1tilhcz/"
  ],
  [
    "https://www.reddit.com/r/universalstudios/comments/1rj1hin/",
    "https://www.reddit.com/r/usj/comments/1q6cjl9/"
  ],
  [
    "https://www.reddit.com/r/JapanTravelTips/comments/1tnrc9c/",
    "https://www.reddit.com/r/JapanTravelTips/comments/1szkb93/"
  ],
  [
    "https://www.reddit.com/r/JapanTravelTips/comments/1r8708q/",
    "https://www.reddit.com/r/JapaneseFood/comments/1s7d0o8/"
  ],
  [
    "https://www.reddit.com/r/OsakaTravel/comments/1sq59jw/",
    "https://www.reddit.com/r/ExploreJapanDaily/comments/1ysm9yg/"
  ]
];
const plans = [
  ['St. Louis → Tokyo','Overnight flight','Fly to Toronto, then take the overnight flight to Narita. We land on Friday afternoon.'],
  ['Tokyo · Asakusa','Sensō-ji','After the train from Narita and check-in, walk through Kaminarimon to the temple grounds if we have the energy.','https://www.senso-ji.jp/english/',
    'Kaminarimon','From the lantern, follow the riverside path from Azuma Bridge for views of Tokyo Skytree.',
    'Delica Paku Paku','Onigiri or a takeaway bento for the river walk.','デリカぱくぱく 浅草店'],
  ['Harajuku & Shibuya','Shibuya Sky','See the crossing from above at sunset. Reserve ahead.','https://www.shibuya-scramble-square.com/sky/ticket/',
    'Meiji Jingu','Start at the shrine, then walk through Harajuku to Nintendo Tokyo and the Pokémon Center in Shibuya PARCO.',
    'uzna omom','Rice flour soufflé pancakes on a side street off Cat Street.','uzna omom Harajuku','https://www.meijijingu.or.jp/en/'],
  ['Akihabara & Azabudai','teamLab Borderless','Explore the light installations at Azabudai Hills. Choose a timed entry.','https://www.teamlab.art/e/tokyo/',
    'Akihabara arcades','Start with Nakamise’s cake stalls in Asakusa, then head to Akihabara for rhythm games and retro consoles.',
    'Akihabara Caligari','Akiba Mori curry with fried chicken, eggplant and quail eggs.','カリガリ 秋葉原'],
  ['Tokyo → Naha','Makishi Public Market','Browse the fish counters downstairs and the small restaurants upstairs.','',
    'Kokusai Street','Ride the monorail to Miebashi. From there it’s a five-minute walk to Art Stay. Drop our bags and walk through Heiwa Dori to the pottery shops on Tsuboya Yachimun Street.',
    'Kenpa no Subaya','Okinawa soba with pork ribs. A lunch detour to Omoromachi if we land early enough.','けんぱーのすばや 那覇'],
  ['Kerama Islands','Kerama reefs','Look for sea turtles over the coral. The crew picks the sites based on conditions.','https://visitokinawajapan.com/travel-inspiration/okinawa-diving-guide/',
    'Boat dives from Naha','Confirm the proposed 6:30 a.m. pickup at Art Stay with GOLD on June 7. Pack lunch for two guided dives and an optional third. If the boat stays in port, visit Shuri and the prefectural museum.',
    'Kokusai Dori Yatai Mura','After the boat, look for goya champuru, a stir-fry of bitter melon, tofu and egg, at the food stalls.','国際通り屋台村 那覇','https://gold-dive.com/'],
  ['Naha → Osaka','Dōtonbori','Take the airport train to Namba. If it’s not too late after check-in, walk along the canal to the Glico sign at Ebisubashi Bridge.','',
    'Shurijo Castle Park','Explore the gates and stone paths before leaving Naha. Keep the post-dive interval clear before the evening flight.',
    'Takoyaki Juhachiban','Order a tray of takoyaki topped with crunchy tempura crumbs to share.','たこ焼き 十八番 道頓堀店','https://oki-park.jp/shurijo/en/'],
  ['Kyoto','Fushimi Inari','Follow the torii trail uphill. We may catch the rice planting ceremony if the shrine confirms it.','https://inari.jp/rite/?month=6%E6%9C%88',
    'Kiyomizu-dera','Take the train from Osaka. Walk down Sannenzaka and Ninenzaka from the temple and save Gion for dinner.',
    'Okaru','Curry udon in Gion before the train back to Namba.','おかる 祇園 京都','https://www.kiyomizudera.or.jp/en/'],
  ['Universal Studios Japan','Super Nintendo World','Look for an area entry slot that gives us time for Mine Cart Madness and Yoshi’s Adventure.','https://www.usj.co.jp/web/en/us/areas/super-nintendo-world/',
    'Mario Kart','Ride through Bowser’s Castle, then explore the rest of the park. The Flying Dinosaur is on the list.',
    '551 Horai','Steamed pork buns at Universal CityWalk after leaving the park, on the way to the station.','551 Horai Universal City Osaka','https://www.usj.co.jp/web/en/us/attractions/mario-kart-koopas-challenge'],
  ['Hiroshima','Peace Memorial Park','Take the bullet train west. Leave time for the cenotaph, Children’s Peace Monument and Atomic Bomb Dome.','https://www.japan-guide.com/e/e3400.html',
    'Peace Memorial Museum','Spend the afternoon with the exhibits and personal accounts, then walk along the river toward Hondori.',
    'Okonomimura','Pick a counter with two open stools and order Hiroshima-style okonomiyaki layered with noodles and cabbage.','Okonomimura Hiroshima','https://hpmmuseum.jp/?lang=eng'],
  ['Miyajima → Osaka','Itsukushima Shrine','Ferry across from Miyajimaguchi. Check the tide before walking out toward the great torii.','https://www.japan.travel/en/world-heritage/itsukushima-shinto-shrine/',
    'Daishō-in','Walk the temple steps. If it’s clear, take the ropeway toward Mount Misen. Return via Hiroshima for one last night in Osaka.',
    'Kakiya','Try the fried oysters on Omotesando. Save room for a maple-shaped momiji manjū on the walk back.','Kakiya Miyajima'],
  ['Osaka → St. Louis','Kuromon Market','Have breakfast near the market and browse the seafood stalls before leaving the hotel around 10 a.m.','https://www.japan-guide.com/e/e4031.html',
    'Kansai Airport','Take the airport train from Nankai Namba to Kansai. Check whether our bags are tagged through to St. Louis. Both Tokyo flights use Haneda.',
    'Matsuya','A quick Japanese breakfast set with rice and miso soup if the market is still closed.','松屋 なんば 大阪','https://www.japan-guide.com/e/e2033.html']
];

const photo = key => 'japan/'+key+'.webp';
const maps = name => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name);
const date = i => ['Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i%7]+', June '+(i+3);
function pick(type,name,description,key,url,thread){
  return `<div class="pick">
    <a href="${url}" target="_blank" rel="noopener">
      <img loading="lazy" src="${photo(key)}" alt="${name}">
      <small>${type}</small><h3>${name} ↗</h3>
    </a>
    <p>${description}</p>
    ${thread ? `<a class="source" href="${thread}" target="_blank" rel="noopener">Reddit discussion ↗</a>` : ''}
  </div>`;
}
const flights = {
  1: {
    summary: 'St. Louis to Tokyo via Toronto',
    legs: [
      ['Air Canada AC1574', 'St. Louis 7:40 am', 'Toronto 10:39 am'],
      ['Air Canada AC9', 'Toronto 1:25 pm', 'Narita 3:50 pm · June 4']
    ],
    note: '2 hr 46 min in Toronto. Total travel time 18 hr 10 min.'
  },
  5: {
    summary: 'Haneda to Naha · 9:10 am departure',
    legs: [['ANA NH995', 'Haneda 9:10 am', 'Naha 11:50 am']],
    note: 'Leave Tavinos around 6 am for the train from Asakusa to Haneda.'
  },
  7: {
    summary: 'Naha to Kansai · 6:20 pm departure',
    legs: [['Jetstar GK358', 'Naha 6:20 pm', 'Kansai 8:25 pm']],
    note: 'Confirm the post-dive interval first. Collect bags at Art Stay and ride the monorail from Miebashi to reach Naha Airport by 4:20 pm.'
  },
  12: {
    summary: 'Kansai to St. Louis via Haneda and Toronto',
    legs: [
      ['ANA NH3824 · Star Flyer', 'Kansai 2:15 pm', 'Haneda 3:40 pm'],
      ['Air Canada AC2', 'Haneda 6:05 pm', 'Toronto 5:30 pm'],
      ['Air Canada AC1579', 'Toronto 8:25 pm', 'St. Louis 9:40 pm']
    ],
    note: '2 hr 25 min at Haneda and 2 hr 55 min in Toronto. All three flights arrive June 14. Total travel time 21 hr 25 min.'
  }
};
function flightDetails(day) {
  if (!flights[day]) return '';
  const {summary, legs, note} = flights[day];
  return `<details class="connections">
    <summary>Proposed flights · ${summary}</summary>
    <small>Local times · Not booked</small>
    ${legs.map(([flight, from, to]) => `<div><strong>${flight}</strong><span>${from} → ${to}</span></div>`).join('')}
    <p>${note}</p>
  </details>`;
}

plans.forEach(([place,sight,detail,url,activity,todo,food,order,query,info],i)=>{
  const day = i+1;
  const hotel = nights[i];
  const [city,name,dates,note,site] = stays[hotel-1] || [];
  const room = hotel ? `<a class="room" href="${site}" target="_blank" rel="noopener">
    <img loading="lazy" src="${photo('h'+hotel)}" alt="Room at ${name}">
    <div><small>Hotel option · ${city} · ${dates}</small><strong>${name} ↗</strong></div></a>` : '';
  const swap = [2,5,10,12].includes(day);
  const extra = 'p'+(i-1);
  const main = 'day'+day;
  select('#days').insertAdjacentHTML('beforeend',`
    <article id="day${day}">
      <div class="headline"><div><small>Day ${day} &nbsp; / &nbsp; ${date(i)}</small><h2>${place}</h2></div>${room}</div>
      ${i===0 ? `<div class="flight"><img src="${photo(main)}" alt="Airplane wing at sunset"><p>${detail}</p></div>` :
      `<div class="picks">
        ${pick('Must see',sight,detail,swap?extra:main,url||maps(sight+' Japan'),threads[i-1][0])}
        ${pick('Things to do',activity,todo,swap?main:extra,info||maps(activity+' Japan'))}
        ${pick('Must try',food,order,'p'+(day===12?22:i+10),maps(query),threads[i-1][1])}
      </div>`}
      ${flightDetails(day)}
    </article>`);
});

// The numbers are indices into stops. Day trips include the ride back.
const routes = [[0],[0],[0],[0],[0,1],[1,2,1],[1,3],[3,4,3],[3],[3,5],[5,6,5,3],[3,0]];
const focus = [0,0,0,0,1,2,3,4,3,5,6,0];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let playing = !reduced.matches;
let visible = false;
let timer;
stops.forEach(([city,day,x,y,dates,dx,dy],id)=>{
  select('.map').insertAdjacentHTML('beforeend',`
    <i style="left:${x/8}%;top:${y/6.5}%"></i>
    <button aria-label="${city}, ${dates}" style="left:${(x+dx)/8}%;top:${(y+dy)/6.5}%">${city}</button>`);
  select('.map button:last-child').onclick = () => choose(day-1);
});
plans.forEach(([place],i)=>{
  select('#dates').insertAdjacentHTML('beforeend',`<button aria-label="${date(i)}, ${place}">${i+3}</button>`);
  select('#dates button:last-child').onclick = () => choose(i);
});
const travel = [
  'Proposed departure at 7:40 am via Toronto','Narita at 3:50 pm, then the train to Asakusa','Tokyo · Meiji Jingu to Shibuya Sky',
  'Tokyo · Arcades and teamLab Borderless','ANA NH995 · Haneda to Naha, then Art Stay','Proposed pickup at Art Stay, boat from Naha',
  'Jetstar GK358 · Kansai at 8:25 pm, then Namba','Day trip by train from Osaka','Osaka · Train to Universal City',
  'Shinkansen from Shin-Osaka','Island ferry, then Shinkansen from Hiroshima','Kansai → Haneda → Toronto → St. Louis'
];
function show(i){
  select('#travel').textContent=travel[i];
  current=i;
  select('#scene').src=photo('day'+(i+1));
  select('#scene').alt=photos[i];
  select('#where').textContent=plans[i][0];
  select('#when').textContent='Day '+(i+1)+' / '+date(i);
  select('#jump').href='#day'+(i+1);
  select('#jump').textContent='View day '+(i+1)+' ↓';
  document.querySelectorAll('#dates button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  document.querySelectorAll('.map button').forEach((b,j)=>b.setAttribute('aria-pressed',j===focus[i]));
  const [,,x,y]=stops[focus[i]];
  select('#pin').setAttribute('cx',x);
  select('#pin').setAttribute('cy',y);
  const path = routes[i].map((stop,j)=>{
    const [,,x,y]=stops[stop];
    const command = !j?'M':i===4?'Q610 518 ':i===6?'Q530 465 ':i===11?'Q610 225 ':'L';
    return command+x+' '+y;
  }).join(' ');
  select('#leg').setAttribute('d',path);
}
function sync(){
  clearInterval(timer);
  select('#play').textContent=playing?'Ⅱ':'▶';
  select('#play').setAttribute('aria-label',playing?'Pause timeline':'Play timeline');
  if(visible && playing && !document.hidden) timer=setInterval(()=>show((current+1)%plans.length),4200);
}
function choose(i){
  playing=false;
  show(i);
  sync();
}
select('#play').onclick=()=>{playing=!playing;sync()};
select('#jump').onclick=()=>choose(current);
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  sync();
}).observe(select('.map'));
document.addEventListener('visibilitychange',sync);
show(0);
sync();
