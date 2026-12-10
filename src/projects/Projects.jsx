
import { useEffect, useMemo, useRef, useState } from "react";
import { filters, projects } from "./projects.data.js";

const TILE_WIDTHS = {
  "/img/projets-mosaique/duova-bleu-hd.webp": [800, 1200],
  "/img/realisations/diurn-studio/tuile-v3.webp": [800],
  "/img/projets-mosaique/bcorner-mockup-bleu-hd.webp": [800, 1200],
  "/img/projets-mosaique/gd-2-nb-hd.webp": [800, 1200],
  "/img/projets-mosaique/tijm-4-bleu-hd.webp": [800, 1200],
  "/img/realisations/freres-dencre/tuile-freres-dencre-nb.webp": [800],
  "/img/projets-mosaique/az-5-creme-hd-v2.webp": [800, 1200],
  "/img/projets-mosaique/elo-2-creme-hd.webp": [800, 1200],
  "/img/projets-mosaique/ewa-assiette-nb-hd.webp": [800, 1200],
  "/img/projets-mosaique/atelier-chaux-bleu-hd.webp": [800, 1200],
};

function srcSetFor(img) {
  const widths = TILE_WIDTHS[img.src] || [];
  if (!widths.length) return undefined;
  return [...widths.map((w) => `${img.src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`), `${img.src} ${img.width}w`].join(", ");
}

function TileVideo({ video }) {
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
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      width={video.width}
      height={video.height}
    />
  );
}

function Card({ project }) {
  const media = (
    <span className="card__media">
      {project.video ? (
        <TileVideo video={project.video} />
      ) : (
        <img
          src={project.img.src}
          srcSet={srcSetFor(project.img)}
          sizes={project.img.width / project.img.height > 1.7 ? "(min-width: 900px) 60vw, 92vw" : "(min-width: 900px) 30vw, 92vw"}
          alt={project.img.alt}
          loading="lazy"
          decoding="async"
          width={project.img.width}
          height={project.img.height}
        />
      )}
    </span>
  );

  const line = (
    <span className="card__caption">
      <span className="card__title">{project.title}</span>
      {project.line && <span className="card__line">{project.line}</span>}
    </span>
  );

  if (project.cardHref) {
    return (
      <a className="card__btn" href={project.cardHref}>
        {media}
        {line}
      </a>
    );
  }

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

  useEffect(() => {
    if (window.location.hash !== "#labo" || !laboRef.current) return;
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

      { }
      <p className="sr-only" aria-live="polite">
        {visible.length} projet{visible.length > 1 ? "s" : ""} affiché
        {visible.length > 1 ? "s" : ""}
      </p>

      { }
      <Grid key={"clients-" + active} items={clients} />

      { }
      {labo.length > 0 && (
        <section className="projets__labo" id="labo" aria-labelledby="labo-title" ref={laboRef}>
          <h3 className="projets__labo-sub" id="labo-title">Projets personnels et de formation</h3>
          <Grid key={"labo-" + active} items={labo} offset={0} />
        </section>
      )}
    </>
  );
}
