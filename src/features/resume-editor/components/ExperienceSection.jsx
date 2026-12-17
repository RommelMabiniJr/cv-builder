import { createId } from "../../../data/createBlankResume";
import { RESUME_ACTIONS } from "../state/resumeActions";
import StickySectionHeader from "./StickySectionHeader";

import Icon from "../../../components/ui/Icon";

function ExperienceSection({ experiences, dispatch }) {
  function addExperience() {
    dispatch({
      type: RESUME_ACTIONS.ADD_SECTION_ITEM,
      payload: {
        section: "experience",
        item: {
          id: createId(),
          company: "",
          position: "",
          location: "",
          startDate: "",
          endDate: "",
          isCurrent: false,
          bullets: [],
        },
      },
    });
  }

  function updateExperience(id, updates) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SECTION_ITEM,
      payload: {
        section: "experience",
        id,
        updates,
      },
    });
  }

  function removeExperience(id) {
    dispatch({
      type: RESUME_ACTIONS.REMOVE_SECTION_ITEM,
      payload: {
        section: "experience",
        id,
      },
    });
  }

  return (
    <section className="editor-section" aria-labelledby="experience-heading">
      <StickySectionHeader>
        <div>
          <h2 id="experience-heading">Work experience</h2>
          <p className="section-description">
            Add your previous and current positions.
          </p>
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={addExperience}
        >
          <Icon name="plus" size={16} />
          Add experience
        </button>
      </StickySectionHeader>

      {experiences.length === 0 ? (
        <p className="empty-state">No work experience added yet.</p>
      ) : (
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-card" key={experience.id}>
              <div className="experience-card__header">
                <h3>
                  {experience.position?.trim()
                    ? `JOB${String(index + 1).padStart(2, "0")} — ${experience.position.trim()}`
                    : `JOB${String(index + 1).padStart(2, "0")} — New Position`}
                </h3>

                <button
                  type="button"
                  className="button button--danger"
                  onClick={() => removeExperience(experience.id)}
                  aria-label={`Remove experience ${index + 1}`}
                >
                  <Icon name="trash-2" size={15} />
                  Remove
                </button>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor={`position-${experience.id}`}>Job title</label>
                  <input
                    id={`position-${experience.id}`}
                    type="text"
                    value={experience.position}
                    onChange={(event) =>
                      updateExperience(experience.id, {
                        position: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`company-${experience.id}`}>Company</label>
                  <input
                    id={`company-${experience.id}`}
                    type="text"
                    value={experience.company}
                    onChange={(event) =>
                      updateExperience(experience.id, {
                        company: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`location-${experience.id}`}>Location</label>
                  <input
                    id={`location-${experience.id}`}
                    type="text"
                    value={experience.location}
                    onChange={(event) =>
                      updateExperience(experience.id, {
                        location: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`start-date-${experience.id}`}>
                    Start date
                  </label>
                  <input
                    id={`start-date-${experience.id}`}
                    type="text"
                    value={experience.startDate}
                    placeholder="e.g. 2023-01"
                    onChange={(event) =>
                      updateExperience(experience.id, {
                        startDate: event.target.value,
                      })
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`end-date-${experience.id}`}>End date</label>
                  <input
                    id={`end-date-${experience.id}`}
                    type="text"
                    value={experience.endDate}
                    placeholder="e.g. 2024-12"
                    disabled={experience.isCurrent}
                    onChange={(event) =>
                      updateExperience(experience.id, {
                        endDate: event.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <label className="form-checkbox">
                <input
                  type="checkbox"
                  checked={experience.isCurrent}
                  onChange={(event) =>
                    updateExperience(experience.id, {
                      isCurrent: event.target.checked,
                      endDate: event.target.checked ? "" : experience.endDate,
                    })
                  }
                />
                I currently work here
              </label>

              <div className="form-field">
                <label htmlFor={`bullets-${experience.id}`}>
                  Achievements and responsibilities
                </label>
                <textarea
                  id={`bullets-${experience.id}`}
                  rows={5}
                  value={(experience.bullets ?? []).join("\n")}
                  placeholder={
                    "Enter one achievement per line.\nExample: Improved page load performance by 30%."
                  }
                  onChange={(event) =>
                    updateExperience(experience.id, {
                      bullets: event.target.value.split("\n"),
                    })
                  }
                />
                <small>Enter one achievement or responsibility per line.</small>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ExperienceSection;
