import { useState } from 'react';
import { useMyStuff } from '../StuffContext.jsx';
import { setHome } from '../store.js';
import { BUDDIES } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';
import { speak } from '../speak.js';

const SWATCHES = ['#6BB0E5', '#F48FB1', '#7FB069', '#9B8FD1', '#E0A458', '#4DB6AC', '#FF8A65', '#BA68C8'];

export default function Settings({ go }) {
  const { stuff, update, refresh, reset } = useMyStuff();
  const [confirming, setConfirming] = useState(false);

  function switchBuddy(b) {
    if (b.id === stuff.buddy) return;
    update({ buddy: b.id });
    speak(b.lines.handoff(stuff.name)); // gentle hand-off so switching never feels like ditching a friend
  }

  function editHome(which, field, val) {
    setHome(which, { [field]: val });
    refresh();
  }

  function doReset() {
    reset();
    setConfirming(false);
    go('welcome');
  }

  return (
    <main className="screen">
      <header className="settings-header">
        <button className="btn btn-ghost" onClick={() => go('home')} aria-label="Back to home">← Home</button>
        <h1 className="title title--sm">My Stuff</h1>
      </header>

      <section className="set-block">
        <h2 className="set-label">Your buddy</h2>
        <div className="buddy-row">
          {BUDDIES.map((b) => (
            <button
              key={b.id}
              className={`buddy-pick${stuff.buddy === b.id ? ' buddy-pick--on' : ''}`}
              aria-pressed={stuff.buddy === b.id}
              onClick={() => switchBuddy(b)}
            >
              <BuddyArt id={b.id} size={56} />
              <span>{b.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="set-block">
        <h2 className="set-label">Your colors</h2>
        <div className="swatches">
          {SWATCHES.map((c) => (
            <button
              key={c}
              className={`swatch${stuff.accent === c ? ' swatch--on' : ''}`}
              style={{ background: c }}
              aria-label="Pick this color"
              onClick={() => update({ accent: c })}
            />
          ))}
          <label className="swatch swatch--more" aria-label="More colors">
            +
            <input type="color" value={stuff.accent} onChange={(e) => update({ accent: e.target.value })} />
          </label>
        </div>
      </section>

      <section className="set-block">
        <h2 className="set-label">Your name</h2>
        <input
          className="text-input"
          type="text"
          value={stuff.name}
          maxLength={24}
          placeholder="Type your name"
          onChange={(e) => update({ name: e.target.value })}
        />
      </section>

      <section className="set-block">
        <h2 className="set-label">Your homes</h2>
        {['home1', 'home2'].map((h, i) => (
          <div className="home-block" key={h}>
            <input
              className="text-input"
              type="text"
              value={stuff.homes[h].label}
              maxLength={30}
              placeholder={`Home ${i + 1}`}
              onChange={(e) => editHome(h, 'label', e.target.value)}
            />
            <input
              className="text-input text-input--sub"
              type="text"
              value={stuff.homes[h].grownup}
              maxLength={30}
              placeholder="Grown-up (optional)"
              onChange={(e) => editHome(h, 'grownup', e.target.value)}
            />
          </div>
        ))}
      </section>

      <section className="set-block">
        {!confirming ? (
          <button className="btn btn-danger" onClick={() => setConfirming(true)}>Delete everything</button>
        ) : (
          <div className="confirm">
            <p>This clears everything saved on this device. It can't be undone.</p>
            <div className="confirm-row">
              <button className="btn btn-ghost" onClick={() => setConfirming(false)}>Keep my stuff</button>
              <button className="btn btn-danger" onClick={doReset}>Yes, delete</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
