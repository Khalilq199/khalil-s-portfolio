import { useState, useSyncExternalStore } from "react";

const artworkQuery = "(min-width: 521px)";

function subscribeToArtworkWidth(onChange: () => void) {
  const query = window.matchMedia(artworkQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export default function HeroVisual() {
  const [loaded, setLoaded] = useState(false);

  const showArtwork = useSyncExternalStore(subscribeToArtworkWidth, () => window.matchMedia(artworkQuery).matches);
  if (!showArtwork) return null;

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-artwork">
        <div className={`hero-artwork-reveal${loaded ? " is-loaded" : ""}`}>
          <img
            className="hero-artwork-image"
            src="/hero_section_robot.png"
            alt=""
            width={1122}
            height={1402}
            loading="eager"
            decoding="async"
            draggable={false}
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
}
