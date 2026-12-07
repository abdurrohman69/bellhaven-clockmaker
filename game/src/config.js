// Bellhaven Clockmaker — config.js
// One job: every tunable number, colour and piece of text the rest of the
// game shares, so balancing and wording live in exactly one place.

'use strict';

var BellhavenConfig = (function () {
  // Logical canvas size. The page scales this canvas to fit the window.
  var VIEW_WIDTH = 1280;
  var VIEW_HEIGHT = 720;

  // Vertical bands of the screen.
  var SCENE_HEIGHT = 556; // painted workshop scene
  var DIALOGUE_TOP = 556; // dialogue bar
  var DIALOGUE_HEIGHT = 84;
  var INVENTORY_TOP = 640; // inventory strip
  var INVENTORY_HEIGHT = 80;

  // The story's deadline: the festival bell rings at six o'clock.
  var FESTIVAL_HOUR = 6;

  // Score: 25 points per finished repair step, from 0 up to 100.
  var SCORE_PER_STEP = 25;

  var PALETTE = {
    wall: '#7a5230',
    wallDark: '#5d3c22',
    floor: '#4a2f1c',
    floorLight: '#6b4527',
    wood: '#8a5a2b',
    woodDark: '#6e451f',
    brass: '#d9a441',
    brassLight: '#f2c96b',
    brassDark: '#9a6f1f',
    iron: '#5b6068',
    ironDark: '#3a3e45',
    paper: '#f4e8c8',
    ink: '#2b2118',
    skyDuskTop: '#2e3a6e',
    skyDuskMid: '#b5654a',
    skyDuskLow: '#e8a34c',
    dialogueBg: 'rgba(24, 16, 10, 0.92)',
    dialogueBorder: '#d9a441',
    inventoryBg: '#241608',
    inventorySlot: '#3a2a16',
    inventorySlotBorder: '#8a6a35',
    hotspotGlow: 'rgba(242, 201, 107, 0.85)',
    text: '#f4e8c8',
    textDim: '#cbb98d',
  };

  var TITLE = 'The Clockmaker of Bellhaven';
  var SUBTITLE = 'A point-and-click tale — wind the Great Clock before the festival bell.';

  return {
    VIEW_WIDTH: VIEW_WIDTH,
    VIEW_HEIGHT: VIEW_HEIGHT,
    SCENE_HEIGHT: SCENE_HEIGHT,
    DIALOGUE_TOP: DIALOGUE_TOP,
    DIALOGUE_HEIGHT: DIALOGUE_HEIGHT,
    INVENTORY_TOP: INVENTORY_TOP,
    INVENTORY_HEIGHT: INVENTORY_HEIGHT,
    FESTIVAL_HOUR: FESTIVAL_HOUR,
    SCORE_PER_STEP: SCORE_PER_STEP,
    PALETTE: PALETTE,
    TITLE: TITLE,
    SUBTITLE: SUBTITLE,
  };
})();
