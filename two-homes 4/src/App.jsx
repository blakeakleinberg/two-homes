import { useState, useCallback } from 'react';
import { useMyStuff } from './StuffContext.jsx';
import Welcome from './screens/Welcome.jsx';
import Picker from './screens/Picker.jsx';
import Colors from './screens/Colors.jsx';
import Meet from './screens/Meet.jsx';
import Homes from './screens/Homes.jsx';
import Review from './screens/Review.jsx';
import AllSet from './screens/AllSet.jsx';
import Home from './screens/Home.jsx';
import Settings from './screens/Settings.jsx';
import Placeholder from './screens/Placeholder.jsx';

const ONBOARDING = ['welcome', 'picker', 'colors', 'meet', 'homes', 'review', 'allset'];

export default function App() {
  const { stuff } = useMyStuff();
  const [route, setRoute] = useState(stuff.onboarded ? 'home' : 'welcome');
  const [history, setHistory] = useState([]);
  const [returnTo, setReturnTo] = useState(null);

  const go = useCallback((next, opts = {}) => {
    setHistory((h) => [...h, route]);
    if (opts.returnTo !== undefined) setReturnTo(opts.returnTo);
    setRoute(next);
  }, [route]);

  const back = useCallback(() => {
    if (history.length === 0) return;
    setRoute(history[history.length - 1]); // choices are already saved; just re-show the previous screen
    setHistory(history.slice(0, -1));
  }, [history]);

  // Move forward in onboarding — unless we came from Review to edit one thing, then jump back to Review.
  const advance = useCallback((fromRoute) => {
    if (returnTo === 'review') {
      setReturnTo(null);
      go('review');
      return;
    }
    const i = ONBOARDING.indexOf(fromRoute);
    if (i >= 0 && i < ONBOARDING.length - 1) go(ONBOARDING[i + 1]);
  }, [returnTo, go]);

  const editStep = useCallback((step) => go(step, { returnTo: 'review' }), [go]);

  const p = { go, back, advance, editStep, hasBack: history.length > 0 };

  let screen;
  switch (route) {
    case 'welcome':  screen = <Welcome {...p} />; break;
    case 'picker':   screen = <Picker {...p} />; break;
    case 'colors':   screen = <Colors {...p} />; break;
    case 'meet':     screen = <Meet {...p} />; break;
    case 'homes':    screen = <Homes {...p} />; break;
    case 'review':   screen = <Review {...p} />; break;
    case 'allset':   screen = <AllSet {...p} />; break;
    case 'home':     screen = <Home {...p} />; break;
    case 'settings': screen = <Settings {...p} />; break;
    case 'calendar': screen = <Placeholder title="Calendar" {...p} />; break;
    case 'feelings': screen = <Placeholder title="Feelings" {...p} />; break;
    case 'pack':     screen = <Placeholder title="Pack" {...p} />; break;
    default:         screen = <Home {...p} />;
  }

  // The kid's chosen color themes the whole app, live.
  return (
    <div className="app-root" style={{ '--accent': stuff.accent }}>
      {screen}
    </div>
  );
}
