function ResumeEditor({ resume }) {
  const { personalInfo } = resume;

  return (
    <section className="editor-panel" aria-labelledby="editor-heading">
      <div className="panel-heading">
        <div>
          <h1 id="editor-heading">Your resume</h1>
          <p>Edit your information and build your CV.</p>
        </div>
      </div>

      <div className="editor-content">
        <section className="editor-section">
          <h2>Personal information</h2>

          <p>{personalInfo.fullName || "Your name will appear here"}</p>

          <p>{personalInfo.jobTitle || "Your professional title"}</p>
        </section>

        <section className="editor-section">
          <h2>Professional summary</h2>
          <p>
            {resume.summary || "Your professional summary will appear here."}
          </p>
        </section>

        <section className="editor-section">
          <h2>Experience</h2>
          <p>{resume.experience.length} work experience entries</p>
        </section>

        <section className="editor-section">
          <h2>Education</h2>
          <p>{resume.education.length} education entries</p>
        </section>

        <section className="editor-section">
          <h2>Skills</h2>
          <p>{resume.skills.length} skill groups</p>
        </section>

        <section className="editor-section">
          <h2>Projects</h2>
          <p>{resume.projects.length} project entries</p>
        </section>

        <section className="editor-section">
          <h2>Certifications</h2>
          <p>{resume.certifications.length} certifications</p>
        </section>
      </div>
    </section>
  );
}

export default ResumeEditor;
