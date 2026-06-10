let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;
let lapCounter = 1;

const minuteDisplay = document.getElementById("minutes");
const secondDisplay = document.getElementById("seconds");
const milliDisplay = document.getElementById("milliseconds");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");

const lapList = document.getElementById("lapList");

function updateDisplay() {

    minuteDisplay.innerText =
        minutes < 10 ? "0" + minutes : minutes;

    secondDisplay.innerText =
        seconds < 10 ? "0" + seconds : seconds;

    milliDisplay.innerText =
        milliseconds < 10 ? "0" + milliseconds : milliseconds;
}

function startTimer() {

    if(timer !== null) return;

    timer = setInterval(() => {

        milliseconds++;

        if(milliseconds === 100){
            milliseconds = 0;
            seconds++;
        }

        if(seconds === 60){
            seconds = 0;
            minutes++;
        }

        updateDisplay();

    },10);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {

    clearInterval(timer);
    timer = null;

    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    lapCounter = 1;

    updateDisplay();

    lapList.innerHTML = "";
}

function addLap() {

    if(minutes === 0 &&
       seconds === 0 &&
       milliseconds === 0){
        return;
    }

    const lapTime =
        `${minutes < 10 ? "0"+minutes : minutes}:` +
        `${seconds < 10 ? "0"+seconds : seconds}:` +
        `${milliseconds < 10 ? "0"+milliseconds : milliseconds}`;

    const li = document.createElement("li");

    li.innerHTML =
        `<strong>Lap ${lapCounter}</strong> - ${lapTime}`;

    lapList.prepend(li);

    lapCounter++;
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
lapBtn.addEventListener("click", addLap);

updateDisplay();