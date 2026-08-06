(function () {
  'use strict';

  var BUTTERFLY_COLORS = [
    ['#E76F51', '#F5A623'],
    ['#F5A623', '#E76F51'],
    ['#F2A2B0', '#F2A2B0']
  ];

  function makeButterflySVG(c1, c2) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 40 40');
    svg.innerHTML =
      '<g class="wing-l">' +
        '<path d="M20 20 C12 8 3 10 10 20 C14 27 18 27 20 22 Z" fill="' + c1 + '" stroke="#1c1c1c" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M20 20 C13 29 5 31 11 24 C14 20 18 20 20 20 Z" fill="#F2A2B0" stroke="#1c1c1c" stroke-width="1.4" stroke-linejoin="round"/>' +
      '</g>' +
      '<g class="wing-r">' +
        '<path d="M20 20 C28 8 37 10 30 20 C26 27 22 27 20 22 Z" fill="' + c2 + '" stroke="#1c1c1c" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M20 20 C27 29 35 31 29 24 C26 20 22 20 20 20 Z" fill="#F2A2B0" stroke="#1c1c1c" stroke-width="1.4" stroke-linejoin="round"/>' +
      '</g>' +
      '<ellipse cx="20" cy="21" rx="1.8" ry="9" fill="#4A2F24"/>' +
      '<circle cx="20" cy="10" r="2.2" fill="#4A2F24"/>';
    return svg;
  }

  function spawnMascotButterflies() {
    var stages = document.querySelectorAll('.mascot-stage');
    stages.forEach(function (stage) {
      for (var i = 0; i < BUTTERFLY_COLORS.length; i++) {
        var wrap = document.createElement('div');
        wrap.className = 'butterfly butterfly-' + (i + 1);
        wrap.appendChild(makeButterflySVG(BUTTERFLY_COLORS[i][0], BUTTERFLY_COLORS[i][1]));
        stage.appendChild(wrap);
      }
    });
  }

  function spawnFollowers() {
    var palette = [
      ['#F5A623', '#E76F51'],
      ['#E76F51', '#F5A623'],
      ['#F2A2B0', '#E76F51'],
      ['#F5A623', '#F2A2B0'],
      ['#E76F51', '#F2A2B0']
    ];
    var anchors = [
      { x: -34, y: -20 },
      { x: 34, y: -12 },
      { x: 0, y: 26 },
      { x: -46, y: 14 },
      { x: 46, y: 18 }
    ];
    var butterflies = [];
    var targetX = window.innerWidth / 2;
    var targetY = window.innerHeight / 2;
    var hasPointer = false;

    palette.forEach(function (colors, i) {
      var wrap = document.createElement('div');
      wrap.className = 'cursor-butterfly';
      wrap.style.width = (15 + (i % 3) * 5) + 'px';
      wrap.style.height = wrap.style.width;
      wrap.appendChild(makeButterflySVG(colors[0], colors[1]));
      document.body.appendChild(wrap);
      butterflies.push({
        el: wrap,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        anchor: anchors[i % anchors.length],
        rx: 18 + (i % 3) * 7,
        ry: 12 + (i % 2) * 6,
        fx: 0.9 + (i % 4) * 0.18,
        fy: 1.2 + (i % 3) * 0.15,
        phase: i * 1.35,
        angle: 0
      });
    });

    document.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      hasPointer = true;
    }, { passive: true });

    var last = Date.now();

    function tick() {
      var now = Date.now();
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      var t = now * 0.001;
      butterflies.forEach(function (b) {
        var ax = hasPointer ? targetX : window.innerWidth / 2;
        var ay = hasPointer ? targetY : window.innerHeight / 2;
        var tx = ax + b.anchor.x + Math.cos(t * b.fx + b.phase) * b.rx;
        var ty = ay + b.anchor.y + Math.sin(t * b.fy + b.phase) * b.ry;
        var px = b.x, py = b.y;
        b.x += (tx - b.x) * Math.min(1, dt * 1.6);
        b.y += (ty - b.y) * Math.min(1, dt * 1.6);
        var vx = b.x - px, vy = b.y - py;
        if (vx * vx + vy * vy > 0.0001) {
          var want = Math.atan2(vy, vx) * 180 / Math.PI;
          var diff = want - b.angle;
          while (diff > 180) diff -= 360;
          while (diff < -180) diff += 360;
          b.angle += diff * Math.min(1, dt * 2.5);
        }
        b.el.style.transform = 'translate3d(' + b.x + 'px,' + b.y + 'px,0) rotate(' + b.angle + 'deg)';
      });
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function init() {
    spawnMascotButterflies();
    spawnFollowers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
