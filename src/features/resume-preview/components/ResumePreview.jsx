import ModernTemplate from "../templates/ModernTemplate";
import ClassicTemplate from "../templates/ClassicTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";

import { RESUME_ACTIONS } from "../../resume-editor/state/resumeActions";

const TEMPLATE_COMPONENTS = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate
};

function ResumePreview({ resume, dispatch }) {
  const selectedTemplate = resume.settings?.template || "modern";

  const TemplateComponent =
    TEMPLATE_COMPONENTS[selectedTemplate] || ModernTemplate;

  function handleTemplateChange(event) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SETTINGS,
      payload: {
        template: event.target.value,
      },
    });
  }

  return (
    <section className="preview-panel" aria-labelledby="preview-heading">
      <div className="panel-heading">
        <div>
          <h2 id="preview-heading">Live preview</h2>
          <p>Your document updates as you edit.</p>
        </div>

        <div className="preview-toolbar">
          <label htmlFor="template-select">Template</label>

          <select
            id="template-select"
            value={selectedTemplate}
            onChange={handleTemplateChange}
          >
            <option value="modern">Modern</option>
            <option value="classic">Classic</option>
            <option value="minimal">Minimal</option>
          </select>

          <button
            type="button"
            className="button button--primary"
            onClick={handleExportPDF}
          >
            Export PDF
          </button>

          {/* <span className="preview-label">A4 document</span> */}
        </div>
      </div>

      <div className="preview-content">
        <TemplateComponent resume={resume} />
      </div>
    </section>
  );
}

async function handleExportPDF() {
  try {
    await document.fonts.ready;
    window.print();
  } catch (error) {
    console.error("Unable to prepare fonts for PDF export:", error);
    window.print();
  }
}

export default ResumePreview;
