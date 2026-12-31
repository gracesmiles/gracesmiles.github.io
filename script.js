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
    button.remove();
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