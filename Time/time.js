const timeDisplay = document.getElementById("display");
const pmAmDisplay = document.getElementById("pmamDisplay");

setInterval(() => {
  const time = new Date();

  let hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  let hrs, mins, secs;
  let period = hours >= 12 ? "PM" : "AM";

  // Convert 24-hour to 12-hour
  if (hours > 12) {
    hours -= 12;
  } else if (hours === 0) {
    hours = 12;
  }

  // Add leading zeros
  hrs = hours < 10 ? "0" + hours : hours;
  mins = minutes < 10 ? "0" + minutes : minutes;
  secs = seconds < 10 ? "0" + seconds : seconds;

  // Display time
  timeDisplay.innerText = `${hrs}:${mins}:${secs}`;
  pmAmDisplay.innerText = period;
}, 1000);
