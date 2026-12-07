// Bellhaven Clockmaker — state.js
// One job: the game's mutable state — flags, inventory, dialogue, score —
// and the small helpers that read and change it. No drawing here.

'use strict';

var BellhavenState = (function () {
  function newGame() {
    return {
      // Puzzle flags, in story order.
      keyFound: false, // brass winding key taken from the oak drawer
      clockWound: false, // key used on the Great Clock
      gearFound: false, // brass gear taken from the gear shelf
      gearInstalled: false, // gear fitted into the clockwork
      clockHour: 3, // hour hand position; the festival bell rings at six
      won: false, // the clock struck six and the festival began
      // Play tracking.
      clicks: 0,
      selectedItem: null, // id of the inventory item in hand, or null
      // What the player currently sees.
      dialogueSpeaker: 'Mara',
      dialogueText: 'The Great Clock stopped at three. The festival bell must ring at six — and it is my clock to wake.',
      toast: '', // short floating feedback line, drawn over the scene
      toastUntil: 0,
      hoveredHotspot: null, // hotspot id under the mouse, or null
      pulse: 0, // animation clock, advanced by the main loop
    };
  }

  // The inventory always opens with two objects, so the strip is never empty.
  function startingInventory() {
    return [
      { id: 'oil', name: 'Oil Can', blurb: 'A small brass oil can. The gears drink it gladly.' },
      { id: 'letter', name: "Mayor's Letter", blurb: '“Dear Mara — the Harvest Festival bell must ring at six, or not at all.”' },
    ];
  }

  function inventoryHas(state, inventory, id) {
    for (var i = 0; i < inventory.length; i++) {
      if (inventory[i].id === id) return true;
    }
    return false;
  }

  function addToInventory(inventory, item) {
    if (!inventoryHas(null, inventory, item.id)) inventory.push(item);
  }

  // Score climbs from 0 as the repair advances: 25 points per finished
  // step (key found, clock wound, gear fitted, festival won). No penalty
  // for clicks — the score is the repair, not a countdown.
  function score(state) {
    var steps = (state.keyFound ? 1 : 0) + (state.clockWound ? 1 : 0) +
      (state.gearInstalled ? 1 : 0) + (state.won ? 1 : 0);
    return steps * BellhavenConfig.SCORE_PER_STEP;
  }

  function clockReady(state) {
    return state.clockWound && state.gearInstalled;
  }

  return {
    newGame: newGame,
    startingInventory: startingInventory,
    inventoryHas: inventoryHas,
    addToInventory: addToInventory,
    score: score,
    clockReady: clockReady,
  };
})();
