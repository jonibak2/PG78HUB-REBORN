const birthdays=[{name:'Андрей',month:11,day:1,avatar:'andrew.png'},{name:'Жонич',month:11,day:12,avatar:'jonibak.png'},{name:'Настя',month:12,day:5,avatar:'nastya.png'},{name:'Эристorem',month:1,day:16,avatar:'eristorem.png'},{name:'Моринок',month:2,day:4,avatar:'morinok.png'},{name:'Хома',month:3,day:23,avatar:'homa.png'},{name:'Моди',month:4,day:29,avatar:'modie.png'},{name:'Пашок',month:5,day:7,avatar:'pasha.png'},{name:'Энд',month:5,day:28,avatar:'fayko.jpg'},{name:'Аня',month:7,day:4,avatar:'anya.png'},{name:'Стасик',month:7,day:22,avatar:'nicech.png'},{name:'Ника',month:8,day:18,avatar:'nika.png'},{name:'PG78',month:9,day:12,avatar:'pg78.jpg'},{name:'Костя',month:9,day:26,avatar:'kostya.png'},{name:'Ержан',month:10,day:19,avatar:'erzhan.png'},{name:'Драгоман',month:10,day:26,avatar:'dragoman.png'}];
const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jerusalem',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(p=>[p.type,p.value]));
const today=Date.UTC(+parts.year,+parts.month-1,+parts.day);
const next=birthdays.map(b=>{let date=Date.UTC(+parts.year,b.month-1,b.day);if(date<today)date=Date.UTC(+parts.year+1,b.month-1,b.day);return {...b,date,days:Math.round((date-today)/86400000)}}).sort((a,b)=>a.date-b.date)[0];
document.querySelector('#birthday-person').href=`calendar.html?year=${new Date(next.date).getUTCFullYear()}&month=${next.month}&day=${next.day}`;
document.querySelector('#birthday-name').textContent=next.name;document.querySelector('#birthday-avatar').src='assets/pgCALENDAR/'+next.avatar;document.querySelector('#birthday-avatar').alt=next.name;document.querySelector('#birthday-date').textContent=new Date(next.date).toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'});document.querySelector('#birthday-count').textContent=next.days===0?'Сегодня! Поздравляем!':'До дня рождения: '+next.days+' дн.';

const peopleAlbum=document.querySelector('#calendar-people');
for(const person of birthdays.filter(person=>person.name!=='PG78').sort((a,b)=>a.month-b.month||a.day-b.day)){
  const figure=document.createElement('figure');
  const avatar=document.createElement('img');
  const caption=document.createElement('figcaption');
  avatar.src='assets/pgCALENDAR/'+person.avatar;
  avatar.alt=person.name;
  avatar.loading='lazy';
  caption.textContent=person.name;
  figure.append(avatar,caption);
  peopleAlbum.append(figure);
}

document.querySelector('#copy-banner').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('<a href="https://jonibak2.github.io/PG78HUB-REBORN/"> PG78 — место встречи своих </a>');status.textContent='HTML скопирован!'}catch{status.textContent='PG78: jonibak2.github.io/PG78HUB-REBORN/'}});

const radioButton=document.querySelector('#open-radio');
const radioAudio=document.querySelector('#radio-audio');
const radioStatus=document.querySelector('#radio-status');
radioAudio.volume=0.3;
radioButton.addEventListener('click',async()=>{
  if(!radioAudio.paused){radioAudio.pause();return}
  radioStatus.textContent='ЗАГРУЗКА...';
  try{await radioAudio.play()}catch{radioStatus.textContent='НЕ УДАЛОСЬ ВКЛЮЧИТЬ'}
});
radioAudio.addEventListener('play',()=>{radioButton.setAttribute('aria-pressed','true');radioStatus.textContent='ИГРАЕТ · НАЖМИ, ЧТОБЫ ВЫКЛЮЧИТЬ'});
radioAudio.addEventListener('pause',()=>{radioButton.setAttribute('aria-pressed','false');radioStatus.textContent='НАЖМИ, ЧТОБЫ ВКЛЮЧИТЬ'});
radioAudio.addEventListener('error',()=>{radioButton.setAttribute('aria-pressed','false');radioStatus.textContent='НЕ УДАЛОСЬ ЗАГРУЗИТЬ ЗВУК'});

