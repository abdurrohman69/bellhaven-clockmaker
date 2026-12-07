// Bellhaven Clockmaker — render.js
// One job: paint everything — the workshop, the dusk window, Mara, Pip,
// the Great Clock, the dialogue bar and the inventory strip — on one canvas.

'use strict';

var BellhavenRender = (function () {
  var C = BellhavenConfig;
  var P = C.PALETTE;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawGear(ctx, cx, cy, r, teeth, color, dark) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (var i = 0; i < teeth; i++) {
      var a = (i / teeth) * Math.PI * 2;
      var a2 = ((i + 0.5) / teeth) * Math.PI * 2;
      var a3 = ((i + 1) / teeth) * Math.PI * 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(a2) * (r + r * 0.22), Math.sin(a2) * (r + r * 0.22));
      ctx.lineTo(Math.cos(a3) * r, Math.sin(a3) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function paintWallAndFloor(ctx) {
    var wall = ctx.createLinearGradient(0, 0, 0, C.SCENE_HEIGHT);
    wall.addColorStop(0, P.wall);
    wall.addColorStop(1, P.wallDark);
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, C.VIEW_WIDTH, C.SCENE_HEIGHT);
    // Wooden floorboards.
    ctx.fillStyle = P.floor;
    ctx.fillRect(0, 470, C.VIEW_WIDTH, C.SCENE_HEIGHT - 470);
    ctx.strokeStyle = P.floorLight;
    ctx.lineWidth = 2;
    for (var x = 0; x < C.VIEW_WIDTH; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 470);
      ctx.lineTo(x - 24, C.SCENE_HEIGHT);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.moveTo(0, 470);
    ctx.lineTo(C.VIEW_WIDTH, 470);
    ctx.stroke();
    // Title plaque, top-left.
    ctx.fillStyle = 'rgba(20,12,6,0.55)';
    roundRect(ctx, 18, 14, 430, 54, 10);
    ctx.fill();
    ctx.fillStyle = P.brassLight;
    ctx.font = 'bold 26px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('The Clockmaker of Bellhaven', 34, 34);
    ctx.fillStyle = P.textDim;
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Wind the Great Clock before the festival bell at six.', 34, 56);
  }

  function paintWindow(ctx, t) {
    // Round window: dusk sky, rooftops, first stars, festival lanterns.
    var cx = 620, cy = 210, r = 118;
    var sky = ctx.createLinearGradient(0, cy - r, 0, cy + r);
    sky.addColorStop(0, P.skyDuskTop);
    sky.addColorStop(0.55, P.skyDuskMid);
    sky.addColorStop(1, P.skyDuskLow);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = sky;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    // Low sun.
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(cx + 44, cy + 52, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 217, 138, 0.25)';
    ctx.beginPath();
    ctx.arc(cx + 44, cy + 52, 44, 0, Math.PI * 2);
    ctx.fill();
    // Stars fading in.
    ctx.fillStyle = '#fff8dd';
    var stars = [[-70, -70], [-30, -88], [10, -60], [70, -84], [-88, -20], [88, -30], [0, -95]];
    for (var i = 0; i < stars.length; i++) {
      ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t * 1.5 + i);
      ctx.fillRect(cx + stars[i][0], cy + stars[i][1], 3, 3);
    }
    ctx.globalAlpha = 1;
    // Town rooftops and chimneys.
    ctx.fillStyle = '#3a2430';
    ctx.beginPath();
    ctx.moveTo(cx - r, cy + 118);
    ctx.lineTo(cx - r, cy + 62);
    ctx.lineTo(cx - 62, cy + 30);
    ctx.lineTo(cx - 10, cy + 66);
    ctx.lineTo(cx + 34, cy + 38);
    ctx.lineTo(cx + 84, cy + 70);
    ctx.lineTo(cx + r, cy + 44);
    ctx.lineTo(cx + r, cy + 118);
    ctx.closePath();
    ctx.fill();
    // Lit windows in the town.
    ctx.fillStyle = '#ffd98a';
    var wins = [[-58, 74], [-20, 82], [18, 66], [58, 80], [92, 62]];
    for (var j = 0; j < wins.length; j++) {
      ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 2 + j * 2);
      ctx.fillRect(cx + wins[j][0], cy + wins[j][1], 7, 9);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    // Brass ring and crossbars.
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();
  }

  function paintPoster(ctx) {
    ctx.fillStyle = P.paper;
    roundRect(ctx, 400, 96, 92, 128, 4);
    ctx.fill();
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 3;
    roundRect(ctx, 400, 96, 92, 128, 4);
    ctx.stroke();
    ctx.fillStyle = '#8a2f23';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('HARVEST', 446, 118);
    ctx.fillText('FESTIVAL', 446, 136);
    ctx.fillStyle = P.ink;
    ctx.font = '13px Georgia, serif';
    ctx.fillText('The Great Bell', 446, 158);
    ctx.fillText('rings at', 446, 174);
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillStyle = '#8a2f23';
    ctx.fillText('6', 446, 204);
    ctx.font = '11px Georgia, serif';
    ctx.fillStyle = P.ink;
    ctx.fillText('o’clock sharp!', 446, 216);
  }

  function paintWorkbench(ctx) {
    // Bench top and legs.
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(60, 396, 260, 14);
    ctx.fillStyle = P.wood;
    ctx.fillRect(60, 386, 260, 12);
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(74, 410, 16, 60);
    ctx.fillRect(290, 410, 16, 60);
    // Drawer with a brass knob — the first hotspot.
    ctx.fillStyle = '#a06a33';
    roundRect(ctx, 96, 398, 150, 96, 6);
    ctx.fill();
    ctx.strokeStyle = P.woodDark;
    ctx.lineWidth = 3;
    roundRect(ctx, 96, 398, 150, 96, 6);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.moveTo(106, 446);
    ctx.lineTo(236, 446);
    ctx.stroke();
    ctx.fillStyle = P.brassLight;
    ctx.beginPath();
    ctx.arc(171, 422, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.brassDark;
    ctx.beginPath();
    ctx.arc(171, 422, 4, 0, Math.PI * 2);
    ctx.fill();
    // Tools on the bench: hammer, screwdriver, oil rag.
    ctx.fillStyle = P.iron;
    ctx.fillRect(262, 372, 10, 16);
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(266, 356, 5, 18);
    ctx.fillStyle = '#b8b0a0';
    ctx.beginPath();
    ctx.arc(96, 380, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7a6a4a';
    ctx.fillRect(88, 378, 16, 5);
  }

  function paintClock(ctx, state, t) {
    var cx = 1030, cy = 180, r = 112;
    // Wooden case.
    ctx.fillStyle = '#4a2c14';
    roundRect(ctx, cx - 138, cy - 128, 276, 308, 18);
    ctx.fill();
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 4;
    roundRect(ctx, cx - 138, cy - 128, 276, 308, 18);
    ctx.stroke();
    // Face.
    ctx.fillStyle = P.paper;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    // Hour marks and numerals.
    ctx.fillStyle = P.ink;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (var h = 1; h <= 12; h++) {
      var a = (h / 12) * Math.PI * 2 - Math.PI / 2;
      var nx = cx + Math.cos(a) * (r - 26);
      var ny = cy + Math.sin(a) * (r - 26) + 1;
      ctx.fillText(String(h), nx, ny);
    }
    // Exposed clockwork under the face: gears turn when wound.
    var spin = state.clockWound ? t * 0.6 : 0;
    var gearY = 300;
    ctx.save();
    ctx.translate(cx - 52, gearY);
    ctx.rotate(spin);
    drawGear(ctx, 0, 0, 30, 10, state.gearInstalled ? P.brass : P.iron, P.ironDark);
    ctx.restore();
    ctx.save();
    ctx.translate(cx + 52, gearY);
    ctx.rotate(-spin * 1.4);
    drawGear(ctx, 0, 0, 25, 8, P.brass, P.brassDark);
    ctx.restore();
    // Empty socket where the gear belongs.
    if (!state.gearInstalled) {
      ctx.strokeStyle = '#c0392b';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.arc(cx - 52, gearY, 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    // Keyhole.
    ctx.fillStyle = P.ironDark;
    ctx.beginPath();
    ctx.arc(cx + 92, gearY - 8, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx + 89, gearY - 8, 6, 12);
    // Hands: minute at twelve, hour at the state's hour.
    var hourAngle = ((state.clockHour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = P.ink;
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(hourAngle) * 58, cy + Math.sin(hourAngle) * 58);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy - 84);
    ctx.stroke();
    ctx.fillStyle = P.brassDark;
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
    // Status plate under the clockwork, inside the case.
    var plate = 'STOPPED AT THREE';
    var plateColor = '#e8a34c';
    if (state.won) { plate = 'STRIKES SIX — FESTIVAL!'; plateColor = '#7fc98a'; }
    else if (state.clockWound && state.gearInstalled) { plate = 'RUNNING — SET THE HANDS'; plateColor = '#7fc98a'; }
    else if (state.clockWound) { plate = 'WOUND — AWAITING GEAR'; plateColor = '#7fc98a'; }
    ctx.fillStyle = plateColor;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText(plate, cx, cy + 168);
  }

  function paintShelf(ctx, state) {
    ctx.fillStyle = P.wood;
    ctx.fillRect(880, 420, 300, 12);
    ctx.fillStyle = P.woodDark;
    ctx.fillRect(896, 432, 12, 38);
    ctx.fillRect(1152, 432, 12, 38);
    // Spare gears on the shelf; the brass one leaves when taken.
    drawGear(ctx, 922, 404, 18, 8, P.iron, P.ironDark);
    if (!state.gearFound) drawGear(ctx, 972, 404, 21, 10, P.brass, P.brassDark);
    drawGear(ctx, 1030, 404, 16, 8, P.brass, P.brassDark);
    ctx.fillStyle = P.paper;
    roundRect(ctx, 1078, 388, 86, 30, 4);
    ctx.fill();
    ctx.fillStyle = P.ink;
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('SPARES', 1121, 407);
  }

  function paintMara(ctx, t) {
    // Mara, the old clockmaker: teal dress, cream apron, grey bun, brass key ring.
    var x = 350, y = 470, bob = Math.sin(t * 1.2) * 2;
    ctx.save();
    ctx.translate(x, y + bob);
    // Dress.
    ctx.fillStyle = '#2f6b6b';
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.quadraticCurveTo(-40, -78, -20, -96);
    ctx.lineTo(20, -96);
    ctx.quadraticCurveTo(40, -78, 34, 0);
    ctx.closePath();
    ctx.fill();
    // Apron.
    ctx.fillStyle = '#efe3c2';
    ctx.beginPath();
    ctx.moveTo(-18, -92);
    ctx.lineTo(18, -92);
    ctx.lineTo(26, -6);
    ctx.lineTo(-26, -6);
    ctx.closePath();
    ctx.fill();
    // Arms reaching toward the bench.
    ctx.strokeStyle = '#e8b98a';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -88);
    ctx.quadraticCurveTo(-52, -70, -72, -52);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, -88);
    ctx.quadraticCurveTo(44, -72, 58, -58);
    ctx.stroke();
    // Head and grey bun.
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(0, -112, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cfcfcf';
    ctx.beginPath();
    ctx.arc(0, -124, 15, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -128, 8, 0, Math.PI * 2);
    ctx.fill();
    // Spectacles.
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-6, -112, 5, 0, Math.PI * 2);
    ctx.arc(7, -112, 5, 0, Math.PI * 2);
    ctx.stroke();
    // Brass key ring at her belt.
    ctx.strokeStyle = P.brassLight;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(30, -40, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Name label.
    ctx.fillStyle = 'rgba(20,12,6,0.6)';
    roundRect(ctx, x - 52, y + 8, 104, 22, 8);
    ctx.fill();
    ctx.fillStyle = P.text;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Mara, Clockmaker', x, y + 23);
  }

  function paintPip(ctx, t) {
    // Pip, the young apprentice: green tunic, flat cap, eager wave.
    var x = 790, y = 490, wave = Math.sin(t * 2.4) * 6;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#4a7a2e';
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.quadraticCurveTo(-26, -52, -12, -62);
    ctx.lineTo(12, -62);
    ctx.quadraticCurveTo(26, -52, 22, 0);
    ctx.closePath();
    ctx.fill();
    // Waving arm.
    ctx.strokeStyle = '#e8b98a';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -54);
    ctx.quadraticCurveTo(34, -70, 40 + wave, -92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, -54);
    ctx.quadraticCurveTo(-30, -40, -34, -22);
    ctx.stroke();
    // Head and cap.
    ctx.fillStyle = '#f0c090';
    ctx.beginPath();
    ctx.arc(0, -76, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6b4a1f';
    ctx.beginPath();
    ctx.arc(0, -84, 14, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-15, -86, 30, 5);
    // Eyes.
    ctx.fillStyle = P.ink;
    ctx.beginPath();
    ctx.arc(-5, -76, 2, 0, Math.PI * 2);
    ctx.arc(5, -76, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(20,12,6,0.6)';
    roundRect(ctx, x - 56, y + 8, 112, 22, 8);
    ctx.fill();
    ctx.fillStyle = P.text;
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Pip, the Apprentice', x, y + 23);
  }

  function paintHotspotMarkers(ctx, state) {
    // Every hotspot carries a small pulsing brass dot so it reads as usable;
    // the hovered one gets a bright ring and its name in a tooltip.
    var pulse = 0.6 + 0.4 * Math.sin(state.pulse * 3);
    for (var i = 0; i < BellhavenWorld.HOTSPOTS.length; i++) {
      var h = BellhavenWorld.HOTSPOTS[i];
      var cx = h.x + h.w / 2;
      var cy = h.y + 8;
      var hovered = state.hoveredHotspot === h.id;
      ctx.save();
      ctx.globalAlpha = hovered ? 1 : 0.55 + 0.3 * pulse;
      ctx.fillStyle = P.brassLight;
      ctx.strokeStyle = P.brassDark;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, hovered ? 11 : 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = P.ink;
      ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', cx, cy + 0.5);
      ctx.restore();
      if (hovered) {
        ctx.save();
        ctx.strokeStyle = P.hotspotGlow;
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 6]);
        roundRect(ctx, h.x - 4, h.y - 4, h.w + 8, h.h + 8, 10);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function paintToast(ctx, state) {
    if (!state.toast || state.pulse > state.toastUntil) return;
    ctx.save();
    ctx.font = 'bold 22px Georgia, serif';
    ctx.textAlign = 'center';
    var w = ctx.measureText(state.toast).width + 44;
    var x = (C.VIEW_WIDTH - w) / 2;
    ctx.fillStyle = 'rgba(20,12,6,0.85)';
    roundRect(ctx, x, 84, w, 44, 12);
    ctx.fill();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 2;
    roundRect(ctx, x, 84, w, 44, 12);
    ctx.stroke();
    ctx.fillStyle = P.brassLight;
    ctx.textBaseline = 'middle';
    ctx.fillText(state.toast, C.VIEW_WIDTH / 2, 107);
    ctx.restore();
  }

  function paintDialogueBar(ctx, state) {
    ctx.fillStyle = C.PALETTE.dialogueBg;
    ctx.fillRect(0, C.DIALOGUE_TOP, C.VIEW_WIDTH, C.DIALOGUE_HEIGHT);
    ctx.strokeStyle = P.dialogueBorder;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, C.DIALOGUE_TOP);
    ctx.lineTo(C.VIEW_WIDTH, C.DIALOGUE_TOP);
    ctx.stroke();
    // Speaker tag.
    ctx.fillStyle = P.brass;
    roundRect(ctx, 24, C.DIALOGUE_TOP + 10, 150, 28, 8);
    ctx.fill();
    ctx.fillStyle = P.ink;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.dialogueSpeaker, 99, C.DIALOGUE_TOP + 25);
    // Wrapped dialogue text.
    ctx.fillStyle = P.text;
    ctx.font = '19px Georgia, serif';
    ctx.textAlign = 'left';
    var words = state.dialogueText.split(' ');
    var lines = [''];
    var li = 0;
    for (var i = 0; i < words.length; i++) {
      var test = lines[li] === '' ? words[i] : lines[li] + ' ' + words[i];
      if (ctx.measureText(test).width > 1040 && lines[li] !== '') {
        lines.push(words[i]);
        li++;
      } else {
        lines[li] = test;
      }
    }
    for (var j = 0; j < lines.length && j < 2; j++) {
      ctx.fillText(lines[j], 196, C.DIALOGUE_TOP + 28 + j * 26);
    }
  }

  function drawItemIcon(ctx, id, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    if (id === 'oil') {
      ctx.fillStyle = P.brass;
      roundRect(ctx, -14, -8, 28, 24, 4);
      ctx.fill();
      ctx.fillStyle = P.brassDark;
      ctx.fillRect(6, -18, 12, 10);
      ctx.beginPath();
      ctx.moveTo(14, -12);
      ctx.lineTo(24, -20);
      ctx.lineTo(24, -4);
      ctx.closePath();
      ctx.fill();
    } else if (id === 'letter') {
      ctx.fillStyle = P.paper;
      ctx.fillRect(-16, -12, 32, 24);
      ctx.strokeStyle = P.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -12, 32, 24);
      ctx.beginPath();
      ctx.moveTo(-16, -12);
      ctx.lineTo(0, 4);
      ctx.lineTo(16, -12);
      ctx.stroke();
    } else if (id === 'key') {
      ctx.strokeStyle = P.brassLight;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-8, 0, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(20, 0);
      ctx.moveTo(14, 0);
      ctx.lineTo(14, 8);
      ctx.moveTo(20, 0);
      ctx.lineTo(20, 8);
      ctx.stroke();
    } else if (id === 'gear') {
      drawGear(ctx, 0, 0, size * 0.32, 8, P.brass, P.brassDark);
    }
    ctx.restore();
  }

  function paintInventoryStrip(ctx, state, inventory) {
    ctx.fillStyle = P.inventoryBg;
    ctx.fillRect(0, C.INVENTORY_TOP, C.VIEW_WIDTH, C.INVENTORY_HEIGHT);
    ctx.strokeStyle = P.brassDark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, C.INVENTORY_TOP);
    ctx.lineTo(C.VIEW_WIDTH, C.INVENTORY_TOP);
    ctx.stroke();
    ctx.fillStyle = P.textDim;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('INVENTORY', 24, C.INVENTORY_TOP + 40);
    ctx.fillStyle = P.textDim;
    ctx.font = '13px Georgia, serif';
    ctx.fillText('Click an item, then click where it belongs.', 24, C.INVENTORY_TOP + 62);
    // Slots, left to right: icon on the left, name wrapped on two lines.
    // An item already spent on the clock (key once wound, gear once fitted)
    // stays in the strip but is dimmed, with a tick to mark it used.
    var slotX = 260;
    for (var i = 0; i < inventory.length; i++) {
      var item = inventory[i];
      var selected = state.selectedItem === item.id;
      var used = (item.id === 'key' && state.clockWound) ||
        (item.id === 'gear' && state.gearInstalled);
      ctx.save();
      if (used) ctx.globalAlpha = 0.45;
      ctx.fillStyle = selected ? '#5a3d16' : P.inventorySlot;
      roundRect(ctx, slotX, C.INVENTORY_TOP + 10, 150, 60, 8);
      ctx.fill();
      ctx.strokeStyle = selected ? P.brassLight : P.inventorySlotBorder;
      ctx.lineWidth = selected ? 3 : 2;
      roundRect(ctx, slotX, C.INVENTORY_TOP + 10, 150, 60, 8);
      ctx.stroke();
      drawItemIcon(ctx, item.id, slotX + 28, C.INVENTORY_TOP + 40, 56);
      var nameLines = item.name.split(' ');
      var first = nameLines[0];
      var rest = nameLines.slice(1).join(' ');
      ctx.fillStyle = P.text;
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(first, slotX + 52, C.INVENTORY_TOP + 32);
      if (rest) ctx.fillText(rest, slotX + 52, C.INVENTORY_TOP + 50);
      ctx.restore();
      if (used) {
        ctx.fillStyle = '#7fc98a';
        ctx.font = 'bold 18px Georgia, serif';
        ctx.textAlign = 'right';
        ctx.fillText('✓', slotX + 142, C.INVENTORY_TOP + 30);
      }
      slotX += 162;
    }
    // Score and progress, right side.
    ctx.fillStyle = P.text;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('Score: ' + BellhavenState.score(state), C.VIEW_WIDTH - 24, C.INVENTORY_TOP + 30);
    ctx.fillStyle = P.textDim;
    ctx.font = '14px Georgia, serif';
    var steps = (state.keyFound ? 1 : 0) + (state.clockWound ? 1 : 0) + (state.gearInstalled ? 1 : 0) + (state.won ? 1 : 0);
    ctx.fillText('Repair: ' + steps + ' of 4 steps', C.VIEW_WIDTH - 24, C.INVENTORY_TOP + 56);
  }

  function paintTooltip(ctx, state) {
    if (!state.hoveredHotspot || state.mouseX === undefined) return;
    var h = null;
    for (var i = 0; i < BellhavenWorld.HOTSPOTS.length; i++) {
      if (BellhavenWorld.HOTSPOTS[i].id === state.hoveredHotspot) h = BellhavenWorld.HOTSPOTS[i];
    }
    if (!h) return;
    var label = h.verb + ' ' + h.name;
    ctx.save();
    ctx.font = 'bold 15px Georgia, serif';
    var w = ctx.measureText(label).width + 24;
    var x = Math.min(Math.max(state.mouseX + 16, 8), C.VIEW_WIDTH - w - 8);
    var y = Math.min(Math.max(state.mouseY - 34, 8), C.VIEW_HEIGHT - 34);
    ctx.fillStyle = 'rgba(20,12,6,0.92)';
    roundRect(ctx, x, y, w, 28, 8);
    ctx.fill();
    ctx.strokeStyle = P.brass;
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, y, w, 28, 8);
    ctx.stroke();
    ctx.fillStyle = P.brassLight;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + 12, y + 15);
    ctx.restore();
  }

  function paintWinBanner(ctx, state) {
    if (!state.won) return;
    // Golden dusk light floods the workshop.
    var glow = ctx.createRadialGradient(640, 260, 40, 640, 260, 700);
    glow.addColorStop(0, 'rgba(255, 214, 120, 0.28)');
    glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, C.VIEW_WIDTH, C.SCENE_HEIGHT);
    ctx.fillStyle = 'rgba(20,12,6,0.6)';
    roundRect(ctx, 290, 150, 700, 170, 16);
    ctx.fill();
    ctx.strokeStyle = P.brassLight;
    ctx.lineWidth = 3;
    roundRect(ctx, 290, 150, 700, 170, 16);
    ctx.stroke();
    ctx.fillStyle = P.brassLight;
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('THE FESTIVAL BEGINS!', 640, 205);
    ctx.fillStyle = P.text;
    ctx.font = '21px Georgia, serif';
    ctx.fillText('The Great Clock strikes six — and all of Bellhaven dances.', 640, 252);
    ctx.fillStyle = P.brassLight;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('Final score: ' + BellhavenState.score(state) + '  •  Click the clock to play again', 640, 290);
  }

  function paintScene(ctx, state, inventory) {
    var t = state.pulse;
    paintWallAndFloor(ctx);
    paintWindow(ctx, t);
    paintPoster(ctx);
    paintWorkbench(ctx);
    paintShelf(ctx, state);
    paintClock(ctx, state, t);
    paintMara(ctx, t);
    paintPip(ctx, t);
    paintHotspotMarkers(ctx, state);
    paintToast(ctx, state);
    paintWinBanner(ctx, state);
    paintDialogueBar(ctx, state);
    paintInventoryStrip(ctx, state, inventory);
    paintTooltip(ctx, state);
  }

  return {
    paintScene: paintScene,
    drawItemIcon: drawItemIcon,
  };
})();
