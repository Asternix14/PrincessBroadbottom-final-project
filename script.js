function openMenu() {
  document.body.classList.add("menu--open");
}

function closeMenu() {
  document.body.classList.remove("menu--open");
}

function filterEpisodes(chip) {
  const filter = chip.dataset.filter;

  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("chip--active"));
  chip.classList.add("chip--active");

  document.querySelectorAll(".episode").forEach((episode) => {
    const show = filter === "all" || episode.dataset.category === filter;
    episode.classList.toggle("episode--hidden", !show);
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
