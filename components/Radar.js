import { useEffect, useRef, useState } from 'react';

const TURN = 5; // seconds per sweep
const between = (min, max) => min + Math.random() * (max - min);

// Random spots on the radar, clear of the title and of each other
function findBooks(turn) {
  const books = [];
  const count = Math.round(between(3, 5));
  for (let tries = 0; books.length < count && tries < 100; tries++) {
    const angle = between(0, 360); // clockwise from the top, like the sweep
    const radius = between(18, 43);
    const x = 50 + radius * Math.sin((angle * Math.PI) / 180);
    const y = 50 - radius * Math.cos((angle * Math.PI) / 180);
    const clear = Math.abs(y - 50) > 18 && books.every((b) => Math.hypot(b.x - x, b.y - y) > 17);
    if (clear) books.push({ id: `${turn}-${books.length}`, turn, angle, x, y });
  }
  return books;
}

// Bookworm: each sweep picks up books nearby, which light up as it passes and then fade
export default function Radar({ active = true }) {
  const [started, setStarted] = useState(false);
  const [books, setBooks] = useState([]);
  const turn = useRef(0);

  const scan = () => {
    const current = ++turn.current;
    // Keep the previous turn's books while they finish fading
    setBooks((old) => [...old.filter((b) => b.turn === current - 1), ...findBooks(current)]);
  };

  useEffect(() => {
    if (!active) return;
    setStarted(true);
    // Without motion there are no sweeps to wait for, so show one still set
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setBooks(findBooks(0));
  }, [active]);

  return (
    <div className={`radar ${active ? '' : 'paused'}`} style={{ '--turn': `${TURN}s` }}>
      <div className={`sweep ${started ? 'on' : ''}`} onAnimationStart={scan} onAnimationIteration={scan} />
      {books.map(({ id, angle, x, y }) => (
        <svg key={id} className="book" viewBox="0 0 24 28" data-angle={angle}
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(angle / 360) * TURN}s` }}>
          <path fill="#ffdc9e" d="M5 0h17a2 2 0 0 1 2 2v26H5a5 5 0 0 1-5-5V5a5 5 0 0 1 5-5Z" />
          <path fill="#f5a623" d="M5 20.5h16.5v5H5a2.5 2.5 0 0 1 0-5ZM8 6h11v2.5H8Z" />
        </svg>
      ))}
    </div>
  );
}
