$(document).ready(() => {
    // Alto contraste (solo cuando se hace click)
    $(".ic-hi-con").on("click", (e) => {
        e.preventDefault(); // evita comportamiento por ser <a>
        $("body").toggleClass("high-contrast");
    });

    // Aumentar texto
    $(".ic-si-inc").on("click", (e) => {
        e.preventDefault();
        const root = document.documentElement;
        let size = parseFloat(getComputedStyle(root).getPropertyValue("--text-size"));
        if (size >= 1.5) return;
        root.style.setProperty("--text-size", (size + 0.25) + "em");
    });

    // Disminuir texto
    $(".ic-si-dec").on("click", (e) => {
        e.preventDefault();
        const root = document.documentElement;
        let size = parseFloat(getComputedStyle(root).getPropertyValue("--text-size"));
        if (size <= 1.0) return;
        root.style.setProperty("--text-size", (size - 0.25) + "em");
    });
});
