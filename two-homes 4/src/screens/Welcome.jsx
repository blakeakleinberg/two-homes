import { BUDDIES } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';

export default function Welcome({ go }) {
  return (
    <main className="screen screen--center">
      <div className="welcome-buddies">
        {BUDDIES.map((b) => <BuddyArt key={b.id} id={b.id} size={84} />)}
      </div>
      <h1 className="title">Two Homes</h1>
      <p className="subtitle">A calm little place that's just yours.</p>
      <button className="btn btn-primary btn-big" onClick={() => go('picker')}>Let's go →</button>
    </main>
  );
}
