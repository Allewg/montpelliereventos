const mobileMenu = document.querySelector(".mobile-menu");
const menuToggle = mobileMenu.querySelector("summary");

mobileMenu.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.open = false;
    });
});

document.addEventListener("pointerdown", (event) => {
    if (mobileMenu.open && !mobileMenu.contains(event.target)) {
        mobileMenu.open = false;
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.open) {
        mobileMenu.open = false;
        menuToggle.focus();
    }
});

const desktopLayout = window.matchMedia("(min-width: 54rem)");
desktopLayout.addEventListener("change", () => {
    mobileMenu.open = false;
});

const quoteList = document.querySelector(".quote-list");

function updateQuoteListFocus() {
    quoteList.tabIndex = desktopLayout.matches ? -1 : 0;
}

desktopLayout.addEventListener("change", updateQuoteListFocus);
updateQuoteListFocus();

if ("IntersectionObserver" in window) {
    const floatingContact = document.querySelector(".floating-contact");
    const contactObserver = new IntersectionObserver(([entry]) => {
        floatingContact.hidden = entry.isIntersecting || entry.boundingClientRect.bottom > 0;
    });
    contactObserver.observe(document.querySelector(".hero"));
}

const gallery = document.querySelector("#gallery-lightbox");
const galleryImage = document.querySelector("#lightbox-image");
const galleryCaption = document.querySelector("#lightbox-caption");
const galleryCount = document.querySelector("#lightbox-count");
const galleryError = document.querySelector("#lightbox-error");

const venuePhotos = [
    ["0noche.jpg", "Terraza de Montpellier al anochecer"],
    ["piscina lejos.jpg", "Piscina entre árboles y áreas verdes", "images/web/recinto-640.webp 640w, images/web/recinto-1080.webp 1080w"],
    ["sillas-playa.jpg", "Terraza con reposeras junto a la piscina"],
    ["PiscinaCompleta.jpg", "Vista de la piscina y su terraza"],
    ["quincho.jpg", "Mesón en el interior del quincho"],
    ["cancha.jpg", "Arco y césped de la cancha"],
    ["bañoshd.jpg", "Baños y lavamanos del recinto"],
    ["bañoshd2.jpg", "Entrada y lavamanos de los baños"],
    ["jardin.jpg", "Sendero con rosales y palmeras"]
];

const photos = [
    ["galeria/16.jpeg", "Jardín con árboles y velas de sombra"],
    ["galeria/22.jpeg", "Piscina exterior rodeada de árboles"],
    ["galeria/30.jpeg", "Mesas y asientos bajo el quincho"],
    ["galeria/6.jpeg", "Cancha de césped con arcos de fútbol"],
    ["galeria/28.jpeg", "Interior de los baños del recinto"],
    ["galeria/1.jpeg", "Terraza con quitasoles junto a la piscina"],
    ["galeria/2.jpeg", "Juegos en el jardín"],
    ["galeria/3.jpeg", "Jardín con bancas y vegetación"],
    ["galeria/4.jpeg", "Zona de sombra y asientos en el jardín"],
    ["galeria/5.jpeg", "Arco de fútbol en la cancha"],
    ["galeria/7.jpeg", "Vista amplia de la cancha"],
    ["galeria/8.jpeg", "Bancas y juegos entre árboles"],
    ["galeria/9.jpeg", "Juego bajo una vela de sombra"],
    ["galeria/10.jpeg", "Asientos de madera al aire libre"],
    ["galeria/11.jpeg", "Zona de descanso junto al jardín"],
    ["galeria/12.jpeg", "Asientos en el césped"],
    ["galeria/13.jpeg", "Vela de sombra sobre el jardín"],
    ["galeria/14.jpeg", "Vista del jardín y la zona de sombra"],
    ["galeria/15.jpeg", "Césped y árboles del recinto"],
    ["galeria/17.jpeg", "Jardín bajo la sombra de un árbol"],
    ["galeria/18.jpeg", "Banca de madera bajo un árbol"],
    ["galeria/19.jpeg", "Rincón de descanso entre árboles"],
    ["galeria/20.jpeg", "Mesas y sombra cerca de la piscina"],
    ["galeria/21.jpeg", "Área verde con mesas y asientos"],
    ["galeria/23.jpeg", "Reposeras y quitasoles en la terraza"],
    ["galeria/24.jpeg", "Vista de la piscina desde la terraza"],
    ["galeria/25.jpeg", "Mesón y techo del quincho"],
    ["galeria/26.jpeg", "Interior del quincho equipado"],
    ["galeria/27.jpeg", "Lavamanos y acceso a los baños"],
    ["galeria/29.jpeg", "Galería techada junto al jardín"],
    ["galeria/31.jpeg", "Vista general de las áreas verdes"],
    ...venuePhotos
].map(([file, caption]) => ({
    url: new URL("images/" + file, document.baseURI).href,
    caption
}));

