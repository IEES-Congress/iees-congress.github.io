
/* =========================================================
   IEES 2027 — TWO-SLIDE HORIZONTAL HERO CAROUSEL
   ECOMAT-inspired smooth horizontal transition
========================================================= */

/* Carousel viewport */
.hero-carousel {
    position: relative;
    width: 100%;
    overflow: hidden;
}

/* Horizontal sliding track */
.hero-track {
    display: flex;
    width: 200%;
    transform: translateX(0);
    transition: transform 1.1s cubic-bezier(0.77, 0, 0.175, 1);
    will-change: transform;
}

/* Each slide occupies exactly one viewport */
.hero-track .hero-slide {
    flex: 0 0 50%;
    width: 50%;
    min-width: 0;
}

/* Keep the original slide background */
.hero-slide-1::before {
    background-image: url("./hero-background.jpg.png");
}

/* Second slide background */
.hero-slide-2::before {
    background-image: url("./iees-2027-hero-background.webp.jpg");
}

/* Keep the same background positioning and animation */
.hero-slide::before {
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
}

/* Second slide keeps the same visual overlay */
.hero-slide-2 .hero-overlay {
    background: linear-gradient(
        112deg,
        rgba(3, 57, 45, 0.83) 0%,
        rgba(5, 78, 62, 0.72) 52%,
        rgba(3, 57, 45, 0.77) 100%
    );
}

/* =========================================================
   CAROUSEL NAVIGATION INDICATORS
========================================================= */

.hero-carousel-indicators {
    position: absolute;
    z-index: 10;
    right: 0;
    bottom: 68px;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
}

.hero-indicator {
    display: block;
    width: 34px;
    height: 4px;
    padding: 0;
    border: 0;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.55);
    cursor: pointer;
    transition:
        width 0.35s ease,
        background-color 0.35s ease,
        opacity 0.35s ease;
}

.hero-indicator.active {
    width: 48px;
    background: #1CB08F;
}

.hero-indicator:hover {
    background: #FFFFFF;
}

.hero-indicator.active:hover {
    background: #1CB08F;
}

.hero-indicator:focus-visible {
    outline: 2px solid #FFFFFF;
    outline-offset: 5px;
}

/* Mobile adjustments */
@media (max-width: 600px) {
    .hero-carousel-indicators {
        bottom: 66px;
        gap: 8px;
    }

    .hero-indicator {
        width: 27px;
        height: 3px;
    }

    .hero-indicator.active {
        width: 40px;
    }
}

/* Respect reduced-motion preferences */
@media (prefers-reduced-motion: reduce) {
    .hero-track {
        transition: none;
    }
}
