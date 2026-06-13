const input = document.querySelector("#searchInput");
const category = document.querySelector("#categorySelect");
const type = document.querySelector("#typeSelect");
const results = document.querySelector("#searchResults");
const params = new URLSearchParams(window.location.search);

if (input && params.has("q")) {
    input.value = params.get("q") || "";
}

const makeCard = (movie) => {
    const tags = movie.tags.slice(0, 3).map((tag) => `<span>${tag}</span>`).join("");
    return `
        <article class="movie-card">
            <a class="movie-poster" href="${movie.href}" aria-label="观看${movie.title}">
                <img src="${movie.cover}" alt="${movie.title}" loading="lazy">
                <span class="score-badge">${movie.rating}</span>
            </a>
            <div class="movie-card-body">
                <div class="movie-tags">${tags}</div>
                <h2><a href="${movie.href}">${movie.title}</a></h2>
                <p>${movie.oneLine}</p>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span>${movie.category}</span>
                </div>
                <a class="card-action" href="${movie.href}">立即观看</a>
            </div>
        </article>
    `;
};

const render = () => {
    if (!results || !Array.isArray(window.movieSearchData)) {
        return;
    }

    const q = input ? input.value.trim().toLowerCase() : "";
    const c = category ? category.value : "";
    const t = type ? type.value : "";

    const filtered = window.movieSearchData.filter((movie) => {
        const text = [movie.title, movie.oneLine, movie.genre, movie.region, movie.year, movie.category, ...movie.tags].join(" ").toLowerCase();
        const matchText = !q || text.includes(q);
        const matchCategory = !c || movie.category === c;
        const matchType = !t || movie.type === t;
        return matchText && matchCategory && matchType;
    });

    results.innerHTML = filtered.slice(0, 120).map(makeCard).join("");
};

[input, category, type].forEach((element) => {
    element && element.addEventListener("input", render);
    element && element.addEventListener("change", render);
});

render();
