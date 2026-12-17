import ModernTemplate from "../templates/ModernTemplate";
import ClassicTemplate from "../templates/ClassicTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";

import Icon from "../../../components/ui/Icon";

const TEMPLATE_COMPONENTS = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
};

function ResumePreview({
  resume,
  isActive = true,
  selectedTemplate,
  onTemplateChange,
}) {
  const TemplateComponent =
    TEMPLATE_COMPONENTS[selectedTemplate] || ModernTemplate;

  const repeatCount = 4;

  return (
    <section
      className={`preview-panel ${isActive ? "is-active" : "is-inactive"}`}
      aria-label="Resume preview"
    >
      <div className="preview-frame" aria-hidden="true">
        <div className="preview-frame__side preview-frame__left">
          {Array.from({ length: repeatCount }, (_, index) => (
            <span key={index}>DOCUMENT PREVIEW</span>
          ))}
        </div>

        <div className="preview-frame__side preview-frame__right">
          {Array.from({ length: repeatCount }, (_, index) => (
            <span key={index}>DOCUMENT PREVIEW</span>
          ))}
        </div>
      </div>

      <div className="preview-content">
        <TemplateComponent resume={resume} />
      </div>
    </section>
  );
}

export default ResumePreview;
