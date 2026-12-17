import PersonalInfoForm from "./PersonalInfoForm";
import ProfessionalSummaryForm from "./ProfessionalSummaryForm";
import ExperienceSection from "./ExperienceSection";
import EducationSection from "./EducationSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import CertificationsSection from "./CertificationsSection";

function ResumeEditor({ resume, dispatch, isActive = true }) {
  return (
    <section
      className={`editor-panel ${isActive ? "is-active" : "is-inactive"}`}
      aria-label="Resume editor"
    >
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
