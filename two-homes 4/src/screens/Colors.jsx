import { useMyStuff } from '../StuffContext.jsx';
import BuddyArt from '../components/BuddyArt.jsx';
import Nav from '../components/Nav.jsx';

const SWATCHES = ['#6BB0E5', '#F48FB1', '#7FB069', '#9B8FD1', '#E0A458', '#4DB6AC', '#FF8A65', '#BA68C8'];

export default function Colors({ back, advance }) {
  const { stuff, update } = useMyStuff();

  return (
    <main className="screen">
      <h1 className="title">Make it yours</h1>
      <p className="subtitle">Pick the colors you love. You can change these whenever you want.</p>

      <div className="preview">
        <BuddyArt id={stuff.buddy} size={140} ring />
      </div>

      <div className="swatches">
        {SWATCHES.map((c) => (
          <button
            key={c}
            className={`swatch${stuff.accent === c ? ' swatch--on' : ''}`}
            style={{ background: c }}
            aria-label={`Pick this color`}
            aria-pressed={stuff.accent === c}
            onClick={() => update({ accent: c })}
          />
        ))}
        <label className="swatch swatch--more" aria-label="More colors">
          +
          <input
            type="color"
            value={stuff.accent}
            onChange={(e) => update({ accent: e.target.value })}
          />
        </label>
      </div>

      <Nav onBack={back} onNext={() => advance('colors')} />
    </main>
  );
}
