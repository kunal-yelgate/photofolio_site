const words = ["Kunal", "Yelgate"];

export default function HeroTitle() {
  return <h1 id="hero-title" className="split-title" aria-label="Kunal Yelgate">{words.map((word, wordIndex) => {
    const characterOffset = words.slice(0, wordIndex).join("").length;

    return <span className={`split-line${wordIndex === 1 ? " outlined" : ""}`} aria-hidden="true" key={word}>{Array.from(word).map((letter, index) => <span className="split-character" style={{ "--character-index": characterOffset + index } as React.CSSProperties} key={`${letter}-${index}`}>{letter}</span>)}</span>;
  })}</h1>;
}