const pga23Video=document.querySelector('#pga23-video');
const pga23Player=document.querySelector('.retro-player');
const pga23Toggle=document.querySelector('#pga23-toggle');
const pga23Progress=document.querySelector('#pga23-progress');
const pga23Time=document.querySelector('#pga23-time');
const pga23Volume=document.querySelector('#pga23-volume');
const pga23Fullscreen=document.querySelector('#pga23-fullscreen');
pga23Video.volume=0.7;

function formatVideoTime(seconds){
  if(!Number.isFinite(seconds))return '0:00';
  const total=Math.floor(seconds);
  return Math.floor(total/60)+':'+String(total%60).padStart(2,'0');
}

function updatePga23Player(){
  const duration=Number.isFinite(pga23Video.duration)?pga23Video.duration:0;
  pga23Progress.disabled=!duration;
  pga23Progress.value=duration?Math.round(pga23Video.currentTime/duration*1000):0;
  pga23Time.textContent=formatVideoTime(pga23Video.currentTime)+' / '+formatVideoTime(duration);
  pga23Toggle.classList.toggle('is-playing',!pga23Video.paused);
  pga23Toggle.setAttribute('aria-label',pga23Video.paused?'Воспроизвести видео':'Пауза');
  pga23Volume.value=Math.round(pga23Video.volume*100);
}

async function togglePga23Player(){
  if(!pga23Video.paused){pga23Video.pause();return}
  try{await pga23Video.play()}catch{pga23Time.textContent='Ошибка видео'}
}

pga23Toggle.addEventListener('click',togglePga23Player);
pga23Video.addEventListener('click',togglePga23Player);
pga23Volume.addEventListener('input',()=>{pga23Video.volume=Number(pga23Volume.value)/100;pga23Video.muted=pga23Video.volume===0;updatePga23Player()});
pga23Progress.addEventListener('input',()=>{if(Number.isFinite(pga23Video.duration))pga23Video.currentTime=pga23Progress.value/1000*pga23Video.duration});
function updatePga23Fullscreen(){
  const active=document.fullscreenElement===pga23Player||Boolean(pga23Video.webkitDisplayingFullscreen);
  pga23Fullscreen.classList.toggle('is-fullscreen',active);
  pga23Fullscreen.setAttribute('aria-pressed',String(active));
  pga23Fullscreen.setAttribute('aria-label',active?'Выйти из полноэкранного режима':'На весь экран');
}
pga23Fullscreen.addEventListener('click',async()=>{
  try{
    if(document.fullscreenElement===pga23Player)await document.exitFullscreen();
    else if(pga23Player.requestFullscreen)await pga23Player.requestFullscreen();
    else if(pga23Video.webkitEnterFullscreen)pga23Video.webkitEnterFullscreen();
  }catch{}
  updatePga23Fullscreen();
});
document.addEventListener('fullscreenchange',updatePga23Fullscreen);
pga23Video.addEventListener('webkitbeginfullscreen',updatePga23Fullscreen);
pga23Video.addEventListener('webkitendfullscreen',updatePga23Fullscreen);
if(!pga23Player.requestFullscreen&&!pga23Video.webkitEnterFullscreen)pga23Fullscreen.disabled=true;
for(const event of ['loadedmetadata','durationchange','timeupdate','play','pause','ended','volumechange'])pga23Video.addEventListener(event,updatePga23Player);
pga23Video.addEventListener('error',()=>{pga23Time.textContent='Ошибка видео'});
updatePga23Player();
updatePga23Fullscreen();
