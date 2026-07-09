import { useMyStuff } from '../StuffContext.jsx';
import { getBuddy } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';
import { speak } from '../speak.js';

export default function Home({ go }) {
  const { stuff } = useMyStuff();
  const buddy = getBuddy(stuff.buddy);
  const line = buddy.lines.home(stuff.name);

  return (
    <main className="screen">
      <header className="home-header">
        <BuddyArt id={buddy.id} size={72} />
        <div className="speech speech--inline">
          <p>{line}</p>
          <button className="hear" onClick={() => speak(line)} aria-label="Hear it">🔊</button>
        </div>
        <button className="gear" onClick={() => go('settings')} aria-label="Settings">⚙️</button>
      </header>

      <div className="hub">
        <button className="hub-tile" onClick={() => go('pack')}>
          <span className="hub-emoji">🎒</span><span>Pack</span>
        </button>
        <button className="hub-tile" onClick={() => go('calendar')}>
          <span className="hub-emoji">📅</span><span>Calendar</span>
        </button>
        <button className="hub-tile" onClick={() => go('feelings')}>
          <span className="hub-emoji">💛</span><span>Feelings</span>
        </button>
      </div>
    </main>
  );
}
