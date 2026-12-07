// Bellhaven Clockmaker — world.js
// One job: the workshop itself — where the hotspots are, what each click
// does, and the two story puzzles (wind the clock, fit the gear, set six).

'use strict';

var BellhavenWorld = (function () {
  var C = BellhavenConfig;

  // Hotspots, in draw order. x/y/w/h are in logical canvas coordinates.
  // Every hotspot has a short name for the tooltip and a verb for the cursor.
  var HOTSPOTS = [
    { id: 'drawer', name: 'Oak Drawer', verb: 'Open', x: 96, y: 398, w: 150, h: 96 },
    { id: 'poster', name: 'Festival Poster', verb: 'Read', x: 400, y: 96, w: 92, h: 128 },
    { id: 'pip', name: 'Pip, the Apprentice', verb: 'Talk', x: 742, y: 380, w: 96, h: 110 },
    { id: 'clock', name: 'Great Clock', verb: 'Use', x: 880, y: 52, w: 300, h: 310 },
    { id: 'shelf', name: 'Gear Shelf', verb: 'Take', x: 880, y: 380, w: 300, h: 90 },
  ];

  function hotspotAt(x, y) {
    for (var i = HOTSPOTS.length - 1; i >= 0; i--) {
      var h = HOTSPOTS[i];
      if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
    }
    return null;
  }

  function sound(name) {
    try {
      if (typeof BellhavenSound !== 'undefined' && BellhavenSound[name]) {
        BellhavenSound[name]();
      }
    } catch (e) { /* silent game is still a working game */ }
  }

  function setDialogue(state, speaker, text) {
    state.dialogueSpeaker = speaker;
    state.dialogueText = text;
  }

  function flashToast(state, text) {
    state.toast = text;
    state.toastUntil = state.pulse + 2.4;
  }

  // Puzzle 1 — the winding key. The drawer hides it; the key wakes the spring.
  function openDrawer(state, inventory) {
    if (!state.keyFound) {
      state.keyFound = true;
      BellhavenState.addToInventory(inventory, {
        id: 'key', name: 'Brass Winding Key',
        blurb: 'Heavy, warm brass. It fits the keyhole on the Great Clock.',
      });
      setDialogue(state, 'Mara', 'Mara: “There it is — my brass winding key, under the spare springs. The clock’s keyhole is waiting.”');
      flashToast(state, '+ Brass Winding Key');
      sound('pickup');
      return;
    }
    setDialogue(state, 'Mara', 'Mara: “Only springs and screws in there now. The key is already in my pocket — or my hand.”');
  }

  // Puzzle 2 — the missing gear. The shelf holds the spare; the socket takes it.
  function takeFromShelf(state, inventory) {
    if (!state.gearFound) {
      state.gearFound = true;
      BellhavenState.addToInventory(inventory, {
        id: 'gear', name: 'Brass Gear',
        blurb: 'A toothed brass gear, exactly the size of the empty socket.',
      });
      setDialogue(state, 'Mara', 'Mara: “A spare gear, still bright. This is the tooth the clock has missed since spring.”');
      flashToast(state, '+ Brass Gear');
      sound('pickup');
      return;
    }
    setDialogue(state, 'Mara', 'Mara: “Spare springs, screws, and dust. The gear I needed is already with me.”');
  }

  // Using an inventory item on the clock: key winds it, gear fits the socket.
  function useItemOnClock(state, inventory, itemId) {
    if (itemId === 'key') {
      if (state.clockWound) {
        setDialogue(state, 'Mara', 'Mara: “Already wound — the spring hums like a bee in a jar.”');
        return;
      }
      state.clockWound = true;
      setDialogue(state, 'Mara', 'Mara: “Click… click… CLICK. The spring takes hold! The clock is wound — but it still will not turn.”');
      flashToast(state, 'The clock is wound!');
      sound('clank');
      return;
    }
    if (itemId === 'gear') {
      if (state.gearInstalled) {
        setDialogue(state, 'Mara', 'Mara: “The gear is already home, turning with its brothers.”');
        return;
      }
      state.gearInstalled = true;
      setDialogue(state, 'Mara', 'Mara: “It slides in — and the whole clockwork shivers awake. Now the hands must point at six.”');
      flashToast(state, 'Gear installed!');
      sound('clank');
      return;
    }
    if (itemId === 'oil') {
      setDialogue(state, 'Mara', BellhavenDialog.oilLine());
      return;
    }
    if (itemId === 'letter') {
      setDialogue(state, 'Mara', BellhavenDialog.letterLine());
      return;
    }
  }

  // Turning the hour hand. Only a fully repaired clock can strike the hour.
  function turnClockHands(state) {
    if (state.won) {
      window.location.href = window.location.pathname;
      return;
    }
    if (!BellhavenState.clockReady(state)) {
      setDialogue(state, 'Mara', BellhavenDialog.maraHint(state));
      flashToast(state, 'The clock is not ready yet');
      return;
    }
    state.clockHour = (state.clockHour % 12) + 1;
    if (state.clockHour === C.FESTIVAL_HOUR) {
      state.won = true;
      setDialogue(state, 'Narrator', BellhavenDialog.winLine(state));
      flashToast(state, 'DONG! DONG! DONG!');
      sound('win');
      return;
    }
    setDialogue(state, 'Mara', 'Mara: “The hour hand moves to ' + state.clockHour + '. The festival needs six.”');
  }

  // The main click dispatcher: an item in hand goes to the hotspot, else the
  // hotspot's own action runs. Returns nothing; it mutates state.
  function clickHotspot(state, inventory, hotspot) {
    state.clicks += 1;
    if (hotspot.id === 'clock' && state.selectedItem) {
      var used = state.selectedItem;
      state.selectedItem = null;
      useItemOnClock(state, inventory, used);
      return;
    }
    if (state.selectedItem) {
      // An item in hand belongs somewhere else — say so, then put it down.
      var names = { oil: 'Oil Can', letter: "Mayor's Letter", key: 'Brass Winding Key', gear: 'Brass Gear' };
      var held = names[state.selectedItem] || state.selectedItem;
      setDialogue(state, 'Mara', 'Mara: “No — the ' + held + ' doesn’t belong here. It has its own place, and this isn’t it.”');
      state.selectedItem = null;
      return;
    }
    if (hotspot.id === 'drawer') openDrawer(state, inventory);
    else if (hotspot.id === 'shelf') takeFromShelf(state, inventory);
    else if (hotspot.id === 'poster') setDialogue(state, 'Mara', BellhavenDialog.posterLine());
    else if (hotspot.id === 'pip') setDialogue(state, 'Pip', BellhavenDialog.pipLine(state));
    else if (hotspot.id === 'clock') turnClockHands(state);
  }

  // Clicking an inventory item picks it up (or puts it back down).
  function clickInventoryItem(state, itemId) {
    state.clicks += 1;
    if (state.selectedItem === itemId) {
      state.selectedItem = null;
      return;
    }
    state.selectedItem = itemId;
    var names = { oil: 'Oil Can', letter: "Mayor's Letter", key: 'Brass Winding Key', gear: 'Brass Gear' };
    setDialogue(state, 'Mara', 'Mara: “' + (names[itemId] || itemId) + ' in hand. Where does it belong?”');
  }

  return {
    HOTSPOTS: HOTSPOTS,
    hotspotAt: hotspotAt,
    clickHotspot: clickHotspot,
    clickInventoryItem: clickInventoryItem,
    setDialogue: setDialogue,
    flashToast: flashToast,
  };
})();
