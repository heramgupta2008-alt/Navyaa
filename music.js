// Navya's birthday soundtrack. Browsers require a tap before the first playback.
(() => {
  const audio = document.getElementById('navya-song');
  const button = document.getElementById('navya-music-toggle');
  const status = document.getElementById('navya-music-status');
  if (!audio || !button) return;

  const setPlayingUI = (playing) => {
    button.textContent = playing ? 'Ⅱ Stop song' : '♫ Play our song';
    button.setAttribute('aria-pressed', String(playing));
    if (status) status.textContent = playing ? 'Now playing for Navya ✨' : 'A little soundtrack for your day';
  };

  const startMusic = async () => {
    try {
      await audio.play();
      sessionStorage.setItem('navyaMusicWanted', 'yes');
      setPlayingUI(true);
    } catch (error) {
      sessionStorage.setItem('navyaMusicWanted', 'yes');
      setPlayingUI(false);
      if (status) status.textContent = 'Add song.mp3 to the project folder, then tap play';
    }
  };

  button.addEventListener('click', () => {
    if (audio.paused) startMusic();
    else {
      audio.pause();
      audio.currentTime = 0;
      sessionStorage.setItem('navyaMusicWanted', 'no');
      setPlayingUI(false);
    }
  });

  audio.addEventListener('play', () => setPlayingUI(true));
  audio.addEventListener('pause', () => setPlayingUI(false));

  // On the next page, attempt to resume if the visitor already started the song.
  // Some browsers may require another tap after navigation; the button remains available.
  if (sessionStorage.getItem('navyaMusicWanted') === 'yes') {
    startMusic();
  }
})();
