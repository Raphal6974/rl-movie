const movieContainer = document.getElementById("movie-details");

const filmId = new URLSearchParams(window.location.search).get("id");


function formatDateFr(texte) {

    const date = new Date(texte);

    if (isNaN(date)) {
        return texte;
    }

    return date.toLocaleDateString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}


function createInfo(libelle, valeur) {

    const paragraphe = document.createElement("p");

    const label = document.createElement("strong");
    label.textContent = libelle + " : ";

    paragraphe.append(label, valeur);

    return paragraphe;
}


async function loadMovie() {

    if (filmId === null) {

        movieContainer.textContent = "Aucun film sélectionné.";

        return;
    }

    try {

        const data = await getFilmDetails(filmId);

        if (data.Response === "True") {

            movieContainer.innerHTML = "";

            const image = document.createElement("img");

            if (data.Poster !== "N/A") {
                image.src = data.Poster;
            }

            image.alt = "Affiche de " + data.Title;

            const informations = document.createElement("div");
            informations.className = "movie-info";

            const titre = document.createElement("h2");
            titre.textContent = data.Title;

            informations.append(
                titre,
                createInfo("Année", data.Year),
                createInfo("Genre", data.Genre),
                createInfo("Réalisateur", data.Director),
                createInfo("Acteurs", data.Actors)
            );

            if (data.DVD && data.DVD !== "N/A") {
                informations.appendChild(
                    createInfo("Sortie DVD", formatDateFr(data.DVD))
                );
            }

            const titreSynopsis = document.createElement("h3");
            titreSynopsis.textContent = "Synopsis";

            const synopsis = document.createElement("p");
            synopsis.textContent = data.Plot;

            informations.append(titreSynopsis, synopsis);

            if (data.Ratings && data.Ratings.length > 0) {

                const titreNotes = document.createElement("h3");
                titreNotes.textContent = "Notes";

                const listeNotes = document.createElement("ul");

                data.Ratings.forEach(function(note) {
                    const item = document.createElement("li");
                    item.textContent = `${note.Source} : ${note.Value}`;
                    listeNotes.appendChild(item);
                });

                informations.append(titreNotes, listeNotes);
            }

            movieContainer.append(image, informations);

            document.title = data.Title + " - RL Movie";

        } else {

            movieContainer.textContent = "Film introuvable.";

        }

    } catch (error) {

        console.error(error);

        movieContainer.textContent =
            "Erreur lors du chargement du film.";

    }
}

loadMovie();
