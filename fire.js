(() => {
  'use strict';
  const canvas = document.getElementById('fire-motion');
  const context = canvas.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const image = new Image();
  let frame = 0;
  let source, output, flameMask, width, height, region;
  if (!context) return;

  function place() {
    if (!region) return;
    // Match the background's center/cover mapping, including on narrow screens.
    const scale = Math.max(innerWidth / image.naturalWidth, innerHeight / image.naturalHeight);
    const offsetX = (innerWidth - image.naturalWidth * scale) / 2;
    const offsetY = (innerHeight - image.naturalHeight * scale) / 2;
    Object.assign(canvas.style, {
      left: `${offsetX + region.x * scale}px`, top: `${offsetY + region.y * scale}px`,
      width: `${width * scale}px`, height: `${height * scale}px`
    });
  }

  function animate(now) {
    frame = 0;
    if (document.hidden || reducedMotion.matches || !source) return;
    const time = now / 1000;
    const pixels = source.data, target = output.data;
    for (let y = 0; y < height; y++) {
      const rise = 1 - y / height;
      // Visible, gentle licks of motion inside the hot flame; the scene stays fixed.
      const sway = (Math.sin(time * 4.7 - y * .085) * 5 + Math.sin(time * 7.1 - y * .14) * 2) * (.35 + .65 * rise);
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const mask = flameMask[y * width + x];
        // Transparent pixels leave the original wall and paving untouched.
        target[i + 3] = 0;
        if (!mask) continue;
        const sx = Math.max(0, Math.min(width - 1, x + sway * mask));
        const sy = Math.max(0, Math.min(height - 1, Math.round(y + Math.sin(time * 5.3 - y * .09) * 2.5 * rise * mask)));
        const x0 = Math.floor(sx), fraction = sx - x0;
        const a = (sy * width + x0) * 4;
        const b = (sy * width + Math.min(width - 1, x0 + 1)) * 4;
        // Never pull surrounding masonry into a flame at its boundary.
        if (!flameMask[sy * width + x0] || !flameMask[sy * width + Math.min(width - 1, x0 + 1)]) continue;
        const light = 1 + .055 * (Math.sin(time * 6.1 + y * .13) + Math.sin(time * 4.3));
        for (let c = 0; c < 3; c++) target[i + c] = (pixels[a + c] * (1 - fraction) + pixels[b + c] * fraction) * light;
        target[i + 3] = Math.round(mask * 255);
      }
    }
    context.putImageData(output, 0, 0);
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (source && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(animate);
  }

  image.onload = () => {
    // A small patch of the original painting, restricted to the flame tips.
    region = {x: Math.round(image.naturalWidth * .493), y: Math.round(image.naturalHeight * .525)};
    width = Math.round(image.naturalWidth * .143);
    height = Math.round(image.naturalHeight * .165);
    canvas.width = width; canvas.height = height;
    context.drawImage(image, region.x, region.y, width, height, 0, 0, width, height);
    source = context.getImageData(0, 0, width, height);
    output = context.createImageData(width, height);
    flameMask = new Float32Array(width * height);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const [r, g, b] = source.data.subarray(i, i + 3);
        // The hot flame is much brighter and more saturated than the wall.
        // Keep the log bed and every unlit pixel outside the animation.
        const withinFlame = y > height * .06 && y < height * .86 && Math.abs(x / width - .5) < .07 + .29 * y / height;
        if (withinFlame && r > 220 && g > 95 && r - b > 100 && g > b * 1.7) {
          flameMask[y * width + x] = Math.min(1, (r - 220) / 25, (g - 95) / 45, (r - b - 100) / 60);
        }
      }
    }
    context.clearRect(0, 0, width, height);
    place(); sync();
  };
  image.src = 'bakgard-kvall.png';
  addEventListener('resize', place);
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
})();
