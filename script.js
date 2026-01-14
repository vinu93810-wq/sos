const sosBtn = document.getElementById("sosBtn");
const sosModal = document.getElementById("sosModal");
const cancelBtn = document.getElementById("cancelBtn");
const countdownEl = document.getElementById("countdown");
const locationText = document.getElementById("locationText");
const waBtn = document.getElementById("waBtn");

let countdown = 3;
let timer = null;
let mapLink = "";

// OPEN SOS
sosBtn.addEventListener("click", () => {
  sosModal.style.display = "flex";
  countdown = 3;
  countdownEl.textContent = countdown;
  locationText.textContent = "Fetching location...";
  getLocation();
  startTimer();
});

// CANCEL
cancelBtn.addEventListener("click", () => {
  clearInterval(timer);
  sosModal.style.display = "none";
});

// COUNTDOWN
function startTimer() {
  timer = setInterval(() => {
    countdown--;
    countdownEl.textContent = countdown;
    if (countdown <= 0) clearInterval(timer);
  }, 1000);
}

// LOCATION
function getLocation() {
  if (!navigator.geolocation) {
    locationText.textContent = "Geolocation not supported";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      mapLink = `https://maps.google.com/?q=${lat},${lng}`;
      locationText.innerHTML = `<a href="${mapLink}" target="_blank">Open in Maps</a>`;
    },
    () => {
      locationText.textContent = "Permission denied / Location unavailable";
    }
  );
}

// WHATSAPP
waBtn.addEventListener("click", () => {
  if (!mapLink) {
    alert("Location not ready yet");
    return;
  }

  const phone = "9381012092"; // CHANGE THIS
  const msg = `
🚨 SOS ALERT 🚨
I need help immediately.

📍 Location:
${mapLink}

— LifeTags SOS
`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});

// CALL
function callNow(num) {
  window.location.href = `tel:${num}`;
}
