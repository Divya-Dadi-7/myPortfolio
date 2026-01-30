// Simple and reliable navigation script
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script loaded successfully');
    
    // Simple smooth scroll function
    function smoothScrollTo(targetId) {
        const target = document.getElementById(targetId);
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            console.log('Scrolling to:', targetId);
        } else {
            console.error('Target not found:', targetId);
        }
    }
    
    // Add click handlers to hero buttons specifically
    const viewWorkBtn = document.querySelector('a[href="#projects"]');
    const contactBtn = document.querySelector('a[href="#contact"]');
    
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('View My Work clicked');
            smoothScrollTo('projects');
        });
        console.log('View My Work button found and handler added');
    } else {
        console.error('View My Work button not found');
    }
    
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Get In Touch clicked');
            smoothScrollTo('contact');
        });
        console.log('Get In Touch button found and handler added');
    } else {
        console.error('Get In Touch button not found');
    }
    
    // Also handle all navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            console.log('Nav link clicked:', targetId);
            smoothScrollTo(targetId);
        });
    });
    
    console.log('All navigation handlers added');
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Arts gallery scrolling
    const artsScroll = document.getElementById('artsScroll');
    const scrollLeftBtn = document.getElementById('scrollLeft');
    const scrollRightBtn = document.getElementById('scrollRight');
    
    if (scrollLeftBtn && scrollRightBtn && artsScroll) {
        scrollLeftBtn.addEventListener('click', () => {
            artsScroll.scrollBy({
                left: -320,
                behavior: 'smooth'
            });
        });
        
        scrollRightBtn.addEventListener('click', () => {
            artsScroll.scrollBy({
                left: 320,
                behavior: 'smooth'
            });
        });
    }
    
    // Skills animation
    function animateSkills() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const skillValue = bar.getAttribute('data-skill');
            if (skillValue) {
                setTimeout(() => {
                    bar.style.width = skillValue + '%';
                }, 500);
            }
        });
    }
    
    // Trigger skills animation when about section is visible
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(aboutSection);
    }
});

// Test function to verify sections exist
function testSections() {
    const projects = document.getElementById('projects');
    const contact = document.getElementById('contact');
    
    console.log('Projects section:', projects ? 'Found' : 'Not found');
    console.log('Contact section:', contact ? 'Found' : 'Not found');
    
    if (projects) console.log('Projects offset:', projects.offsetTop);
    if (contact) console.log('Contact offset:', contact.offsetTop);
}

// Call test function after page loads
window.addEventListener('load', testSections);