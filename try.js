// Starts the demo in place of the picture. On a narrow screen the picture is too small to ride in, so the demo opens full-screen instead.
const button = document.querySelector('.tryit');
if (button) button.addEventListener('click', () => {
  if (innerWidth < 760) { location.href = 'demo/'; return; }
  const frame = document.createElement('iframe');
  frame.src = 'demo/';
  frame.title = 'Ergwave demo with simulated devices';
  frame.allow = 'fullscreen; screen-wake-lock';
  const box = button.closest('.try');
  box.replaceChildren(frame);
  frame.focus();
});
