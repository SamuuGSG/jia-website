/*
    JIA WEBSITE
    Main JavaScript
*/
console.log("JIA Website successfully loaded!");

document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation anchors
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Mobile navigation on subpages
    document.querySelectorAll(".menu-toggle").forEach(button => {
        const nav = button.parentElement.querySelector(".nav-links");
        if (!nav) return;
        button.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("is-open");
            button.setAttribute("aria-expanded", String(isOpen));
            button.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
        });
    });
});
