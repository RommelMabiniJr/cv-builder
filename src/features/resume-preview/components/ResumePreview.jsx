function ResumePreview({ resume }) {
  const { personalInfo } = resume;

  return (
    <section className="preview-panel" aria-labelledby="preview-heading">
      <div className="panel-heading">
        <div>
          <h2 id="preview-heading">Live preview</h2>
          <p>Your document updates as you edit.</p>
        </div>
        <span className="preview-label">A4 document</span>
      </div>

      <div className="preview-content">
        <article className="resume-document">
          <header className="resume-document__header">
            <h1>{personalInfo.fullName || "Your Name"}</h1>
            <p>{personalInfo.jobTitle || "Professional Title"}</p>

            <div className="resume-contact">
              {[
                personalInfo.email,
                personalInfo.phone,
                personalInfo.location,
                personalInfo.website,
                personalInfo.linkedin,
              ]
                .filter(Boolean)
                .map((item) => (
                  <span key={item}>{item}</span>
                ))}
            </div>
          </header>

          {resume.summary && (
            <section className="resume-document__section">
              <h2>Professional Summary</h2>
              <p>{resume.summary}</p>
            </section>
          )}

          {resume.experience.length > 0 && (
            <section className="resume-document__section">
              <h2>Experience</h2>

              {resume.experience.map((item) => (
                <div className="resume-entry" key={item.id}>
                  <h3>{item.position}</h3>
                  <p className="resume-entry__meta">
                    {item.company} · {item.location}
                  </p>
                  <p className="resume-entry__meta">
                    {item.startDate} –{" "}
                    {item.isCurrent ? "Present" : item.endDate}
                  </p>

                  <ul>
                    {item.bullets.map((bullet, index) => (
                      <li key={`${item.id}-bullet-${index}`}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {resume.education.length > 0 && (
            <section className="resume-document__section">
              <h2>Education</h2>

              {resume.education.map((item) => (
                <div className="resume-entry" key={item.id}>
                  <h3>{item.qualification}</h3>
                  <p>{item.institution}</p>
                  <p className="resume-entry__meta">
                    {[item.location, item.startDate, item.endDate]
                      .filter(Boolean)
                      .join(" | ")}
                  </p>

                  {item.details && <p>{item.details}</p>}
                </div>
              ))}
            </section>
          )}

          {resume.skills.length > 0 && (
            <section className="resume-document__section">
              <h2>Skills</h2>

              {resume.skills.map((group) => (
                <div key={group.id}>
                  {group.category && <h3>{group.category}</h3>}

                  {group.items.filter(Boolean).length > 0 && (
                    <p>{group.items.filter(Boolean).join(", ")}</p>
                  )}
                </div>
              ))}
            </section>
          )}

          {resume.projects.length > 0 && (
            <section className="resume-document__section">
              <h2>Projects</h2>

              {resume.projects.map((project) => (
                <div className="resume-entry" key={project.id}>
                  {project.name && <h3>{project.name}</h3>}

                  {project.role && <p>{project.role}</p>}

                  {project.link && (
                    <p>
                      <a href={project.link}>{project.link}</a>
                    </p>
                  )}

                  {project.technologies.filter(Boolean).length > 0 && (
                    <p>
                      <strong>Technologies:</strong>{" "}
                      {project.technologies.filter(Boolean).join(", ")}
                    </p>
                  )}

                  {project.bullets.filter(Boolean).length > 0 && (
                    <ul>
                      {project.bullets.filter(Boolean).map((bullet, index) => (
                        <li key={`${project.id}-bullet-${index}`}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          )}

          {resume.certifications.length > 0 && (
            <section className="resume-document__section">
              <h2>Certifications</h2>

              {resume.certifications.map((certification) => (
                <div className="resume-entry" key={certification.id}>
                  <h3>{certification.name}</h3>

                  <p>
                    {certification.issuer}
                    {certification.date && ` · ${certification.date}`}
                  </p>

                  {certification.link && (
                    <a
                      href={certification.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View credential
                    </a>
                  )}
                </div>
              ))}
            </section>
          )}
        </article>
      </div>
    </section>
  );
}

export default ResumePreview;
