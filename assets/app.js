// Carnet d'oral : rendu du script, des questions et du chronomètre de répétition à partir de contenu.js.
(function () {
  "use strict";
  const DATA = window.ORAL;
  const CLE = DATA.cle || "conexance";
  const CLE_NOMS = CLE + "-membres";
  const CLE_PRETES = CLE + "-questions-pretes";
  const COULEURS = ["var(--o0)", "var(--o1)", "var(--o2)"];
  const $ = (id) => document.getElementById(id);

  // Typographie française : espaces insécables devant la ponctuation haute et dans les guillemets.
  const typo = (s) => s.replace(/ ([:;?!»%€])/g, " $1").replace(/« /g, "« ").replace(/(\d) (\d{3})\b/g, "$1 $2");
  const mmss = (t) => String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = typo(text);
    return n;
  };
  const lire = (cle, defaut) => { try { return JSON.parse(localStorage.getItem(cle)) || defaut; } catch (e) { return defaut; } };
  const ecrire = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } };

  let noms = DATA.membres.map((n, i) => (lire(CLE_NOMS, [])[i] || n));
  let pretes = lire(CLE_PRETES, {});
  const total = DATA.cartes.reduce((s, c) => s + c.duree, 0);
  const debuts = [];
  DATA.cartes.reduce((s, c, i) => { debuts[i] = s; return s + c.duree; }, 0);
  const tempsDe = (o) => DATA.cartes.filter((c) => c.orateur === o).reduce((s, c) => s + c.duree, 0);

  // ----- en-tête -----
  $("titre").textContent = typo(DATA.titre);
  $("sous-titre").textContent = DATA.sousTitre;
  $("duree-totale").textContent = mmss(total);
  $("nb-cartes").textContent = DATA.cartes.length + " cartes";
  $("chrono-cible").textContent = "cible " + mmss(total);

  function expediteurs() {
    const box = $("expediteurs");
    box.querySelectorAll(".sender").forEach((n) => n.remove());
    noms.forEach((nom, i) => {
      const row = el("div", "sender");
      row.style.setProperty("--c", COULEURS[i]);
      row.appendChild(el("i"));
      const input = document.createElement("input");
      input.value = nom;
      input.setAttribute("aria-label", "Nom de l’orateur " + (i + 1));
      input.addEventListener("change", () => { noms[i] = input.value.trim() || DATA.membres[i]; ecrire(CLE_NOMS, noms); tout(); });
      row.appendChild(input);
      row.appendChild(el("small", "", DATA.roles[i] + " · " + mmss(tempsDe(i))));
      box.appendChild(row);
    });
  }

  // ----- filtres -----
  const filtres = { script: -1, questions: -1 };
  function chips(hote, cle, compte, rendu) {
    const box = $(hote);
    box.textContent = "";
    [-1, 0, 1, 2].forEach((o) => {
      const b = el("button", "chip", o < 0 ? "Tout le groupe" : noms[o]);
      b.type = "button";
      if (o >= 0) b.style.setProperty("--c", COULEURS[o]);
      b.appendChild(el("small", "", compte(o)));
      b.setAttribute("aria-pressed", String(filtres[cle] === o));
      b.addEventListener("click", () => { filtres[cle] = o; chips(hote, cle, compte, rendu); rendu(); });
      box.appendChild(b);
    });
  }

  // ----- la tournée -----
  function tournee() {
    const barre = $("route-barre");
    barre.textContent = "";
    DATA.cartes.forEach((c, i) => {
      const s = el("i");
      s.id = "arret-" + i;
      s.style.setProperty("--d", c.duree);
      s.style.setProperty("--c", COULEURS[c.orateur]);
      barre.appendChild(s);
    });
    const route = $("route");
    route.textContent = "";
    noms.forEach((nom, o) => {
      const col = el("div", "leg");
      col.style.setProperty("--c", COULEURS[o]);
      const head = el("div", "leg-head");
      head.appendChild(el("strong", "", nom));
      head.appendChild(el("span", "", mmss(tempsDe(o)) + " · " + DATA.roles[o]));
      col.appendChild(head);
      DATA.cartes.forEach((c, i) => {
        if (c.orateur !== o) return;
        const b = el("button", "leg-card");
        b.type = "button";
        b.appendChild(el("b", "", String(i + 1)));
        b.appendChild(el("em", "", c.titre.replace(/^Étape \d · /, "")));
        b.appendChild(el("span", "", mmss(debuts[i]) + " · " + c.duree + " s"));
        b.addEventListener("click", () => document.getElementById("carte-" + i).scrollIntoView({ block: "start" }));
        col.appendChild(b);
      });
      route.appendChild(col);
    });
  }

  // ----- le script -----
  function script() {
    const box = $("cartes");
    box.textContent = "";
    DATA.cartes.forEach((c, i) => {
      const card = el("article", "card" + (filtres.script >= 0 && filtres.script !== c.orateur ? " hidden" : ""));
      card.id = "carte-" + i;
      card.style.setProperty("--c", COULEURS[c.orateur]);
      const left = el("div", "card-left");
      const a = el("a", "thumb");
      a.href = DATA.lienCarte ? DATA.lienCarte.replace("{n}", i + 1) : "presentation/index.html#" + (i + 1);
      a.title = "Ouvrir le support à cette carte";
      a.target = "_blank";
      a.rel = "noopener";
      const img = document.createElement("img");
      img.src = DATA.vignette ? DATA.vignette.replace("{nn}", String(i + 1).padStart(2, "0")) : "assets/vignettes/c" + String(i + 1).padStart(2, "0") + ".png";
      img.alt = "Aperçu de la carte " + (i + 1);
      img.loading = "lazy";
      a.appendChild(img);
      left.appendChild(a);
      const meta = el("div", "meta");
      const pm = el("div", "postmark");
      pm.appendChild(el("span", "", "carte"));
      pm.appendChild(el("b", "", String(i + 1)));
      meta.appendChild(pm);
      const mt = el("div", "meta-text");
      mt.appendChild(el("strong", "", noms[c.orateur]));
      mt.appendChild(document.createTextNode(c.duree + " s · de " + mmss(debuts[i]) + " à " + mmss(debuts[i] + c.duree)));
      meta.appendChild(mt);
      left.appendChild(meta);
      const screen = el("p", "screen");
      screen.appendChild(el("b", "", "À l’écran"));
      screen.appendChild(document.createTextNode(typo(c.ecran)));
      left.appendChild(screen);
      const right = el("div", "card-right");
      right.appendChild(el("h3", "", c.titre));
      const speech = el("div", "speech");
      c.script.forEach((p) => speech.appendChild(el("p", "", p)));
      right.appendChild(speech);
      const ul = el("ul", "pencil");
      c.reperes.forEach((r) => ul.appendChild(el("li", "", r)));
      right.appendChild(ul);
      card.appendChild(left);
      card.appendChild(right);
      box.appendChild(card);
    });
  }

  // ----- le courrier du jury -----
  const visibles = () => DATA.questions.map((q, i) => i).filter((i) => filtres.questions < 0 || DATA.questions[i].orateur === filtres.questions);
  function avancement() {
    const v = visibles();
    $("avancement").textContent = v.filter((i) => pretes[i]).length + " prêtes sur " + v.length;
  }
  function courrier() {
    const box = $("lettres");
    box.textContent = "";
    visibles().forEach((i) => {
      const q = DATA.questions[i];
      const d = el("details", "letter" + (pretes[i] ? " done" : ""));
      d.style.setProperty("--c", COULEURS[q.orateur]);
      const s = el("summary");
      s.appendChild(el("span", "to", "Pour " + noms[q.orateur]));
      s.appendChild(el("span", "q", q.q));
      s.appendChild(el("span", "open", "Ouvrir l’enveloppe"));
      d.appendChild(s);
      const a = el("div", "answer");
      a.appendChild(el("p", "", q.r));
      a.appendChild(el("p", "pencil", "Attention : " + q.piege));
      const lab = el("label", "ready");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(pretes[i]);
      cb.addEventListener("change", () => { pretes[i] = cb.checked; ecrire(CLE_PRETES, pretes); d.classList.toggle("done", cb.checked); avancement(); });
      lab.appendChild(cb);
      lab.appendChild(document.createTextNode("Je sais y répondre sans notes"));
      a.appendChild(lab);
      d.appendChild(a);
      box.appendChild(d);
    });
    avancement();
  }

  // ----- lettre au hasard -----
  let derniere = -1;
  function tirer() {
    const v = visibles();
    const reste = v.filter((i) => !pretes[i] && i !== derniere);
    const pool = reste.length ? reste : v.filter((i) => i !== derniere);
    derniere = pool[Math.floor(Math.random() * pool.length)];
    const q = DATA.questions[derniere];
    $("modale-qui").textContent = "Pour " + noms[q.orateur];
    $("modale-question").textContent = typo(q.q);
    $("modale-texte").textContent = typo(q.r);
    $("modale-piege").textContent = typo("Attention : " + q.piege);
    $("modale-reponse").hidden = true;
    $("modale-voir").hidden = false;
    if (!$("modale").open) $("modale").showModal();
  }
  $("tirage").addEventListener("click", tirer);
  $("modale-autre").addEventListener("click", tirer);
  $("modale-voir").addEventListener("click", () => { $("modale-reponse").hidden = false; $("modale-voir").hidden = true; });

  // ----- chronomètre de répétition -----
  const chrono = { actif: false, depart: 0, cumul: 0, carte: 0, timer: null };
  const ecoule = () => chrono.cumul + (chrono.actif ? (Date.now() - chrono.depart) / 1000 : 0);
  function marquer() {
    document.querySelectorAll(".now").forEach((n) => n.classList.remove("now"));
    if (!chrono.actif && chrono.cumul === 0) return;
    const c = document.getElementById("carte-" + chrono.carte);
    const a = document.getElementById("arret-" + chrono.carte);
    if (c) c.classList.add("now");
    if (a) a.classList.add("now");
  }
  function afficher() {
    const t = ecoule();
    $("chrono-temps").textContent = mmss(t);
    $("chrono-mini").textContent = mmss(t);
    if (!chrono.actif && chrono.cumul === 0) return;
    const c = DATA.cartes[chrono.carte];
    const fin = debuts[chrono.carte] + c.duree;
    $("chrono-carte").textContent = typo("Carte " + (chrono.carte + 1) + " · " + noms[c.orateur] + " · " + c.titre);
    const ecart = Math.round(t - fin);
    const box = $("chrono-ecart");
    if (ecart > 0) { box.textContent = "+" + ecart + " s sur cette carte"; box.className = "chrono-delta late"; }
    else { box.textContent = "encore " + (-ecart) + " s"; box.className = "chrono-delta ok"; }
  }
  function suivante() {
    if (!chrono.actif) return;
    if (chrono.carte >= DATA.cartes.length - 1) {
      const t = ecoule();
      pause();
      const d = Math.round(t - total);
      $("chrono-carte").textContent = "Terminé en " + mmss(t) + (d > 0 ? ", soit " + d + " s de trop." : d < 0 ? ", soit " + (-d) + " s d’avance." : ", pile dans le temps.");
      $("chrono-ecart").textContent = "";
      return;
    }
    chrono.carte += 1;
    marquer();
    document.getElementById("carte-" + chrono.carte).scrollIntoView({ block: "start" });
    afficher();
  }
  function pause() {
    chrono.cumul = ecoule();
    chrono.actif = false;
    clearInterval(chrono.timer);
    $("chrono-go").textContent = "Reprendre";
    $("chrono-suivante").disabled = true;
  }
  $("chrono-go").addEventListener("click", () => {
    if (chrono.actif) { pause(); return; }
    if (chrono.cumul === 0) {
      chrono.carte = Math.max(0, DATA.cartes.findIndex((c) => filtres.script < 0 || c.orateur === filtres.script));
      chrono.cumul = filtres.script < 0 ? 0 : debuts[chrono.carte];
      document.getElementById("carte-" + chrono.carte).scrollIntoView({ block: "start" });
    }
    chrono.actif = true;
    chrono.depart = Date.now();
    chrono.timer = setInterval(afficher, 250);
    $("chrono-go").textContent = "Pause";
    $("chrono-suivante").disabled = false;
    marquer();
    afficher();
  });
  $("chrono-suivante").addEventListener("click", suivante);
  $("chrono-zero").addEventListener("click", () => {
    clearInterval(chrono.timer);
    Object.assign(chrono, { actif: false, cumul: 0, carte: 0 });
    $("chrono-go").textContent = "Démarrer";
    $("chrono-suivante").disabled = true;
    $("chrono-temps").textContent = "00:00";
    $("chrono-mini").textContent = "00:00";
    $("chrono-carte").textContent = typo("Lancer le chronomètre, puis passer les cartes avec la barre d’espace.");
    $("chrono-ecart").textContent = "";
    marquer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.code !== "Space" || !chrono.actif) return;
    if (/^(INPUT|BUTTON|SUMMARY|TEXTAREA|A)$/.test(document.activeElement.tagName) || $("modale").open) return;
    e.preventDefault();
    suivante();
  });

  function volet(ouvert) {
    $("chrono").hidden = !ouvert;
    $("chrono-ouvrir").hidden = ouvert;
    $("chrono-ouvrir").setAttribute("aria-expanded", String(ouvert));
  }
  $("chrono-ouvrir").addEventListener("click", () => volet(true));
  $("chrono-fermer").addEventListener("click", () => volet(false));

  $("mode-reperes").addEventListener("change", (e) => document.body.classList.toggle("reperes", e.target.checked));

  function tout() {
    expediteurs();
    tournee();
    chips("filtre-script", "script", (o) => (o < 0 ? mmss(total) : mmss(tempsDe(o))), script);
    chips("filtre-questions", "questions", (o) => String(DATA.questions.filter((q) => o < 0 || q.orateur === o).length), courrier);
    script();
    courrier();
  }
  tout();
})();
