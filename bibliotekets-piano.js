(() => {
  const audio = document.querySelector('#library-piano');
  const room = document.body;
  const roomVolume = 0.22;
  const fadeDuration = 1400;
  let frame;
  let revision = 0;

  function fadeTo(volume, whenDone) {
    cancelAnimationFrame(frame);
    const from = audio.volume;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / fadeDuration);
      audio.volume = from + (volume - from) * progress;
      if (progress < 1) frame = requestAnimationFrame(step);
      else whenDone?.();
    }
    frame = requestAnimationFrame(step);
  }

  async function syncMusic() {
    const request = ++revision;
    if (room.classList.contains('reading')) {
      if (!audio.paused) fadeTo(0, () => audio.pause());
      return;
    }
    cancelAnimationFrame(frame);
    if (audio.paused) {
      audio.volume = 0;
      try {
        await audio.play();
      } catch {
        return;
      }
    }
    if (request === revision) fadeTo(roomVolume);
  }

  function tryMusic() {
    if (audio.paused && !room.classList.contains('reading')) syncMusic();
  }

  document.addEventListener('click', tryMusic, true);
  document.addEventListener('keydown', tryMusic, true);

  let reading = room.classList.contains('reading');
  new MutationObserver(() => {
    const next = room.classList.contains('reading');
    if (next === reading) return;
    reading = next;
    syncMusic();
  }).observe(room, { attributes: true, attributeFilter: ['class'] });

  window.addEventListener('pagehide', () => {
    revision++;
    cancelAnimationFrame(frame);
    audio.pause();
  });
  window.addEventListener('pageshow', syncMusic);
})();
