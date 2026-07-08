/* ============================================
   EFRR PORTFOLIO
   Advanced Animations
   Compatible with:
   - index.html
   - app.js
   - viewer.js
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {

    initHeroParallax();
    initCardTilt();
    initFloatingElements();
    initButtonEffects();
    initSectionAnimations();
    initNavbarGlow();

});

/* ============================================
   HERO PARALLAX
   ============================================ */

function initHeroParallax() {

    const hero =
        document.querySelector(".hero");

    if (!hero) return;

    window.addEventListener("mousemove", e => {

        if (
            window.matchMedia(
                "(pointer: coarse)"
            ).matches
        ) return;

        const x =
            (e.clientX /
                window.innerWidth -
                0.5) *
            20;

        const y =
            (e.clientY /
                window.innerHeight -
                0.5) *
            20;

        hero.style.setProperty(
            "--hero-x",
            `${x}px`
        );

        hero.style.setProperty(
            "--hero-y",
            `${y}px`
        );

    });

}

/* ============================================
   CARD TILT EFFECT
   ============================================ */

function initCardTilt() {

    const cards = document.querySelectorAll(
        ".skill-card, .uiux-card, .frontend-card"
    );

    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            e => {

                if (
                    window.matchMedia(
                        "(pointer: coarse)"
                    ).matches
                )
                    return;

                const rect =
                    card.getBoundingClientRect();

                const x =
                    e.clientX -
                    rect.left;

                const y =
                    e.clientY -
                    rect.top;

                const centerX =
                    rect.width / 2;

                const centerY =
                    rect.height / 2;

                const rotateX =
                    (y - centerY) /
                    12;

                const rotateY =
                    (centerX - x) /
                    12;

                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-6px)
                `;

            }
        );

        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });

}

/* ============================================
   FLOATING ELEMENTS
   ============================================ */

function initFloatingElements() {

    const badges =
        document.querySelectorAll(
            ".hero-badge, .experience-badge"
        );

    badges.forEach(
        (badge, index) => {

            badge.animate(
                [
                    {
                        transform:
                            "translateY(0px)"
                    },
                    {
                        transform:
                            "translateY(-10px)"
                    },
                    {
                        transform:
                            "translateY(0px)"
                    }
                ],
                {
                    duration:
                        3000 +
                        index * 500,
                    iterations:
                        Infinity
                }
            );

        }
    );

}

/* ============================================
   BUTTON EFFECTS
   ============================================ */

function initButtonEffects() {

    const buttons =
        document.querySelectorAll(
            ".btn"
        );

    buttons.forEach(button => {

        button.addEventListener(
            "mouseenter",
            () => {

                button.animate(
                    [
                        {
                            transform:
                                "scale(1)"
                        },
                        {
                            transform:
                                "scale(1.04)"
                        }
                    ],
                    {
                        duration: 200,
                        fill: "forwards"
                    }
                );

            }
        );

        button.addEventListener(
            "mouseleave",
            () => {

                button.animate(
                    [
                        {
                            transform:
                                "scale(1.04)"
                        },
                        {
                            transform:
                                "scale(1)"
                        }
                    ],
                    {
                        duration: 200,
                        fill: "forwards"
                    }
                );

            }
        );

    });

}

/* ============================================
   SECTION STAGGER ANIMATION
   ============================================ */

function initSectionAnimations() {

    const sections =
        document.querySelectorAll(
            ".section"
        );

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        )
                            return;

                        const items =
                            entry.target.querySelectorAll(
                                ".scroll-reveal"
                            );

                        items.forEach(
                            (
                                item,
                                index
                            ) => {

                                item.style.transitionDelay =
                                    `${index * 100}ms`;
                                item.classList.add("revealed");
                            }
                        );

                    }
                );

            },
            {
                threshold: 0.2
            }
        );

    sections.forEach(
        section =>
            observer.observe(
                section
            )
    );

}

/* ============================================
   NAVBAR GLOW
   ============================================ */

function initNavbarGlow() {

    const navbar =
        document.getElementById(
            "navbar"
        );

    if (!navbar) return;

    window.addEventListener(
        "scroll",
        () => {

            if (
                window.scrollY >
                100
            ) {

                navbar.style.boxShadow =
                    "0 10px 40px rgba(99,102,241,.15)";

            } else {

                navbar.style.boxShadow =
                    "";

            }

        }
    );

}

/* ============================================
   RELOAD SUPPORT
   ============================================ */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);