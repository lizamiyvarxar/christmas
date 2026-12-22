/* Background music. Needs music.mp3 next to index.html */
(() => {
  const music = new Audio('music.mp3');
  music.loop = true;
  music.volume = 0.5;   // 0 = silent, 1 = full volume

  // Browsers only allow sound after a tap, so it starts on the first one.
  // It pauses on the song page, so two songs never play together.
  document.addEventListener('click', () => {
    if (typeof current !== 'undefined' && current === 'song') music.pause();
    else music.play().catch(err => console.warn('Music did not start:', err));
  });
})();
