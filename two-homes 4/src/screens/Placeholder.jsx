import { useMyStuff } from '../StuffContext.jsx';
import { getBuddy } from '../buddies.js';
import BuddyArt from '../components/BuddyArt.jsx';

export default function Placeholder({ title, go }) {
  const { stuff } = useMyStuff();
  const buddy = getBuddy(stuff.buddy);

  return (
    <main className="screen screen--center">
      <BuddyArt id={buddy.id} size={120} />
      <h1 className="title">{title}</h1>
      <p className="subtitle">{buddy.name} is getting this room ready. Coming soon!</p>
      <button className="btn btn-primary" onClick={() => go('home')}>← Back home</button>
    </main>
  );
}
