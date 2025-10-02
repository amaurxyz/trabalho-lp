const word1 = document.getElementById('word1');
const word2 = document.getElementById('word2');
const timerEl = document.getElementById('timer');
const overlay = document.getElementById('overlay');
const optionsContainer = document.getElementById('options-container');
const finalMessage = document.getElementById('final-message');
const titulo = document.getElementById('titulo');

const phases = [
  ['Fazer', 'Deixar para<br>depois'],
  ['Dar o primeiro<br>passo', 'Esperar um melhor<br>momento'],
  ['Arriscar', 'Acomodar-se']
];

let currentPhase = 0;
let timeLeft = 20; // segundos
let mousePos = { x: 0, y: 0 }; // posição atual do mouse

function distance(x1, y1, x2, y2) {
  return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
}

// Atualiza opções visuais
function setPhase(phaseIndex) {
  word1.innerHTML = phases[phaseIndex][0];
  word2.innerHTML = phases[phaseIndex][1];
  word1.style.visibility = 'visible';
  word2.style.visibility = 'visible';
  word1.style.opacity = 1;
  word2.style.opacity = 1;

  // Atualiza a opacidade imediatamente
  updateOpacity();
}

// Função que calcula e aplica opacidade e visibilidade
function updateOpacity() {
  const rect1 = word1.getBoundingClientRect();
  const rect2 = word2.getBoundingClientRect();

  const center1 = { x: rect1.left + rect1.width / 2, y: rect1.top + rect1.height / 2 };
  const center2 = { x: rect2.left + rect2.width / 2, y: rect2.top + rect2.height / 2 };

  const dist1 = distance(mousePos.x, mousePos.y, center1.x, center1.y);
  const dist2 = distance(mousePos.x, mousePos.y, center2.x, center2.y);

  const maxDist = 300;
  // Ajusta vanishDist proporcional ao tamanho da palavra
  const vanishDist1 = Math.max(70, rect1.width * 0.6, rect1.height * 0.6);
  const vanishDist2 = Math.max(70, rect2.width * 0.6, rect2.height * 0.6);

  function calcOpacity(dist, vanishDist) {
    if (dist <= vanishDist) return 0;
    return Math.max(0, Math.min(1, (dist - vanishDist) / (maxDist - vanishDist)));
  }

  const opacity1 = calcOpacity(dist1, vanishDist1);
  const opacity2 = calcOpacity(dist2, vanishDist2);

  word1.style.opacity = opacity1;
  word2.style.opacity = opacity2;

  word1.style.visibility = opacity1 === 0 ? 'hidden' : 'visible';
  word2.style.visibility = opacity2 === 0 ? 'hidden' : 'visible';
}

// Mousemove: atualiza posição e opacidade
document.addEventListener('mousemove', e => {
  mousePos.x = e.clientX;
  mousePos.y = e.clientY;
  updateOpacity();
});

// Timer em formato xx:xx
function formatTime(seconds) {
  const min = Math.floor(seconds / 60).toString().padStart(2, '0');
  const sec = (seconds % 60).toString().padStart(2, '0');
  return `${min}:${sec}`;
}

function startTimer() {
  timeLeft = 10;
  timerEl.textContent = formatTime(timeLeft);

  const countdown = setInterval(() => {
    timeLeft--;
    timerEl.textContent = formatTime(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(countdown);
      overlay.style.display = "block"; // tela preta instantânea
      setTimeout(() => {
        overlay.style.display = "none";
        currentPhase++;
        if (currentPhase < phases.length) {
          setPhase(currentPhase);
          startTimer();
        } else {
          // Última fase: mostrar mensagem final
          optionsContainer.style.display = 'none';
          timerEl.style.display = 'none';
          titulo.style.display = 'none';
          finalMessage.style.display = 'block';
        }
      }, 2000); // tela preta 0,5s
    }
  }, 1000);
}

// Inicia a primeira fase
setPhase(currentPhase);
startTimer();
