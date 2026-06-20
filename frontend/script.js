// ===== Confetti =====
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let confettiRunning = false;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const CONFETTI_COLORS = ['#f6a52b', '#ff6b6a', '#21a192', '#fff6e9'];

function burstConfetti(originX, originY, count = 90) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: originX,
      y: originY,
      vx: (Math.random() - 0.5) * 12,
      vy: Math.random() * -12 - 4,
      gravity: 0.35 + Math.random() * 0.15,
      size: 5 + Math.random() * 5,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 12,
      life: 0,
      maxLife: 110 + Math.random() * 40,
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.vy += p.gravity * 0.15;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.rotationSpeed;
    p.life++;

    const fade = Math.max(0, 1 - p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });

  particles = particles.filter((p) => p.life < p.maxLife);

  if (particles.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
  }
}

// ===== Gift box open =====
const hero = document.getElementById('hero');
const giftButton = document.getElementById('gift-button');
const reveal = document.getElementById('reveal');
const heroHint = document.getElementById('hero-hint');
let opened = false;

giftButton.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  hero.classList.add('opened');

  const rect = giftButton.getBoundingClientRect();
  burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 140);

  setTimeout(() => {
    reveal.classList.add('visible');
    reveal.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 550);
});

// ===== Guestbook =====
const wishForm = document.getElementById('wish-form');
const wishList = document.getElementById('wish-list');
const wishStatus = document.getElementById('wish-status');
const submitBtn = wishForm.querySelector('.guestbook__submit');

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
    ' · ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

function renderWishes(wishes) {
  if (!wishes.length) {
    wishList.innerHTML = '<li class="guestbook__empty">No wishes yet — be the first.</li>';
    return;
  }
  wishList.innerHTML = wishes.map((w) => `
    <li class="wish-card">
      <div class="wish-card__top">
        <span class="wish-card__name">${escapeHtml(w.name)}</span>
        <span class="wish-card__time">${formatTime(w.createdAt)}</span>
      </div>
      <p class="wish-card__message">${escapeHtml(w.message)}</p>
    </li>
  `).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

async function loadWishes() {
  try {
    const res = await fetch('/api/wishes');
    const wishes = await res.json();
    renderWishes(wishes);
  } catch (err) {
    wishList.innerHTML = '<li class="guestbook__empty">Couldn\'t load wishes right now.</li>';
  }
}

wishForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('wish-name').value;
  const message = document.getElementById('wish-message').value;

  submitBtn.disabled = true;
  wishStatus.textContent = 'Adding your wish…';
  wishStatus.classList.remove('error');

  try {
    const res = await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || 'Something went wrong.');
    }

    wishForm.reset();
    wishStatus.textContent = 'Added — thank you!';
    await loadWishes();

    const rect = wishForm.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top, 40);
  } catch (err) {
    wishStatus.textContent = err.message;
    wishStatus.classList.add('error');
  } finally {
    submitBtn.disabled = false;
  }
});

loadWishes();

// ===== Cake easter egg =====
const cakeButton = document.getElementById('cake-button');
const cakeCaption = document.getElementById('cake-caption');
let blown = false;

cakeButton.addEventListener('click', () => {
  blown = !blown;
  cakeButton.classList.toggle('blown', blown);
  cakeCaption.textContent = blown
    ? 'wish made. it\'s already coming true.'
    : 'blow out the candles, make a wish';

  if (blown) {
    const rect = cakeButton.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top, 60);
  }
});
