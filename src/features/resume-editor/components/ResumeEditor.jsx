import PersonalInfoForm from "./PersonalInfoForm";
import ProfessionalSummaryForm from "./ProfessionalSummaryForm";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import CertificationsSection from "./CertificationsSection";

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

        <EducationSection education={resume.education} dispatch={dispatch} />

        <SkillsSection skills={resume.skills} dispatch={dispatch} />

        <ProjectsSection projects={resume.projects} dispatch={dispatch} />

        <CertificationsSection
          certifications={resume.certifications}
          dispatch={dispatch}
        />
      </div>
    </section>
  );
}

export default ResumeEditor;
