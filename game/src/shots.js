// Bellhaven Clockmaker — shots.js
// One job: stage the game for screenshots. A ?shot= query param moves the
// state to a photogenic moment so every shot shows the full game — scene,
// character, hotspots, a dialogue line and the inventory strip.

'use strict';

var BellhavenShots = (function () {
  function applyShot(state, inventory) {
    var params = new URLSearchParams(window.location.search);
    var shot = params.get('shot') || 'cover';

    if (shot === 'cover') {
      // The opening moment: Mara at her bench, Pip waving, the stopped clock.
      BellhavenWorld.setDialogue(state, 'Mara', 'Mara: “The Great Clock stopped at three. The festival bell must ring at six — and it is my clock to wake.”');
      state.hoveredHotspot = 'drawer';
      state.mouseX = 171;
      state.mouseY = 420;
      return 'cover';
    }

    if (shot === 'play') {
      // Mid-puzzle: the key is found and in hand, Pip remembers it.
      state.keyFound = true;
      BellhavenState.addToInventory(inventory, {
        id: 'key', name: 'Brass Winding Key',
        blurb: 'Heavy, warm brass. It fits the keyhole on the Great Clock.',
      });
      state.selectedItem = 'key';
      BellhavenWorld.setDialogue(state, 'Pip', BellhavenDialog.pipLine(state));
      state.hoveredHotspot = 'clock';
      state.mouseX = 1030;
      state.mouseY = 60;
      return 'play';
    }

    if (shot === 'puzzle') {
      // The gear is fitted and the spring is wound — the clockwork turns.
      state.keyFound = true;
      state.clockWound = true;
      state.gearFound = true;
      state.gearInstalled = true;
      BellhavenState.addToInventory(inventory, {
        id: 'key', name: 'Brass Winding Key',
        blurb: 'Heavy, warm brass. It fits the keyhole on the Great Clock.',
      });
      BellhavenState.addToInventory(inventory, {
        id: 'gear', name: 'Brass Gear',
        blurb: 'A toothed brass gear, exactly the size of the empty socket.',
      });
      BellhavenWorld.setDialogue(state, 'Mara', 'Mara: “It slides in — and the whole clockwork shivers awake. Now the hands must point at six.”');
      BellhavenWorld.flashToast(state, 'Gear installed!');
      state.hoveredHotspot = 'clock';
      state.mouseX = 1030;
      state.mouseY = 60;
      return 'puzzle';
    }

    if (shot === 'end') {
      // The win: six o'clock, the festival begins, the golden banner.
      state.keyFound = true;
      state.clockWound = true;
      state.gearFound = true;
      state.gearInstalled = true;
      state.clockHour = 6;
      state.won = true;
      BellhavenState.addToInventory(inventory, {
        id: 'key', name: 'Brass Winding Key',
        blurb: 'Heavy, warm brass. It fits the keyhole on the Great Clock.',
      });
      BellhavenState.addToInventory(inventory, {
        id: 'gear', name: 'Brass Gear',
        blurb: 'A toothed brass gear, exactly the size of the empty socket.',
      });
      BellhavenWorld.setDialogue(state, 'Narrator', BellhavenDialog.winLine(state));
      state.hoveredHotspot = null;
      return 'end';
    }

    return 'cover';
  }

  return {
    applyShot: applyShot,
  };
})();
