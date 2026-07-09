import { useEffect } from 'react';
import { useMyStuff } from '../StuffContext.jsx';
import { getBuddy } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';
import { speak } from '../speak.js';

export default function AllSet({ go }) {
  const { stuff, update } = useMyStuff();
  const buddy = getBuddy(stuff.buddy);
  const line = buddy.lines.allset(stuff.name);

  // Mark onboarding done so future visits open straight to Home.
  useEffect(() => { update({ onboarded: true }); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="screen screen--center">
      <BuddyArt id={buddy.id} size={160} ring />
      <div className="speech">
        <p>{line}</p>
        <button className="hear" onClick={() => speak(line)} aria-label="Hear it">🔊</button>
      </div>
      <button className="btn btn-primary btn-big" onClick={() => go('home')}>Go →</button>
    </main>
  );
}
