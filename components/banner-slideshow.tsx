"use client";

import { useEffect, useState } from "react";

export type BannerSlide = {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  href: string;
};

const SLIDE_INTERVAL_MS = 4200;

export function BannerSlideshow({ banners }: { banners: BannerSlide[] }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  const count = banners.length;
  const slides = count > 1 ? [...banners, banners[0]] : banners;

  useEffect(() => {
    if (count <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setAnimate(true);
      setIndex((prev) => (prev >= count ? count : prev + 1));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [count]);

  function handleTransitionEnd() {
    if (index === count) {
      setAnimate(false);
      setIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
        });
      });
    }
  }

  return (
    <div
      className="promo-slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-label="Storefront banners"
    >
      <div
        className={`promo-slideshow__track${animate ? " is-animated" : ""}`}
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
        onTransitionEnd={handleTransitionEnd}
      >
        {slides.map((banner, slideIdx) => (
          <a
            key={`${banner.desktopSrc}-${slideIdx}`}
            className="promo-slideshow__slide"
            href={banner.href}
            aria-hidden={slideIdx === count ? true : undefined}
            tabIndex={slideIdx === count ? -1 : undefined}
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={banner.mobileSrc} />
              <img
                className="promo-banner__img"
                src={banner.desktopSrc}
                alt={slideIdx === count ? "" : banner.alt}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </a>
        ))}
      </div>
    </div>
  );
}
