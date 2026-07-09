// Back always remembers (the flow controller keeps the history + your choices).
// Next always works — never a grayed-out mystery button.
export default function Nav({ onBack, onNext, nextLabel = 'Next', backLabel = 'Back', showBack = true }) {
  return (
    <nav className="nav">
      {showBack ? (
        <button className="btn btn-ghost" onClick={onBack} aria-label={backLabel}>← {backLabel}</button>
      ) : (
        <span />
      )}
      {onNext ? (
        <button className="btn btn-primary" onClick={onNext} aria-label={nextLabel}>{nextLabel} →</button>
      ) : (
        <span />
      )}
    </nav>
  );
}
