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

// Two parts of the app that play by themselves, over and over while they're on screen.
// With animations turned off on the device they only fade and switch, without movement (style.css).
const flash = (el, name, ms) => { el.classList.add(name); setTimeout(() => el.classList.remove(name), ms); };
/** Runs the steps in turn, [what happens, ms until the next], for as long as `el` is in view. */
function replay(el, steps) {
  let at = 0, seen = false, timer;
  const next = () => {
    if (!seen) return;
    const [act, ms] = steps[at];
    at = (at + 1) % steps.length;
    act();
    timer = setTimeout(next, ms);
  };
  new IntersectionObserver((all) => {
    const now = all.at(-1).isIntersecting;
    if (now === seen) return;
    seen = now;
    clearTimeout(timer);
    if (seen) timer = setTimeout(next, 1200);
  }, { threshold: 0.6 }).observe(el);
}

// The target pill: a tap switches ERG off, two gears up, and a tap switches it on again.
const pill = document.querySelector('.green-stage .pill');
if (pill) {
  const put = (what, value) => { pill.querySelector('.what').textContent = what; pill.querySelector('b').textContent = value; };
  const tap = (erg) => () => {
    flash(pill, 'tapped', 500);
    setTimeout(() => {
      pill.classList.toggle('off', !erg);
      put(erg ? 'Target' : 'Gear', erg ? '200 W' : 7);
      pill.querySelector('.said').textContent = erg ? 'ERG on' : 'ERG off';
      flash(pill, 'saying', 900);
    }, 160);
  };
  const shift = (gear) => () => { put('Gear', gear); flash(pill, 'shifting', 450); };
  replay(pill, [[tap(false), 2200], [shift(8), 650], [shift(9), 1700], [tap(true), 2800]]);
}

// The plan: a tap on a workout puts the list away and has it on the ride screen, ready to start. Each time the next one.
const phone = document.querySelector('.phone');
if (phone) {
  const screen = phone.querySelector('.screen');
  const load = (row) => {
    screen.className = `screen ${row.dataset.zone}`;
    screen.querySelector('.name b').textContent = row.querySelector('span').firstChild.textContent;
    screen.querySelector('.pill b').textContent = `${row.dataset.watts} W`;
    screen.querySelector('.blocks').replaceChildren(row.querySelector('svg').cloneNode(true));
  };
  const rows = [...phone.querySelectorAll('.row[data-watts]')];
  load(rows[0]);
  replay(phone, rows.flatMap((row) => [
    [() => { flash(row, 'tapped', 500); load(row); }, 420],
    [() => phone.classList.add('loaded'), 3000],
    [() => phone.classList.remove('loaded'), 1700],
  ]));
}
