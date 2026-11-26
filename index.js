// SECTION FOR TOGGLE BUTTON LOGIC

document.addEventListener("DOMContentLoaded", function () {
    const items = document.querySelectorAll(".for-item");

    // Show only the first item initially
    items.forEach((item, index) => {
        if (index === 0) {
            item.classList.add("active");
            const img = item.querySelector(".toggle-btn img");
            if (img) img.src = "assets/images/open-button.svg";
        } else {
            item.classList.remove("active");
        }
    });

    items.forEach(item => {
        const button = item.querySelector(".toggle-btn");

        button.addEventListener("click", () => {
            // Close all items
            items.forEach(i => {
                i.classList.remove("active");
                const img = i.querySelector(".toggle-btn img");
                if (img) img.src = "assets/images/close-button.svg";
            });

            // Open clicked item
            item.classList.add("active");
            const img = item.querySelector(".toggle-btn img");
            if (img) img.src = "assets/images/open-button.svg";
        });
    });
});

//SECTION PROGRAM TOGGLE BUTTON LOGIC

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('section.program .toggle-btn');
    const isMobile = () => window.innerWidth < 830;

    buttons.forEach((button, index) => {
        const moduleWrapper = button.closest('.module-wrapper');
        const details = moduleWrapper.querySelector('.details');
        const desktopImg = button.querySelector('img:not(.mobile)');
        const mobileImg = button.querySelector('img.mobile');

        // Set correct image on load
        const updateImages = (opened) => {
            if (opened) {
                desktopImg.src = 'assets/images/close-button.svg';
                mobileImg.src = 'assets/images/close-button-mobile.png';
                if (isMobile()) button.style.backgroundColor = '#F25B92';
            } else {
                desktopImg.src = 'assets/images/open-button.svg';
                mobileImg.src = 'assets/images/open-button-mobile.png';
                if (isMobile()) button.style.backgroundColor = '#1D1D1D';
            }
        };

        // Open first module by default
        if (index === 0) {
            details.classList.add('open');
            updateImages(true);
        }

        button.addEventListener('click', () => {
            const isOpen = details.classList.toggle('open');
            updateImages(isOpen);
        });
    });
});

//SWIPER

