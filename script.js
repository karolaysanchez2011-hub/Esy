const RES_KEY = 'esi_reservas_v3';
const MOOD_KEY = 'esi_moods_v3';

// DOM
const btnReserveMain = document.getElementById('btnReserveMain');
const btnMyMoment = document.getElementById('btnMyMoment');
const btnRelaxMain = document.getElementById('btnRelaxMain');
const searchMall = document.getElementById('searchMall');
const mallList = document.getElementById('mallList');
const selectedCenter = document.getElementById('selectedCenter');
const resDate = document.getElementById('resDate');
const resTime = document.getElementById('resTime');
const resDuration = document.getElementById('resDuration');
const confirmReserve = document.getElementById('confirmReserve');
const clearSelection = document.getElementById('clearSelection');
const clearAll = document.getElementById('clearAll');
const reservationsList = document.getElementById('reservationsList');
const audioUrl = document.getElementById('audioUrl');
const loadUrlBtn = document.getElementById('loadUrlBtn');
const playerFrame = document.getElementById('playerFrame');
const nowTrack = document.getElementById('nowTrack');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const emojiRow = document.getElementById('emojiRow');
const moodNote = document.getElementById('moodNote');
const addMood = document.getElementById('addMood');
const clearMood = document.getElementById('clearMood');
const moodList = document.getElementById('moodList');

// Helpers
function save(k,v){localStorage.setItem(k,JSON.stringify(v));}
function load(k,d=[]){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d;}}
function createEl(t,c){const e=document.createElement(t);if(c)e.className=c;return e;}

// Malls
const malls = ["Jockey Plaza","Larcomar","Real Plaza Salaverry","Real Plaza Primavera","Real Plaza Puruchuco","Mall del Sur","Plaza San Miguel"];
function renderMalls(list){
  mallList.innerHTML = '';
  list.forEach(m=>{
    const btn=createEl('button');
    btn.textContent=m;
    btn.onclick=()=>{selectedCenter.value=m;};
    mallList.appendChild(btn);
  });
}
renderMalls(malls);

// Reservas
function renderReservations(){
  const arr = load(RES_KEY, []);
  reservationsList.innerHTML='';
  if(!arr.length){reservationsList.innerHTML='<div class="muted">No tienes reservas</div>';return;}
  arr.forEach((r,i)=>{
    const li=createEl('li');
    li.innerHTML=`<strong>${r.center}</strong><div class="muted">${r.date} · ${r.time} · ${r.duration} min</div>`;
    const b=createEl('button','btn ghost small');
    b.textContent='Cancelar';
    b.onclick=()=>{const a=load(RES_KEY,[]);a.splice(i,1);save(RES_KEY,a);renderReservations();};
    li.appendChild(b);reservationsList.appendChild(li);
  });
}
renderReservations();

confirmReserve.onclick=()=>{
  const c=selectedCenter.value; if(!c){alert('Selecciona un centro');return;}
  const d=resDate.value,t=resTime.value,u=resDuration.value;
  if(!d||!t){alert('Selecciona fecha y hora');return;}
  const a=load(RES_KEY,[]);a.push({center:c,date:d,time:t,duration:u});save(RES_KEY,a);renderReservations();alert('Reserva guardada');
};
clearSelection.onclick=()=>{selectedCenter.value='';};
clearAll.onclick=()=>{if(confirm('¿Borrar todas las reservas?')){save(RES_KEY,[]);renderReservations();}};

// Botones principales
btnReserveMain.onclick=()=>document.getElementById('espaciosCard').scrollIntoView({behavior:'smooth'});
btnMyMoment.onclick=()=>document.getElementById('moodCard').scrollIntoView({behavior:'smooth'});
btnRelaxMain.onclick=()=>document.getElementById('playCard').scrollIntoView({behavior:'smooth'});

// --- Solo por URL ---
loadUrlBtn.onclick=()=>{
  const u=audioUrl.value.trim();
  if(!u){alert('Pega una URL de YouTube o audio.');return;}
  let src=u;
  if(u.includes('watch?v=')){const id=(new URL(u)).searchParams.get('v');if(id)src=`https://www.youtube.com/embed/${id}?autoplay=1`;}
  if(u.includes('youtu.be/')){const id=u.split('youtu.be/')[1].split('?')[0];if(id)src=`https://www.youtube.com/embed/${id}?autoplay=1`;}
  if(/\.(mp3|m4a|wav|aac)(\?.*)?$/.test(u)){
    playerFrame.innerHTML=`<audio controls autoplay src="${u}" style="width:100%"></audio>`;
    nowTrack.textContent='Reproduciendo audio directo';return;
  }
  playerFrame.innerHTML=`<iframe width="100%" height="220" src="${src}" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  nowTrack.textContent='Reproduciendo desde URL';
};

playBtn.onclick=()=>alert('Usa los controles del reproductor.');
pauseBtn.onclick=()=>alert('Usa los controles del reproductor.');
stopBtn.onclick=()=>{playerFrame.innerHTML='';nowTrack.textContent='Reproductor detenido';};

// Estado de ánimo
emojiRow.onclick=(e)=>{
  const b=e.target.closest('.emoji');
  if(!b)return;
  emojiRow.querySelectorAll('.emoji').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
};
addMood.onclick=()=>{
  const a=document.querySelector('.emoji.active');if(!a){alert('Selecciona un emoji');return;}
  const n=moodNote.value.trim();const arr=load(MOOD_KEY,[]);
  arr.unshift({emoji:a.textContent,note:n,at:new Date().toLocaleString()});
  save(MOOD_KEY,arr);moodNote.value='';emojiRow.querySelectorAll('.emoji').forEach(x=>x.classList.remove('active'));
  renderMoods();
};
clearMood.onclick=()=>{if(confirm('¿Borrar historial?')){save(MOOD_KEY,[]);renderMoods();}};
function renderMoods(){
  const arr=load(MOOD_KEY,[]);
  moodList.innerHTML='';
  if(!arr.length){moodList.innerHTML='<div class="muted">No hay registros</div>';return;}
  arr.forEach(m=>{
    const li=document.createElement('li');
    li.innerHTML=`${m.emoji} ${m.note||''}<div class="muted">${m.at}</div>`;
    moodList.appendChild(li);
  });
}
renderMoods();
