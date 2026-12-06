(() => {
  const storageKey = 'bokhyllan:skatans-nyckel';
  const cryptexStorageKey = storageKey + ':bokstavslas';
  const churchKeyStorageKey = 'bokhyllan:kyrknyckel';
  const churchDoorStorageKey = 'bokhyllan:kyrkport';
  const root = document.documentElement;
  const magpieKeyImage = 'skatans-guldnyckel.png';
  const churchKeyImage = 'kyrknyckel.png';
  let state = '';
  let selected = false;
  let churchKeyCollected = false;
  let churchDoorUnlocked = false;
  let statusTimer;
  let cryptexProgress = '';
  let restoreCryptex;

  const churchDoor = document.querySelector('[data-unlock-church-door]');

  try {
    const navigation = performance.getEntriesByType('navigation')[0];
    if (navigation?.type === 'reload' && document.querySelector('#magpie-cryptex')) {
      sessionStorage.removeItem(storageKey);
      sessionStorage.removeItem(cryptexStorageKey);
      sessionStorage.removeItem(churchKeyStorageKey);
      sessionStorage.removeItem(churchDoorStorageKey);
    }
    state = sessionStorage.getItem(storageKey) || '';
    cryptexProgress = sessionStorage.getItem(cryptexStorageKey) || '';
    churchKeyCollected = sessionStorage.getItem(churchKeyStorageKey) === 'collected';
    churchDoorUnlocked = sessionStorage.getItem(churchDoorStorageKey) === 'unlocked';
  } catch {
    // The puzzle can still be played within the current page.
  }

  const chest = document.querySelector('.shelf-chest-open');
  const cryptex = document.querySelector('#magpie-cryptex');

  if (cryptex) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ';
    const combination = [...'ÄPPLE'];
    const startingLetters = 'GNXTI';
    const letters = [...startingLetters];
    const note = cryptex.querySelector('.cryptex-note');
    const wheels = letters.map((_, index) => {
      const wheel = document.createElement('button');
      wheel.type = 'button';
      wheel.className = 'cryptex-wheel';
      wheel.innerHTML = '<span></span><span></span><span></span>';
      wheel.querySelectorAll('span').forEach((span) => span.setAttribute('aria-hidden', 'true'));
      cryptex.querySelector('.cryptex-wheels').append(wheel);

      let drag;
      let dragged = false;
      let scroll = 0;

      const spin = (step) => {
        if (cryptexProgress === 'opened') return;
        const position = alphabet.indexOf(letters[index]);
        letters[index] = alphabet[(position + step + alphabet.length) % alphabet.length];
        renderWheel(index, wheel);
        if (letters.every((letter, i) => letter === combination[i])) {
          saveCryptexProgress('opened');
          restoreCryptex();
          note.focus();
        } else if (!cryptexProgress) {
          saveCryptexProgress('tried');
        }
      };

      wheel.addEventListener('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        drag = { id: event.pointerId, y: event.clientY };
        dragged = false;
        wheel.setPointerCapture(event.pointerId);
      });
      wheel.addEventListener('pointermove', (event) => {
        if (drag?.id !== event.pointerId) return;
        while (!wheel.disabled && Math.abs(event.clientY - drag.y) >= 22) {
          const step = event.clientY < drag.y ? 1 : -1;
          drag.y -= step * 22;
          dragged = true;
          spin(step);
        }
      });
      wheel.addEventListener('lostpointercapture', () => { drag = undefined; });

      wheel.addEventListener('click', (event) => {
        if (event.detail && dragged) return;
        const bounds = wheel.getBoundingClientRect();
        const previous = event.detail && event.clientY < bounds.top + bounds.height / 3;
        spin(previous ? -1 : 1);
      });
      wheel.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        spin(event.key === 'ArrowUp' ? -1 : 1);
      });
      wheel.addEventListener('wheel', (event) => {
        if (!event.deltaY || event.ctrlKey) return;
        event.preventDefault();
        const delta = event.deltaMode ? event.deltaY * 24 : event.deltaY;
        scroll = Math.sign(scroll) === Math.sign(delta) ? scroll + delta : delta;
        if (Math.abs(scroll) < 24) return;
        spin(Math.sign(scroll));
        scroll = 0;
      }, { passive: false });

      renderWheel(index, wheel);
      return wheel;
    });

    function renderWheel(index, wheel) {
      const position = alphabet.indexOf(letters[index]);
      const [previous, current, next] = wheel.children;
      previous.textContent = alphabet[(position + alphabet.length - 1) % alphabet.length];
      current.textContent = letters[index];
      next.textContent = alphabet[(position + 1) % alphabet.length];
      wheel.setAttribute('aria-label', 'Bokstavshjul ' + (index + 1) + ', ' + letters[index]);
    }


    restoreCryptex = () => {
      const solved = cryptexProgress === 'opened';
      if (solved === !note.hidden) return;
      const restored = solved ? combination : startingLetters;
      wheels.forEach((wheel, index) => {
        letters[index] = restored[index];
        renderWheel(index, wheel);
        wheel.disabled = solved;
      });
      cryptex.classList.toggle('is-open', solved);
      note.hidden = !solved;
    };
    restoreCryptex();
    chest.addEventListener('click', () => cryptex.showModal());
    cryptex.addEventListener('close', () => chest.focus({ preventScroll: true }));
  }



  const inventory = document.createElement('aside');
  inventory.className = 'key-inventory';
  inventory.setAttribute('aria-label', 'Föremål');
  inventory.innerHTML = '<span>Föremål</span><button type="button" aria-pressed="false"><img alt=""></button>';
  const keyButton = inventory.querySelector('button');
  const keyIcon = keyButton.querySelector('img');

  const cursor = document.createElement('img');
  cursor.className = 'key-cursor';
  cursor.alt = '';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.hidden = true;

  const status = document.createElement('p');
  status.className = 'key-status';
  status.setAttribute('role', 'status');
  document.body.append(inventory, cursor, status);

  function announce(message) {
    clearTimeout(statusTimer);
    status.textContent = message;
    statusTimer = setTimeout(() => { status.textContent = ''; }, 5000);
  }

  function renderCryptexProgress() {
    root.toggleAttribute('data-cryptex-tried', state === 'opened' && Boolean(cryptexProgress));
    root.toggleAttribute('data-cryptex-solved', state === 'opened' && cryptexProgress === 'opened');
  }

  function saveCryptexProgress(progress) {
    cryptexProgress = progress;
    try {
      sessionStorage.setItem(cryptexStorageKey, progress);
    } catch {
      // Keep the current page progress if storage is unavailable.
    }
    renderCryptexProgress();
  }

  function render() {
    renderCryptexProgress();
    root.dataset.magpiePuzzle = state;
    root.toggleAttribute('data-church-key-collected', churchKeyCollected);
    root.toggleAttribute('data-church-door-unlocked', churchDoorUnlocked);
    if (churchDoor) {
      const label = churchDoorUnlocked ? 'Gå in i kyrkan' : 'Prova kyrkportens lås';
      churchDoor.setAttribute('aria-label', label);
      churchDoor.title = label;
    }
    inventory.hidden = state !== 'collected' && !churchKeyCollected;
    if (!inventory.hidden) {
      const image = churchKeyCollected ? churchKeyImage : magpieKeyImage;
      keyIcon.src = image;
      cursor.src = image;
      keyButton.setAttribute('aria-label', churchKeyCollected ? 'Välj kyrknyckeln' : 'Välj guldnyckeln');
      keyButton.setAttribute('aria-pressed', String(selected));
    }
    cursor.hidden = true;
  }

  function save(next) {
    state = next;
    selected = false;
    try {
      sessionStorage.setItem(storageKey, state);
    } catch {
      // Keep the current page state if storage is unavailable.
    }
    render();
  }

  function moveKey(event) {
    cursor.style.left = event.clientX + 'px';
    cursor.style.top = event.clientY + 'px';
    cursor.hidden = false;
  }

  keyButton.addEventListener('click', () => {
    selected = !selected;
    render();
    if (churchKeyCollected) {
      announce(selected ? 'Kyrknyckeln är vald.' : 'Kyrknyckeln har lagts tillbaka.');
    } else {
      announce(selected ? 'Guldnyckeln är vald. Klicka på skrinet för att låsa upp det.' : 'Guldnyckeln har lagts tillbaka.');
    }
  });

  churchDoor?.addEventListener('click', () => {
    if (!churchDoorUnlocked) {
      if (!churchKeyCollected || !selected) {
        announce(churchKeyCollected ? 'Välj kyrknyckeln bland dina föremål först.' : 'Kyrkporten är låst.');
        return;
      }
      try {
        sessionStorage.setItem(churchDoorStorageKey, 'unlocked');
      } catch {
        announce('Kyrkporten kunde inte öppnas eftersom spelets framsteg inte kan sparas i den här fliken.');
        return;
      }
      churchDoorUnlocked = true;
      selected = false;
      render();
    }
    window.location.assign('kyrkorummet.html');
  });

  document.addEventListener('pointermove', (event) => {
    if (selected && event.pointerType === 'mouse') moveKey(event);
  });
  root.addEventListener('pointerleave', () => { cursor.hidden = true; });
  document.addEventListener('keydown', (event) => {
    if (selected && event.key === 'Escape') {
      selected = false;
      render();
      announce(churchKeyCollected ? 'Kyrknyckeln har lagts tillbaka.' : 'Guldnyckeln har lagts tillbaka.');
    }
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-pickup-magpie-key]') && !state) {
      save('collected');
      keyButton.focus({ preventScroll: true });
      announce('Guldnyckeln ligger nu bland dina föremål.');
      return;
    }
    if (event.target.closest('[data-pickup-church-key]') && state === 'opened' && cryptexProgress === 'opened' && !churchKeyCollected) {
      churchKeyCollected = true;
      selected = false;
      try {
        sessionStorage.setItem(churchKeyStorageKey, 'collected');
      } catch {
        // Keep the key in the inventory on the current page.
      }
      render();
      keyButton.focus({ preventScroll: true });
      announce('Kyrknyckeln ligger nu bland dina föremål.');
      return;
    }
    if (!event.target.closest('[data-unlock-magpie-chest]') || state === 'opened') return;
    if (!selected) {
      announce(state ? 'Välj guldnyckeln i föremålsmenyn först.' : 'Skrinet är låst.');
      return;
    }
    document.querySelector('#magpie-lock-sound')?.play().catch(() => {});
    save('opened');
    chest.focus({ preventScroll: true });
    cryptex.showModal();
    announce('Du låste upp skrinet.');
  });

  function restore() {
    try {
      state = sessionStorage.getItem(storageKey) || '';
      cryptexProgress = sessionStorage.getItem(cryptexStorageKey) || '';
      const restoredKey = sessionStorage.getItem(churchKeyStorageKey) === 'collected';
      if (restoredKey !== churchKeyCollected) selected = false;
      churchKeyCollected = restoredKey;
      churchDoorUnlocked = sessionStorage.getItem(churchDoorStorageKey) === 'unlocked';
    } catch {
      return;
    }
    restoreCryptex?.();
    if (state !== 'collected' && !churchKeyCollected) selected = false;
    render();
  }

  window.addEventListener('pageshow', restore);
  render();
})();
