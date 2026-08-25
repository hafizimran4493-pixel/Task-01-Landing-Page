// Select the navbar element
const navbar = document.getElementById('navbar');

// Add scroll event listener to the window
window.addEventListener('scroll', () => {
  // If scrolled down more than 50px, add the 'scrolled' class
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});