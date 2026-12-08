let availableSeats = 18;
let queueMinutes = 4;

// Save API Key safely in browser memory
function saveApiKey() {
  document.getElementById("keyStatus").textContent =
    "Status: API key is managed securely by the backend server.";
}

// Library Seat Booking Feature
function bookSeat() {
  if (availableSeats > 0) {
    availableSeats--;
    updateCampusDisplay();
    alert("Seat reserved! Please scan your ID at the library desk within 10 mins.");
  } else {
    alert("Sorry, no seats left right now! Ask Smart Campus AI for alternative study spots.");
  }
}

// Toggle Peak Hour Demo for Judges
function simulateCrowd() {
  if (availableSeats > 5) {
    availableSeats = 2;
    queueMinutes = 22;
  } else {
    availableSeats = 24;
    queueMinutes = 4;
  }
  updateCampusDisplay();
}

// Refresh campus shuttle demo status
function refreshBus() {
  const options = [
    { time: "4 mins", status: "Seats Available — 12 left", className: "badge green" },
    { time: "9 mins", status: "Almost Full — 3 left", className: "badge red" },
    { time: "16 mins", status: "Seats Available — 20 left", className: "badge green" }
  ];
  const result = options[Math.floor(Math.random() * options.length)];
  document.getElementById("busTime").textContent = result.time;
  const busStatus = document.getElementById("busStatus");
  busStatus.textContent = result.status;
  busStatus.className = result.className;
}

// Set an in-browser reminder timer
function setReminder() {
  const text = document.getElementById("reminderText").value.trim();
  const minutes = Number(document.getElementById("reminderMinutes").value);
  const result = document.getElementById("reminderResult");

  if (!text) {
    result.textContent = "⚠️ Please enter a reminder.";
    return;
  }
  if (!Number.isFinite(minutes) || minutes < 1) {
    result.textContent = "⚠️ Enter at least 1 minute.";
    return;
  }

  result.textContent = `⏰ Reminder set: “${text}” in ${minutes} minute(s).`;
  window.setTimeout(() => {
    alert(`Study Reminder: ${text}`);
  }, minutes * 60 * 1000);
}

function updateCampusDisplay() {
  document.getElementById("seatCount").textContent = availableSeats;
  document.getElementById("waitTime").textContent = `${queueMinutes} mins`;

  const badge = document.getElementById("libraryAdvice");
  if (availableSeats <= 5) {
    badge.textContent = "High Crowd — Very few seats left!";
    badge.className = "badge red";
  } else {
    badge.textContent = "Low Crowd — Great time to study!";
    badge.className = "badge green";
  }
}

// Canteen Pre-Order Feature
function preOrderFood() {
  const food = document.getElementById("foodSelect").value;
  const token = Math.floor(100 + Math.random() * 900);
  document.getElementById("orderResult").textContent =
    `✅ Order Confirmed: ${food} | Pickup Token #${token} (Skip the queue!)`;
}

// Fill sample question into input
function fillPrompt(text) {
  document.getElementById("userQuery").value = text;
}

// Call Gemini API with real-time campus context
async function askGemini() {
  const query = document.getElementById("userQuery").value.trim();
  const responseBox = document.getElementById("aiResponseBox");
  const askBtn = document.getElementById("askBtn");

  if (!query) {
    responseBox.textContent = "⚠️ Please type a question first.";
    return;
  }

  askBtn.disabled = true;
  askBtn.textContent = "Thinking...";
  responseBox.textContent = "Connecting to Smart Campus AI...";

  const campusContext = `
You are the Smart Campus AI Assistant for a college campus.
Live Campus Data right now:
- Library Available Seats: ${availableSeats} out of 60.
- Canteen Current Wait Time: ${queueMinutes} minutes.
- Library Timings: 8:00 AM to 8:00 PM (Mon-Sat).
- Alternative Study Spots if library is full: Seminar Hall B (2nd Floor) and Garden Gazebo.
- Canteen Pre-order is available on this app to skip queues.

Answer the student's question clearly, helpfully, and concisely in bullet points if needed.
Student Question: ${query}
`;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: campusContext })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "API request failed");
    }

    responseBox.textContent = data.text || "No response received.";
  } catch (error) {
    responseBox.textContent = `❌ Error: ${error.message}`;
  } finally {
    askBtn.disabled = false;
    askBtn.textContent = "Ask AI";
  }
}

// Press Enter to ask the campus assistant
window.addEventListener("DOMContentLoaded", () => {
  const queryInput = document.getElementById("userQuery");
  queryInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") askGemini();
  });
});