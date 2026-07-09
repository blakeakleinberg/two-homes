import { useState } from 'react';
import { BUDDIES } from '../buddies.js';
import { useMyStuff } from '../StuffContext.jsx';
import BuddyArt from '../components/BuddyArt.jsx';
import Nav from '../components/Nav.jsx';
import { speak } from '../speak.js';

export default function Picker({ back, advance, hasBack }) {
  const { stuff, update } = useMyStuff();
  const [selected, setSelected] = useState(stuff.buddy); // seed from saved -> Back remembers

  function pick(b) {
    setSelected(b.id);
    speak(b.name);
  }

  function next() {
    update({ buddy: selected ?? 'shelly' }); // gentle default if they didn't choose
    advance('picker');
  }

  return (
    <main className="screen">
      <h1 className="title">Pick Your Buddy!</h1>
      <p className="subtitle">You can change anytime. Your buddy is here for you. ♥</p>

      <div className="cards">
        {BUDDIES.map((b) => {
          const isSel = selected === b.id;
          const dim = selected && !isSel;
          return (
            <button
              key={b.id}
              className={`card${isSel ? ' card--selected' : ''}${dim ? ' card--dim' : ''}`}
              style={{ '--buddy': b.color }}
              aria-pressed={isSel}
              onClick={() => pick(b)}
            >
              <BuddyArt id={b.id} size={120} />
              <span className="card-name">{b.name}</span>
              <span className="card-tag">{b.tag}</span>
            </button>
          );
        })}
      </div>

      <Nav onBack={back} onNext={next} showBack={hasBack} />
    </main>
  );
}
