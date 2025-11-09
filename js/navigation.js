const Navigation = {
    init: function() {
        this.setupPageNavigation();
        this.setupMobileMenu();
        this.setupScrollEffects();
        this.setupBackToTop();
    },

    setupPageNavigation: function() {
        $('[data-page]').on('click', function(e) {
            e.preventDefault();
            const targetPage = $(this).data('page');
            Navigation.showPage(targetPage);
        });
    },

    showPage: function(pageName) {
        const mobileMenu = $('#mobileMenu');
        const navLinks = $('#navLinks');
        const menuIcon = mobileMenu.find('img');

        $('.page').removeClass('active');
        
        $('#' + pageName).addClass('active');
        
        $('.nav-links a').removeClass('active');
        $('.nav-links a[data-page="' + pageName + '"]').addClass('active');
        
        navLinks.removeClass('active');
        menuIcon.attr('src', 'public/icons/menu.svg');
        
        $('html, body').animate({ scrollTop: 0 }, 400);
        
        history.pushState(null, null, '#' + pageName);
    },

    setupMobileMenu: function() {
        const mobileMenu = $('#mobileMenu');
        const navLinks = $('#navLinks');
        const menuIcon = mobileMenu.find('img');

        mobileMenu.on('click', function() {
            navLinks.toggleClass('active');
            if (navLinks.hasClass('active')) {
                menuIcon.attr('src', 'public/icons/close.svg');
            } else {
                menuIcon.attr('src', 'public/icons/menu.svg');
            }
        });

        $(document).on('click', function(e) {
            if (!$(e.target).closest('nav').length) {
                navLinks.removeClass('active');
                menuIcon.attr('src', 'public/icons/menu.svg');
            }
        });
    },

    setupScrollEffects: function() {
        $(window).on('scroll', function() {
            const navbar = $('#navbar');
            if ($(window).scrollTop() > 20) {
                navbar.addClass('scrolled');
            } else {
                navbar.removeClass('scrolled');
            }
        });
    },

    setupBackToTop: function() {
        const backToTop = $('#backToTop');

        $(window).on('scroll', function() {
            if ($(window).scrollTop() > 300) {
                backToTop.addClass('visible');
            } else {
                backToTop.removeClass('visible');
            }
        });

        backToTop.on('click', function() {
            $('html, body').animate({ scrollTop: 0 }, 600);
        });
    },

    handleInitialLoad: function() {
        const hash = window.location.hash.substring(1);
        if (hash && $('#' + hash).length) {
            this.showPage(hash);
        }
    }
};

$(window).on('popstate', function() {
    const hash = window.location.hash.substring(1) || 'home';
    Navigation.showPage(hash);
});
