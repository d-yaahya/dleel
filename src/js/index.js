import '../sass/style.scss';
import 'bootstrap';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Swiper from 'swiper';
import 'swiper/css'; 


document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('mainNavbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
});


 
  document.getElementById("year").textContent = new Date().getFullYear();

