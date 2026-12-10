const API_KEY = "62083330";


async function searchFilms(recherche, page) {

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(recherche)}&page=${page}`;

    const response = await fetch(url);
    return await response.json();
}


async function getFilmDetails(id) {

    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`;

    const response = await fetch(url);
    return await response.json();
}


function createFilmCard(film, resume) {

    const carte = document.createElement("a");
    carte.className = "film-card";
    carte.href = "movie.html?id=" + film.imdbID;

    const image = document.createElement("img");

    if (film.Poster !== "N/A") {
        image.src = film.Poster;
    }

    image.alt = "Affiche de " + film.Title;

    const titre = document.createElement("h3");
    titre.textContent = film.Title;

    const annee = document.createElement("p");
    annee.textContent = film.Year;

    carte.append(image, titre, annee);

    if (resume && resume !== "N/A") {
        const texte = document.createElement("p");
        texte.className = "film-resume";
        texte.textContent = resume;
        carte.appendChild(texte);
    }

    const lien = document.createElement("span");
    lien.textContent = "En savoir plus";
    carte.appendChild(lien);

    return carte;
}
