const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsContainer = document.getElementById("results");
const statusMessage = document.getElementById("status");
const loadMoreButton = document.getElementById("load-more");

let rechercheActuelle = "";
let pageActuelle = 1;
let minuteur = null;


async function lancerRecherche() {

    rechercheActuelle = searchInput.value.trim();
    pageActuelle = 1;

    resultsContainer.innerHTML = "";
    loadMoreButton.hidden = true;

    if (rechercheActuelle === "") {
        statusMessage.textContent = "";
        return;
    }

    chargerResultats();
}


async function chargerResultats() {

    const recherche = rechercheActuelle;

    statusMessage.textContent = "Recherche en cours...";

    try {

        const data = await searchFilms(recherche, pageActuelle);

        if (recherche !== rechercheActuelle) {
            return;
        }

        if (data.Response === "True") {

            data.Search.forEach(function(film) {
                resultsContainer.appendChild(createFilmCard(film));
            });

            const total = Number(data.totalResults);

            statusMessage.textContent =
                resultsContainer.children.length + " films affichés sur " + total;

            loadMoreButton.hidden = resultsContainer.children.length >= total;

        } else {

            statusMessage.textContent = data.Error;

        }

    } catch (error) {

        console.error(error);
        statusMessage.textContent = "Erreur lors de la recherche.";

    }
}


searchInput.addEventListener("input", function() {

    clearTimeout(minuteur);
    minuteur = setTimeout(lancerRecherche, 300);
});


searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    clearTimeout(minuteur);
    lancerRecherche();
});


loadMoreButton.addEventListener("click", function() {

    pageActuelle++;
    chargerResultats();
});
