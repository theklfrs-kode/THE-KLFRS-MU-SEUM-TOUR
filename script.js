const exhibits = [
  {name:'The Rosetta Stone', room:'Room 4 — Egyptian sculpture, ground floor', why:'The master key of translation: three scripts, one message, the original decoder ring for THE GREAT UNMAPPING.', note:'Begin here because every ritual needs a language system and every language system needs to be broken open.'},
  {name:'Colossal bust of Ramesses II', room:'Room 4 — Egyptian sculpture', why:'A monarch reduced to a fragment, still transmitting authority across millennia.', note:'Stand before the stone face and consider whether permanence is just propaganda with better masonry.'},
  {name:'Assyrian lion hunt reliefs', room:'Room 10a — Assyria', why:'Royal violence, staged spectacle, power as theatre: a very old version of the press release.', note:'A reminder that civilisation often announces itself by arranging fear into panels.'},
  {name:'Black Obelisk of Shalmaneser III', room:'Room 6 — Assyrian sculpture', why:'A vertical archive: tribute, procession, hierarchy and line-work carved into black stone.', note:'The obelisk is a road sign for empire. Read it from bottom to top like a corrupted route map.'},
  {name:'Hoa Hakananaiʻa', room:'Room 24 — Living and Dying', why:'The hidden or stolen friend: watcher, threshold figure, displaced signal stone.', note:'A KLFRS alignment point for exile, return, memory and contested sacred geography.'},
  {name:'The Enlightenment Gallery', room:'Room 1 — Enlightenment', why:'A museum inside the museum: classification, cabinets, empire, curiosity and the illusion of knowing.', note:'Pass through like a sceptic. Every label is a tiny map pretending not to be a map.'},
  {name:'The Lindow Man', room:'Room 50 — Britain and Europe 800 BC–AD 43', why:'Bog body, sacrifice, preservation, folk horror: the peat archive speaks.', note:'A useful reminder that the land keeps receipts.'},
  {name:'Mold Gold Cape', room:'Room 51 — Europe and Middle East 3000–800 BC', why:'Ceremonial gold armour for the body as signal tower.', note:'Imagine it not as clothing but as wearable sunlight for a prehistoric rite.'},
  {name:'Nebra Sky Disc', room:'Usually represented through Bronze Age sky-disc material and interpretation; check current display', why:'Cosmic mapping, lunar arithmetic and bronze-age astronomy: the sky reduced to a portable diagram.', note:'If not on display, treat this stop as a ghost object: the missing exhibit is still part of the route.'},
  {name:'Sutton Hoo helmet', room:'Room 41 — Sutton Hoo and Europe AD 300–1100', why:'A reconstructed face from fragments, the warrior-mask of English dream archaeology.', note:'The ideal KLFRS object: broken, reassembled, mythic, half historical and half broadcast from the soil.'},
  {name:'Sutton Hoo ship burial treasures', room:'Room 41 — Sutton Hoo and Europe AD 300–1100', why:'A buried vessel without the body of the ship: absence doing most of the work.', note:'Here the route becomes a funeral procession for something that has already sailed.'},
  {name:'Lewis Chessmen', room:'Room 40 — Medieval Europe', why:'Tiny anxious rulers trapped in a strategy game; power made portable and comic.', note:'The bishops look like they have seen THE K-LINE and do not wish to discuss it.'},
  {name:'The Lycurgus Cup', room:'Room 41 or nearby medieval/late antique display; check current case', why:'A colour-changing vessel: matter behaving differently according to the light.', note:'A perfect object for ontological agnostics. Is it red? Is it green? Stand somewhere else.'},
  {name:'The Royal Game of Ur', room:'Room 56 — Mesopotamia 6000–1500 BC', why:'The ancient race game: movement, chance, squares, rules, destiny.', note:'The pilgrim and the counter are the same thing. Throw, move, wait, repeat.'},
  {name:'Standard of Ur', room:'Room 56 — Mesopotamia 6000–1500 BC', why:'War and peace split into two panels: the original double A-side.', note:'Study it as an album sleeve from a city that invented civilisation and regretted it immediately.'},
  {name:'Queen’s Lyre from Ur', room:'Room 56 — Mesopotamia 6000–1500 BC', why:'Music, death, animal-headed glamour and ritual performance from the royal cemetery.', note:'The sound is gone. The instrument remains. Very KLFRS.'},
  {name:'Cuneiform tablets', room:'Room 55 or 56 — Mesopotamia', why:'Administration, omen, poem, debt: the first hard drives were clay.', note:'The line begins when someone scratches a mark and expects the future to obey it.'},
  {name:'The Flood Tablet', room:'Room 55 — Mesopotamia', why:'A deluge story in baked clay: apocalypse as archived text.', note:'Find the old flood beneath the newer flood. Every myth has sediment.'},
  {name:'Oxus Treasure', room:'Room 52 — Ancient Iran', why:'Gold animals, votive plaques, ritual wealth and road-trade glitter from the edge of empire.', note:'This is treasure as transmission: small bright signals carried across difficult ground.'},
  {name:'Parthenon sculptures', room:'Rooms 18, 18a and 18b — Greece: Parthenon', why:'Fragments of an absent temple: beauty, argument, displacement and the politics of return.', note:'The space around them is part of the object. The argument is part of the display.'},
  {name:'Nereid Monument', room:'Room 17 — Greece: Lycia', why:'A tomb built like a temple, with sea-nymphs moving across stone.', note:'Good for thinking about memorials that refuse to sit still.'},
  {name:'Portland Vase', room:'Room 70 — Roman Empire', why:'Blue-black glass, mythic figures, smashed and repaired: a vessel that has survived its own ending.', note:'A supreme object of reassembly. The crack is not damage. The crack is biography.'},
  {name:'The Waddesdon Bequest Holy Thorn Reliquary', room:'Room 2a — Waddesdon Bequest', why:'A tiny theatre of gold, relic, belief and devotional engineering.', note:'End here with concentrated sacred nonsense: the whole museum shrunk into a glittering portal.'}
];

