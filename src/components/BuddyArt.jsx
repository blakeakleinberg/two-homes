import { useState } from 'react';
import { getBuddy } from '../buddies.js';

// Shows the buddy's art from /public/buddies/<id>.png.
// If the image isn't there yet, it falls back to the emoji so the app still runs.
export default function BuddyArt({ id, size = 160, ring = false }) {
  const buddy = getBuddy(id);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`buddy-art${ring ? ' buddy-art--ring' : ''}`}
      style={{ width: size, height: size }}
    >
      {failed ? (
        <span className="buddy-emoji" style={{ fontSize: size * 0.6 }} role="img" aria-label={buddy.name}>
          {buddy.emoji}
        </span>
      ) : (
        <img
          src={`/buddies/${buddy.id}.png`}
          alt={buddy.name}
          width={size}
          height={size}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
