// Starts the demo in place of the picture, as a tablet held sideways (1280 × 800), scaled to the picture's size, so the app always
// has the tablet layout. On a narrow screen it opens full-screen instead, as a phone or a tablet, whichever fits (play/).
const button = document.querySelector('.tryit');
if (button) button.addEventListener('click', () => {
  if (innerWidth < 760) { location.href = 'play/'; return; }
  const box = button.closest('.try'), frame = document.createElement('iframe');
  frame.src = 'demo/';
  frame.title = 'Ergwave demo with simulated devices';
  frame.allow = 'fullscreen; screen-wake-lock';
  const fit = () => { frame.style.transform = `scale(${box.clientWidth / 1280})`; };
  box.replaceChildren(frame);
  box.classList.add('playing');
  fit();
  addEventListener('resize', fit);
  frame.focus();
});

// The target pill, as in the app: a tap switches between a held target and a gear, and says so for a moment.
// It shows this by itself while it's on screen: tap, two gears up, tap. It waits while the mouse or the keyboard is on it, and stops for good once tapped.
// With animations turned off on the device it only fades and switches, without movement (style.css).
const pill = document.querySelector('.pill');
if (pill) {
  const part = (name) => pill.querySelector(name), START = 7;
  let erg = true, gear = START, quiet;
  const show = () => {
    pill.setAttribute('aria-pressed', erg);
    pill.setAttribute('aria-label', erg ? 'Target 200 watts, ERG on' : `Gear ${gear}, ERG off`);
    part('.what').textContent = erg ? 'Target' : 'Gear';
    part('b').textContent = erg ? '200 W' : gear;
  };
  const toggle = () => {
    erg = !erg;
    gear = START;
    show();
    part('.said').textContent = erg ? 'ERG on' : 'ERG off';
    pill.classList.add('saying');
    clearTimeout(quiet);
    quiet = setTimeout(() => pill.classList.remove('saying'), 900);
  };
  const play = (name, ms) => { pill.classList.add(name); setTimeout(() => pill.classList.remove(name), ms); };
  const tap = () => { play('tapped', 500); setTimeout(() => { if (!own) toggle(); }, 160); };
  const shift = () => { gear++; show(); play('shifting', 450); };

  const steps = [[tap, 2200], [shift, 650], [shift, 1700], [tap, 2800]]; // what happens, and the ms until the next
  let at = 0, seen = false, own = false, timer;
  const next = () => {
    if (!seen || own) return;
    if (pill.matches(':hover, :focus-visible') || document.hidden) { timer = setTimeout(next, 600); return; }
    const [act, ms] = steps[at];
    at = (at + 1) % steps.length;
    act();
    timer = setTimeout(next, ms);
  };
  pill.addEventListener('click', () => { own = true; clearTimeout(timer); toggle(); });
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    clearTimeout(timer);
    if (seen) timer = setTimeout(next, 1200);
  }, { threshold: 0.8 }).observe(pill);
}
