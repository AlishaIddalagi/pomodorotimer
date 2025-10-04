var startBtn = document.getElementById("start"); 
var stopBtn = document.getElementById("stop");   
var resetBtn = document.getElementById("reset"); 

var wm = document.getElementById("w_minutes"); 
var ws = document.getElementById("w_seconds"); 
var bm = document.getElementById("b_minutes"); 
var bs = document.getElementById("b_seconds"); 
var counterDisplay = document.getElementById("counter"); 

let startTimer = null; 
const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;

function stopInterval() {
    clearInterval(startTimer);
}
function timer() {
    
    let w_min = parseInt(wm.innerText);
    let w_sec = parseInt(ws.innerText);
    let b_min = parseInt(bm.innerText);
    let b_sec = parseInt(bs.innerText);

    // ---work timer ---
    if (w_min > 0 || w_sec > 0) {
        if (w_sec > 0) {
            w_sec--;
        } else {
            w_sec = 59;
            w_min--;
        }
    } 
    // --- start timer logic---
    else if (b_min > 0 || b_sec > 0) {
        if (b_sec > 0) {
            b_sec--;
        } else { 
            b_sec = 59;
            b_min--;
        }
    }
    else {
        
        let count = parseInt(counterDisplay.innerText);
        counterDisplay.innerText = (count + 1).toString();

        w_min = WORK_MINUTES;
        w_sec = 0;
        b_min = BREAK_MINUTES;
        b_sec = 0;
    }

    wm.innerText = w_min.toString().padStart(2, '0');
    ws.innerText = w_sec.toString().padStart(2, '0');
    bm.innerText = b_min.toString().padStart(2, '0');
    bs.innerText = b_sec.toString().padStart(2, '0');
}

startBtn.addEventListener("click", function() {
    
    if (startTimer === null) {
        startTimer = setInterval(timer, 1000);
        startBtn.textContent = "Pause"; 
    } else {
        stopInterval();
        startTimer = null;
        startBtn.textContent = "Start";
    }
});

resetBtn.addEventListener("click", function() {
    stopInterval();
    startTimer = null; // initial to null
    startBtn.textContent = "Start"; // Reset

 wm.innerText = WORK_MINUTES.toString().padStart(2, '0');
ws.innerText = "00";
bm.innerText = BREAK_MINUTES.toString().padStart(2, '0');
bs.innerText = "00";
 counterDisplay.innerText = "0";
});

stopBtn.addEventListener("click", function() {
    stopInterval();
    startTimer = null;
    startBtn.textContent = "Start"; 
});

wm.innerText = WORK_MINUTES.toString().padStart(2, '0');
ws.innerText = "00";
bm.innerText = BREAK_MINUTES.toString().padStart(2, '0');
bs.innerText = "00";
