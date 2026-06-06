document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const livres = document.querySelectorAll(".livre");

    function searchBooks() {

        let value = searchInput.value.toLowerCase();

        livres.forEach(livre => {

            let titre = livre.querySelector("h3").textContent.toLowerCase();

            if (titre.includes(value)) {
                livre.style.display = "block";
            } else {
                livre.style.display = "none";
            }

        });
    }

    searchBtn.addEventListener("click", searchBooks);

    searchInput.addEventListener("input", searchBooks);

});