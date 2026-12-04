import PersonalInfoForm from "./PersonalInfoForm";
import ProfessionalSummaryForm from "./ProfessionalSummaryForm";
import ExperienceSection from "./ExperienceSection";

function ResumeEditor({ resume, dispatch }) {
  return (
    <section className="editor-panel" aria-labelledby="editor-heading">
      <div className="panel-heading">
        <div>
          <h1 id="editor-heading">Your resume</h1>
          <p>Edit your information and build your CV.</p>
        </div>
      </div>

      <div className="editor-content">
        <PersonalInfoForm
          personalInfo={resume.personalInfo}
          dispatch={dispatch}
        />

        <ProfessionalSummaryForm summary={resume.summary} dispatch={dispatch} />

        <ExperienceSection
          experiences={resume.experience}
          dispatch={dispatch}
        />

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
