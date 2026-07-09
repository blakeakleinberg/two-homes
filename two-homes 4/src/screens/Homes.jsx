import { useMyStuff } from '../StuffContext.jsx';
import { setHome } from '../store.js';
import { getBuddy } from '../buddies.js';
import Nav from '../components/Nav.jsx';

export default function Homes({ back, advance }) {
  const { stuff, refresh } = useMyStuff();
  const buddy = getBuddy(stuff.buddy);

  function edit(which, field, val) {
    setHome(which, { [field]: val });
    refresh();
  }

  return (
    <main className="screen">
      <h1 className="title">Your two homes</h1>
      <p className="subtitle">{buddy.name}: “You can call them whatever feels right.”</p>

      {['home1', 'home2'].map((h, i) => (
        <div className="home-block" key={h}>
          <label className="field-label">Home {i + 1}</label>
          <input
            className="text-input"
            type="text"
            placeholder={i === 0 ? "e.g. Mom's, Grandma's…" : "e.g. Dad's, the beach house…"}
            value={stuff.homes[h].label}
            maxLength={30}
            onChange={(e) => edit(h, 'label', e.target.value)}
          />
          <input
            className="text-input text-input--sub"
            type="text"
            placeholder="Add a grown-up's name (optional)"
            value={stuff.homes[h].grownup}
            maxLength={30}
            onChange={(e) => edit(h, 'grownup', e.target.value)}
          />
        </div>
      ))}

      <Nav onBack={back} onNext={() => advance('homes')} nextLabel="All done" />
    </main>
  );
}