let photoIndex = 0;
let activeGalleryLink;

function showPhoto(index) {
    photoIndex = (index + photos.length) % photos.length;
    const photo = photos[photoIndex];

    galleryImage.hidden = false;
    galleryError.hidden = true;
    galleryImage.src = photo.url;
    galleryCaption.textContent = photo.caption;
    galleryCount.textContent = (photoIndex + 1) + " / " + photos.length;
}

if (typeof gallery.showModal === "function") {
    document.querySelectorAll("[data-photo]").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const index = photos.findIndex((photo) => photo.url === link.href);
            if (index === -1) return;

            event.preventDefault();
            activeGalleryLink = link;
            showPhoto(index);
            gallery.showModal();
        });
    });
}

galleryImage.addEventListener("error", () => {
    galleryImage.hidden = true;
    galleryError.hidden = false;
});

gallery.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => showPhoto(photoIndex + Number(button.dataset.step)));
});

gallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(photoIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
});

gallery.addEventListener("click", (event) => {
    if (event.target === gallery) gallery.close();
});

gallery.addEventListener("close", () => {
    activeGalleryLink?.focus({ preventScroll: true });
});

function enableHorizontalSwipe(element, move, onPress = () => {}) {
    let swipeStart;

    element.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || event.button !== 0) return;

        swipeStart = event;
        element.setPointerCapture(event.pointerId);
        onPress(true);
    });

    function finishSwipe(event) {
        if (event.pointerId !== swipeStart?.pointerId) return;

        const horizontal = event.clientX - swipeStart.clientX;
        const vertical = event.clientY - swipeStart.clientY;
        swipeStart = undefined;
        onPress(false);

        if (event.type === "pointerup" && Math.abs(horizontal) > 48 && Math.abs(horizontal) > 1.4 * Math.abs(vertical)) {
            move(horizontal < 0 ? 1 : -1);
        }
    }

    element.addEventListener("pointerup", finishSwipe);
    element.addEventListener("lostpointercapture", finishSwipe);
}

enableHorizontalSwipe(gallery.querySelector(".lightbox-figure"), (step) => showPhoto(photoIndex + step));

