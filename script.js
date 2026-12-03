const movies = [
  {
    "id": 1,
    "title": "Godzilla Minus Zero",
    "genre": "Action",
    "year": 2026,
    "duration": "In cinemas",
    "rating": "New",
    "description": "Set in 1949, the Shikishima family faces a new calamity in the follow-up to Godzilla Minus One.",
    "image": "god.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Godzilla+Minus+Zero+official+trailer",
    "tag": "2026 Release"
  },
  {
    "id": 2,
    "title": "Archangel",
    "genre": "Action",
    "year": 2026,
    "duration": "In cinemas",
    "rating": "New",
    "description": "A newly released action feature arriving in cinemas in November 2026.",
    "image": "angel.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Archangel+2026+movie+trailer",
    "tag": "2026 Release"
  },
  {
    "id": 3,
    "title": "The Awakening",
    "genre": "Action",
    "year": 2026,
    "duration": "Digital release",
    "rating": "New",
    "description": "An elite military unit enters a Colombian jungle, where a mission turns into a fight for survival against an ancient force.",
    "image": "awakening.jpg",
    "trailer": "https://www.youtube.com/results?search_query=The+Awakening+2026+movie+trailer",
    "tag": "New"
  },
  {
    "id": 4,
    "title": "Ghost Soldier",
    "genre": "Action",
    "year": 2026,
    "duration": "In cinemas",
    "rating": "New",
    "description": "A solitary man with a mysterious past is drawn into an action thriller that puts his quiet life at risk.",
    "image": "ghost.webp",
    "trailer": "https://www.youtube.com/results?search_query=Ghost+Soldier+2026+official+trailer",
    "tag": "New"
  },
  {
    "id": 5,
    "title": "The Mongoose",
    "genre": "Action",
    "year": 2026,
    "duration": "Limited release",
    "rating": "New",
    "description": "A war hero accused of a crime he did not commit leads law enforcement on a cross-country chase.",
    "image": "mongoose.jpg",
    "trailer": "https://www.youtube.com/results?search_query=The+Mongoose+2026+movie+trailer",
    "tag": "2026 Release"
  },
  {
    "id": 6,
    "title": "Club Kid",
    "genre": "Comedy",
    "year": 2026,
    "duration": "Limited release",
    "rating": "New",
    "description": "A washed-up New York party promoter must suddenly care for a ten-year-old son he never knew he had.",
    "image": "club.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Club+Kid+2026+official+trailer",
    "tag": "New"
  },
  {
    "id": 7,
    "title": "Wild Horse Nine",
    "genre": "Comedy",
    "year": 2026,
    "duration": "In cinemas",
    "rating": "New",
    "description": "Two CIA agents on a mission to Easter Island find their trip derailed by unexpected connections and conspiracies.",
    "image": "nine.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Wild+Horse+Nine+official+trailer",
    "tag": "Dark Comedy"
  },
  {
    "id": 8,
    "title": "Loves Company",
    "genre": "Comedy",
    "year": 2026,
    "duration": "Digital release",
    "rating": "New",
    "description": "A lonely woman gets an unexpected visitor after her favourite game-show star crashes nearby.",
    "image": "love.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Loves+Company+2026+movie+trailer",
    "tag": "New"
  },
  {
    "id": 9,
    "title": "Quarter",
    "genre": "Comedy",
    "year": 2026,
    "duration": "In cinemas",
    "rating": "New",
    "description": "A young woman approaching her twenty-fifth birthday navigates the ups and downs of health, work and personal life.",
    "image": "q.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Quarter+2026+movie+trailer",
    "tag": "2026 Release"
  },
  {
    "id": 10,
    "title": "Ali G: Who Iz I?",
    "genre": "Comedy",
    "year": 2026,
    "duration": "Digital release",
    "rating": "New",
    "description": "Ali G heads to America to reclaim his former glory after discovering his long-term girlfriend is expecting a baby.",
    "image": "ali.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Ali+G+Who+Iz+I+2026+trailer",
    "tag": "Comedy"
  },
  {
    "id": 11,
    "title": "The Cat in the Hat",
    "genre": "Animation",
    "year": 2026,
    "duration": "1h 47m",
    "rating": "New",
    "description": "The mischievous Cat spreads joy and mayhem as he takes children on a fantastical adventure.",
    "image": "cat.jpg",
    "trailer": "https://www.youtube.com/results?search_query=The+Cat+in+the+Hat+2026+official+trailer",
    "tag": "New"
  },
  {
    "id": 12,
    "title": "Wildwood",
    "genre": "Animation",
    "year": 2026,
    "duration": "2h 10m",
    "rating": "New",
    "description": "A girl journeys into a secret magical forest to rescue her baby brother from a mysterious danger.",
    "image": "wild.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Wildwood+2026+official+trailer",
    "tag": "2026 Release"
  },
  {
    "id": 13,
    "title": "Shaun the Sheep: The Beast of Mossy Bottom",
    "genre": "Animation",
    "year": 2026,
    "duration": "1h 21m",
    "rating": "New",
    "description": "Shaun tries to fix the Farmer's ruined pumpkin patch and accidentally unleashes a wild beast.",
    "image": "shaun.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Shaun+the+Sheep+The+Beast+of+Mossy+Bottom+trailer",
    "tag": "Family"
  },
  {
    "id": 14,
    "title": "Treasure Trekkers",
    "genre": "Animation",
    "year": 2026,
    "duration": "In cinemas",
    "rating": "New",
    "description": "An adopted young monkey discovers a magical map and sets off on a quest to uncover his origins.",
    "image": "trekk.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Treasure+Trekkers+2026+trailer",
    "tag": "Adventure"
  },
  {
    "id": 15,
    "title": "Tom and Jerry: Forbidden Compass",
    "genre": "Animation",
    "year": 2026,
    "duration": "Digital release",
    "rating": "New",
    "description": "Tom and Jerry are pulled into a journey of hidden worlds, ancient secrets and unexpected allies.",
    "image": "tom.jpg",
    "trailer": "https://www.youtube.com/results?search_query=Tom+and+Jerry+Forbidden+Compass+2026+trailer",
    "tag": "Family"
  }
];

