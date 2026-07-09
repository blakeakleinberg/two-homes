import { useMyStuff } from '../StuffContext.jsx';
import { getBuddy } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';

function Row({ children, onEdit }) {
  return (
    <div className="review-row">
      <div className="review-content">{children}</div>
      <button className="pencil" onClick={onEdit} aria-label="Edit this">✏️</button>
    </div>
  );
}

export default function Review({ go, editStep }) {
  const { stuff } = useMyStuff();
  const buddy = getBuddy(stuff.buddy);
  const h1 = stuff.homes.home1.label || 'Home 1';
  const h2 = stuff.homes.home2.label || 'Home 2';

  return (
    <main className="screen">
      <h1 className="title">Here's your setup!</h1>

      <Row onEdit={() => editStep('picker')}>
        <BuddyArt id={buddy.id} size={44} />
        <span>Your buddy: <b>{buddy.name}</b></span>
      </Row>

      <Row onEdit={() => editStep('colors')}>
        <span className="dot" style={{ background: stuff.accent }} />
        <span>Your colors</span>
      </Row>

      <Row onEdit={() => editStep('meet')}>
        <span>Your name: <b>{stuff.name || '—'}</b></span>
      </Row>

      <Row onEdit={() => editStep('homes')}>
        <span>Your homes: <b>{h1}</b> and <b>{h2}</b></span>
      </Row>

      <button className="btn btn-primary btn-big" onClick={() => go('allset')}>Looks good! →</button>
    </main>
  );
}
