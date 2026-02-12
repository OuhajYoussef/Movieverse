const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow, i) => {
  const itemNumber = movieLists[i].querySelectorAll("img").length;
  let clickCounter = 0;
  arrow.addEventListener("click", () => {
    const ratio = Math.floor(window.innerWidth / 270);
    clickCounter++;
    if (itemNumber - (4 + clickCounter) + (4 - ratio) >= 0) {
      movieLists[i].style.transform = `translateX(${
        movieLists[i].computedStyleMap().get("transform")[0].x.value - 300
      }px)`;
    } else {
      movieLists[i].style.transform = "translateX(0)";
      clickCounter = 0;
    }
  });

  console.log(Math.floor(window.innerWidth / 270));
});

//DARKMODE

const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
  ".container,.movie-list-title,.navbar-container,.sidebar,.left-menu-icon,.toggle,.Top-bar-item,#Top-bar-item,.movie-list-container,.genre,.para,body,footer"
);

ball.addEventListener("click", () => {
  items.forEach((item) => {
    item.classList.toggle("active");
  });
  ball.classList.toggle("active");
});
// SEARCHBAR
const searchButton = document.getElementById("searchButton");
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");

searchButton.addEventListener("click", () => {
    searchBar.style.display = "block"; // Show the search bar
    searchInput.focus(); // Focus the input field
});

searchInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            // 1. Perform a search on your website using the searchTerm
            // 2. If movie found, redirect to its page
            // 3. If movie not found, display "Sorry, we don't have that yet." message
        }
    }
});