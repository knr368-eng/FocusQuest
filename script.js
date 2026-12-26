const timerDisplay = document.getElementById('timer');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

const statusText = document.getElementById('status');
const sessionType = document.getElementById('sessionType');

const byId = id => doucument.getElementById(id);

const settingForm = byId('setting');
const focusInput = byId('focus');
const breakInput = byId('reset');

const presetButtons = document.querySelectorAll('.preset button');

const healthBar = document.getElementById("healthBar");
const bossHealth = document.getElementById("bossHealth");
const battleLog = document.getElementById("battleLog");

let focusDuration = 25 * 60; 
let breakDuration = 5 * 60;

let timeLeft = focusDuration;
let totalTime = focusDuration;

let timerInterval = null;
let endTime = null;

let isFocus = true;

let bossMaxHP = 100;
let bossHP = 100;

let bossStage = 1;

let playerLevel = 1;
let playerXP = 0;

const bosses = [
    { name: "The Distraction"},
    { name: "Doomscroll Slime" },
    { name: "Deadline Dragon" },
    { name: "The Procrastinator" },
    { name: "Exam Overlord" }
];



settingsForm.addEventListener("submit", event => {

    event.preventDefault();

    focusDuration = focusInput.valueAsNumber * 60;

    breakDuration = breakInput.valueAsNumber * 60;

    totalTime = isFocus
        ? focusDuration
        : breakDuration;

    resetTimer();

    statusText.textContent = "Settings updated!";
});

presetButtons.forEach(button => {

    button.addEventListener("click", () => {

        focusInput.value = button.dataset.focus;

        breakInput.value = button.dataset.break;

        statusText.textContent =
            "Preset selected. Apply to confirm.";

    });

});

function updateDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    const formattedMinutes = String(minutes).padStart(2,"0");
    const formattedSeconds = String(seconds).padStart(2,"0");

    const percentage = (timeLeft/totalTime) * 100;

    document.querySelector(".timer-ring")
    .style.setProperty("--progress", `${percentage}%`);

    document.title = `${timerDisplay.textContent}| FocusQuest`;

    timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
}

updateDisplay();

function startTimer() {
    if (timerInterval !== null || timeLeft <= 0) {
        return;
    }

    endTime = Date.now() + timeLeft * 1000;

    statusText.textContent = "Session running";

    timerInterval = setInterval(() => {
        timeLeft = Math.max(
            0,
            Math.ceil((endTime - Date.now())/1000)
        ); 

        updateDisplay();

        if(timeLeft ===0 ){
            finishSession();
        }
    }, 250);
}

startBtn.addEventListener('click', startTimer);

function pauseTimer() {

    if (timerInterval === null) {
        return;
    }

    timeLeft = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
    );

    clearInterval(timerInterval);

    timerInterval = null;

    updateDisplay();

    if (timeLeft === 0) {
        finishSession();
        return;
    }

    statusText.textContent = "Session paused";
}

function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    timeLeft = totalTime;

    updateDisplay();

    statusText.textContent = "Timer reset";
}

pauseBtn.addEventListener("click", pauseTimer);

resetBtn.addEventListener("click", resetTimer);

function finishSession() {

    clearInterval(timerInterval);

    timerInterval = null;

    if(isFocus){
        statusText.textContent = "Good Job! Time for a break.";
        isFocus = false;
        totalTime = breakDuration;
        sessionType.textContent = "Break Session";
     }

     else{
        statusText.textContent = "Ready for another quest?";
        isFocus = true;
        totalTime = focusDuration;
        sessionType.textContent = "Focus Session";
     }

     timeLeft = totalTime;
     updateDisplay();
}

function updateBoss() {

    healthBar.style.width =
        `${(bossHP / bossMaxHP) * 100}%`;

    bossHealth.textContent =
        `${bossHP} / ${bossMaxHP} HP`;
}

function damageBoss() {

    const damage = Math.max(
        1,
        Math.round(focusDuration / 60)
    );

    bossHP = Math.max(0, bossHP - damage);

    battleLog.textContent =
        `You dealt ${damage} damage!`;

    
    if (bossHP === 0) {
        gainXP(50);
        nextBoss();
    }
    updateBoss();
}

updateBoss();

function renderBossIdentity() {

    const boss = bosses[(bossStage - 1) % bosses.length];

    document.getElementById("bossName")
        .textContent = boss.name;

    document.getElementById("bossSprite")
        .textContent = boss.icon;

    document.getElementById("bossLevel")
        .textContent = `Stage ${bossStage}`;
}

function nextBoss() {

    bossStage++;

    bossMaxHP = 100 + (bossStage - 1) * 25;

    bossHP = bossMaxHP;

    renderBossIdentity();

    battleLog.textContent = "Boss defeated! New enemy appeared.";

    updateBoss();
}

function updatePlayer() {

    const requiredXP = playerLevel * 100;

    document.getElementById("playerLevel")
        .textContent = `Level ${playerLevel}`;

    document.getElementById("xpText")
        .textContent = `${playerXP} / ${requiredXP} XP`;

    document.getElementById("xpBar")
        .style.width = `${playerXP / requiredXP * 100}%`;
}

function gainXP(amount) {

    playerXP += amount;

    while (playerXP >= playerLevel * 100) {

        playerXP -= playerLevel * 100;

        playerLevel++;
    }

    updatePlayer();
}

updatePlayer();

