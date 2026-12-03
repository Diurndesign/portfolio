// ============================================================
//  Grille de projets filtrable — composant React
// ============================================================
// Enrichit la grille statique de l'accueil : des filtres par type de projet
// mettent à jour la liste sans rechargement. Les cartes rendues sont
// strictement identiques au HTML statique (mêmes classes, mêmes attributs
// data-project), de sorte que le CSS et l'ouverture des modals (délégation
// d'événements dans modal.js) fonctionnent sans y toucher.
//
// Deux listes : les projets clients d'abord, puis la section « Labo »
// (projets personnels et de formation, group: "labo" dans les données),
// repliée par défaut. Les filtres s'appliquent aux deux ; la section Labo
// disparaît si aucun de ses projets ne correspond au filtre choisi.
// Sous chaque image : le nom du projet et sa phrase (champ « line »).
// Un projet avec « video » joue un film muet en boucle dans sa tuile.

import { useEffect, useMemo, useRef, useState } from "react";
import { filters, projects } from "./projects.data.js";

// Vidéo d'une tuile (ex. le film de Duova) : muette, en boucle, lancée
// seulement quand la tuile est à l'écran. Avec « réduire les animations »,
// elle reste sur son image fixe.
function TileVideo({ video, alt }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      width={video.width}
      height={video.height}
    />
  );
}

function Card({ project }) {
  const media = (
    <span className="card__media">
      {project.video ? (
        <TileVideo video={project.video} alt={project.img.alt} />
      ) : (
        <img
          src={project.img.src}
          alt={project.img.alt}
          loading="lazy"
          width={project.img.width}
          height={project.img.height}
        />
      )}
    </span>
  );

  // Sous l'image, comme chez Bruno : le nom du projet puis sa phrase
  const line = (
    <span className="card__caption">
      <span className="card__title">{project.title}</span>
      {project.line && <span className="card__line">{project.line}</span>}
    </span>
  );

  // Carte-lien vers une autre page (ex. étude de cas) : prioritaire sur la
  // modale, pour que la carte de l'accueil mène à /realisations/<slug>.
  if (project.cardHref) {
    return (
      <a className="card__btn" href={project.cardHref}>
        {media}
        {line}
      </a>
    );
  }

  // kind "link" : lien externe (ex. Murmure, ouvert dans un nouvel onglet) ;
  // les autres cartes ouvrent une fiche modal.
  if (project.kind === "link") {
    return (
      <a
        className="card__btn"
        href={project.href}
        target={project.target}
        rel={project.rel}
        aria-label={project.ariaLabel}
      >
        {media}
        {line}
      </a>
    );
  }

  return (
    <button
      className="card__btn"
      type="button"
      data-project={project.id}
      aria-haspopup="dialog"
    >
      {media}
      {line}
    </button>
  );
}

// Une grille de cartes. `offset` décale le départ de l'animation en
// cascade, pour que la grille Labo enchaîne après celle des clients.
function Grid({ items, offset = 0 }) {
  return (
    <ul className="projets__grid projets__grid--enhanced">
      {items.map((project, i) => (
        <li
          className={"card card--" + (project.tone || "bleu")}
          key={project.id}
          style={{ animationDelay: `${(offset + i) * 45}ms` }}
        >
          <Card project={project} />
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const [active, setActive] = useState("all");
  const laboRef = useRef(null);

  // Arrivée par /#labo : le Labo s'ouvre et la page s'y place
  useEffect(() => {
    if (window.location.hash !== "#labo" || !laboRef.current) return;
    laboRef.current.open = true;
    laboRef.current.scrollIntoView();
  }, []);

  const visible = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((p) => p.tags.includes(active)),
    [active]
  );

  const clients = visible.filter((p) => p.group !== "labo");
  const labo = visible.filter((p) => p.group === "labo");

  return (
    <>
      <div
        className="projets__filters"
        role="group"
        aria-label="Filtrer les projets par type"
      >
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={
              "projets__filter" + (active === f.id ? " is-active" : "")
            }
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Annonce discrète pour les lecteurs d'écran à chaque changement de filtre */}
      <p className="sr-only" aria-live="polite">
        {visible.length} projet{visible.length > 1 ? "s" : ""} affiché
        {visible.length > 1 ? "s" : ""}
      </p>

      {/* key : la liste se remonte à chaque filtre, rejouant
          l'animation d'apparition en cascade des cartes. */}
      <Grid key={"clients-" + active} items={clients} />

      {/* Labo : replié par défaut pour garder l'accueil centré sur les
          projets clients. Il s'ouvre au clic, ou tout seul quand on arrive
          par le lien /#labo (page Réalisations). */}
      {labo.length > 0 && (
        <details className="projets__labo" id="labo" ref={laboRef}>
          <summary className="projets__labo-toggle">
            <span className="projets__labo-title" id="labo-title">Labo</span>
            <span className="projets__labo-sub">Projets personnels et de formation</span>
          </summary>
          <Grid key={"labo-" + active} items={labo} offset={0} />
        </details>
      )}
    </>
  );
}
