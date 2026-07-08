/* ============================================
   EFRR PORTFOLIO
   Main Application
   Compatible:
   - index.html
   - projects.js
   - viewer.js
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {

    initNavbar();
    initScrollProgress();
    initCustomCursor();
    initScrollReveal();
    initSkillBars();
    initCounterAnimation();
    initParticles();
    initBackToTop();
    initContactForm();
    initSmoothScroll();
    initActiveNavLink();


    loadUIUXProjects();

});

/* ============================================
   NAVBAR
   ============================================ */

function initNavbar() {

    const navbar =
        document.getElementById("navbar");

    const navToggle =
        document.getElementById("navToggle");

    const navMenu =
        document.getElementById("navMenu");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );

    });

    if (navToggle && navMenu) {

        navToggle.addEventListener(
            "click",
            () => {

                navToggle.classList.toggle(
                    "active"
                );

                navMenu.classList.toggle(
                    "active"
                );

            }
        );

        document
            .querySelectorAll(".nav-link")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        navToggle.classList.remove(
                            "active"
                        );

                        navMenu.classList.remove(
                            "active"
                        );

                    }
                );

            });

    }

}


function loadUIUXProjects() {

    const container = document.getElementById("uiuxGrid");

    if (!container || !window.uiuxProjects) return;

    container.innerHTML = "";

    window.uiuxProjects.forEach(project => {

        container.innerHTML += `

        <div class="uiux-card scroll-reveal">

            <div class="uiux-image">

                <img src="${project.image}" alt="${project.name}">

            </div>

            <div class="uiux-content">

                <span class="uiux-category">
                    ${project.category}
                </span>

                <h3>${project.name}</h3>

                <p>
                    ${project.description}
                </p>

                <div class="uiux-tools">

                    ${project.tools.map(tool=>`
                        <span class="tag">${tool}</span>
                    `).join("")}

                </div>

                <button
                    class="btn btn-primary"
                    onclick="openUIUXModal(${project.id})">

                    Ver proyecto

                </button>

            </div>

        </div>

        `;

    });

}



/* ============================================
   SCROLL PROGRESS
   ============================================ */

function initScrollProgress() {

    const progress =
        document.getElementById(
            "scrollProgress"
        );

    if (!progress) return;

    window.addEventListener("scroll", () => {

        const height =
            document.documentElement
                .scrollHeight -
            window.innerHeight;

        const percent =
            (window.scrollY / height) * 100;

        progress.style.width =
            percent + "%";

    });

}

/* ============================================
   CUSTOM CURSOR
   ============================================ */

function initCustomCursor() {

    if (
        window.matchMedia(
            "(pointer: coarse)"
        ).matches
    )
        return;

    const dot =
        document.getElementById(
            "cursorDot"
        );

    const outline =
        document.getElementById(
            "cursorOutline"
        );

    if (!dot || !outline) return;

    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;

    document.addEventListener(
        "mousemove",
        e => {

            mouseX = e.clientX;
            mouseY = e.clientY;

            dot.style.transform =
                `translate(${mouseX}px, ${mouseY}px)`;

        }
    );

    function animateCursor() {

        outlineX +=
            (mouseX - outlineX) * 0.15;

        outlineY +=
            (mouseY - outlineY) * 0.15;

        outline.style.transform =
            `translate(${outlineX}px, ${outlineY}px)`;

        requestAnimationFrame(
            animateCursor
        );

    }

    animateCursor();

    document
        .querySelectorAll(
            "a,button,.uiux-card,.frontend-card,.skill-card"
        )
        .forEach(el => {

            el.addEventListener(
                "mouseenter",
                () => {

                    outline.classList.add(
                        "cursor-hover"
                    );

                }
            );

            el.addEventListener(
                "mouseleave",
                () => {

                    outline.classList.remove(
                        "cursor-hover"
                    );

                }
            );

        });

}

/* ============================================
   SCROLL REVEAL
   ============================================ */

function initScrollReveal() {

    const elements =
        document.querySelectorAll(
            ".scroll-reveal"
        );

    if (!elements.length) return;

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "revealed"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.1
            }
        );

    elements.forEach(el =>
        observer.observe(el)
    );

}

/* ============================================
   SKILLS
   ============================================ */

