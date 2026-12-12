// PIXEL WAVE (Contact page)
// Mia's pixel portrait waving goodbye with both hands, on a see-through
// background. The body and the two hands are separate PNGs; each hand
// rocks back and forth from the wrist. Click her for a bigger, faster wave.
// Plain canvas, no libraries.
(function () {
  const canvas = document.getElementById("wave-bye");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  const W = 266, H = 690;           // size of the source pixel art
  const PIVOT_L = [40.5, 75.5];     // left wrist (viewer's left)
  const PIVOT_R = [228.5, 187.5];   // right wrist
  const SWING = [0, 9, 18, 9, 0, -9, -18, -9]; // stepped angles, pixel-style
  const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const files = {
    body: "images/mia-wave-body.png",
    left: "images/mia-wave-hand-left.png",
    right: "images/mia-wave-hand-right.png"
  };
  const img = {};
  let loaded = 0;
  Object.keys(files).forEach(function (k) {
    img[k] = new Image();
    img[k].onload = function () { if (++loaded === 3) requestAnimationFrame(draw); };
    img[k].src = files[k];
  });

  let bigUntil = 0;
  canvas.addEventListener("click", function () { bigUntil = performance.now() + 2400; });

  function hand(im, p, deg) {
    ctx.save();
    ctx.translate(p[0], p[1]);
    ctx.rotate(deg * Math.PI / 180);
    ctx.translate(-p[0], -p[1]);
    ctx.drawImage(im, 0, 0);
    ctx.restore();
  }

  function draw(t) {
    const big = t < bigUntil;
    const step = still ? 0 : Math.floor(t / (big ? 70 : 120)) % SWING.length;
    const a = SWING[step] * (big ? 1.4 : 1);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img.body, 0, 0);
    hand(img.left, PIVOT_L, -a);
    hand(img.right, PIVOT_R, a * 0.9);
    if (!still) requestAnimationFrame(draw);
  }
})();
