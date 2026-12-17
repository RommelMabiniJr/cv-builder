import { createId } from "../../../data/createBlankResume";
import { RESUME_ACTIONS } from "../state/resumeActions";
import StickySectionHeader from "./StickySectionHeader";

import Icon from "../../../components/ui/Icon";

function CertificationsSection({ certifications, dispatch }) {
  const addCertification = () => {
    dispatch({
      type: RESUME_ACTIONS.ADD_SECTION_ITEM,
      payload: {
        section: "certifications",
        item: {
          id: createId(),
          name: "",
          issuer: "",
          date: "",
          link: "",
        },
      },
    });
  };

  const updateCertification = (id, updates) => {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SECTION_ITEM,
      payload: {
        section: "certifications",
        id,
        updates,
      },
    });
  };

  const removeCertification = (id) => {
    dispatch({
      type: RESUME_ACTIONS.REMOVE_SECTION_ITEM,
      payload: {
        section: "certifications",
        id,
      },
    });
  };

  return (
    <section className="editor-section">
      <StickySectionHeader>
        <div className="editor-section__header">
          <div>
            <h2>Certifications</h2>
            <p className="section-description">
              Add professional certifications and credentials.
            </p>
          </div>

          <button
            type="button"
            className="button button--secondary"
            onClick={addCertification}
            >
            + Add certification
          </button>
        </div>
      </StickySectionHeader>

      {certifications.length === 0 ? (
        <div className="empty-state">
          <p>No certifications added yet.</p>
          <p>Add certifications to highlight your qualifications.</p>
        </div>
      ) : (
        <div className="certification-list">
          {certifications.map((certification, index) => (
            <article className="certification-card" key={certification.id}>
              <div className="certification-card__header">
                <h3>
                  {certification.name?.trim()
                    ? `CERT${String(index + 1).padStart(2, "0")} — ${certification.name.trim()}`
                    : `CERT${String(index + 1).padStart(2, "0")} — New Certification`}
                </h3>

                <button
                  type="button"
                  className="button button--danger"
                  onClick={() => removeCertification(certification.id)}
                  aria-label={`Remove certification ${index + 1}`}
                >
                  <Icon name="trash-2" size={15} />
                  Remove
                </button>
              </div>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor={`cert-name-${certification.id}`}>
                    Certification name
                  </label>
                  <input
                    id={`cert-name-${certification.id}`}
                    type="text"
                    value={certification.name}
                    onChange={(event) =>
                      updateCertification(certification.id, {
                        name: event.target.value,
                      })
                    }
                    placeholder="e.g. AWS Certified Developer"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`cert-issuer-${certification.id}`}>
                    Issuing organization
                  </label>
                  <input
                    id={`cert-issuer-${certification.id}`}
                    type="text"
                    value={certification.issuer}
                    onChange={(event) =>
                      updateCertification(certification.id, {
                        issuer: event.target.value,
                      })
                    }
                    placeholder="e.g. Amazon Web Services"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`cert-date-${certification.id}`}>Date</label>
                  <input
                    id={`cert-date-${certification.id}`}
                    type="text"
                    value={certification.date}
                    onChange={(event) =>
                      updateCertification(certification.id, {
                        date: event.target.value,
                      })
                    }
                    placeholder="e.g. March 2025"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor={`cert-link-${certification.id}`}>
                    Credential URL (optional)
                  </label>
                  <input
                    id={`cert-link-${certification.id}`}
                    type="url"
                    value={certification.link}
                    onChange={(event) =>
                      updateCertification(certification.id, {
                        link: event.target.value,
                      })
                    }
                    placeholder="https://example.com/credential"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default CertificationsSection;
