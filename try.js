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