const swiper = new Swiper(
    '.examples-vertical .modules-swiper',
    {
        direction: 'vertical',

        slidesPerView: 1,
        slidesPerGroup: 1,

        spaceBetween: 14,
        speed: 650,

        loop: true,
        grabCursor: true,

        freeMode: {
            enabled: false,
        },

        pagination: {
            el: '.examples-vertical .swiper-pagination',
            clickable: true,
        },

        breakpoints: {
            320: {
                spaceBetween: 10,
            },
            830: {
                spaceBetween: 14,
            },
            1240: {
                spaceBetween: 20,
            },
        },
    }
);
document.addEventListener('DOMContentLoaded', () => {

    const section = document.querySelector('section.exmaples');

    if (!section) return;

    const container = section.querySelector('.examples-container');
    const swiperElement = section.querySelector('.examples-swiper');
    const pagination = section.querySelector('.examples-pagination');

    const cards = Array.from(
        section.querySelectorAll('.examples-card')
    );

    const images = Array.from(
        section.querySelectorAll('.examples-card img')
    );

    const mobileQuery = window.matchMedia('(max-width: 830px)');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let examplesSwiper = null;
    let activeSlide = 0;
    let resizeFrame = null;
    let previousWidth = 0;

    /* =====================================
       CALCULATE SWIPER HEIGHT
    ===================================== */

    function calculateSwiperHeight() {

        if (!mobileQuery.matches) return false;

        const swiperWidth = swiperElement.clientWidth;

        if (!swiperWidth) return false;

        let maxHeight = 0;

        cards.forEach(card => {

            const styles = window.getComputedStyle(card);

            const paddingTop = parseFloat(styles.paddingTop) || 0;
            const paddingBottom = parseFloat(styles.paddingBottom) || 0;

            const paddingLeft = parseFloat(styles.paddingLeft) || 0;
            const paddingRight = parseFloat(styles.paddingRight) || 0;

            const gap = parseFloat(styles.rowGap) || 0;

            const imageWidth =
                swiperWidth - paddingLeft - paddingRight;

            let cardHeight = paddingTop + paddingBottom;

            const cardImages = card.querySelectorAll('img');

            cardImages.forEach(image => {

                if (image.naturalWidth && image.naturalHeight) {

                    cardHeight += imageWidth *
                        (image.naturalHeight / image.naturalWidth);

                } else {

                    // Temporary dimensions until the image loads

                    cardHeight += imageWidth / 0.9;

                }
            });

            const numbering = card.querySelector('.examples-number');

            if (numbering) {
                cardHeight += numbering.offsetHeight;
            }

            // Two gaps: image → image → numbering

            cardHeight += gap * 2;

            maxHeight = Math.max(maxHeight, cardHeight);

        });

        const newHeight = `${Math.ceil(maxHeight)}px`;

        const oldHeight = container.style.getPropertyValue(
            '--examples-swiper-height'
        );

        if (newHeight === oldHeight) return false;

        container.style.setProperty(
            '--examples-swiper-height',
            newHeight
        );

        return true;
    }

    /* =====================================
       INITIALIZE MOBILE SWIPER
    ===================================== */

    function initSwiper() {

        if (examplesSwiper) return;

        calculateSwiperHeight();

        examplesSwiper = new Swiper(swiperElement, {

            direction: 'vertical',

            slidesPerView: 1,
            slidesPerGroup: 1,

            initialSlide: activeSlide,

            spaceBetween: 16,

            speed: reducedMotion.matches ? 0 : 600,

            loop: true,
            grabCursor: true,

            allowTouchMove: true,
            touchReleaseOnEdges: false,

            freeMode: {
                enabled: false,
            },

            pagination: {
                el: pagination,
                clickable: true,
                type: 'bullets',
            },

            a11y: {
                enabled: true,
            }

        });

    }

    /* =====================================
       DESTROY SWIPER — RESTORE GRID
    ===================================== */

    function destroySwiper() {

        if (!examplesSwiper) return;

        // Remember the currently displayed slide

        activeSlide = examplesSwiper.realIndex;

        // Remove Swiper and its generated inline styles

        examplesSwiper.destroy(true, true);
        examplesSwiper = null;

        // Restore original card order

        const wrapper = swiperElement.querySelector(
            '.examples-grid'
        );

        cards.forEach(card => {
            wrapper.appendChild(card);
        });

        pagination.innerHTML = '';

        container.style.removeProperty(
            '--examples-swiper-height'
        );

    }

    /* =====================================
       UPDATE RESPONSIVE LAYOUT
    ===================================== */

    function updateLayout() {

        if (mobileQuery.matches) {

            if (!examplesSwiper) {

                initSwiper();

            } else {

                const heightChanged = calculateSwiperHeight();

                if (heightChanged) {
                    examplesSwiper.update();
                }

            }

        } else {

            destroySwiper();

        }

    }

    /* =====================================
       OPTIMIZED RESIZE HANDLING
    ===================================== */

    function scheduleUpdate() {

        if (resizeFrame !== null) {
            cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = requestAnimationFrame(() => {

            resizeFrame = null;

            updateLayout();

        });

    }

    /* =====================================
       WATCH IMAGE LOADING
    ===================================== */

    images.forEach(image => {

        image.addEventListener('load', scheduleUpdate);
        image.addEventListener('error', scheduleUpdate);

    });

    /* =====================================
       WATCH BREAKPOINT
    ===================================== */

    mobileQuery.addEventListener('change', scheduleUpdate);

    /* =====================================
       WATCH CONTAINER WIDTH
    ===================================== */

    const resizeObserver = new ResizeObserver(entries => {

        const width = entries[0].contentRect.width;

        if (Math.abs(width - previousWidth) < 0.5) return;

        previousWidth = width;

        scheduleUpdate();

    });

    resizeObserver.observe(container);

    /* =====================================
       WATCH FONT LOADING
    ===================================== */

    if (document.fonts) {

        document.fonts.ready.then(scheduleUpdate);

    }

    /* =====================================
       FIRST INITIALIZATION
    ===================================== */

    updateLayout();

});
const swiper1 = new Swiper('.feedback-swiper', {
    slidesPerView: 1.1,
    spaceBetween: 20,
    loop: true,
    freeMode: {
        enabled: true,
        momentum: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        1640: {
            slidesPerView: 4.5,
            spaceBetween: 20,
        },
        1240: {
            slidesPerView: 3.35,
            spaceBetween: 20,
        },
        830: {
            slidesPerView: 2.35,
            spaceBetween: 16,
        },
        600: {
            slidesPerView: 1.65,
            spaceBetween: 12,
        },
        400: {
            slidesPerView: 1.25,
            spaceBetween: 8,
        },
        360: {
            slidesPerView: 1.15,
            spaceBetween: 5,
        },
        320: {
            slidesPerView: 1.15,
            spaceBetween: 5,
        }
    },
});



