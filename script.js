/* ================= ACCORDION ================= */

const accordionButtons =
    document.querySelectorAll(".accordion-button");


accordionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const accordion =
            button.parentElement;


        accordion.classList.toggle("open");

    });

});



/* ================= SEARCH ================= */

const searchForm =
    document.getElementById("searchForm");


const searchInput =
    document.getElementById("searchInput");


if (searchForm) {

    searchForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const value =
                searchInput.value.trim();


            if (value === "") {

                return;

            }


            window.location.href =
                "surahs.html?search="
                +
                encodeURIComponent(value);

        }
    );

}