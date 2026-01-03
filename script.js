const video = document.getElementById("video");

// Click anywhere on the screen to play/pause
document.addEventListener("click", () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

// Reset video to start when it ends
video.addEventListener("ended", () => {
  video.currentTime = 0;
});
