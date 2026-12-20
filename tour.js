// Moves the phone from side to side as the page is scrolled. All movement itself is in style.css.
const tour = document.querySelector('.tour');
if (tour) {
  const last = tour.querySelectorAll('article').length - 1;
  const place = () => {
    const { top, height } = tour.getBoundingClientRect();
    const gone = -top / (height - innerHeight); // 0 when the phone stops, 1 when it is let go
    tour.dataset.step = Math.max(0, Math.min(last, Math.floor(gone * (last + 1))));
  };
  tour.classList.add('live');
  place();
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', place);
}
