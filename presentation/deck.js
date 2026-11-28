// Navigation du support : flèches, espace, clic, touche F pour le plein écran. Les prénoms viennent de ../assets/contenu.js.
(function () {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const scaler = document.getElementById("scaler");
  const bar = document.querySelector("#hud i");
  let membres = (window.ORAL && window.ORAL.membres) || ["Membre 1", "Membre 2", "Membre 3"];
  try {
    const locaux = JSON.parse(localStorage.getItem("conexance-membres")) || [];
    membres = membres.map((n, i) => locaux[i] || n);
  } catch (e) { /* stockage indisponible : on garde contenu.js */ }

  document.querySelectorAll("[data-membres]").forEach((el) => { el.textContent = membres.join(" · "); });
  document.querySelectorAll(".foot .who").forEach((el) => { el.textContent = membres[Number(el.dataset.o)] || ""; });

  let current = 0;
  function show(n) {
    current = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    bar.style.width = ((current + 1) / slides.length) * 100 + "%";
    history.replaceState(null, "", "#" + (current + 1));
  }
  function fit() {
    const k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    scaler.style.transform = "scale(" + k + ")";
  }
  window.addEventListener("resize", fit);
  window.addEventListener("keydown", (e) => {
    if (["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); show(current + 1); }
    else if (["ArrowLeft", "ArrowUp", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); show(current - 1); }
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(slides.length - 1);
    else if (e.key.toLowerCase() === "f") {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
    }
  });
  document.getElementById("stage").addEventListener("click", (e) => {
    show(current + (e.clientX < window.innerWidth * 0.3 ? -1 : 1));
  });
  fit();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
