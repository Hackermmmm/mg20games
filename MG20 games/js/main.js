document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Copy IP functionality
    const copyBtn = document.getElementById('copy-ip-btn');
    const toast = document.getElementById('toast');
    
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const ip = "play.mg20games.com";
            navigator.clipboard.writeText(ip).then(() => {
                // Show toast
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
                
                // Change text temporarily
                const span = copyBtn.querySelector('span');
                const icon = copyBtn.querySelector('i');
                const originalText = span.innerText;
                const originalIcon = icon.className;
                
                span.innerText = 'تم النسخ!';
                icon.className = 'fas fa-check';
                
                setTimeout(() => {
                    span.innerText = originalText;
                    icon.className = originalIcon;
                }, 3000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }

    // Tabs functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active to clicked
            btn.classList.add('active');
            const target = document.getElementById(btn.getAttribute('data-target'));
            if (target) {
                target.classList.add('active');
            }
        });
    });

    // Scroll reveal animation
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(revealEl => {
            const elementTop = revealEl.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                revealEl.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', reveal);
    reveal(); // Trigger once on load
});
