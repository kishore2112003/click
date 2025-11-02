 document.addEventListener("DOMContentLoaded", function () {
            const dropdown = document.querySelector(".dropdown");
            if (!dropdown) return;
            
            const dropdownToggle = dropdown.querySelector(".dropdown-toggle");
            const dropdownMenu = dropdown.querySelector(".dropdown-menu");
            const menuWrapper = document.querySelector(".menu-wrapper");

            // Toggle dropdown on click - PREVENT MENU CLOSE ON MOBILE
            dropdownToggle.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation(); // This prevents the click from bubbling up
                
                // Toggle the dropdown
                dropdown.classList.toggle("active");
                
                // IMPORTANT: Prevent mobile menu from closing
                if (window.innerWidth <= 1024 && menuWrapper) {
                    // Keep the menu open
                    menuWrapper.classList.add("active");
                }
            });

            // For desktop: Close dropdown when clicking outside
            document.addEventListener("click", function (e) {
                if (window.innerWidth > 1024) {
                    if (!dropdown.contains(e.target)) {
                        dropdown.classList.remove("active");
                    }
                }
            });

            // Prevent dropdown menu links from closing the mobile menu
            if (dropdownMenu) {
                dropdownMenu.addEventListener("click", function (e) {
                    e.stopPropagation();
                    
                    // Close mobile menu only when clicking a link (navigating away)
                    if (e.target.tagName === 'A' && window.innerWidth <= 1024) {
                        // Allow navigation, menu will close naturally
                        if (menuWrapper) {
                            menuWrapper.classList.remove("active");
                        }
                    }
                });
            }

            // Handle mobile menu toggle
            const menuToggler = document.querySelector(".menu-toggler");
            
            if (menuToggler && menuWrapper) {
                menuToggler.addEventListener("click", function(e) {
                    e.stopPropagation();
                    menuWrapper.classList.toggle("active");
                });
            }

            // Prevent navbar clicks from closing menu on mobile
            const navbar = document.querySelector(".navbar");
            if (navbar) {
                navbar.addEventListener("click", function(e) {
                    if (window.innerWidth <= 1024) {
                        e.stopPropagation();
                    }
                });
            }
        });