function initSkillBars() {

    const bars =
        document.querySelectorAll(
            ".skill-bar"
        );

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            const level =
                                entry.target.dataset
                                    .level;

                            entry.target.style.width =
                                level + "%";

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.3
            }
        );

    bars.forEach(bar =>
        observer.observe(bar)
    );

}

/* ============================================
   COUNTERS
   ============================================ */

function initCounterAnimation() {

    const counters =
        document.querySelectorAll(
            ".stat-number"
        );

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            animateCounter(
                                entry.target
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            }
        );

    counters.forEach(counter =>
        observer.observe(counter)
    );

}

function animateCounter(el) {

    const target =
        Number(
            el.dataset.count
        );

    let current = 0;

    const duration = 2000;

    const start =
        performance.now();

    function update(now) {

        const progress =
            Math.min(
                (now - start) /
                    duration,
                1
            );

        current = Math.floor(
            target * progress
        );

        el.textContent = current;

        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        } else {

            const label =
                el.parentElement
                    .querySelector(
                        ".stat-label"
                    )
                    ?.textContent || "";

            el.textContent =
                target +
                (label.includes("Años")
                    ? "+"
                    : "");

        }

    }

    requestAnimationFrame(update);

}

/* ============================================
   HERO PARTICLES
   ============================================ */

function initParticles() {

    const container =
        document.getElementById(
            "heroParticles"
        );

    if (!container) return;

    for (
        let i = 0;
        i < 25;
        i++
    ) {

        const particle =
            document.createElement(
                "div"
            );

        particle.className =
            "particle";

        particle.style.left =
            Math.random() * 100 +
            "%";

        particle.style.top =
            Math.random() * 100 +
            "%";

        particle.style.animationDelay =
            Math.random() * 5 +
            "s";

        particle.style.animationDuration =
            Math.random() * 5 +
            5 +
            "s";

        container.appendChild(
            particle
        );

    }

}

/* ============================================
   BACK TO TOP
   ============================================ */

function initBackToTop() {

    const button =
        document.getElementById(
            "backToTop"
        );

    if (!button) return;

    window.addEventListener(
        "scroll",
        () => {

            button.classList.toggle(
                "visible",
                window.scrollY > 500
            );

        }
    );

    button.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}

/* ============================================
   CONTACT FORM
   ============================================ */

function initContactForm() {

    emailjs.init("_rSMukz29n_3jRkdX");

    const form = document.getElementById("contactForm");
    const toast = document.getElementById("toast");
    const message = document.getElementById("toastMessage");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const button = form.querySelector("button");

        button.disabled = true;
        button.innerHTML = "Enviando...";

        emailjs.sendForm(
            "service_1soz9ck",
            "template_ghmi5np",
            form
        )
        .then(() => {

            message.textContent = "✅ Mensaje enviado correctamente.";

            toast.classList.add("show");

            form.reset();

        })
        .catch((error) => {

            console.error(error);

            message.textContent = "❌ Ocurrió un error al enviar el mensaje.";

            toast.classList.add("show");

        })
        .finally(() => {

            button.disabled = false;

            button.innerHTML = `
                <span>Enviar mensaje</span>
                <i class="fas fa-paper-plane"></i>
            `;

            setTimeout(() => {

                toast.classList.remove("show");

            }, 4000);

        });

    });

}

/* ============================================
   SMOOTH SCROLL
   ============================================ */

function initSmoothScroll() {

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(anchor => {

            anchor.addEventListener(
                "click",
                function (e) {

                    const target =
                        document.querySelector(
                            this.getAttribute(
                                "href"
                            )
                        );

                    if (!target)
                        return;

                    e.preventDefault();

                    window.scrollTo({
                        top:
                            target.offsetTop -
                            80,
                        behavior:
                            "smooth"
                    });

                }
            );

        });

}

/* ============================================
   ACTIVE NAV LINK
   ============================================ */

function initActiveNavLink() {

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const links =
        document.querySelectorAll(
            ".nav-link"
        );

    window.addEventListener(
        "scroll",
        () => {

            let current =
                "";

            sections.forEach(
                section => {

                    const top =
                        section.offsetTop -
                        120;

                    const height =
                        section.offsetHeight;

                    if (
                        window.scrollY >=
                            top &&
                        window.scrollY <
                            top +
                                height
                    ) {

                        current =
                            section.id;

                    }

                }
            );

            links.forEach(
                link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute(
                            "href"
                        ) ===
                            "#" +
                                current
                    );

                }
            );

        }
    );

}