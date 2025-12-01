// Music player functionality
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const audio = document.getElementById('audio');
const musicButton = document.getElementById('music-button');

if (musicButton) {
  musicButton.style.opacity = 0;
}

if (playIcon && pauseIcon && audio) {
  playIcon.addEventListener('click', () => {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    audio.play();
  });

  pauseIcon.addEventListener('click', () => {
    pauseIcon.style.display = 'none';
    playIcon.style.display = 'block';
    audio.pause();
  });

  setTimeout(() => {
    if (musicButton) {
      musicButton.style.opacity = 1;
    }
  }, 1000);
}