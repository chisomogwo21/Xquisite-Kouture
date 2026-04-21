// Mobile menu toggle
const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });
}

// Product Gallery Interactivity
document.querySelectorAll('.product-card').forEach(card => {
    const mainImg = card.querySelector('.main-img');
    const thumbs = card.querySelectorAll('.thumb-img');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            // Swap Main Image
            if (mainImg) {
                mainImg.src = thumb.src;
                mainImg.alt = thumb.alt;
            }

            // Update Active Thumbnail state
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });
});

