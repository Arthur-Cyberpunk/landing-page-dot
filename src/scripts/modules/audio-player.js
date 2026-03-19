export function initAudioPlayer() {
  const audio = document.getElementById("audio-element");
  const playBtn = document.getElementById("play-btn");
  const playIcon = document.getElementById("play-icon");
  const progressContainer = document.getElementById("progress-container");
  const progressBar = document.getElementById("progress-bar");
  const timeDisplay = document.getElementById("time-display");
  const volumeBtn = document.getElementById("volume-btn");
  const volumeContainer = document.getElementById("volume-container");
  const volumeBar = document.getElementById("volume-bar");

  if (!audio || !playBtn || !progressContainer || !volumeContainer) return;

  let isPlaying = false;
  let isMuted = false;
  let previousVolume = 1;

  function formatTime(seconds) {
    if (isNaN(seconds)) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }

  playBtn.addEventListener("click", () => {
    if (isPlaying) {
      audio.pause();
      isPlaying = false;
      playIcon.style.transform = "scale(1)";
    } else {
      audio.play();
      isPlaying = true;
      playIcon.style.transform = "scale(0.9)";
    }
  });

  audio.addEventListener("timeupdate", () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = progress + "%";
    timeDisplay.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    isPlaying = false;
    playIcon.style.transform = "scale(1)";
    progressBar.style.width = "0%";
    audio.currentTime = 0;
  });

  audio.addEventListener("loadedmetadata", () => {
    timeDisplay.textContent = formatTime(audio.duration);
  });

  progressContainer.addEventListener("click", (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    audio.currentTime = percentage * audio.duration;
  });

  volumeBtn.addEventListener("click", () => {
    if (isMuted) {
      audio.volume = previousVolume;
      volumeBar.style.width = (previousVolume * 100) + "%";
      isMuted = false;
    } else {
      previousVolume = audio.volume;
      audio.volume = 0;
      volumeBar.style.width = "0%";
      isMuted = true;
    }
  });

  volumeContainer.addEventListener("click", (e) => {
    const rect = volumeContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const volume = clickX / width;
    audio.volume = Math.max(0, Math.min(1, volume));
    volumeBar.style.width = (audio.volume * 100) + "%";
    isMuted = false;
  });

  audio.volume = 1;
  volumeBar.style.width = "100%";
}
