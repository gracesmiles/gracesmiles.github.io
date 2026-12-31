// Hide screenshots that haven't been uploaded yet, and enlarge the rest on click
const box = document.createElement('dialog');
const big = document.createElement('img');
box.append(big);
document.body.append(box);
box.addEventListener('click', () => box.close());

document.querySelectorAll('.shots img').forEach(img => {
  const button = img.parentElement;
  const hide = () => {
    const gallery = button.closest('.gallery');
    (button.closest('figure') || button).remove();
    if (!gallery.querySelector('img')) gallery.remove();
  };
  if (img.complete && !img.naturalWidth) hide();
  else img.addEventListener('error', hide);
  button.addEventListener('click', () => {
    big.src = img.src;
    big.alt = img.alt;
    box.showModal();
  });
});

// Arrow buttons for each gallery (swiping works on its own)
document.querySelectorAll('.gallery').forEach(gallery => {
  const track = gallery.querySelector('.shots');
  const arrows = document.createElement('div');
  arrows.className = 'arrows';
  [['\u2190', 'Previous screenshot', -1], ['\u2192', 'Next screenshot', 1]].forEach(([icon, label, direction]) => {
    const button = document.createElement('button');
    button.textContent = icon;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => {
      const slides = [...track.children];
      const lefts = slides.map(slide => slide.offsetLeft - slides[0].offsetLeft);
      // Find the slide in view, then step and wrap around at either end
      const current = lefts.reduce((best, left, i) =>
        Math.abs(left - track.scrollLeft) < Math.abs(lefts[best] - track.scrollLeft) ? i : best, 0);
      const next = (current + direction + slides.length) % slides.length;
      track.scrollTo({ left: lefts[next], behavior: 'smooth' });
    });
    arrows.append(button);
  });
  gallery.append(arrows);
});