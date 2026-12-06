function initializeBookseller(root) {
  const seller = root.querySelector('#bookseller');
  if (!seller) return;
  const dialog = root.querySelector('#bookseller-dialog');
  const speech = root.querySelector('#bookseller-speech');
  const choices = dialog.querySelectorAll('[data-stage]');
  const lines = {
    welcome: 'Välkommen in! Letar du efter något särskilt?',
    advice: 'Jag tycker att ett litterärt verk måste få stå för sig självt. Författarens liv kan säga något om hur boken kom till, men när du läser behöver du också fråga vad som faktiskt står där och vad texten säger dig.',
    recommendation: 'Då rekommenderar jag ”En Sång för den som fortfarande pundar” av Jyrki Suominen.',
    about: 'Du har kommit till Kumla antikvariat. Vi har över 7 000 böcker. Här finns allt från rariteter som Sveriges fåglar och fågelbon av Paul Rosenius till Bamsetidningar. Något för alla, med andra ord. Du hittar alla våra böcker på Bokbörsen, och vi rekommenderar gärna ett besök i Kumla. Viktor kommer hit ibland. Enligt honom är vi inte bara Kumlas bästa antikvariat utan dessutom ett av de bättre i landet. Det är stora ord, men han brukar veta vad han pratar om. Och som de säger, i Kumla får du lästid.',
    shelves: 'Kika gärna i bokhyllorna.'
  };
  function showStage(stage) {
    if (stage === 'availability') {
      speech.replaceChildren(dialog.querySelector('#bookseller-availability').content.cloneNode(true));
    } else {
      speech.textContent = lines[stage];
    }
    for (const choice of choices) {
      choice.hidden = !choice.dataset.stage.split(' ').includes(stage);
    }
    dialog.querySelector('[data-stage]:not([hidden])').focus();
  }
  seller.addEventListener('click', () => {
    dialog.showModal();
    showStage('welcome');
  });
  for (const button of dialog.querySelectorAll('[data-next]')) {
    button.addEventListener('click', () => showStage(button.dataset.next));
  }
}

function initializeAntiquarian(root) {
  initializeBookseller(root);
  const bell = root.querySelector('#shop-bell');
  const sound = root.querySelector('#shop-bell-sound');
  if (!bell || !sound) return;
  bell.addEventListener('click', () => {
    sound.currentTime = 0.23;
    sound.play().catch((error) => console.warn('Ringklockans ljud kunde inte spelas upp.', error));
  });
}

initializeAntiquarian(document);

const search = document.querySelector('#title-search');
if (search) {
  const normalize = (text) => text.normalize('NFC').toLocaleLowerCase('sv');
  const rows = Array.from(document.querySelectorAll('#titles li'), (row) => ({
    row,
    title: normalize(row.textContent)
  }));
  const status = document.querySelector('#result-count');
  function filterTitles() {
    const query = normalize(search.value.trim());
    let count = 0;
    for (const { row, title } of rows) {
      row.hidden = !title.includes(query);
      if (!row.hidden) count += 1;
    }
    status.textContent = count === 0 ? 'Inga titlar matchar sökningen.' : count + (count === 1 ? ' titel' : ' titlar');
  }
  search.addEventListener('input', filterTitles);
  window.addEventListener('pageshow', filterTitles);
  filterTitles();
}