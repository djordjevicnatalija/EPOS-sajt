document.addEventListener("DOMContentLoaded", function () {
    const burgerMenu = document.getElementById("burger-menu");
    const mobileMenu = document.getElementById("mobile-menu");

    burgerMenu.addEventListener("click", function () {
        if (mobileMenu.style.display === "block") {
            mobileMenu.style.display = "none";
        } else {
            mobileMenu.style.display = "block";
        }
    });
    
    document.addEventListener("click", function (event) {
        if (!burgerMenu.contains(event.target) && !mobileMenu.contains(event.target)) {
            mobileMenu.style.display = "none";}
        });
});