const filmsContainer = document.getElementById("films");
const loadMoreButton = document.getElementById("load-more");

const recherches = [
    "Guardians of the Galaxy",
    "Dune",
    "Spider-Man"
];

const donneesFilms = [
    { films: [], index: 0, page: 1, termine: false },
    { films: [], index: 0, page: 1, termine: false },
    { films: [], index: 0, page: 1, termine: false }
];

const FILMS_PAR_CHARGEMENT = 4;


async function getNextFilms(numeroRecherche) {

    const donnees = donneesFilms[numeroRecherche];
    const nouveauxFilms = [];

    while (
        nouveauxFilms.length < FILMS_PAR_CHARGEMENT &&
        donnees.termine === false
    ) {

        if (donnees.index >= donnees.films.length) {

            const data = await searchFilms(
                recherches[numeroRecherche],
                donnees.page
            );

            if (data.Response === "False") {
                donnees.termine = true;
            } else {
                donnees.films = data.Search;
                donnees.index = 0;
                donnees.page++;
            }
        }

        if (donnees.termine === false) {

            nouveauxFilms.push(donnees.films[donnees.index]);

            donnees.index++;
        }
    }

    return nouveauxFilms;
}


async function getResumes(films) {

    return Promise.all(
        films.map(async function(film) {
            const details = await getFilmDetails(film.imdbID);
            return details.Plot;
        })
    );
}


async function loadFilms() {

    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Chargement...";

    try {

        const resultats = await Promise.all(
            recherches.map(function(recherche, index) {
                return getNextFilms(index);
            })
        );

        const films = [];

        for (let i = 0; i < FILMS_PAR_CHARGEMENT; i++) {
            resultats.forEach(function(liste) {
                if (liste[i]) {
                    films.push(liste[i]);
                }
            });
        }

        const resumes = await getResumes(films);

        films.forEach(function(film, i) {
            filmsContainer.appendChild(createFilmCard(film, resumes[i]));
        });

    } catch (error) {

        console.error(error);

        const message = document.createElement("p");
        message.textContent = "Erreur lors du chargement des films.";

        filmsContainer.appendChild(message);
    }

    const resteDesFilms = donneesFilms.some(function(donnees) {
        return donnees.termine === false;
    });

    loadMoreButton.hidden = !resteDesFilms;

    loadMoreButton.disabled = false;
    loadMoreButton.textContent = "Charger plus de films";
}


loadMoreButton.addEventListener("click", loadFilms);

loadFilms();
