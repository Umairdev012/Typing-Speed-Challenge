// =========================
// Typing Speed Test Game
// =========================

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const input = document.getElementById("input");
const quoteEl = document.getElementById("quote");

const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

let time = 60;
let timer = null;
let isRunning = false;

// Sample sentences
const quotes = [
    "Practice makes a man perfect and improves speed.",
    "JavaScript is powerful for building web applications.",
    "Consistency is the key to success in programming.",
    "Frontend development is both art and logic combined.",
    "Always write clean and maintainable code."
];

// Get random quote
function getQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}

// Start Test
startBtn.addEventListener("click", () => {

    if (isRunning) return;

    isRunning = true;

    quoteEl.textContent = getQuote();

    input.disabled = false;
    input.value = "";
    input.focus();

    time = 60;
    timeEl.textContent = time;

    timer = setInterval(updateTimer, 1000);
});

// Timer
function updateTimer() {

    if (time > 0) {
        time--;
        timeEl.textContent = time;
    } else {
        endTest();
    }
}

// End Test
function endTest() {

    clearInterval(timer);
    isRunning = false;
    input.disabled = true;

    calculateResults();
}

// Calculate WPM & Accuracy
function calculateResults() {

    const typedText = input.value.trim();
    const originalText = quoteEl.textContent;

    const wordsTyped = typedText.split(" ").length;

    const wpm = Math.round(wordsTyped / 1); // 60 sec = 1 min

    let correctChars = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) {
            correctChars++;
        }
    }

    const accuracy = typedText.length === 0
        ? 0
        : Math.round((correctChars / typedText.length) * 100);

    wpmEl.textContent = wpm;
    accuracyEl.textContent = accuracy;
}

// Reset
resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    isRunning = false;
    time = 60;

    timeEl.textContent = time;
    wpmEl.textContent = 0;
    accuracyEl.textContent = 100;

    input.value = "";
    input.disabled = true;

    quoteEl.textContent = "Click start to begin the test...";
});