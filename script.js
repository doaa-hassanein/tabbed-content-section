document.addEventListener('DOMContentLoaded', function() {
    // Get all tab buttons and content panes
    const tabButtons = document.querySelectorAll('.tab-btn');
    const contentPanes = document.querySelectorAll('.content-pane');

    // Function to switch tabs
    function switchTab(tabId) {
        // Remove active class from all buttons and panes
        tabButtons.forEach(button => {
            button.classList.remove('active');
        });
        
        contentPanes.forEach(pane => {
            pane.classList.remove('active');
        });

        // Add active class to selected button and corresponding pane
        const activeButton = document.querySelector(`[data-tab="${tabId}"]`);
        const activePane = document.getElementById(tabId);
        
        if (activeButton && activePane) {
            activeButton.classList.add('active');
            activePane.classList.add('active');
        }
    }

    // Add click event listeners to all tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const tabId = e.target.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show success message (you can customize this)
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Optional: Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key >= '1' && e.key <= '3') {
            const index = parseInt(e.key) - 1;
            if (tabButtons[index]) {
                const tabId = tabButtons[index].getAttribute('data-tab');
                switchTab(tabId);
            }
        }
    });

    // Optional: Add smooth scrolling to active tab
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const correspondingButton = document.querySelector(`[data-tab="${id}"]`);
                
                if (correspondingButton) {
                    tabButtons.forEach(btn => btn.classList.remove('active'));
                    correspondingButton.classList.add('active');
                }
            }
        });
    }, observerOptions);

    contentPanes.forEach(pane => observer.observe(pane));
});