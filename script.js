/* Mobile menu for all pages: tap a menu name to open or close its submenu */
(function () {
    if (window.ieesMenuReady) return;   /* avoids running twice */
    window.ieesMenuReady = true;

    document.addEventListener('click', function (event) {
        var button = event.target.closest('.nav-dropdown > button.nav-link');
        if (!button || !window.matchMedia('(max-width: 900px)').matches) return;

        var menu = button.parentElement.querySelector('.dropdown-menu');
        if (!menu) return;

        event.stopPropagation();        /* stops an older menu script from undoing the tap */
        var open = menu.classList.toggle('is-open');
        button.setAttribute('aria-expanded', String(open));
    }, true);
})();
