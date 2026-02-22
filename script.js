document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    const indicator = document.getElementById('indicator');

    // Initial Indicator Position
    const updateIndicator = () => {
        const activeItem = document.querySelector('.menu-item.active');
        if (activeItem) {
            const topPos = activeItem.offsetTop;
            const headerLink = activeItem.querySelector('a');
            const h = headerLink ? headerLink.offsetHeight : activeItem.offsetHeight;

            indicator.style.top = `${topPos}px`;
            indicator.style.height = `${h}px`;
            indicator.style.opacity = "1";
        } else {
            indicator.style.opacity = "0";
        }
    };

    updateIndicator();



    // Menu Item Click
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // If clicking a submenu link, don't change the main active state
            if (e.target.closest('.submenu')) return;

            // Remove active from all
            menuItems.forEach(mi => mi.classList.remove('active'));

            // Add active to clicked
            item.classList.add('active');
            updateIndicator();
        });
    });

    // Dropdown Toggle
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const parent = toggle.closest('.dropdown');

            // Remove active from all and set on this parent
            menuItems.forEach(mi => mi.classList.remove('active'));
            parent.classList.add('active');

            // Close other dropdowns
            document.querySelectorAll('.dropdown.open').forEach(openDropdown => {
                if (openDropdown !== parent) {
                    openDropdown.classList.remove('open');
                }
            });

            parent.classList.toggle('open');

            // Update indicator position
            updateIndicator();
            // Final position after dropdown expansion animation
            setTimeout(updateIndicator, 400);
        });
    });

    // Window Resize Handling
    window.addEventListener('resize', () => {
        updateIndicator();
    });
});
