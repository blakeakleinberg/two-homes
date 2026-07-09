// store.js — the single source of truth. Plain JS, no framework.
// Everything the app knows about a kid lives here, on their device.
// Nothing is ever sent anywhere. This is the ONLY file that touches storage.

const KEY = 'twoHomes.myStuff';
const VERSION = 1;

const DEFAULT_STUFF = {
  version: VERSION,
  onboarded: false,
  buddy: null,          // 'shelly' | 'puffy' | 'pip'
  accent: '#6BB0E5',    // chosen on the color wheel; themes the whole app
  name: '',             // first name only, optional
  homes: {
    home1: { label: '', grownup: '' },  // the kid names their own homes
    home2: { label: '', grownup: '' },
  },
  calendar: {},         // 'YYYY-MM-DD' -> 'home1' | 'home2'
  holidays: {},         // 'YYYY-MM-DD' -> { name, home }
};

export function loadStuff() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STUFF };
    return migrate(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_STUFF };
  }
}

export function saveStuff(patch) {
  const next = { ...loadStuff(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

// nested edits, so we never clobber a sibling field
export function setHome(which, fields) {
  const s = loadStuff();
  return saveStuff({ homes: { ...s.homes, [which]: { ...s.homes[which], ...fields } } });
}

export function setDay(dateISO, home) {
  const s = loadStuff();
  return saveStuff({ calendar: { ...s.calendar, [dateISO]: home } });
}

export function setHoliday(dateISO, name, home) {
  const s = loadStuff();
  return saveStuff({ holidays: { ...s.holidays, [dateISO]: { name, home } } });
}

// the "delete everything" feature — real privacy + a clean reset
export function resetStuff() {
  localStorage.removeItem(KEY);
  return { ...DEFAULT_STUFF };
}

// version migrations: bump here so a future update never corrupts a kid's saved data
function migrate(data) {
  if (!data || typeof data !== 'object') return { ...DEFAULT_STUFF };
  if (!data.version) data = { ...data, version: 1 };
  // if (data.version === 1) { /* transform */ data.version = 2; }
  return {
    ...DEFAULT_STUFF,
    ...data,
    homes: { ...DEFAULT_STUFF.homes, ...(data.homes || {}) },
  };
}
