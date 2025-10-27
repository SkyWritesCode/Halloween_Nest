// 🔊 Fuzzy Jumpscare audio from Pixabay
const scareSound = new Audio("https://pixabay.com/sound-effects/jumpscare-94984/");
scareSound.volume = 0.8;

const loginBtn = document.querySelector('a[href="login.html"]');
const jumpscare = document.getElementById("jumpscare");
const scareImg = jumpscare.querySelector("img");

// 🧠 Unlock audio (required by Chrome)
document.addEventListener("click", () => {
  scareSound.play().then(() => {
    scareSound.pause();
    scareSound.currentTime = 0;
  }).catch(() => {});
}, { once: true });

// 😱 Jumpscare trigger
loginBtn.addEventListener("click", (e) => {
  e.preventDefault();

  // Show overlay
  jumpscare.classList.remove("hidden");
  jumpscare.classList.add("flex");

  // Play scary sound
  scareSound.currentTime = 0;
  scareSound.play().catch(err => console.log("Sound blocked:", err));

  // Flash + zoom
  document.body.classList.add("bg-white");
  scareImg.classList.add("scale-125", "animate-flicker");

  setTimeout(() => {
    document.body.classList.remove("bg-white");
    scareImg.classList.remove("scale-125");
  }, 250);

  // Hide overlay and redirect
  setTimeout(() => {
    jumpscare.classList.add("hidden");
    jumpscare.classList.remove("flex");
    window.location.href = "login.html";
  }, 2500);
});
