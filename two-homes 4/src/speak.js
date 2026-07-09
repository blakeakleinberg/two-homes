// Optional voice for pre-readers. Uses the browser's built-in speech.
// No network, nothing recorded, nothing stored. A nice-to-have that never breaks the app.
export function speak(text) {
  try {
    if (!('speechSynthesis' in window) || !text) return;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95;
    u.pitch = 1.1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {
    /* voice is optional; ignore any failure */
  }
}
