/* НЕЙРО-ЭВМ — пиксельные сцены «Старого ЭВМ» + матричный дождь с именами проектов */
(function () {
  "use strict";

  var STEP_MS = 130;          // ретро-частота кадра
  var BG = "#050505";

  var FALLBACK = {
    "col-lab":   "#c4c4c4",
    "col-manuf": "#ffd700",
    "col-media": "#ff9fb2"
  };

  function fade(hex, f) {
    var r = parseInt(hex.slice(1, 3), 16);
    var g = parseInt(hex.slice(3, 5), 16);
    var b = parseInt(hex.slice(5, 7), 16);
    return "rgba(" + r + "," + g + "," + b + "," + f + ")";
  }

  function px(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  }

  /* ---------- Сцена: мозг + импульсы ---------- */
  function brainScene(color) {
    var cx = 24, cy = 14, rx = 10.5, ry = 6.5;
    var outline = [];
    for (var a = 0; a < 96; a++) {
      var t = a / 96 * 2 * Math.PI;
      outline.push([
        Math.round(cx + rx * Math.cos(t)),
        Math.round(cy + ry * Math.sin(t))
      ]);
    }
    var inner1 = [], inner2 = [];
    for (var i = 0; i < 72; i++) {
      var t2 = i / 72 * 2 * Math.PI;
      inner1.push([Math.round(cx + 7 * Math.cos(t2)), Math.round(cy + 4.4 * Math.sin(t2))]);
      inner2.push([Math.round(cx + 4 * Math.cos(t2)), Math.round(cy + 2.4 * Math.sin(t2))]);
    }
    return {
      draw: function (ctx, tick) {
        var n = outline.length;
        outline.forEach(function (p) { px(ctx, p[0], p[1], fade(color, .55)); });
        inner1.forEach(function (p) { px(ctx, p[0], p[1], fade(color, .35)); });
        inner2.forEach(function (p) { px(ctx, p[0], p[1], fade(color, .25)); });
        for (var k = 0; k < 3; k++) {
          var head = Math.floor((tick * 1.5 + k * n / 3) % n);
          px(ctx, outline[head][0], outline[head][1], color);
          px(ctx, outline[(head + 1) % n][0], outline[(head + 1) % n][1], fade(color, .8));
          px(ctx, outline[(head + 2) % n][0], outline[(head + 2) % n][1], fade(color, .5));
        }
        px(ctx, 23, 19, color); px(ctx, 24, 19, color); px(ctx, 23, 20, color); px(ctx, 24, 20, color);
      }
    };
  }

  /* ---------- Сцена: ракета + звёзды ---------- */
  function rocketScene(color) {
    var stars = [];
    for (var i = 0; i < 10; i++) {
      stars.push({ x: 2 + Math.floor(Math.random() * 44), y: Math.floor(Math.random() * 26), seed: Math.floor(Math.random() * 7) });
    }
    return {
      draw: function (ctx, tick) {
        stars.forEach(function (s) {
          s.y += 0.6;
          if (s.y > 30) { s.y = -1; s.x = 2 + Math.floor(Math.random() * 44); }
          if ((tick + s.seed) % 7 !== 5) px(ctx, Math.round(s.x), Math.round(s.y), fade(color, .8));
          if ((tick + s.seed) % 11 === 3) px(ctx, Math.round(s.x), Math.round(s.y) - 1, fade(color, .35));
        });
        for (var x = 19; x <= 29; x++) {
          px(ctx, x, 29, color);
          px(ctx, x, 30, fade(color, .6));
          px(ctx, x, 31, fade(color, .3));
        }
        px(ctx, 24, 8, color);
        for (var y = 9; y <= 11; y++) {
          px(ctx, 23, y, color); px(ctx, 24, y, color); px(ctx, 25, y, color);
        }
        for (var y2 = 12; y2 <= 20; y2++) {
          for (var x2 = 22; x2 <= 26; x2++) px(ctx, x2, y2, fade(color, .9));
        }
        px(ctx, 24, 14, BG); px(ctx, 24, 15, BG);
        px(ctx, 21, 19, color); px(ctx, 21, 20, color);
        px(ctx, 27, 19, color); px(ctx, 27, 20, color);
        px(ctx, 23, 21, color); px(ctx, 25, 21, color);
        px(ctx, 24, 22, fade(color, .7));
      }
    };
  }

  /* ---------- Сцена: котик + облачка + земля ---------- */
  function catScene(color) {
    var F_A = [
      "##  ##  ",
      "########",
      "########",
      " ###  ##",
      " #  #   ",
      " #   #  "
    ];
    var F_B = [
      "##  ##  ",
      "########",
      "########",
      " ###  ##",
      "  #  #  ",
      "   # #  "
    ];
    var catX = 4;
    var clouds = [
      { x: 40, y: 5 },
      { x: 22, y: 8 },
      { x: 8,  y: 4 }
    ];
    return {
      draw: function (ctx, tick) {
        clouds.forEach(function (c) {
          c.x -= 0.4;
          if (c.x < -4) c.x = 50;
          var cx2 = Math.round(c.x);
          px(ctx, cx2, c.y, fade(color, .5));
          px(ctx, cx2 + 1, c.y, fade(color, .7));
          px(ctx, cx2 + 2, c.y, fade(color, .5));
          px(ctx, cx2 + 1, c.y - 1, fade(color, .6));
        });
        var off = tick % 3;
        for (var x = 0; x < 48; x++) {
          if ((x + off) % 3 === 0) {
            px(ctx, x, 29, color);
            px(ctx, x, 30, fade(color, .55));
            px(ctx, x, 31, fade(color, .25));
          }
        }
        catX += 0.45;
        if (catX > 50) catX = -9;
        var frame = (Math.floor(tick / 4) % 2 === 0) ? F_A : F_B;
        var bx = Math.round(catX);
        frame.forEach(function (row, ry) {
          for (var rx = 0; rx < row.length; rx++) {
            if (row[rx] === "#") px(ctx, bx + rx, 23 + ry, color);
          }
        });
      }
    };
  }

  var factories = { brain: brainScene, rocket: rocketScene, cat: catScene };
  var runners = [];

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".evm-screen").forEach(function (canvas) {
    var col = canvas.closest(".col");
    var kind = canvas.getAttribute("data-scene");
    var color = (col && getComputedStyle(col).getPropertyValue("--accent").trim()) || FALLBACK[kind] || "#c4c4c4";
    var ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    runners.push({ ctx: ctx, scene: factories[kind](color) });
  });

  /* ---------- Матричный дождь с именами проектов ---------- */
  function startRain(canvas) {
    var ctx = canvas.getContext("2d");
    var SKY = "#7DD0EC";
    var CHARS = "01x0-01+1x01001x";
    var WORDS = ["ЛАБОРАТОРИЯ", "МАНУФАКТУРА", "МЕДИА"];
    var FONT = 14;
    var STEP_PX = 34;
    var cols = [];
    var words = [];
    var tickCount = 0;

    function resize() {
      canvas.width = canvas.clientWidth || canvas.offsetWidth;
      canvas.height = canvas.clientHeight || canvas.offsetHeight;
      cols = [];
      for (var x = STEP_PX / 2; x < canvas.width; x += STEP_PX) {
        cols.push({
          x: x + Math.random() * 10 - 5,
          y: Math.random() * canvas.height,
          speed: 1.6 + Math.random() * 1.4,
          seed: Math.floor(Math.random() * 977)
        });
      }
    }

    function drawWord(w) {
      ctx.font = "12px 'PT Mono', 'Courier Prime', monospace";
      var tw = ctx.measureText(w.text).width;
      if (w.x + tw > canvas.width - 8) w.x = canvas.width - tw - 8;
      ctx.fillStyle = fade(SKY, .55);
      ctx.fillText(w.text, w.x, w.y);
      ctx.fillStyle = fade(SKY, .22);
      ctx.fillRect(w.x, w.y + 2, tw, 1);
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "13px 'PT Mono', 'Courier Prime', monospace";
      ctx.textBaseline = "top";
      cols.forEach(function (c, ci) {
        c.y += c.speed;
        if (c.y - FONT * 6 > canvas.height) {
          c.y = -FONT * Math.floor(Math.random() * 8);
        }
        var headRow = Math.floor(c.y / FONT);
        var alphas = [.42, .26, .17, .11, .07, .05];
        for (var i = 0; i < 6; i++) {
          var yy = Math.round(c.y) - i * FONT;
          if (yy < -FONT || yy > canvas.height + FONT) continue;
          var ch = CHARS.charAt(Math.floor(Math.abs(headRow * 7 + ci * 13 + i * 5 + c.seed)) % CHARS.length);
          ctx.fillStyle = fade(SKY, alphas[i]);
          ctx.fillText(ch, c.x, yy);
        }
      });
      words.forEach(function (w) {
        w.y += 0.9;
        if (w.y > canvas.height + 6) w.dead = true;
        drawWord(w);
      });
      words = words.filter(function (w) { return !w.dead; });
      if (!words.length && tickCount % 90 === Math.floor(Math.random() * 3)) {
        var text = WORDS[Math.floor(Math.random() * WORDS.length)];
        ctx.font = "12px 'PT Mono', 'Courier Prime', monospace";
        var tw2 = ctx.measureText(text).width;
        words.push({
          text: text,
          x: 10 + Math.random() * Math.max(10, canvas.width - tw2 - 20),
          y: -6
        });
      }
      tickCount++;
    }

    resize();
    window.addEventListener("resize", resize);
    return draw;
  }

  var rainDraw = null;
  var rainCanvas = document.getElementById("rain-canvas");
  if (rainCanvas && !reduced) {
    try { rainDraw = startRain(rainCanvas); } catch (e) { rainDraw = null; }
  }

  var last = 0, tick = 0;
  function loop(ts) {
    if (ts - last >= STEP_MS) {
      last = ts;
      tick = (tick + 1) % 1000000;
      runners.forEach(function (r) {
        r.ctx.fillStyle = BG;
        r.ctx.fillRect(0, 0, 48, 32);
        r.scene.draw(r.ctx, tick);
      });
      if (rainDraw) rainDraw();
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
