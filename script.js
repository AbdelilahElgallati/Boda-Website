// Mobile nav
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Menu tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.toggle('active', t === tab);
      t.setAttribute('aria-selected', t === tab);
    });
    document.querySelectorAll('.menu-panel').forEach(p => {
      const on = p.dataset.panel === tab.dataset.tab;
      p.hidden = !on;
      p.classList.toggle('active', on);
    });
  });
});

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- Compose ta coupe ----------
const svg = document.getElementById('cupSvg');
const swirl = document.getElementById('swirl');
const sauce = document.getElementById('sauce');
const layer = document.getElementById('toppingsLayer');
const summary = document.getElementById('summaryText');
const totalEl = document.getElementById('total');
const toast = document.getElementById('toast');
const NS = 'http://www.w3.org/2000/svg';

const state = { base: null, sauce: null, toppings: [] };

// paint chip dots
document.querySelectorAll('.chip').forEach(c => {
  const col = c.dataset.color;
  c.style.setProperty('--c', col === 'none' ? 'transparent' : col);
});

// deterministic pseudo-random so each topping keeps its spots
function rand(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

function addTopping(name, color, idx) {
  const g = document.createElementNS(NS, 'g');
  const r = rand(name.length * 97 + idx * 31);
  for (let i = 0; i < 7; i++) {
    // spots spread over the swirl
    const x = 78 + r() * 84, y = 58 + r() * 62;
    let el;
    if (name === 'Pistache' || name === 'Chebakia' || name === 'Amandes') {
      el = document.createElementNS(NS, 'rect');
      el.setAttribute('x', x); el.setAttribute('y', y);
      el.setAttribute('width', 8); el.setAttribute('height', 5); el.setAttribute('rx', 1.5);
      el.setAttribute('transform', `rotate(${r() * 90 - 45} ${x} ${y})`);
    } else {
      el = document.createElementNS(NS, 'circle');
      el.setAttribute('cx', x); el.setAttribute('cy', y);
      el.setAttribute('r', name === 'Oreo' ? 5.5 : name === 'Fruits rouges' ? 4.5 : 3.5);
    }
    el.setAttribute('fill', color);
    el.setAttribute('stroke', '#3A2B5E');
    el.setAttribute('stroke-width', '1.2');
    el.style.animationDelay = `${i * 0.04}s`;
    g.appendChild(el);
  }
  g.style.animationDelay = '0s';
  layer.appendChild(g);
}

function render() {
  swirl.style.setProperty('--base', state.base.color);
  if (state.sauce.color === 'none') sauce.classList.add('off');
  else { sauce.classList.remove('off'); sauce.style.setProperty('--sauce', state.sauce.color); }

  layer.innerHTML = '';
  state.toppings.forEach((t, i) => addTopping(t.value, t.color, i));

  const price = 20 + (state.sauce.color === 'none' ? 0 : 5) + state.toppings.length * 5;
  totalEl.textContent = price;
  const sauceTxt = state.sauce.color === 'none' ? 'sans sauce' : `sauce ${state.sauce.value.toLowerCase()}`;
  const top = state.toppings.length ? `, ${state.toppings.map(t => t.value.toLowerCase()).join(', ')}` : '';
  summary.textContent = `${state.base.value}, ${sauceTxt}${top}.`;
}

document.querySelectorAll('.chips').forEach(group => {
  const key = group.dataset.group;
  const max = Number(group.dataset.multi || 0);
  group.querySelectorAll('.chip').forEach(chip => {
    const item = { value: chip.dataset.value, color: chip.dataset.color, el: chip };
    if (!max && chip.classList.contains('active')) state[key] = item;
    chip.addEventListener('click', () => {
      if (max) {
        const i = state.toppings.findIndex(t => t.value === item.value);
        if (i > -1) { state.toppings.splice(i, 1); chip.classList.remove('active'); }
        else {
          if (state.toppings.length >= max) {
            const removed = state.toppings.shift();
            removed.el.classList.remove('active');
          }
          state.toppings.push(item); chip.classList.add('active');
        }
      } else {
        group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state[key] = item;
      }
      render();
    });
  });
});

const lines = [
  'Montre cet écran au comptoir, on s\'occupe du reste ✦',
  'Excellent choix. Vraiment. و صافي.',
  'La mer peut attendre, ta coupe non.',
];
let li = 0;
document.getElementById('wantIt').addEventListener('click', () => {
  svg.classList.remove('wiggle'); void svg.getBoundingClientRect(); svg.classList.add('wiggle');
  toast.textContent = lines[li++ % lines.length];
});

render();
document.getElementById('year').textContent = new Date().getFullYear();
