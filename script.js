// ==========================
// Part 1: Variables & Conditionals
// ==========================
const hour = document.querySelector(".hour");
const minute = document.querySelector(".minute");
const second = document.querySelector(".second");
const statusText = document.getElementById("status");

let tickCount = 0;

function checkTimeOfDay(hourValue) {
  if (hourValue >= 12) {
    statusText.textContent = "It's afternoon.";
  } else {
    statusText.textContent = "It's morning.";
  }
}

// ==========================
// Part 2: Custom Functions
// ==========================
function setDate() {
  const now = new Date();

  const getSecond = now.getSeconds();
  const getMinute = now.getMinutes();
  const getHour = now.getHours();

  const secondDegree = (getSecond / 60) * 360;
  const minuteDegree = (getMinute / 60) * 360;
  const hourDegree = (getHour / 12) * 360;

  second.style.transform = `rotate(${secondDegree}deg)`;
  minute.style.transform = `rotate(${minuteDegree}deg)`;
  hour.style.transform = `rotate(${hourDegree}deg)`;

  checkTimeOfDay(getHour); // Call conditional function
  logTick();               // Call loop function
}

function logTick() {
  tickCount++;
  console.log(`Tick #${tickCount}`);
}

// ==========================
// Part 3: Loop Examples
// ==========================

// Loop 1: Simulate ticking 5 times
for (let i = 1; i <= 5; i++) {
  console.log(`Simulated tick ${i}`);
}

// Loop 2: Log hand classes
const hands = document.querySelectorAll(".hand");
hands.forEach((hand, index) => {
  console.log(`Hand ${index + 1} class: ${hand.className}`);
});

// ==========================
// Part 4: DOM Interactions
// ==========================

// Interaction 1: Selecting elements by class
// (already done above with .hour, .minute, .second)

// Interaction 2: Updating text content
statusText.textContent = "Clock is running...";

// Interaction 3: Styling dynamically
statusText.style.color = "blue";

// Start the clock
setInterval(setDate, 1000);