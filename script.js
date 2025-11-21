// script.js
// Example: automatically adjust iframe height (basic)
window.addEventListener('load', () => {
  const iframe = document.getElementById('examIframe');
  function resize() {
    iframe.style.height = (window.innerHeight - 220) + 'px';
  }
  resize();
  window.addEventListener('resize', resize);
});
