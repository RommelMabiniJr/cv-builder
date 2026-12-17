import { createId } from "../../../data/createBlankResume";
import { RESUME_ACTIONS } from "../state/resumeActions";

import Icon from "../../../components/ui/Icon";
import StickySectionHeader from "./StickySectionHeader";

function EducationSection({ education, dispatch }) {
  function addEducation() {
    dispatch({
      type: RESUME_ACTIONS.ADD_SECTION_ITEM,
      payload: {
        section: "education",
        item: {
          id: createId(),
          institution: "",
          qualification: "",
          location: "",
          startDate: "",
          endDate: "",
          details: "",
        },
      },
    });
  }

  function updateEducation(id, updates) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SECTION_ITEM,
      payload: {
        section: "education",
        id,
        updates,
      },
    });
  }

  function removeEducation(id) {
    dispatch({
      type: RESUME_ACTIONS.REMOVE_SECTION_ITEM,
      payload: {
        section: "education",
        id,
      },
    });
  }

  return (
    <section className="editor-section" aria-labelledby="education-heading">
      <StickySectionHeader>
        <div>
          <h2 id="education-heading">Education</h2>
          <p className="section-description">
            Add your academic qualifications and achievements.
          </p>
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={addEducation}
        >
          + Add education
        </button>
      </StickySectionHeader>

      {education.length === 0 ? (
        <p className="empty-state">No education entries added yet.</p>
      ) : (
        <div className="experience-list">
          {education.map((item, index) => (
            <article className="experience-card" key={item.id}>
              <div className="experience-card__header">
                <h3>
                  {education.institution?.trim()
                    ? `EDU${String(index + 1).padStart(2, "0")} — ${education.institution.trim()}`
                    : `EDU${String(index + 1).padStart(2, "0")} — New Education`}
                </h3>

                <button
                  type="button"
                  className="button button--danger"
                  onClick={() => removeEducation(item.id)}
                  aria-label={`Remove education ${index + 1}`}
                >
                  <Icon name="trash-2" size={15} />
                  Remove
                </button>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor={`institution-${item.id}`}>Institution</label>
                  <input
                    id={`institution-${item.id}`}
                    value={item.institution}
                    onChange={(event) =>
                      updateEducation(item.id, {
                        institution: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`qualification-${item.id}`}>
                    Qualification
                  </label>
                  <input
                    id={`qualification-${item.id}`}
                    value={item.qualification}
                    onChange={(event) =>
                      updateEducation(item.id, {
                        qualification: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`education-location-${item.id}`}>
                    Location
                  </label>
                  <input
                    id={`education-location-${item.id}`}
                    value={item.location}
                    onChange={(event) =>
                      updateEducation(item.id, {
                        location: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`education-start-${item.id}`}>
                    Start date
                  </label>
                  <input
                    id={`education-start-${item.id}`}
                    value={item.startDate}
                    placeholder="e.g. Aug 2020"
                    onChange={(event) =>
                      updateEducation(item.id, {
                        startDate: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`education-end-${item.id}`}>End date</label>
                  <input
                    id={`education-end-${item.id}`}
                    value={item.endDate}
                    placeholder="e.g. May 2024"
                    onChange={(event) =>
                      updateEducation(item.id, {
                        endDate: event.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor={`education-details-${item.id}`}>
                  Additional details
                </label>
                <textarea
                  id={`education-details-${item.id}`}
                  rows={3}
                  value={item.details}
                  placeholder="e.g. Graduated with honors, relevant coursework, academic achievements..."
                  onChange={(event) =>
                    updateEducation(item.id, {
                      details: event.target.value,
                    })
                  }
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default EducationSection;
