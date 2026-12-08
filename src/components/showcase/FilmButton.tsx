"use client";

import { useRef, useState, type ReactNode } from "react";
import { useLenis } from "lenis/react";
import type { ShowcaseFilm } from "@/types";

const playIcon = (
  <svg viewBox="0 0 32 32" aria-hidden="true">
    <path d="M11.02 7.27 24.73 16l-13.71 8.73z" fill="currentColor" />
  </svg>
);

/** The big white triangle over the hero media. */
const mediaPlay = (
  <svg viewBox="0 0 46 59" aria-hidden="true">
    <path d="M0 0l45.7 29.1L0 58.2z" fill="#fff" />
  </svg>
);

/**
 * The hero's pill button. Opens the YouTube film full screen in a native <dialog> (focus stays
 * inside, Esc closes). The player only mounts while the dialog is open, so closing it stops the
 * video and nothing loads from YouTube until the button is pressed. Pass `media` to make the
 * hero picture a second way in.
 */
export function FilmButton({ film, media }: { film: ShowcaseFilm; media?: ReactNode }) {
  const lenis = useLenis();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    dialog.current?.showModal();
    lenis?.stop();
    setOpen(true);
  };

  const close = () => {
    if (dialog.current?.open) dialog.current.close();
  };

  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(film.youtubeId)}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <>
      <button type="button" className="sc-pill" onClick={show}>
        {playIcon}
        <span>{film.label}</span>
      </button>
      {media && (
        <button type="button" className="sc-hero-media" onClick={show} aria-label={film.label}>
          <span className="sc-hero-media-frame">
            {media}
            <span className="sc-hero-media-play">{mediaPlay}</span>
          </span>
        </button>
      )}

      <dialog
        ref={dialog}
        className="sc-film"
        aria-label={film.title}
        onClose={() => {
          lenis?.start();
          setOpen(false);
        }}
        onClick={(event) => {
          // A click on the dark backdrop (the dialog itself, not the player) closes it.
          if (event.target === dialog.current) close();
        }}
      >
        <button type="button" className="sc-film-close" onClick={close}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
          Close film
        </button>
        {open && (
          <iframe
            className="sc-film-video"
            src={src}
            title={film.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </dialog>
    </>
  );
}
