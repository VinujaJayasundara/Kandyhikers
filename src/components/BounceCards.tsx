"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export interface BounceImage {
  src: string;
  alt: string;
}

interface Props {
  images: BounceImage[];
  /** Layout is designed at this size (px) and scales down to fit narrower screens. */
  containerWidth?: number;
  containerHeight?: number;
  cardSize?: number;
  /** Horizontal gap between card centres (px). */
  spread?: number;
  /** Tilt per step away from the middle card (deg). */
  rotation?: number;
  /** Drops outer cards lower for a fanned arc (px per step²). */
  arc?: number;
  /** How far the neighbours slide away from a hovered card (px). */
  pushDistance?: number;
  hoverScale?: number;
  /** 0 = no overshoot, 1 = very springy. */
  bounciness?: number;
  /** Seconds before the first card pops in, once the stack scrolls into view. */
  animationDelay?: number;
  animationStagger?: number;
  borderWidth?: number;
  borderColor?: string;
  radius?: number;
  shadow?: boolean;
  enableHover?: boolean;
  className?: string;
}

/**
 * A fanned stack of photo cards that bounce in when scrolled into view. Hovering (or tapping) a card
 * straightens and lifts it while its neighbours slide out of the way.
 * Pure CSS transitions: sizes are written in container-query units so the whole stack scales to fit.
 */
export function BounceCards({
  images,
  containerWidth = 500,
  containerHeight = 320,
  cardSize = 200,
  spread = 85,
  rotation = 10,
  arc = 0,
  pushDistance = 160,
  hoverScale = 1.06,
  bounciness = 0.6,
  animationDelay = 0.5,
  animationStagger = 0.06,
  borderWidth = 5,
  borderColor = "#ffffff",
  radius = 25,
  shadow = true,
  enableHover = true,
  className = "",
}: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // px at design size → share of the container's width, so everything scales together.
  const u = (px: number) => `calc(${px / containerWidth} * 100cqw)`;
  const mid = (images.length - 1) / 2;
  const spring = `cubic-bezier(0.34, ${(1 + bounciness * 1.2).toFixed(2)}, 0.64, 1)`;

  const cardStyle = (i: number): CSSProperties => {
    const step = i - mid;
    let x = step * spread;
    let rot = step * rotation;
    let scale = 1;
    let z = images.length - Math.abs(Math.round(step));
    if (active !== null) {
      if (i === active) {
        rot = 0;
        scale = hoverScale;
        z = images.length + 1;
      } else {
        x += Math.sign(i - active) * pushDistance * (1 / Math.abs(i - active)) ** 0.5;
        rot *= 0.6;
      }
    }
    return {
      width: u(cardSize),
      height: u(cardSize),
      left: `calc(50% - ${u(cardSize / 2)})`,
      top: `calc(50% - ${u(cardSize / 2)})`,
      zIndex: z,
      transform: `translate(${u(x)}, ${u(arc * step * step)}) rotate(${rot}deg) scale(${scale})`,
      transition: `transform 600ms ${spring}`,
    };
  };

  return (
    <div className={`w-full [container-type:inline-size] ${className}`} style={{ maxWidth: containerWidth }}>
      <ul
        ref={ref}
        className="bounce-cards relative w-full"
        style={{ height: u(containerHeight) }}
        onMouseLeave={() => setActive(null)}
      >
        {images.map((img, i) => (
          <li
            key={img.src}
            className="absolute"
            style={cardStyle(i)}
            onMouseEnter={enableHover ? () => setActive(i) : undefined}
            onClick={enableHover ? () => setActive((a) => (a === i ? null : i)) : undefined}
          >
            <div
              className={`bounce-card relative h-full w-full overflow-hidden ${inView ? "is-in" : ""}`}
              style={{
                borderRadius: u(radius),
                border: `${u(borderWidth)} solid ${borderColor}`,
                boxShadow: shadow ? "0 10px 30px -8px rgb(0 0 0 / 0.35)" : undefined,
                backgroundColor: borderColor,
                animationDelay: `${animationDelay + i * animationStagger}s`,
                animationTimingFunction: spring,
              }}
            >
              <Image src={img.src} alt={img.alt} fill sizes={`${cardSize * 1.5}px`} className="object-cover" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
