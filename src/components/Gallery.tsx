"use client";

import { useState } from "react";
import type { Property } from "@/data/properties";
import { SCENE_LABEL, SceneArt, scenesFor } from "./SceneArt";

/** Main picture with thumbnails, previous/next buttons and arrow-key support. */
export function Gallery({ property }: { property: Property }) {
  const scenes = scenesFor(property);
  const [index, setIndex] = useState(0);
  const go = (step: number) => setIndex((i) => (i + step + scenes.length) % scenes.length);

  return (
    <div
      className="gallery"
      role="region"
      aria-roledescription="carousel"
      aria-label={`Pictures of the ${property.title.toLowerCase()}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="gallery__main">
        <SceneArt property={property} scene={scenes[index]} className="gallery__image" />
        <button type="button" className="gallery__nav gallery__nav--prev" onClick={() => go(-1)} aria-label="Previous picture">
          ‹
        </button>
        <button type="button" className="gallery__nav gallery__nav--next" onClick={() => go(1)} aria-label="Next picture">
          ›
        </button>
        <span className="gallery__counter" aria-live="polite">
          {SCENE_LABEL[scenes[index]]} · {index + 1} / {scenes.length}
        </span>
      </div>
      <ul className="gallery__thumbs">
        {scenes.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              className={i === index ? "gallery__thumb is-active" : "gallery__thumb"}
              onClick={() => setIndex(i)}
              aria-label={`Show ${SCENE_LABEL[s].toLowerCase()}`}
              aria-current={i === index ? "true" : undefined}
            >
              <SceneArt property={property} scene={s} className="gallery__thumb-image" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
