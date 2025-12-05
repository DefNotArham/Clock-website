const display = document.querySelector("h2");
const hourInput = document.getElementById("hour");
const minuteInput = document.getElementById("minute");
const secondInput = document.getElementById("second");
const setAlarmBtn = document.getElementById("setAlarm");
const pmAmDisplay = document.getElementById("p");

const alarmDisplay = document.getElementById("alarmSetp");

let alarmTime = null;
let alarmSet = false;

const alarmSound = new Audio("ringtone.mp3");

setInterval(() => {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let period = "AM";

  if (hours >= 12) period = "PM";
  if (hours === 0) hours = 12; // midnight → 12 AM
  if (hours > 12) hours = hours - 12; // 13–23 → 1–11 PM

  let hrs = hours < 10 ? "0" + hours : hours;
  let mins = minutes < 10 ? "0" + minutes : minutes;
  let secs = seconds < 10 ? "0" + seconds : seconds;

  // Check alarm
  if (alarmSet && alarmTime === `${hrs}:${mins}:${secs}`) {
    alarmSound.play();
    alert("Time's up!");
    alarmSet = false;
  }

  display.innerText = `${hrs}:${mins}:${secs}`;
  pmAmDisplay.innerText = period;
}, 1000);

setAlarmBtn.addEventListener("click", () => {
  let h = parseInt(hourInput.value);
  let m = parseInt(minuteInput.value);
  let s = parseInt(secondInput.value);

  if (isNaN(h) || isNaN(m) || isNaN(s)) {
    alert("Enter valid numbers!");
    return;
  }

  if (h < 10) h = "0" + h;
  else h = String(h);
  if (m < 10) m = "0" + m;
  else m = String(m);
  if (s < 10) s = "0" + s;
  else s = String(s);

  alarmTime = `${h}:${m}:${s}`;
  alarmSet = true;

  alert(`Alarm set to ${alarmTime}`);
  alarmDisplay.innerText = `Alarm set to ${alarmTime}`;
});
