// Bellhaven Clockmaker — input.js
// One job: the mouse. It maps screen pixels to the logical canvas, tracks
// the hovered hotspot (cursor + tooltip), and dispatches clicks to the world.

'use strict';

var BellhavenInput = (function () {
  var C = BellhavenConfig;

  function toLogical(canvas, clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * (C.VIEW_WIDTH / rect.width),
      y: (clientY - rect.top) * (C.VIEW_HEIGHT / rect.height),
    };
  }

  // Which inventory slot, if any, sits under this logical point.
  function inventorySlotAt(state, inventory, x, y) {
    if (y < C.INVENTORY_TOP + 10 || y > C.INVENTORY_TOP + 70) return null;
    var slotX = 260;
    for (var i = 0; i < inventory.length; i++) {
      if (x >= slotX && x <= slotX + 150) return inventory[i].id;
      slotX += 162;
    }
    return null;
  }

  function updateHover(canvas, state, inventory, clientX, clientY) {
    var p = toLogical(canvas, clientX, clientY);
    state.mouseX = p.x;
    state.mouseY = p.y;
    var slot = inventorySlotAt(state, inventory, p.x, p.y);
    if (slot) {
      state.hoveredHotspot = null;
      canvas.style.cursor = 'pointer';
      return;
    }
    var hot = BellhavenWorld.hotspotAt(p.x, p.y);
    state.hoveredHotspot = hot ? hot.id : null;
    canvas.style.cursor = hot ? 'pointer' : 'default';
  }

  function sound(name) {
    // sound.js loads before input.js, but never let a missing AudioContext
    // (or a missing file) break a click.
    try {
      if (typeof BellhavenSound !== 'undefined' && BellhavenSound[name]) {
        BellhavenSound[name]();
      }
    } catch (e) { /* silent game is still a working game */ }
  }

  function handleClick(canvas, state, inventory, clientX, clientY) {
    sound('click');
    var p = toLogical(canvas, clientX, clientY);
    var slot = inventorySlotAt(state, inventory, p.x, p.y);
    if (slot) {
      BellhavenWorld.clickInventoryItem(state, slot);
      return;
    }
    var hot = BellhavenWorld.hotspotAt(p.x, p.y);
    if (hot) {
      BellhavenWorld.clickHotspot(state, inventory, hot);
      return;
    }
    // Clicking empty space puts the item back down and clears the selection.
    state.selectedItem = null;
  }

  function attach(canvas, state, inventory) {
    // First pointerdown unlocks the AudioContext (autoplay rule).
    canvas.addEventListener('pointerdown', function () { sound('ensure'); });
    canvas.addEventListener('mousemove', function (ev) {
      updateHover(canvas, state, inventory, ev.clientX, ev.clientY);
    });
    canvas.addEventListener('click', function (ev) {
      handleClick(canvas, state, inventory, ev.clientX, ev.clientY);
    });
    // Keyboard: number keys 1-4 pick an inventory item, Escape clears it.
    window.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        state.selectedItem = null;
        return;
      }
      var n = parseInt(ev.key, 10);
      if (n >= 1 && n <= inventory.length) {
        BellhavenWorld.clickInventoryItem(state, inventory[n - 1].id);
      }
    });
  }

  return {
    attach: attach,
    updateHover: updateHover,
    handleClick: handleClick,
  };
})();
