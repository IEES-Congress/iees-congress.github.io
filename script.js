document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("heroTrack");
    const indicators = Array.from(document.querySelectorAll(".hero-indicator"));
    const totalSlides = indicators.length;

    if (!track || totalSlides === 0) return;

    let currentIndex = 0;
    let timerId = null;
    const autoPlayDelay = 6500;

    function goToSlide(index) {
        currentIndex = (index + totalSlides) % totalSlides;
        const offset = -(currentIndex * 50);
        track.style.setProperty("transform", `translateX(${offset}%)`, "important");

        indicators.forEach((btn, idx) => {
            const isActive = idx === currentIndex;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", String(isActive));
        });
    }

    function startAutoPlay() {
        stopAutoPlay();
        timerId = window.setInterval(() => {
            goToSlide(currentIndex + 1);
        }, autoPlayDelay);
    }

    function stopAutoPlay() {
        if (timerId !== null) {
            window.clearInterval(timerId);
            timerId = null;
        }
    }

    indicators.forEach((btn, idx) => {
        btn.addEventListener("click", () => {
            goToSlide(idx);
            startAutoPlay();
        });
    });

    const carousel = document.querySelector(".hero-carousel");
    if (carousel) {
        carousel.addEventListener("mouseenter", stopAutoPlay);
        carousel.addEventListener("mouseleave", startAutoPlay);
    }

    goToSlide(0);
    startAutoPlay();
});
