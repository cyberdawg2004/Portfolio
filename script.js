document.querySelectorAll('.card').forEach(card => {
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  function animate() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    card.style.transform = 'translate(${currentX}px, ${currentY}px)';
    requestAnimationFrame(animate);
  }
  animate();

 let scrollY = 0;
let currentScroll = 0;

window.addEventListener('scroll', () => {
  scrollY = window.scrollY;
});

function smoothParallax() {
  currentScroll += (scrollY - currentScroll) * 0.05;

  document.querySelectorAll('.card video').forEach(v => {
    v.style.transform = 'translateY(${currentScroll * 0.015}px)';
  });

  requestAnimationFrame(smoothParallax);
}
smoothParallax();
});
const sound = document.getElementById('hover-sound');
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    sound.volume = 0.05;
    sound.currentTime = 0;
    sound.play();
  });
});

window.addEventListener('scroll', () => {
  document.querySelectorAll('.card video').forEach(v => {
    const y = window.scrollY * 0.02;
    v.style.transform = 'translateY(${y}px)';
  });
});

const overlay = document.querySelector('.overlay');
const overlayVideo = overlay.querySelector('video');

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    overlay.style.display = 'flex';
    overlayVideo.src = card.querySelector('video').src;
    overlayVideo.play();
  });
});

document.querySelector('.close').addEventListener('click', () => {
  overlay.style.display = 'none';
  overlayVideo.pause();
});