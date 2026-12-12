
// ==========================================
// GABVAULT - MAIN APPLICATION JAVASCRIPT
// ==========================================


// 1. SELECT HTML ELEMENTS

const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.querySelectorAll(".nav-link");

const pageSections = document.querySelectorAll(".page-section");


// 2. MOBILE SIDEBAR TOGGLE

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        sidebar.classList.toggle("active");

        const isOpen = sidebar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}


// 3. PAGE NAVIGATION

function showPage(pageId) {

    // Hide all page sections

    pageSections.forEach(function (section) {

        section.classList.remove("active");

    });


    // Show the selected page

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {

        selectedPage.classList.add("active");

    }


    // Update active navigation link

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.dataset.page === pageId) {

            link.classList.add("active");

        }

    });


    // Close mobile sidebar after navigation

    if (sidebar) {

        sidebar.classList.remove("active");

    }

}


// 4. NAVIGATION CLICK EVENTS

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const pageId = link.dataset.page;

        if (pageId) {

            showPage(pageId);

        }

    });

});


// 5. GENERAL BUTTON INTERACTIONS

document.addEventListener("click", function (event) {

    // Close mobile sidebar when clicking outside it

    if (
        sidebar &&
        menuToggle &&
        window.innerWidth <= 768 &&
        sidebar.classList.contains("active") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        sidebar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// 6. INITIAL PAGE

showPage("dashboardPage");


console.log("GABVAULT Application Connected Successfully!");
