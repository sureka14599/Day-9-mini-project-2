let seconds = 0;
let timer = null;

function updateDisplay() {
    document.getElementById("display").textContent = seconds + "s";
}

function startTimer() {
    if (timer === null) {
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
    }
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    stopTimer();
    seconds = 0;
    updateDisplay();
}
