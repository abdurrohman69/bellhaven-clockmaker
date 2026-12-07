// Bellhaven Clockmaker — main.js
// One job: boot the game — build the canvas, wire input, stage screenshots,
// and run the animation loop that repaints the workshop every frame.

'use strict';

(function () {
  var C = BellhavenConfig;

  function fitCanvas(canvas) {
    // Keep the 1280x720 scene whole at any window size, letterboxed.
    var scale = Math.min(window.innerWidth / C.VIEW_WIDTH, window.innerHeight / C.VIEW_HEIGHT);
    canvas.style.width = Math.floor(C.VIEW_WIDTH * scale) + 'px';
    canvas.style.height = Math.floor(C.VIEW_HEIGHT * scale) + 'px';
  }

  function boot() {
    var canvas = document.getElementById('game');
    var ctx = canvas.getContext('2d');
    canvas.width = C.VIEW_WIDTH;
    canvas.height = C.VIEW_HEIGHT;
    fitCanvas(canvas);
    window.addEventListener('resize', function () { fitCanvas(canvas); });

    var state = BellhavenState.newGame();
    var inventory = BellhavenState.startingInventory();
    BellhavenInput.attach(canvas, state, inventory);
    BellhavenShots.applyShot(state, inventory);

    var last = performance.now();
    function frame(now) {
      state.pulse = (now - last) / 1000 + (state.pulse || 0);
      last = now;
      BellhavenRender.paintScene(ctx, state, inventory);
      requestAnimationFrame(frame);
    }

    // Paint once right away, synchronously: a background tab's
    // requestAnimationFrame may be throttled, and the screenshot tool must
    // never catch a blank canvas.
    BellhavenRender.paintScene(ctx, state, inventory);
    requestAnimationFrame(frame);

    // The screenshot tool waits for this flag; set it on a timer (not on a
    // frame) so it fires even where animation frames are throttled.
    setTimeout(function () {
      window.__shotReady = true;
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
