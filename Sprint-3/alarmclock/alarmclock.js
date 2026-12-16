let countdownInterval;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function setAlarm() {
  const input = document.getElementById("alarmSet");
  const heading = document.getElementById("timeRemaining");
  let totalSeconds = Number.parseInt(input.value, 10);

  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    totalSeconds = 0;
  }

  if (countdownInterval !== undefined) {
    clearInterval(countdownInterval);
    countdownInterval = undefined;
  }

  if (!audio.paused) {
    pauseAlarm();
  }
  document.body.classList.remove("alarm-active");
  heading.innerText = `Time Remaining: ${formatTime(totalSeconds)}`;

  if (totalSeconds === 0) {
    document.body.classList.add("alarm-active");
    playAlarm();
    return;
  }

  countdownInterval = setInterval(() => {
    totalSeconds -= 1;

    if (totalSeconds <= 0) {
      totalSeconds = 0;
      heading.innerText = `Time Remaining: ${formatTime(totalSeconds)}`;
      clearInterval(countdownInterval);
      countdownInterval = undefined;
      document.body.classList.add("alarm-active");
      playAlarm();
      return;
    }

    heading.innerText = `Time Remaining: ${formatTime(totalSeconds)}`;
  }, 1000);
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");
audio.loop = true;

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
