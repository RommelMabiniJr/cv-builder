function AppHeader({ onStartBlank, onLoadSample }) {
  return (
    <header className="app-header">
      <div className="app-brand">
        <span className="app-brand__icon">CV</span>
        <span className="app-brand__name">Resume Builder</span>
      </div>

      <nav className="app-header__actions" aria-label="Resume actions">
        <button
          type="button"
          className="button button--secondary"
          onClick={onLoadSample}
        >
          Load sample
        </button>

        <button
          type="button"
          className="button button--primary"
          onClick={onStartBlank}
        >
          Start blank
        </button>
      </nav>
    </header>
  );
}

export default AppHeader;
