import { prepareResumeData, getExternalHref } from "../utils/prepareResumeData";

function ModernTemplate({ resume }) {
  const { personalInfo } = resume;

  const {
    experienceItems,
    educationItems,
    skillGroups,
    projectItems,
    certificationItems,
    contactItems,
  } = prepareResumeData(resume);

  return (
    <article className="resume-document resume-document--modern">
      <header className="resume-document__header">
        <h1>{personalInfo.fullName || "Your Name"}</h1>
        {personalInfo.jobTitle && <p>{personalInfo.jobTitle}</p>}

        {contactItems.length > 0 && (
          <ul className="resume-document__contact">
            {contactItems.map((item, index) => (
              <li key={`${item.label}-${index}`}>
                {item.href ? (
                  <a
                    href={item.href}
                    target={
                      item.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                  >
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </li>
            ))}
          </ul>
        )}
      </header>

      {resume.summary?.trim() && (
        <section className="resume-document__section">
          <h2>Professional Summary</h2>
          <p>{resume.summary}</p>
        </section>
      )}

      {experienceItems.length > 0 && (
        <section className="resume-document__section">
          <h2>Experience</h2>

          {experienceItems.map((item) => {
            const bullets = (item.bullets ?? []).filter(Boolean);
            const metadata = [item.company, item.location]
              .filter(Boolean)
              .join(" · ");
            const dates = [
              item.startDate,
              item.isCurrent ? "Present" : item.endDate,
            ]
              .filter(Boolean)
              .join(" – ");

            return (
              <article className="resume-document__entry" key={item.id}>
                <div className="resume-document__entry-heading">
                  {item.position && <h3>{item.position}</h3>}
                  {dates && (
                    <span className="resume-document__entry-date">{dates}</span>
                  )}
                </div>

                {metadata && (
                  <p className="resume-document__entry-meta">{metadata}</p>
                )}

                {bullets.length > 0 && (
                  <ul>
                    {bullets.map((bullet, index) => (
                      <li key={`${item.id}-bullet-${index}`}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </section>
      )}

      {educationItems.length > 0 && (
        <section className="resume-document__section">
          <h2>Education</h2>

          {educationItems.map((item) => {
            const dateMetadata = [item.startDate, item.endDate]
              .filter(Boolean)
              .join(" · ");

            return (
              <article className="resume-document__entry" key={item.id}>
                <div className="resume-document__entry-heading">
                  {item.qualification && <h3>{item.qualification}</h3>}
                  {dateMetadata && (
                    <span className="resume-document__entry-date">
                      {dateMetadata}
                    </span>
                  )}
                </div>
                {[item.institution, item.location].filter(Boolean).length >
                  0 && (
                  <p className="resume-document__entry-meta">
                    {[item.institution, item.location]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
                {item.details && <p>{item.details}</p>}
              </article>
            );
          })}
        </section>
      )}

      {skillGroups.length > 0 && (
        <section className="resume-document__section">
          <h2>Key Skills</h2>

          {skillGroups.map((group) => (
            <div className="resume-document__skill-group" key={group.id}>
              {group.category && (
                <h3 className="resume-document__skill-category">
                  {group.category}
                </h3>
              )}

              {group.items.length > 0 && (
                <ul className="resume-document__skill-list">
                  {group.items.map((skill, index) => (
                    <li key={`${group.id}-skill-${index}`}>{skill}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {projectItems.length > 0 && (
        <section className="resume-document__section">
          <h2>Projects</h2>

          {projectItems.map((project) => {
            const linkHref = getExternalHref(project.link);

            return (
              <article className="resume-document__entry" key={project.id}>
                <div className="resume-document__entry-heading">
                  {project.name && <h3>{project.name}</h3>}

                  {project.link && linkHref && (
                    <a
                      className="resume-document__entry-link"
                      href={linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View project ↗
                    </a>
                  )}
                </div>

                {project.role && (
                  <p className="resume-document__entry-meta">{project.role}</p>
                )}

                {project.technologies.length > 0 && (
                  <p className="resume-document__entry-meta">
                    Technologies: {project.technologies.join(", ")}
                  </p>
                )}

                {project.link && !linkHref && (
                  <p className="resume-document__entry-meta">{project.link}</p>
                )}

                {project.bullets.length > 0 && (
                  <ul>
                    {project.bullets.map((bullet, index) => (
                      <li key={`${project.id}-bullet-${index}`}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </section>
      )}

      {certificationItems.length > 0 && (
        <section className="resume-document__section">
          <h2>Certifications</h2>

          {certificationItems.map((certification) => {
            const linkHref = getExternalHref(certification.link);

            return (
              <article
                className="resume-document__entry"
                key={certification.id}
              >
                <div className="resume-document__entry-heading">
                  {certification.name && <h3>{certification.name}</h3>}

                  {certification.date && (
                    <span className="resume-document__entry-date">
                      {certification.date}
                    </span>
                  )}
                </div>

                {certification.issuer && (
                  <p className="resume-document__entry-meta">
                    {certification.issuer}
                  </p>
                )}

                {certification.link && linkHref && (
                  <p className="resume-document__entry-link-wrapper">
                    <a
                      className="resume-document__entry-link"
                      href={linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View credential ↗
                    </a>
                  </p>
                )}

                {certification.link && !linkHref && (
                  <p className="resume-document__entry-meta">
                    {certification.link}
                  </p>
                )}
              </article>
            );
          })}
        </section>
      )}
    </article>
  );
}

export default ModernTemplate;
