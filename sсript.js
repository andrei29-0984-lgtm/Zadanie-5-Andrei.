document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;

    console.log('Script loaded'); 
    console.log('Burger element:', burger);
    console.log('Menu element:', navMenu);

    function toggleMenu() {
        console.log('Toggle menu called');
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.classList.toggle('menu-open');
       
        if (navMenu.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = '';
        }
    }

    if (burger) {
        burger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Burger clicked');
            toggleMenu();
        });
    } else {
        console.error('Burger element not found!');
    }

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            console.log('Menu link clicked');
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            body.classList.remove('menu-open');
            body.style.overflow = '';
        });
    });

    document.addEventListener('click', function(event) {
        if (navMenu.classList.contains('active') &&
            !navMenu.contains(event.target) &&
            !burger.contains(event.target)) {
            console.log('Click outside menu');
            toggleMenu();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            console.log('Escape pressed');
            toggleMenu();
        }
    });
});