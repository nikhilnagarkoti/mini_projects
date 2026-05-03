let start = document.getElementById("startclock");
let stop = document.getElementById("stopclock");
let reset = document.getElementById("resetclock");

let seconds =0;
let minutes =0;
let t;
let isrunning = false;



function add() {
  seconds++;
  if (seconds >= 60) {
    seconds = 0;
    minutes++;}
  document.getElementById("display").innerHTML = (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") + ":" + (seconds > 9 ? seconds : "0" + seconds);
  timer();
}

function startClock(){
  if (!isrunning) {
    timer();
    isrunning = true;
  }
}
function stopClock(){
  clearTimeout(t);
  isrunning = false;
}
function resetClock(){
  clearTimeout(t);
  isrunning = false;
  seconds = 0;
  minutes = 0;
  document.getElementById("display").innerHTML = "00:00";
}

function timer() {
  t = setTimeout(add, 1000);
}

start.addEventListener("click", startClock);
stop.addEventListener("click", stopClock);
reset.addEventListener("click", resetClock);