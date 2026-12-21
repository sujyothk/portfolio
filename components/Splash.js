const lines = ["Hey, i'm sujyoth!", 'i am a software dev', 'and nlp enthusiast.'];

export default function Splash({ onSkip }) {
  return (
    <div className="splash" onClick={onSkip}>
      {lines.map((line, i) => (
        <div key={line} className="splashLine" style={{ '--i': i }}>
          <span>{line}</span>
        </div>
      ))}
    </div>
  );
}
