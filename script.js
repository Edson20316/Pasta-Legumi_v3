const chargement = document.querySelector(".chargement");
const logos = [...chargement.querySelectorAll(".chargement__logo")];
const attendre = (duree) => new Promise((suite) => { setTimeout(suite, duree); });
const pageChargee = new Promise((suite) => {
  if (document.readyState === "complete") suite();
  else window.addEventListener("load", suite, { once: true });
});
const delaiMaximum = attendre(4000);

async function lancerChargement() {
  await Promise.race([Promise.allSettled(logos.map((logo) => logo.decode())), delaiMaximum]);
  chargement.classList.add("est-pret");
  const animations = logos.flatMap((logo) => logo.getAnimations());
  await Promise.all(animations.map((animation) => animation.finished));
  await Promise.race([pageChargee, delaiMaximum]);
  chargement.classList.add("est-fini");
  await Promise.all(chargement.getAnimations().map((animation) => animation.finished));
  chargement.remove();
}
lancerChargement();

const ecranDesktop = window.matchMedia("(min-width: 1024px)");

const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
const reste = document.querySelectorAll("main, footer");

function basculerMenu(ouvrir) {
  menu.classList.toggle("est-ouvert", ouvrir);
  document.body.classList.toggle("menu-ouvert", ouvrir);
  burger.setAttribute("aria-expanded", ouvrir);
  burger.setAttribute("aria-label", ouvrir ? "Fermer le menu" : "Ouvrir le menu");
  reste.forEach((element) => { element.inert = ouvrir; });
}

burger.addEventListener("click", () => {
  basculerMenu(burger.getAttribute("aria-expanded") === "false");
});

document.querySelectorAll(".menu__lien, .entete__logo").forEach((lien) => {
  lien.addEventListener("click", () => basculerMenu(false));
});

document.addEventListener("keydown", (evenement) => {
  if (evenement.key === "Escape" && menu.classList.contains("est-ouvert")) {
    basculerMenu(false);
    burger.focus();
  }
});

ecranDesktop.addEventListener("change", () => basculerMenu(false));

const RETOUR_FACE = 5000;
const NOMS_VUES = ["de face", "de côté", "de dos"];

document.querySelectorAll(".photo").forEach((photo) => {
  const vues = photo.querySelectorAll(".photo__vue");
  let active = 0;
  let retour = null;

  function montrer(vue) {
    active = vue;
    vues.forEach((image, i) => image.classList.toggle("est-active", i === vue));
    photo.setAttribute("aria-label", `Boîte de ${photo.dataset.pates}, vue ${NOMS_VUES[vue]}. Clique pour la tourner`);
  }

  photo.addEventListener("click", () => {
    clearTimeout(retour);
    montrer((active + 1) % vues.length);
    if (active !== 0) retour = setTimeout(() => montrer(0), RETOUR_FACE);
  });
});

const piste = document.querySelector(".recettes__piste");
const recettes = document.querySelectorAll(".recette");
const reperesRecettes = document.querySelectorAll(".recettes__repere");

function suivreRecettes() {
  const visible = Math.round(piste.scrollLeft / piste.clientWidth);
  reperesRecettes.forEach((repere, i) => repere.classList.toggle("est-active", i === visible));
}

piste.addEventListener("scroll", suivreRecettes, { passive: true });
window.addEventListener("resize", suivreRecettes);

reperesRecettes.forEach((repere, i) => {
  repere.addEventListener("click", () => {
    piste.scrollTo({ left: recettes[i].offsetLeft, behavior: "smooth" });
  });
});

const accordeon = document.querySelector(".trouver__bouton");
const panneau = document.querySelector(".trouver__panneau");

function basculerAccordeon(ouvrir) {
  accordeon.setAttribute("aria-expanded", ouvrir);
  panneau.classList.toggle("est-ouvert", ouvrir);
  panneau.inert = !ouvrir;
}

accordeon.addEventListener("click", () => {
  basculerAccordeon(accordeon.getAttribute("aria-expanded") === "false");
});
basculerAccordeon(false);

const remonter = document.querySelector(".remonter");

function afficherRemonter() {
  remonter.classList.toggle("est-visible", window.scrollY > window.innerHeight * 0.7);
}

window.addEventListener("scroll", afficherRemonter, { passive: true });
afficherRemonter();
