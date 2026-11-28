// toggle
const nav3 = document.querySelector('.nav3');
const menu = document.querySelector('#menu');

// ketika menu di klik
menu.onclick = () => {
  nav3.classList.toggle('active');
};

// klik di luar slider
document.addEventListener('click', function (e) {
  if (!menu.contains(e.target) && !nav3.contains(e.target)) {
    nav3.classList.remove('active');
  }
});