const icons = ['fa-html5','fa-css3-alt','fa-js','fa-react','fa-node','fa-python','fa-database','fa-git-alt'];
const cards = shuffle([...icons, ...icons]);

const grid = document.getElementById('grid');
const movesEl = document.getElementById('moves');
const timeEl = document.getElementById('time');
const win = document.getElementById('win');
const finalMoves = document.getElementById('finalMoves');
const finalTime = document.getElementById('finalTime');
const restartBtn = document.getElementById('restart');
const againBtn = document.getElementById('again');

let first = null, second = null, lock = false, moves = 0;
let startTime = null, timerId = null;

function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]] } return arr }
function pad(n){ return n.toString().padStart(2,'0') }
function startTimer(){
  startTime = Date.now();
  timerId = setInterval(()=>{
    const s = Math.floor((Date.now()-startTime)/1000);
    const mm = pad(Math.floor(s/60)), ss = pad(s%60);
    timeEl.textContent = `${mm}:${ss}`;
  }, 500);
}

function createCard(icon){
  const c = document.createElement('button');
  c.className = 'card';
  c.setAttribute('aria-label','Card');
  c.innerHTML = `
    <div class="face backface"></div>
    <div class="face"><i class="fab ${icon}"></i></div>
  `;
  c.dataset.icon = icon;
  c.addEventListener('click', ()=> flip(c));
  return c;
}

function setup(){
  grid.innerHTML = '';
  cards.forEach(ic => grid.appendChild(createCard(ic)));
}

function flip(c){
  if (lock || c.classList.contains('matched') || c === first) return;
  if (!startTime) startTimer();
  c.classList.add('flipped');
  if (!first){ first = c; return; }
  second = c; lock = true; moves++; movesEl.textContent = moves;
  if (first.dataset.icon === second.dataset.icon){
    first.classList.add('matched'); second.classList.add('matched');
    resetPair();
    checkWin();
  } else {
    setTimeout(()=>{
      first.classList.remove('flipped');
      second.classList.remove('flipped');
      resetPair();
    }, 700);
  }
}

function resetPair(){ first = null; second = null; lock = false; }

function checkWin(){
  const remaining = [...document.querySelectorAll('.card')].some(c=>!c.classList.contains('matched'));
  if (!remaining){
    clearInterval(timerId);
    finalMoves.textContent = moves;
    finalTime.textContent = timeEl.textContent;
    win.hidden = false;
  }
}

restartBtn.addEventListener('click', ()=>{
  location.reload();
});
againBtn.addEventListener('click', ()=> location.reload());

setup();
