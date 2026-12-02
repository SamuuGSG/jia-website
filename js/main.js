
/*
    JIA WEBSITE
    Main JavaScript
*/

console.log("JIA Website successfully loaded!");

document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

});
