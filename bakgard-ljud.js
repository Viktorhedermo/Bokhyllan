(() => {
  const ambience = document.querySelector('#courtyard-ambience');
  ambience.volume = 0.46;

  function play() {
    if (ambience.paused) ambience.play().catch(() => {});
  }

  document.addEventListener('click', play, true);
  document.addEventListener('keydown', play, true);
  window.addEventListener('pageshow', play);
  window.addEventListener('pagehide', () => ambience.pause());
})();
