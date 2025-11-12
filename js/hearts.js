// Falling hearts effect
(function () {
  "use strict";

  const container = document.getElementById('hearts-container');
  if (!container) return;

  const maxHearts = 30;
  let heartsCount = 0;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function createHeart() {
    if (heartsCount >= maxHearts) return;

    const heart = document.createElement('div');
    heart.className = 'heart falling sway';

    // Random size between 12px and 30px
    const size = Math.round(rand(12, 30));
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';

    // Random horizontal position
    heart.style.left = rand(2, 96) + '%';
    heart.style.top = '-30px';

    // Random animation duration (fall duration between 6s and 12s)
    const fallDuration = rand(6, 12);
    heart.style.animationDuration = fallDuration + 's';
    heart.style.animationDelay = '0s';

    container.appendChild(heart);
    heartsCount++;

    // Remove heart after animation completes
    setTimeout(function () {
      heart.remove();
      heartsCount--;
    }, fallDuration * 1000);
  }

  // Spawn hearts periodically
  const spawnInterval = 450; // milliseconds between spawns

  // Spawn initial batch for immediate visual effect
  for (let i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 120);
  }

  // Continue spawning periodically
  setInterval(function () {
    createHeart();
  }, spawnInterval);
})();
