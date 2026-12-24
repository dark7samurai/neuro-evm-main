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

  /* ---------- Сцена: лого Нейро-ЭВМ Лаборатории (перенос с проекта, оживлённый) ---------- */
  var NEVML_SPRITE = [
    "################################################",
    "#..............................................#",
    "#.############################################.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#.................###.###..................#.#",
    "#.#................####.####.................#.#",
    "#.#................##.#.####.................#.#",
    "#.#................####.####.................#.#",
    "#.#................####.##.#.................#.#",
    "#.#................####.####.................#.#",
    "#.#.................###.###..................#.#",
    "#.#..........................................#.#",
    "#.#.########################################.#.#",
    "#.############################################.#",
    "#..............................................#",
    "################################################",
    "................................................",
    "..############################################..",
    "..#......#...#.#####.#...#.#...#.#...........#..",
    "..#......##..#.#.....#...#.##.##.#...........#..",
    "..#......#.#.#.####..#...#.#.#.#.#...........#..",
    "..#......#..##.#......#.#..#...#.#...........#..",
    "..#......#...#.#####...#...#...#.#####.......#..",
    "..############################################..",
    "................................................",
    "................................................",
    "################################################",
    "#..............................................#",
    "################################################"
  ];
  var NEVML_BOLT_L = [[13,9],[13,10],[13,13],[13,14],[14,9],[14,10],[14,11],[14,12],[14,13],[14,14],[15,11],[15,12]];
  var NEVML_BOLT_R = [[32,9],[32,10],[32,13],[32,14],[33,9],[33,10],[33,11],[33,12],[33,13],[33,14],[34,11],[34,12]];
  var NEVML_SPARK_L = [[10,11],[11,6]];
  var NEVML_SPARK_R = [[36,6],[37,11]];
  var NEVML_SEGS = [[1,3],[8,10],[15,17],[22,24],[29,31],[36,38],[43,45]];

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
        NEVML_SPRITE.forEach(function (row, y) {
          for (var x = 0; x < row.length; x++) {
            if (row.charAt(x) === "#") px(ctx, x, y, fade(color, .8));
          }
        });
        var bl = boltPhase(tick, 26, 0);
        NEVML_BOLT_L.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .9 * bl)); });
        var br = boltPhase(tick, 26, 13);
        NEVML_BOLT_R.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .9 * br)); });
        var sl = sparkPhase(tick, 20, 7);
        if (sl > 0) NEVML_SPARK_L.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .75 * sl)); });
        var sr = sparkPhase(tick, 22, 17);
        if (sr > 0) NEVML_SPARK_R.forEach(function (c) { px(ctx, c[0], c[1], fade(color, .75 * sr)); });
        var idx = Math.floor(tick / 10) % NEVML_SEGS.length;
        NEVML_SEGS.forEach(function (seg, i) {
          var a = (i === idx) ? .95 : .4;
          for (var x = seg[0]; x <= seg[1]; x++) px(ctx, x, 30, fade(color, a));
        });
        var sy = 4 + Math.floor((tick % 42) * 12 / 42);
        for (var sx = 4; sx <= 43; sx++) px(ctx, sx, sy, fade(color, .13));
      }
    };
  }

  /* ---------- Сцена: лого Мануфактуры NMM (перенос с проекта, оживлённый) ---------- */
  var NMM_SPRITE = [
    "################################################",
    "#..............................................#",
    "#.############################################.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.#..........................................#.#",
    "#.############################################.#",
    "#..............................................#",
    "################################################",
    "................................................",
    "..############################################..",
    "..#............#...#..#...#..#...#...........#..",
    "..#............##..#..##.##..##.##...........#..",
    "..#............#.#.#..#.#.#..#.#.#...........#..",
    "..#............#..##..#...#..#...#...........#..",
    "..#............#...#..#...#..#...#...........#..",
    "..############################################..",
    "................................................",
    "................................................",
    "################################################",
    "#..............................................#",
    "################################################"
  ];
  var NMM_SHIP = [[23,5],[23,6],[22,7],[23,7],[24,7],[22,8],[23,8],[24,8],[21,9],[22,9],[23,9],[24,9],[25,9],[21,10],[22,10],[23,10],[24,10],[25,10],[23,11],[25,11],[23,12],[25,12],[23,13],[22,13],[24,14]];
  var NMM_STARS = [[30,4],[16,6],[31,9],[17,12]];
  var NMM_SEGS = [[1,2],[7,8],[13,14],[19,20],[25,26],[31,32],[37,38],[43,44]];

  function nmmLogoScene(color) {
    return {
      draw: function (ctx, tick) {
        NMM_SPRITE.forEach(function (row, y) {
          for (var x = 0; x < row.length; x++) {
            if (row.charAt(x) === "#") px(ctx, x, y, fade(color, .8));
          }
        });
        var dy = (Math.floor(tick / 30) % 2 === 0) ? 0 : 1;
        NMM_SHIP.forEach(function (c) { px(ctx, c[0], c[1] + dy, fade(color, .95)); });
        NMM_STARS.forEach(function (c, i) {
          var ph = sparkPhase(tick, 18 + i * 3, i * 5);
          if (ph > 0) px(ctx, c[0], c[1], fade(color, .8 * ph));
        });
        var idx = Math.floor(tick / 10) % NMM_SEGS.length;
        NMM_SEGS.forEach(function (seg, i) {
          var a = (i === idx) ? .95 : .4;
          for (var x = seg[0]; x <= seg[1]; x++) px(ctx, x, 30, fade(color, a));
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

  /* ---------- Матричный дождь с именами проектов ---------- */
  function startRain(canvas) {
    var ctx = canvas.getContext("2d");
    var SKY = "#7DD0EC";
    var CHARS = "01x0-01+1x01001x";
    var WORDS = ["ЛАБОРАТОРИЯ", "МАНУФАКТУРА", "МЕДИА"];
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
          var ch = CHARS.charAt(Math.floor(Math.abs(headRow * 7 + ci * 13 + i * 5 + c.seed)) % CHARS.length);
          ctx.fillStyle = fade(SKY, alphas[i]);
          ctx.fillText(ch, c.x, yy);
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
