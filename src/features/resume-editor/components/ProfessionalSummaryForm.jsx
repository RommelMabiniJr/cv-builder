import { RESUME_ACTIONS } from "../state/resumeActions";

function ProfessionalSummaryForm({ summary, dispatch }) {
  function handleChange(event) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SUMMARY,
      payload: event.target.value,
    });
  }

  return (
    <section
      className="editor-section"
      aria-labelledby="professional-summary-heading"
    >
      <h2 id="professional-summary-heading">Professional summary</h2>

      <form onSubmit={(event) => event.preventDefault()}>
        <div className="form-field">
          <label htmlFor="professional-summary">Summary</label>

          <textarea
            id="professional-summary"
            name="summary"
            rows={6}
            value={summary ?? ""}
            onChange={handleChange}
            placeholder="Write a short introduction highlighting your experience, strengths, and career focus."
          />

          <p className="form-hint">
            Aim for 2–4 concise sentences highlighting your professional
            background and strongest qualifications.
          </p>
        </div>
      </form>
    </section>
  );
}

export default ProfessionalSummaryForm;
