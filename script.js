document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Loading Overlay ---
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if(loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }
    }, 800);

    // --- 2. Navbar Scroll Effect ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 3. Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }

    // --- 4. Scroll Reveal Animations ---
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // --- 5. Custom Cart UI (Frontend Only) ---
    const cartIcos = document.querySelectorAll('.fa-shopping-cart, .fa-shopping-bag');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-quick, .add-to-cart-btn');
    const cartCountStr = document.querySelector('.cart-count');
    let cartCount = 0;

    const toggleCart = (e) => {
        if(e) e.preventDefault();
        cartOverlay.classList.toggle('active');
    };

    cartIcos.forEach(icon => {
        icon.addEventListener('click', toggleCart);
    });

    if(cartClose) {
        cartClose.addEventListener('click', toggleCart);
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;
            if(cartCountStr) cartCountStr.textContent = cartCount;
            
            // Add temp class to button for feedback
            const originalText = btn.textContent;
            btn.innerHTML = '<span>Added!</span>';
            setTimeout(() => {
                btn.innerHTML = `<span>${originalText}</span>`;
            }, 1000);

            // Small delay then open cart mapping
            setTimeout(() => {
                if(!cartOverlay.classList.contains('active')) {
                    toggleCart();
                }
            }, 1200);
        });
    });

    // --- 6. Product Gallery Image Swap ---
    const thumbnails = document.querySelectorAll('.thumbnail-list img');
    const mainImage = document.getElementById('mainProductImage');

    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                // Remove active class from all
                thumbnails.forEach(t => t.classList.remove('active'));
                // Add active to clicked
                thumb.classList.add('active');
                // Swap main image src
                mainImage.src = thumb.src;
                
                // small fade animation
                mainImage.style.opacity = '0';
                setTimeout(() => {
                    mainImage.style.opacity = '1';
                }, 150);
            });
        });
    }

    // --- 7. Size Selector ---
    const sizeBtns = document.querySelectorAll('.size-btn');
    if (sizeBtns.length > 0) {
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    // --- 8. Filter Logic Dummy ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    if(filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }
});
