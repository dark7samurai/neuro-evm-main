/* НЕЙРО-ЭВМ — пиксельные сцены «Старого ЭВМ» + матричный дождь из символов и цифр */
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

  /* ---------- Сцена: изображение с экрана лого Лаборатории ---------- */
  var NEVML_EYES = [[19,14],[19,15],[19,16],[19,17],[19,18],[20,13],[20,14],[20,15],[20,16],[20,17],[20,18],[20,19],[21,13],[21,14],[21,16],[21,17],[21,18],[21,19],[22,13],[22,14],[22,15],[22,16],[22,17],[22,18],[22,19],[24,13],[24,14],[24,15],[24,16],[24,17],[24,18],[24,19],[25,13],[25,14],[25,15],[25,16],[25,17],[25,18],[25,19],[26,13],[26,14],[26,15],[26,16],[26,18],[26,19],[27,14],[27,15],[27,16],[27,17],[27,18]];
  var NEVML_BOLT_L = [[13,15],[13,16],[13,19],[13,20],[14,15],[14,16],[14,17],[14,18],[14,19],[14,20],[15,17],[15,18]];
  var NEVML_BOLT_R = [[32,15],[32,16],[32,19],[32,20],[33,15],[33,16],[33,17],[33,18],[33,19],[33,20],[34,17],[34,18]];
  var NEVML_SPARK_L = [[10,17],[11,12]];
  var NEVML_SPARK_R = [[36,12],[37,17]];

  function boltPhase(tick, period, begin) {
    var t = ((tick + begin) % period) / period;
    if (t < 0.06) return 1;
    if (t < 0.10) return 0.25;
    if (t < 0.55) return 1;
    if (t < 0.60) return 0.55;
    return 1;
  }
  function sparkPhase(tick, period, begin) {
    var t = ((tick + begin) % period) / period;
    if (t < 0.04) return 1;
    if (t < 0.07) return 0;
    if (t < 0.11) return 1;
    if (t < 0.14) return 0;
    return 1;
  }

  function labLogoScene(color) {
    return {
      draw: function (ctx, tick) {
        NEVML_EYES.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .8)); });
        var bl = boltPhase(tick, 26, 0);
        NEVML_BOLT_L.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .9 * bl)); });
        var br = boltPhase(tick, 26, 13);
        NEVML_BOLT_R.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .9 * br)); });
        var sl = sparkPhase(tick, 20, 7);
        if (sl > 0) NEVML_SPARK_L.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .75 * sl)); });
        var sr = sparkPhase(tick, 22, 17);
        if (sr > 0) NEVML_SPARK_R.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .75 * sr)); });
      }
    };
  }

  /* ---------- Сцена: изображение с экрана лого Мануфактуры NMM ---------- */
  var NMM_SHIP = [[21,15],[21,16],[22,13],[22,14],[22,15],[22,16],[22,17],[22,18],[22,19],[23,11],[23,12],[23,13],[23,14],[23,15],[23,16],[23,20],[24,13],[24,14],[24,15],[24,16],[24,17],[24,18],[25,15],[25,16]];
  var NMM_STARS = [[16,12],[17,18],[30,10],[31,15]];

  function nmmLogoScene(color) {
    return {
      draw: function (ctx, tick) {
        var dy = (Math.floor(tick / 30) % 2 === 0) ? 0 : 1;
        NMM_SHIP.forEach(function (c) { px(ctx, c[0], c[1] + dy, fade(color, .95)); });
        NMM_STARS.forEach(function (c, i) {
          var ph = sparkPhase(tick, 18 + i * 3, i * 5);
          if (ph > 0) px(ctx, c[0], c[1], fade(color, .8 * ph));
        });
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

  var factories = { brain: labLogoScene, rocket: nmmLogoScene, cat: catScene };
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

  /* ---------- Матричный дождь из символов и цифр Лоста ---------- */
  function startRain(canvas) {
    var ctx = canvas.getContext("2d");
    var SKY = "#7DD0EC";
    var CHARS = ["✧","✦","✩","✭","✫","★","✯","☀","☼","♡","❤","✿","❀","❆","❄","☯","♠︎","♥︎","♦︎","♣︎","♢","♤","♡","♧","⚛︎","☭","✕","☐","△","𐤏","☏","☎︎"];
    var WORDS = ["4","8","15","16","23","42"];
    var EMOJI = ["🎀","🍓","🍒","🍭","🧁","🐾"];

    var emojiCache = {};
    function tintedEmoji(ch) {
      if (emojiCache[ch]) return emojiCache[ch];
      var ec = document.createElement("canvas");
      ec.width = 20;
      ec.height = 20;
      var ectx = ec.getContext("2d");
      ectx.font = "15px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
      ectx.textBaseline = "top";
      ectx.fillText(ch, 2, 2);
      ectx.globalCompositeOperation = "source-in";
      ectx.fillStyle = SKY;
      ectx.fillRect(0, 0, 20, 20);
      emojiCache[ch] = ec;
      return ec;
    }
    var FONT = 14;
    var STEP_PX = 22;
    var cols = [];
    var words = [];
    var tickCount = 0;

    function resize() {
      canvas.width = canvas.clientWidth || canvas.offsetWidth;
      canvas.height = canvas.clientHeight || canvas.offsetHeight;
      cols = [];
      for (var x = STEP_PX / 2; x < canvas.width; x += STEP_PX) {
        cols.push({
          x: x + Math.random() * 8 - 4,
          y: Math.random() * canvas.height,
          speed: 4.2 + Math.random() * 2.0,
          seed: Math.floor(Math.random() * 977)
        });
      }
    }

    function drawWord(w) {
      ctx.font = "12px 'PT Mono', 'Courier Prime', monospace";
      var tw = ctx.measureText(w.text).width;
      if (w.x + tw > canvas.width - 8) w.x = canvas.width - tw - 8;
      ctx.fillStyle = fade(SKY, .6);
      ctx.fillText(w.text, w.x, w.y);
      ctx.fillStyle = fade(SKY, .24);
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
        var alphas = [.5, .32, .22, .14, .09, .06];
        for (var i = 0; i < 6; i++) {
          var yy = Math.round(c.y) - i * FONT;
          if (yy < -FONT || yy > canvas.height + FONT) continue;
          var pool = CHARS.length + EMOJI.length;
          var pick = Math.floor(Math.abs(headRow * 7 + ci * 13 + i * 5 + c.seed)) % pool;
          if (pick < CHARS.length) {
            ctx.fillStyle = fade(SKY, alphas[i]);
            ctx.fillText(CHARS[pick], c.x, yy);
          } else {
            ctx.globalAlpha = alphas[i] * 0.95;
            ctx.drawImage(tintedEmoji(EMOJI[pick - CHARS.length]), Math.round(c.x) - 3, yy - 3);
            ctx.globalAlpha = 1;
          }
        }
      });
      words.forEach(function (w) {
        w.y += 1.8;
        if (w.y > canvas.height + 6) w.dead = true;
        drawWord(w);
      });
      words = words.filter(function (w) { return !w.dead; });
      if (!words.length && tickCount % 60 === Math.floor(Math.random() * 3)) {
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
