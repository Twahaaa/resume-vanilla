function downloadResume() {
    const link = document.createElement('a');
    link.href = 'public/Aboobakkar_Twaha_Resume.pdf'; 
    link.download = 'Aboobakkar_Twaha_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function smoothScroll() {
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    $('.card, .education-item, .project-item, .bio-card').each(function() {
        observer.observe(this);
    });
}

function setupHoverEffects() {
    $('.card').hover(
        function() {
            $(this).find('.card-icon').css('transform', 'scale(1.1) rotate(5deg)');
        },
        function() {
            $(this).find('.card-icon').css('transform', 'scale(1) rotate(0deg)');
        }
    );
}

$(document).ready(function() {
    Navigation.init();
    
    Navigation.handleInitialLoad();
    
    Components.init();
    
    smoothScroll();
    setupScrollAnimations();
    setupHoverEffects();
    
    console.log('Portfolio website initialized successfully!');
});

$(window).on('load', function() {
    $('.loading').fadeOut();
    
    setTimeout(() => {
        $('.hero-content').addClass('fade-in-up');
    }, 100);
});

let resizeTimer;
$(window).on('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        if ($(window).width() > 768) {
            $('#navLinks').removeClass('active');
        }
    }, 250);
});

$(document).on('keydown', function(e) {
    if (e.key === 'Escape') {
        $('#navLinks').removeClass('active');
    }
});
