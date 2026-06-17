document.addEventListener('DOMContentLoaded', () => {
    // Typing Animation
    const heroTitle = document.getElementById("heroTitle");
    if (heroTitle) {
        const text = "Encrypt Your World";
        let i = 0;
        heroTitle.innerHTML = "";
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();
    }

    // Loading Screen
    const loader = document.getElementById('loading-screen');
    if (loader) {
        window.addEventListener('load', () => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 8%';
            navbar.style.background = 'rgba(5, 8, 22, 0.95)';
        } else {
            navbar.style.padding = '15px 8%';
            navbar.style.background = 'rgba(5, 8, 22, 0.8)';
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 6px)' : 'none';
            spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
        });
    }

    // Active Link Highlighting
    const currentLocation = location.pathname.split("/").pop();
    const menuItems = document.querySelectorAll('.nav-links a');
    menuItems.forEach(item => {
        const itemHref = item.getAttribute('href');
        if (itemHref === currentLocation || (currentLocation === "" && itemHref === "index.html")) {
            item.classList.add('active');
        }
    });

    // Simple AOS Implementation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
});

function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

