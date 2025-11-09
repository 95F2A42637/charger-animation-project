const charger = document.querySelector('.charger');

let charging = true;

setInterval(() => {
  charger.style.height = charging ? '100%' : '0%';
  charging = !charging;
}, 2000);
