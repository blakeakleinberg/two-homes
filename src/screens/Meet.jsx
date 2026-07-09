import { useMyStuff } from '../StuffContext.jsx';
import { getBuddy } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';
import Nav from '../components/Nav.jsx';
import { speak } from '../speak.js';

export default function Meet({ back, advance }) {
  const { stuff, update } = useMyStuff();
  const buddy = getBuddy(stuff.buddy);
  const line = buddy.lines.meet;

  return (
    <main className="screen screen--center">
      <BuddyArt id={buddy.id} size={160} ring />

      <div className="speech">
        <p>{line}</p>
        <button className="hear" onClick={() => speak(line)} aria-label="Hear it">🔊</button>
      </div>

      <input
        className="text-input"
        type="text"
        placeholder="Type your name (or skip)"
        value={stuff.name}
        maxLength={24}
        autoComplete="off"
        onChange={(e) => update({ name: e.target.value })}
      />

      <Nav onBack={back} onNext={() => advance('meet')} nextLabel={stuff.name ? 'Next' : 'Skip'} />
    </main>
  );
}
