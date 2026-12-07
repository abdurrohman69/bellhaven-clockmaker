// Bellhaven Clockmaker — dialog.js
// One job: every line anyone says. Pip the apprentice remembers what the
// player has already done, so his lines change as the puzzles are solved.

'use strict';

var BellhavenDialog = (function () {
  // Pip's greeting depends on how far the repair has come. This is the
  // game's memory: the same click gives a different line after each puzzle.
  function pipLine(state) {
    if (state.won) {
      return 'Pip: “It sings, Mara! The whole town is listening — the festival is saved!”';
    }
    if (BellhavenState.clockReady(state)) {
      return 'Pip: “The gears are turning and the spring is wound! Now set the hands to six — the poster says so.”';
    }
    if (state.gearInstalled) {
      return 'Pip: “The new gear fits like it was born there. But the spring is still asleep — it needs winding.”';
    }
    if (state.clockWound) {
      return 'Pip: “You wound it! I can hear the spring humming. Now the clock needs its missing gear from the shelf.”';
    }
    if (state.keyFound) {
      return 'Pip: “You found the winding key! The keyhole is on the clock, low on the right side. Turn it, Mara!”';
    }
    if (state.gearFound) {
      return 'Pip: “A spare gear! Master, the clock has been missing that tooth since spring.”';
    }
    return 'Pip: “Master Mara, the clock stopped at three and the festival is at six! Where do we even begin?”';
  }

  function maraHint(state) {
    if (!state.keyFound) {
      return 'Mara: “First I need the brass winding key. I keep my keys in the oak drawer of my workbench.”';
    }
    if (!state.clockWound) {
      return 'Mara: “The key is in my hand. The keyhole waits on the Great Clock.”';
    }
    if (!state.gearFound) {
      return 'Mara: “Wound, but silent — a gear is missing. My spare gears hang on the shelf by the clock.”';
    }
    if (!state.gearInstalled) {
      return 'Mara: “Gear in hand. It belongs in the clockwork, where the empty socket gapes.”';
    }
    return 'Mara: “Now the hands. The festival poster says the bell rings at six — turn the hour hand to six.”';
  }

  function posterLine() {
    return 'Festival poster: “HARVEST FESTIVAL — the Great Bell rings at SIX o’clock sharp. All of Bellhaven will be listening!”';
  }

  function letterLine() {
    return 'Mayor’s Letter: “Dear Mara — the Harvest Festival bell must ring at six, or not at all. Bellhaven is counting on you.”';
  }

  function oilLine() {
    return 'Mara: “My old oil can. The gears are oiled already — what they need is a winding, a gear, and the right hour.”';
  }

  function winLine(state) {
    return 'The Great Clock strikes SIX — dong, dong, dong! Below, the town square erupts: the Harvest Festival has begun, and Bellhaven is dancing. Score: ' + BellhavenState.score(state) + '.';
  }

  return {
    pipLine: pipLine,
    maraHint: maraHint,
    posterLine: posterLine,
    letterLine: letterLine,
    oilLine: oilLine,
    winLine: winLine,
  };
})();
