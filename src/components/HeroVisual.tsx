import { useState } from "react";

export default function HeroVisual() {
  const [loaded, setLoaded] = useState(false);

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
            fetchPriority="high"
            decoding="async"
            draggable={false}
            onLoad={() => setLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
}
