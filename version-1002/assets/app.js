(function () {
    var menuButton = document.querySelector('[data-mobile-menu-button]');
    var mobileMenu = document.querySelector('[data-mobile-menu]');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', function () {
            mobileMenu.classList.toggle('open');
        });
    }

    var slides = Array.prototype.slice.call(document.querySelectorAll('[data-hero-slide]'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('[data-hero-dot]'));
    var currentSlide = 0;

    function showSlide(index) {
        if (!slides.length) {
            return;
        }

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {
            slide.classList.toggle('active', slideIndex === currentSlide);
        });

        dots.forEach(function (dot, dotIndex) {
            dot.classList.toggle('active', dotIndex === currentSlide);
        });
    }

    dots.forEach(function (dot, dotIndex) {
        dot.addEventListener('click', function () {
            showSlide(dotIndex);
        });
    });

    if (slides.length > 1) {
        setInterval(function () {
            showSlide(currentSlide + 1);
        }, 5200);
    }

    var searchInput = document.querySelector('[data-search-input]');
    var typeFilter = document.querySelector('[data-type-filter]');
    var yearFilter = document.querySelector('[data-year-filter]');
    var movieCards = Array.prototype.slice.call(document.querySelectorAll('[data-movie-card]'));
    var emptyState = document.querySelector('[data-empty-state]');

    function normalize(value) {
        return String(value || '').toLowerCase().trim();
    }

    function runFilter() {
        if (!movieCards.length) {
            return;
        }

        var keyword = normalize(searchInput ? searchInput.value : '');
        var typeValue = normalize(typeFilter ? typeFilter.value : '');
        var yearValue = normalize(yearFilter ? yearFilter.value : '');
        var visible = 0;

        movieCards.forEach(function (card) {
            var haystack = normalize([
                card.getAttribute('data-title'),
                card.getAttribute('data-region'),
                card.getAttribute('data-genre'),
                card.getAttribute('data-tags'),
                card.getAttribute('data-year'),
                card.getAttribute('data-type')
            ].join(' '));
            var cardType = normalize(card.getAttribute('data-type'));
            var cardYear = normalize(card.getAttribute('data-year'));
            var matchKeyword = !keyword || haystack.indexOf(keyword) !== -1;
            var matchType = !typeValue || cardType.indexOf(typeValue) !== -1;
            var matchYear = !yearValue || cardYear === yearValue;
            var isVisible = matchKeyword && matchType && matchYear;

            card.style.display = isVisible ? '' : 'none';

            if (isVisible) {
                visible += 1;
            }
        });

        if (emptyState) {
            emptyState.classList.toggle('show', visible === 0);
        }
    }

    [searchInput, typeFilter, yearFilter].forEach(function (control) {
        if (control) {
            control.addEventListener('input', runFilter);
            control.addEventListener('change', runFilter);
        }
    });

    runFilter();

    var scrollButton = document.querySelector('[data-scroll-top]');

    if (scrollButton) {
        window.addEventListener('scroll', function () {
            scrollButton.classList.toggle('show', window.scrollY > 480);
        });

        scrollButton.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
