document.addEventListener('DOMContentLoaded', function () {

    const header = document.getElementById('main-header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // 1. Change header style on scroll
    window.addEventListener('scroll', () => {
        // If user scrolls more than 50px down, add the 'scrolled' class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Toggle mobile navigation menu
    menuToggle.addEventListener('click', () => {
        // Toggle the 'active' class to show/hide the menu
        navLinks.classList.toggle('active');
    });

});
