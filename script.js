const timerDisplay = document.getElementById('timer');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

const statusText = document.getElementById('status');
const sessionType = document.getElementById('sessionType');

let focusDuration = 25 * 60; 
let breakDuration = 5 * 60;

let timeLeft = focusDuration;
let totalTime = focusDuration;

let timerInterval = null;
let endTime = null;

let isFocus = true;

function updateDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    const formattedMinutes = String(minutes).padStart(2,"0");
    const formattedSeconds = String(seconds).padStart(2,"0");

    timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

updateDisplay();
