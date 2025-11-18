const out = document.getElementById('output');
const btnAll = document.getElementById('btn-all');
const btnClassics = document.getElementById('btn-classics');
const btnGenres = document.getElementById('btn-genres');

function showError(msg) {
  out.innerHTML = `<p class="error">Error: ${msg}</p>`;
}

async function fetchData(path) {
  try {
    out.innerHTML = '<p>Loading...</p>';
    const res = await fetch(path);
    if (!res.ok) throw new Error('Network response was not ok');
    return await res.json();
  } catch (err) {
    showError(err.message);
    throw err;
  }
}

function renderMovies(movies) {
  if (!movies.length) {
    out.innerHTML = '<p>No movies found.</p>';
    return;
  }
  out.innerHTML = '';
  movies.forEach(m => {
    const div = document.createElement('div');
    div.className = 'movie';
    div.innerHTML = `
      <div class="left">
        <div class="title">${m.title} <span class="year">(${m.releaseYear})</span></div>
        <div class="meta">Genre: ${m.genre} • Director: ${m.director}</div>
      </div>
      <div class="right">
        ${m.isClassic ? '<span class="badge">Classic</span>' : ''}
      </div>
    `;
    out.appendChild(div);
  });
}

function renderGenres(data) {
  const genres = data.genres || [];
  if (!genres.length) {
    out.innerHTML = '<p>No genres found.</p>';
    return;
  }
  out.innerHTML = '<div class="genres-list"></div>';
  const list = out.querySelector('.genres-list');
  genres.forEach(g => {
    const el = document.createElement('div');
    el.className = 'genre';
    el.textContent = `${g.name} — ${g.movieCount} movie${g.movieCount>1?'s':''}`;
    list.appendChild(el);
  });
}

btnAll.addEventListener('click', async () => {
  try {
    const data = await fetchData('/movies');
    renderMovies(data);
  } catch {}
});

btnClassics.addEventListener('click', async () => {
  try {
    const data = await fetchData('/movies/classics');
    renderMovies(data);
  } catch {}
});

btnGenres.addEventListener('click', async () => {
  try {
    const data = await fetchData('/movies/genres');
    renderGenres(data);
  } catch {}
});
