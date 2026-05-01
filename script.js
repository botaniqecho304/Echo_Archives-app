function goTo(page) {
  document.querySelectorAll(".portal, .page").forEach(el => {
    el.classList.add("hidden");
  });

  if (page === "home") {
    document.getElementById("home").classList.remove("hidden");
  }

  if (page === "grimoire") {
    document.getElementById("grimoire").classList.remove("hidden");
  }

  if (page === "crown") {
    document.getElementById("crown").classList.remove("hidden");
  }
}
