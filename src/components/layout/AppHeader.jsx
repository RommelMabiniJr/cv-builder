function AppHeader({ selectedTemplate, onTemplateChange }) {
  return (
    <header className="app-header">
      <div className="app-brand">
        <span className="app-brand__icon" aria-hidden="true">
          CV
        </span>

        <h1 className="app-brand__name">Resume Builder</h1>

        <span className="app-brand__divider" aria-hidden="true">
          |
        </span>

        <span className="app-brand__description">
          Edit your information and build your CV.
        </span>
      </div>

      <nav className="app-header__actions" aria-label="Application settings">
        <div className="app-header__template">
          <label className="template-label" htmlFor="template-select">
            Template
          </label>

          <select
            id="template-select"
            value={selectedTemplate}
            onChange={onTemplateChange}
          >
            <option value="modern">Modern</option>
            <option value="classic">Classic</option>
            <option value="minimal">Minimal</option>
          </select>
        </div>
      </nav>
    </header>
  );
}

export default AppHeader;
