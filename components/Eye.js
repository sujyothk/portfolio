import { useEffect, useId, useState } from 'react';

const OPEN = 'M 0 300 Q 400 0 700 300 Q 250 400 0 300 Z';
const CLOSED = 'M 0 300 Q 400 150 700 300 Q 400 150 0 300 Z';
const between = (min, max) => min + Math.random() * (max - min);

// Rover: opens when shown, then blinks and looks around
export default function Eye({ active = true }) {
  const clipId = useId();
  const [open, setOpen] = useState(false);
  const [iris, setIris] = useState({ x: 350, y: 300 });

  useEffect(() => {
    if (!active) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const opener = setTimeout(() => setOpen(true), still ? 0 : 400);
    if (still) return () => clearTimeout(opener);

    let reopener;
    const mover = setInterval(
      () => setIris({ x: between(200, 500), y: between(250, 350) }),
      between(3000, 5000)
    );
    const blinker = setInterval(() => {
      setOpen(false);
      reopener = setTimeout(() => setOpen(true), 350);
    }, between(6000, 9000));

    return () => {
      clearTimeout(opener);
      clearTimeout(reopener);
      clearInterval(mover);
      clearInterval(blinker);
      setOpen(false);
    };
  }, [active]);

  return (
    <svg className="eye" viewBox="0 140 700 230" aria-hidden="true">
      <clipPath id={clipId}>
        <path d={open ? OPEN : CLOSED} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect width="700" height="400" fill="#ffccf7" />
        <circle r="110" fill="#5454ff" style={{ transform: `translate(${iris.x}px, ${iris.y}px)` }} />
      </g>
    </svg>
  );
}