const KEY = 'klfrs-bm-v1';
let state = JSON.parse(localStorage.getItem(KEY) || '{}');
const list = document.getElementById('exhibitList');
const template = document.getElementById('cardTemplate');
const count = document.getElementById('count');
const barFill = document.getElementById('barFill');
const search = document.getElementById('search');

function save(){ localStorage.setItem(KEY, JSON.stringify(state)); updateProgress(); }
function updateProgress(){
  const visited = exhibits.filter((_,i)=>state[`visited-${i}`]).length;
  count.textContent = visited;
  barFill.style.width = `${visited / exhibits.length * 100}%`;
}
function render(){
  const q = search.value.toLowerCase().trim();
  list.innerHTML = '';
  exhibits.forEach((exhibit, i)=>{
    const hay = `${exhibit.name} ${exhibit.room} ${exhibit.why} ${exhibit.note}`.toLowerCase();
    if(q && !hay.includes(q)) return;
    const node = template.content.cloneNode(true);
    node.querySelector('.order').textContent = String(i+1).padStart(2,'0');
    node.querySelector('h3').textContent = exhibit.name;
    node.querySelector('.location').textContent = exhibit.room;
    node.querySelector('.why').textContent = exhibit.why;
    node.querySelector('.note').textContent = exhibit.note;
    const checkbox = node.querySelector('input[type=checkbox]');
    checkbox.checked = !!state[`visited-${i}`];
    checkbox.addEventListener('change', e=>{ state[`visited-${i}`] = e.target.checked; save(); });
    const img = node.querySelector('.preview');
    const clear = node.querySelector('.clearPhoto');
    if(state[`photo-${i}`]){ img.src = state[`photo-${i}`]; img.style.display='block'; clear.style.display='inline-block'; }
    node.querySelector('.photoInput').addEventListener('change', e=>{
      const file = e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = () => { state[`photo-${i}`] = reader.result; save(); render(); };
      reader.readAsDataURL(file);
    });
    clear.addEventListener('click', ()=>{ delete state[`photo-${i}`]; save(); render(); });
    list.appendChild(node);
  });
  updateProgress();
}
search.addEventListener('input', render);
document.getElementById('resetBtn').addEventListener('click', ()=>{
  if(confirm('Reset all visited ticks and saved photos?')){ state = {}; save(); render(); }
});
render();

if('serviceWorker' in navigator){
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