const movieGrid = document.getElementById("movieGrid");
const statusMessage = document.getElementById("statusMessage");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const sortFilter = document.getElementById("sortFilter");
const modalElement = document.getElementById("movieModal");
const movieModal = new bootstrap.Modal(modalElement);
let selectedMovie = null;
let catalogue = [];

function getMyList() {
  try { return JSON.parse(localStorage.getItem("mflixMyList")) || []; }
  catch (error) { return []; }
}
function saveMyList(list) {
  localStorage.setItem("mflixMyList", JSON.stringify(list));
  updateListCount();
}
function updateListCount() {
  document.getElementById("listCount").textContent = getMyList().length;
}
function movieCard(movie, compact = false) {
  return `<div class="${compact ? "col-6 col-md-3" : "col-6 col-md-4 col-lg-3"}">
    <article class="movie-card">
      <div class="poster-wrap">
        <img src="${movie.image}" alt="Poster-style image for ${movie.title}" loading="lazy" onerror="this.src='https://placehold.co/600x900/101a2b/ffffff?text=Mflix+Poster'">
        <span class="poster-tag">${movie.tag}</span>
      </div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="movie-meta">${movie.genre} &nbsp;•&nbsp; ${movie.year} &nbsp;•&nbsp; ★ ${movie.rating}</div>
        ${compact ? "" : `<p>${movie.description}</p>`}
        <div class="movie-actions">
          <button class="btn btn-sm btn-outline-light" onclick="showDetails(${movie.id})">Details</button>
          <button class="btn btn-sm btn-danger" onclick="toggleMyList(${movie.id})">＋ List</button>
        </div>
      </div>
    </article>
  </div>`;
}
function renderMovies(list) {
  movieGrid.innerHTML = "";
  if (list.length === 0) {
    document.getElementById("emptyMessage").classList.remove("d-none");
  } else {
    document.getElementById("emptyMessage").classList.add("d-none");
    for (const movie of list) movieGrid.insertAdjacentHTML("beforeend", movieCard(movie));
  }
}
function filterMovies() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedGenre = genreFilter.value;
  let filtered = catalogue.filter(movie => {
    const matchesText = movie.title.toLowerCase().includes(searchText) || movie.description.toLowerCase().includes(searchText) || movie.genre.toLowerCase().includes(searchText);
    const matchesGenre = selectedGenre === "all" || movie.genre === selectedGenre;
    return matchesText && matchesGenre;
  });
  if (sortFilter.value === "az") filtered.sort((a,b) => a.title.localeCompare(b.title));
  if (sortFilter.value === "newest") filtered.sort((a,b) => b.year - a.year);
  renderMovies(filtered);
  statusMessage.textContent = `${filtered.length} title(s) found.`;
}
function showDetails(id) {
  selectedMovie = catalogue.find(movie => movie.id === id);
  if (!selectedMovie) return;
  document.getElementById("modalTitle").textContent = selectedMovie.title;
  document.getElementById("modalMeta").textContent = `${selectedMovie.genre} • ${selectedMovie.year} • ${selectedMovie.duration} • ★ ${selectedMovie.rating}`;
  document.getElementById("modalDescription").textContent = selectedMovie.description;
  const modalImage = document.getElementById("modalImage");
  modalImage.src = selectedMovie.image;
  modalImage.alt = `Poster-style image for ${selectedMovie.title}`;
  document.getElementById("trailerLink").href = selectedMovie.trailer;
  document.getElementById("modalAdd").textContent = getMyList().includes(id) ? "✓ Added to My List" : "＋ Add to My List";
  movieModal.show();
}
function toggleMyList(id) {
  const list = getMyList();
  const index = list.indexOf(id);
  if (index === -1) list.push(id); else list.splice(index, 1);
  saveMyList(list);
  renderMyList();
  if (selectedMovie && selectedMovie.id === id) {
    document.getElementById("modalAdd").textContent = list.includes(id) ? "✓ Added to My List" : "＋ Add to My List";
  }
  statusMessage.textContent = index === -1 ? "Movie added to My List." : "Movie removed from My List.";
}
function renderMyList() {
  const list = getMyList();
  const grid = document.getElementById("myListGrid");
  grid.innerHTML = "";
  document.getElementById("listEmpty").style.display = list.length ? "none" : "block";
  list.forEach(id => {
    const movie = catalogue.find(item => item.id === id);
    if (movie) {
      grid.insertAdjacentHTML("beforeend", movieCard(movie));
      const lastCard = grid.lastElementChild.querySelector(".movie-actions");
      lastCard.insertAdjacentHTML("beforeend", `<button class="btn btn-sm btn-outline-danger" onclick="toggleMyList(${id})">Remove</button>`);
    }
  });
}
function renderCategory(genre, targetId) {
  const items = catalogue.filter(movie => movie.genre === genre).slice(0,5);
  document.getElementById(targetId).innerHTML = items.map(movie => movieCard(movie, true)).join("");
}
async function loadCatalogue() {
  try {
    statusMessage.textContent = "Loading catalogue data...";
    const response = await fetch("movies.json");
    if (!response.ok) throw new Error("The local JSON file could not be loaded.");
    const data = await response.json();
    catalogue = data.length ? data : movies;
    statusMessage.textContent = `Loaded ${catalogue.length} titles from the Mflix catalogue.`;
  } catch (error) {
    
    catalogue = movies;
    statusMessage.textContent = "Using built-in sample catalogue because the JSON file could not be fetched. Run this project with Live Server to test Fetch API.";
  }
  renderMovies(catalogue);
  renderCategory("Action", "actionGrid");
  renderCategory("Comedy", "comedyGrid");
  renderCategory("Animation", "animationGrid");
  renderMyList();
  updateListCount();
}
searchInput.addEventListener("input", filterMovies);
genreFilter.addEventListener("change", filterMovies);
sortFilter.addEventListener("change", filterMovies);
document.getElementById("modalAdd").addEventListener("click", () => { if (selectedMovie) toggleMyList(selectedMovie.id); });
document.getElementById("myListNav").addEventListener("click", () => document.getElementById("mylist").scrollIntoView({behavior:"smooth"}));
document.getElementById("heroDetails").addEventListener("click", () => showDetails(1));
document.getElementById("heroAdd").addEventListener("click", () => toggleMyList(1));
document.querySelectorAll("[data-genre]").forEach(button => button.addEventListener("click", () => {
  genreFilter.value = button.dataset.genre;
  filterMovies();
  document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
}));
document.getElementById("demoForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const message = document.getElementById("formMessage");
  if (name.length < 2 || !email.includes("@")) {
    message.style.color = "salmon";
    message.textContent = "Please enter a valid name and email address.";
  } else {
    message.style.color = "#72e0a2";
    message.textContent = `Thank you, ${name}! This demonstration form has been submitted successfully.`;
    this.reset();
  }
});
loadCatalogue();
