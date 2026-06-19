document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".menu-btn");
    const closeBtn = document.querySelector(".close-btn");
    const sidebar = document.querySelector(".sidebar");
    const sidebarLinks = document.querySelectorAll(".sidebar a");
    const tabBtns = document.querySelectorAll(".tab-btn");

    menuBtn.addEventListener("click", () => {
        sidebar.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("active");
    });

    sidebarLinks.forEach((link) => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("active");
        });
    });

    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabBtns.forEach((tab) => {
                tab.classList.remove("active");
            });

            btn.classList.add("active");
        });
    });
});
