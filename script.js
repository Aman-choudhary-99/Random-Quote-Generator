// DOM elements
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyQuoteBtn = document.getElementById("copy-quote-btn");
const autoQuoteBtn = document.getElementById("auto-quote-btn");
const timerTextEl = document.getElementById("timer-text");

// Auto mode settings
const AUTO_INTERVAL_SECONDS = 10;
let countdownIntervalId = null;
let remainingSeconds = AUTO_INTERVAL_SECONDS;

// Quotes array
const quotes = [
  {
    text: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    text: "Success is the sum of small efforts, repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    text: "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs",
  },
  {
    text: "It always seems impossible until it’s done.",
    author: "Nelson Mandela",
  },
  {
    text: "Do something today that your future self will thank you for.",
    author: "Unknown",
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    text: "If you can dream it, you can do it.",
    author: "Walt Disney",
  },
  {
    text: "Don’t watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
];

// Get random quote
function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

// Render quote to page
function showNewQuote() {
  const { text, author } = getRandomQuote();
  quoteTextEl.textContent = text;
  quoteAuthorEl.textContent = author ? `— ${author}` : "";
  addFadeAnimation();
}

// Simple fade animation class toggle
function addFadeAnimation() {
  quoteTextEl.classList.remove("fade-in");
  quoteAuthorEl.classList.remove("fade-in");

  // Force reflow
  void quoteTextEl.offsetWidth;

  quoteTextEl.classList.add("fade-in");
  quoteAuthorEl.classList.add("fade-in");
}

// Copy quote to clipboard
function copyQuoteToClipboard() {
  const fullQuote = `${quoteTextEl.textContent} ${quoteAuthorEl.textContent}`;
  if (!fullQuote.trim()) return;

  navigator.clipboard
    .writeText(fullQuote)
    .then(() => {
      copyQuoteBtn.textContent = "Copied!";
      setTimeout(() => {
        copyQuoteBtn.textContent = "Copy";
      }, 1200);
    })
    .catch(() => {
      alert("Could not copy the quote. Please try again.");
    });
}

/* ---------- Auto mode functions (10s timer) ---------- */

function updateTimerText() {
  timerTextEl.textContent = `Next quote in ${remainingSeconds}s`;
}

function startAutoMode() {
  if (countdownIntervalId !== null) return; // already running

  autoQuoteBtn.classList.add("active");
  autoQuoteBtn.textContent = "Stop Auto";

  remainingSeconds = AUTO_INTERVAL_SECONDS;
  updateTimerText();

  countdownIntervalId = setInterval(() => {
    remainingSeconds--;

    if (remainingSeconds <= 0) {
      showNewQuote();
      remainingSeconds = AUTO_INTERVAL_SECONDS;
    }

    updateTimerText();
  }, 1000);
}

function stopAutoMode() {
  if (countdownIntervalId === null) return;

  clearInterval(countdownIntervalId);
  countdownIntervalId = null;

  timerTextEl.textContent = "";
  autoQuoteBtn.classList.remove("active");
  autoQuoteBtn.textContent = "Auto 10s";
}

/* ---------- Event listeners ---------- */

newQuoteBtn.addEventListener("click", () => {
  showNewQuote();
});

copyQuoteBtn.addEventListener("click", copyQuoteToClipboard);

autoQuoteBtn.addEventListener("click", () => {
  if (countdownIntervalId) {
    stopAutoMode();
  } else {
    startAutoMode();
  }
});

// Keyboard support: Space or Enter => new quote
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.key === "Enter") {
    e.preventDefault();
    showNewQuote();
  }
});

// Show one quote on first load
showNewQuote();
