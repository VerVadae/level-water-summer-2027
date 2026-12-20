const device = document.querySelector('#email-device');
const switches = document.querySelectorAll('.switch');
switches.forEach(button => button.addEventListener('click', () => {
  device.classList.toggle('mobile', button.dataset.width === 'mobile');
  switches.forEach(item => {const active = item === button; item.classList.toggle('active',active); item.setAttribute('aria-pressed',String(active));});
}));
