import Eye from './Eye';
import Poll from './Poll';
import Radar from './Radar';

// Lyricvis: an equaliser
const levels = [35, 60, 45, 80, 100, 70, 90, 55, 75, 95, 65, 85, 40, 58, 30];

const Equaliser = () => (
  <div className="equaliser">
    {levels.map((level, i) => (
      <i key={i} style={{ height: `${level}%`, animationDelay: `${-i * 0.37}s` }} />
    ))}
  </div>
);

export default function Art({ slug, active = true }) {
  return (
    <div className={`art art-${slug}`} aria-hidden="true">
      {slug === 'vote' && <Poll active={active} />}
      {slug === 'bookworm' && <Radar active={active} />}
      {slug === 'lyricvis' && <Equaliser />}
      {slug === 'rover' && <Eye active={active} />}
    </div>
  );
}
