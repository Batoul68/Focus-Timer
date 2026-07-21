// Create variables based on html elements
const startButton = document.querySelector("#startButton");
const pauseButton = document.querySelector("#pauseButton");
const resetButton = document.querySelector("#resetButton");

const timerDisplay = document.querySelector("#timer");

const frameElement = document.getElementById("frameImg");
const frames = [
  "assets/new_frame1.png",
  "assets/new_frame2.png"
];

let timeRemaining = 25 * 60;
let timerInterval = null;
let currentFrameIndex = 0;

// Update the timer on the screen
function updateTimerDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  timerDisplay.textContent =
    `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function changeFrame() {
  currentFrameIndex++;

  if(currentFrameIndex >= frames.length) {
    currentFrameIndex = 0;
  }
  frameElement.src = frames[currentFrameIndex];
}

// Change frame every 2 seconds
setInterval(changeFrame, 2000);

// Add event listeners for the buttons
// when they are clicked, run the anonymous function
startButton.addEventListener("click", function() {
  if (timerInterval !== null) {
    return;
  }

  timerInterval = setInterval(function () {
    if (timeRemaining > 0) {
      timeRemaining--;
      document.getElementById("frameImg").src = "assets/character_frame_awake.png";
      updateTimerDisplay();
    }
    else {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }, 1000);
});

pauseButton.addEventListener("click", function() {
  clearInterval(timerInterval);
  timerInterval = null;
  document.getElementById("frameImg").src = "assets/character_frame_asleep.png";
});

resetButton.addEventListener("click", function () {
  clearInterval(timerInterval);
  timerInterval = null;

  timeRemaining = 25 * 60;
  document.getElementById("frameImg").src = "assets/character_frame_asleep.png";
  updateTimerDisplay();
});

updateTimerDisplay();

