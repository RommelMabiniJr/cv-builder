import ModernTemplate from "../templates/ModernTemplate";

const TEMPLATE_COMPONENTS = {
  modern: ModernTemplate,
};

function ResumePreview({ resume }) {
  const selectedTemplate = resume.settings?.template || "modern";

  const TemplateComponent =
    TEMPLATE_COMPONENTS[selectedTemplate] || ModernTemplate;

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
        <TemplateComponent resume={resume} />
      </div>
    </section>
  );
}

export default ResumePreview;