function setupHeroCarousel() {
    const hero = document.querySelector(".hero");
    const figure = hero.querySelector(".hero-figure");
    const frame = figure.querySelector(".hero-frame");
    const viewport = figure.querySelector(".hero-viewport");
    const desktopControls = figure.querySelector(".hero-desktop-controls");
    const toggle = figure.querySelector(".hero-carousel-toggle");
    const playIcon = toggle.querySelector("[data-play-icon]");
    const pauseIcon = toggle.querySelector("[data-pause-icon]");
    const status = figure.querySelector(".hero-carousel-status");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const cover = viewport.querySelector(".hero-slide");
    const imageSizes = cover.querySelector("source").sizes;
    const slides = [cover, ...venuePhotos.slice(1).map(([, caption]) => {
        const image = document.createElement("img");
        image.className = "hero-slide";
        image.alt = caption;
        image.decoding = "async";
        image.draggable = false;
        image.setAttribute("aria-hidden", "true");
        viewport.append(image);
        return image;
    })];

    let activeIndex = 0;
    let requestedIndex = 0;
    let requestVersion = 0;
    let timer;
    let isPlaying = !reducedMotion.matches;
    let isVisible = !("IntersectionObserver" in window);
    let isHovered = false;
    let isPressed = false;

    function scheduleRotation() {
        window.clearTimeout(timer);
        if (!isPlaying || !isVisible || isHovered || isPressed || document.hidden) return;

        timer = window.setTimeout(() => showSlide(requestedIndex + 1), 4000);
    }

    function updatePlayback(value) {
        isPlaying = value;
        toggle.setAttribute("aria-label", isPlaying ? "Pausar carrusel" : "Reproducir carrusel");
        playIcon.toggleAttribute("hidden", isPlaying);
        pauseIcon.toggleAttribute("hidden", !isPlaying);
        scheduleRotation();
    }

    async function showSlide(index, announce = false) {
        window.clearTimeout(timer);
        const version = ++requestVersion;
        requestedIndex = (index + slides.length) % slides.length;
        const nextIndex = requestedIndex;
        const slide = slides[nextIndex];
        const [file, caption, sources] = venuePhotos[nextIndex];

        if (nextIndex !== activeIndex) {
            const image = nextIndex === 0 ? cover.querySelector("img") : slide;
            if (!image.getAttribute("src")) {
                if (sources) {
                    image.sizes = imageSizes;
                    image.srcset = sources;
                }
                image.src = "images/" + file;
            }

            try {
                await image.decode();
            } catch {
                if (version !== requestVersion) return;
                if (nextIndex !== 0) {
                    image.removeAttribute("srcset");
                    image.removeAttribute("src");
                }
                if (announce) status.textContent = "No se pudo cargar la foto.";
                scheduleRotation();
                return;
            }

            if (version !== requestVersion) return;
            slides[activeIndex].classList.remove("is-current");
            slides[activeIndex].setAttribute("aria-hidden", "true");
            slide.classList.add("is-current");
            slide.removeAttribute("aria-hidden");
            activeIndex = nextIndex;
        }

        status.textContent = announce ? caption + ". Foto " + (nextIndex + 1) + " de " + slides.length + "." : "";
        scheduleRotation();
    }

    const move = (step) => showSlide(requestedIndex + step, true);
    desktopControls.querySelector(".hero-carousel-prev").addEventListener("click", () => move(-1));
    desktopControls.querySelector(".hero-carousel-next").addEventListener("click", () => move(1));
    toggle.addEventListener("click", () => updatePlayback(!isPlaying));
    enableHorizontalSwipe(viewport, move, (pressed) => {
        isPressed = pressed;
        scheduleRotation();
    });

    frame.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
        } else if (event.key === " " && event.target === viewport) {
            event.preventDefault();
            if (event.repeat) return;

            updatePlayback(!isPlaying);
            status.textContent = isPlaying ? "Reproducción automática activada." : "Reproducción automática en pausa.";
        }
    });
    frame.addEventListener("focusin", (event) => {
        if (event.target.matches(":focus-visible") && !frame.contains(event.relatedTarget)) updatePlayback(false);
    });
    frame.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        isHovered = true;
        scheduleRotation();
    });
    frame.addEventListener("pointerleave", (event) => {
        if (event.pointerType !== "mouse") return;
        isHovered = false;
        scheduleRotation();
    });
    reducedMotion.addEventListener("change", (event) => {
        if (event.matches) updatePlayback(false);
    });
    document.addEventListener("visibilitychange", scheduleRotation);

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.intersectionRatio >= 0.35;
            scheduleRotation();
        }, { threshold: 0.35 });
        observer.observe(viewport);
    }

    function updateKeyboardAccess() {
        viewport.tabIndex = desktopLayout.matches ? -1 : 0;
    }

    desktopLayout.addEventListener("change", updateKeyboardAccess);
    updateKeyboardAccess();
    viewport.setAttribute("aria-describedby", "hero-carousel-help");
    figure.querySelector("#hero-carousel-help").hidden = false;
    hero.querySelector(".hero-gesture").hidden = false;
    desktopControls.hidden = false;
    toggle.hidden = false;
    updatePlayback(isPlaying);
}

setupHeroCarousel();
