const timeDisplay = document.getElementById('timeDisplay');
const startPauseBtn = document.getElementById('startPauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');
const lapCount = document.getElementById('lapCount');

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let laps = [];

function formatTime(ms) {
  const milliseconds = ms % 1000;
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  return [hours, minutes, seconds]
    .map(unit => String(unit).padStart(2, '0'))
    .join(':') + '.' + String(milliseconds).padStart(3, '0');
}

function updateDisplay() {
  timeDisplay.textContent = formatTime(elapsedTime);
}

function tick() {
  elapsedTime = Date.now() - startTime;
  updateDisplay();
}

function startStopwatch() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(tick, 34);
  startPauseBtn.textContent = 'Pause';
  startPauseBtn.classList.remove('btn-primary');
  startPauseBtn.classList.add('btn-secondary');
  lapBtn.disabled = false;
  resetBtn.disabled = false;
}

function pauseStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
  startPauseBtn.textContent = 'Start';
  startPauseBtn.classList.remove('btn-secondary');
  startPauseBtn.classList.add('btn-primary');
}

function resetStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  laps = [];
  updateDisplay();
  renderLaps();
  lapCount.textContent = '0 laps';
  startPauseBtn.textContent = 'Start';
  startPauseBtn.classList.remove('btn-secondary');
  startPauseBtn.classList.add('btn-primary');
  lapBtn.disabled = true;
  resetBtn.disabled = true;
}

function addLap() {
  const lapTime = elapsedTime;
  laps.unshift(lapTime);
  renderLaps();
}

function renderLaps() {
  lapsList.innerHTML = '';
  laps.forEach((lapTime, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="lap-label">Lap ${laps.length - index}</span>
      <span class="lap-time">${formatTime(lapTime)}</span>
    `;
    lapsList.appendChild(li);
  });
  lapCount.textContent = `${laps.length} ${laps.length === 1 ? 'lap' : 'laps'}`;
}

startPauseBtn.addEventListener('click', () => {
  if (timerInterval) {
    pauseStopwatch();
  } else {
    startStopwatch();
  }
});

lapBtn.addEventListener('click', () => {
  if (timerInterval) addLap();
});

resetBtn.addEventListener('click', resetStopwatch);

updateDisplay();
