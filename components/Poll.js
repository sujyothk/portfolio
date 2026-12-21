import { useEffect, useState } from 'react';

const COLORS = ['#ffccf7', '#ffba42', '#ff636b'];
const GAP = 2;
const EMPTY = COLORS.map(() => 0);

const randomVotes = () => {
  const votes = COLORS.map(() => 0.25 + Math.random());
  const total = votes.reduce((a, b) => a + b);
  return votes.map((v) => (v / total) * (100 - GAP * COLORS.length));
};

// Vote: a poll whose results keep shifting as votes come in
export default function Poll({ active = true }) {
  const [sizes, setSizes] = useState(EMPTY);

  useEffect(() => {
    if (!active) return;
    const update = () => setSizes(randomVotes());
    const first = setTimeout(update, 300);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = still ? null : setInterval(update, 2600);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
      setSizes(EMPTY);
    };
  }, [active]);

  return (
    <svg className="poll" viewBox="0 0 100 100">
      {sizes.map((size, i) => {
        const start = sizes.slice(0, i).reduce((sum, s) => sum + s + GAP, 0);
        return (
          <circle key={COLORS[i]} cx="50" cy="50" r="45" pathLength="100" stroke={COLORS[i]}
            style={{ strokeDasharray: `${size} 100`, strokeDashoffset: -start }} />
        );
      })}
    </svg>
  );
}
