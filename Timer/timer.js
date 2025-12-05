const display = document.getElementById("display");

const setTimerBtn = document.getElementById("setTimer");
const startTimerBtn = document.getElementById("startTimer");
const pauseTimerBtn = document.getElementById("pauseTimer");

const hoursInput = document.getElementById("hoursInput");
const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");

const popup = document.getElementById("popup");
const confirmBtn = document.getElementById("confirmTime");

let totalSeconds = 0;
let intervalId;

setTimerBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

confirmBtn.addEventListener("click", () => {
  let hours = Number(hoursInput.value) || 0;
  let minutes = Number(minutesInput.value) || 0;
  let seconds = Number(secondsInput.value) || 0;

  totalSeconds = hours * 3600 + minutes * 60 + seconds;

  let h = hours;
  let m = minutes;
  let s = seconds;

  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  if (s < 10) s = "0" + s;

  display.innerText = h + ":" + m + ":" + s;

  popup.style.display = "none";
});

startTimerBtn.addEventListener("click", () => {
  clearInterval(intervalId);

  intervalId = setInterval(() => {
    if (totalSeconds <= 0) {
      display.innerText = "00:00:00";
      alert("Time's up");
      clearInterval(intervalId);
      return;
    }
    totalSeconds--;

    let hrs = Math.floor(totalSeconds / 3600);
    let mins = Math.floor((totalSeconds % 3600) / 60);
    let secs = totalSeconds % 60;

    if (hrs < 10) hrs = "0" + hrs;
    if (mins < 10) mins = "0" + mins;
    if (secs < 10) secs = "0" + secs;

    display.innerText = hrs + ":" + mins + ":" + secs;
  }, 1000);
});

pauseTimerBtn.addEventListener("click", () => {
  clearInterval(intervalId);
});
