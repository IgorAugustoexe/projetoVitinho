"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import styled, { keyframes } from "styled-components";

const scan = keyframes`
  0% { background-position: 0 -14%; opacity: 0; }
  14% { opacity: 0.8; }
  85% { opacity: 0.8; }
  100% { background-position: 0 120%; opacity: 0; }
`;

const Frame = styled.figure`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 2px;
  aspect-ratio: 281 / 226;
  background:
    linear-gradient(90deg, transparent calc(50% - 0.5px), var(--border) 50%, transparent calc(50% + 0.5px)),
    linear-gradient(var(--art) 43%, var(--guide) 43%);
  --accent-start: 0;
  --accent-end: 0;
  --accent-width: 26px;

  &::before, &::after {
    content: "";
    position: absolute;
    z-index: 2;
    height: 2px;
    pointer-events: none;
  }

  &::before { top: var(--accent-start); left: var(--accent-start); width: var(--accent-width); background: var(--cyan); }
  &::after { bottom: var(--accent-end); right: var(--accent-end); width: calc(var(--accent-width) * 0.72); background: var(--magenta); }

  &[data-mode="hero"] {
    aspect-ratio: 816 / 558;
    border: 1px solid var(--border);
    border-radius: 7px;
    --accent-start: 14px;
    --accent-end: 14px;
    --accent-width: 50px;
    background:
      linear-gradient(90deg, transparent calc(27% - 0.5px), var(--border) 27%, transparent calc(27% + 0.5px)),
      linear-gradient(90deg, transparent calc(50% - 0.5px), var(--border) 50%, transparent calc(50% + 0.5px)),
      linear-gradient(90deg, transparent calc(73% - 0.5px), var(--border) 73%, transparent calc(73% + 0.5px)),
      linear-gradient(transparent calc(95% - 0.5px), var(--border) 95%, transparent calc(95% + 0.5px)),
      linear-gradient(var(--art) calc(52% - 1px), var(--border) 52%, var(--guide) 52%);
  }

  @media (max-width: 640px) {
    aspect-ratio: 157 / 146;
    --accent-width: 18px;

    &[data-mode="hero"] { aspect-ratio: 358 / 360; --accent-width: 30px; }
    &[data-mode="hero"] img { filter: drop-shadow(0 0 0.18rem rgb(73 244 228 / 55%)); }
  }
`;

const Layer = styled.span`
  position: absolute;
  inset: 0;
  display: block;

  img { object-fit: contain; }

  [data-mode="hero"] & {
    inset: 3.76% 16.9% 5.56%;

    img { filter: drop-shadow(0 0 0.25rem rgb(73 244 228 / 62%)); }
  }

  @media (max-width: 640px) {
    [data-mode="hero"] & { inset: 4.17% 6.14% 6.39%; }
  }
`;

const Projection = styled.span`
  position: absolute;
  inset: 0;
  pointer-events: none;
  mask: var(--artwork) center / contain no-repeat;
  opacity: 0.24;
  background: repeating-linear-gradient(transparent 0 3px, rgb(73 244 228 / 40%) 3px 4px);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(transparent, rgb(73 244 228 / 80%) 50%, transparent);
    background-size: 100% 16%;
    background-repeat: no-repeat;
    opacity: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::after { animation: ${scan} 1.18s ease-out 1; }
  }
`;

type ArtworkProps = {
  src: string;
  hero?: boolean;
  alt?: string;
  eager?: boolean;
};

export function Artwork({ src, hero = false, alt = "", eager = false }: ArtworkProps) {
  const maskStyle = { "--artwork": `url("${src}")` } as CSSProperties;
  return (
    <Frame data-mode={hero ? "hero" : "portrait"}>
      <Layer>
        <Image src={src} alt={alt} fill unoptimized loading={hero || eager ? "eager" : "lazy"}
          sizes={hero ? "(max-width: 640px) 88vw, 540px" : "(max-width: 640px) 50vw, 305px"} />
        {hero && <Projection aria-hidden="true" style={maskStyle} />}
      </Layer>
    </Frame>
  );
}
