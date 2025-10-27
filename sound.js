soundBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await ghostSound.play();
      soundBtn.textContent = "⏸ Дуу зогсоох";
      isPlaying = true;
    } else {
      ghostSound.pause();
      soundBtn.textContent = "▶ Дуу тоглуулах";
      isPlaying = false;
    }
  } catch (err) {
    console.log("Audio play failed:", err);
  }
});
