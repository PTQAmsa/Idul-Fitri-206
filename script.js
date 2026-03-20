// ===== PAGE NAVIGATION =====
function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.remove('hidden');
    target.scrollTop = 0;
  }
}

// ===== STARS GENERATOR =====
function generateStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  const count = 80;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 3 + 1;
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      --dur: ${Math.random() * 3 + 2}s;
      --delay: ${Math.random() * 4}s;
    `;
    container.appendChild(star);
  }
}

// ===== MUSIC TOGGLE =====
let musicPlaying = false;

function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const iconPlay = document.getElementById('icon-play');
  const iconStop = document.getElementById('icon-stop');
  if (!audio) return;

  if (musicPlaying) {
    audio.pause();
    iconPlay.style.display = 'block';
    iconStop.style.display = 'none';
  } else {
    audio.play().catch(() => {});
    iconPlay.style.display = 'none';
    iconStop.style.display = 'block';
  }
  musicPlaying = !musicPlaying;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  generateStars();
});
