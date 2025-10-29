    // Set current year for the copyright notice (already present in your full code)
    document.getElementById("current-year").textContent =
      new Date().getFullYear();

    // ----------------------------------------------------
    // START: Hamburger Menu Logic
    // ----------------------------------------------------

    const hamburger = document.getElementById('hamburger-toggle');
    const menuList = document.getElementById('mobile-menu');
    const menuLinks = document.querySelectorAll('.menu-link');

    // Function to toggle the 'is-active' class on the icon and the 'active' class on the menu
    function toggleMenu() {
        // Toggles the icon animation (bars turn into an 'X')
        hamburger.classList.toggle('is-active'); 
        // Toggles the menu visibility (slides the menu down/up)
        menuList.classList.toggle('active'); 
    }

    // 1. Event listener for the hamburger icon click
    hamburger.addEventListener('click', toggleMenu);

    // 2. Event listeners for menu links (to close menu after a link is clicked)
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Check if the menu is currently open (has the 'active' class)
            if (menuList.classList.contains('active')) {
                // Close the menu by calling the toggle function again
                toggleMenu();
            }
        });
    });
    
    // ----------------------------------------------------
    // END: Hamburger Menu Logic
    // ----------------------------------------------------