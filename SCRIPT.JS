function scrollToSlide(index) {
    const slide = document.getElementById(`slide-${index}`);
    slide.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Update navigation dots
    document.querySelectorAll('.nav-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Auto-update navigation based on scroll position
window.addEventListener('scroll', () => {
    const slides = document.querySelectorAll('.slide');
    const viewportHeight = window.innerHeight;
    const scrollTop = window.pageYOffset;
    
    slides.forEach((slide, index) => {
        const slideTop = slide.offsetTop;
        const slideHeight = slide.offsetHeight;
        const slideCenter = slideTop + slideHeight / 2;
        
        if (Math.abs(scrollTop + viewportHeight / 2 - slideCenter) < viewportHeight / 3) {
            document.querySelectorAll('.nav-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }
    });
});

// Add smooth parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + index * 0.1;
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// Add click animations to skill tags
document.addEventListener('DOMContentLoaded', () => {
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            }, 100);
        });
    });
});