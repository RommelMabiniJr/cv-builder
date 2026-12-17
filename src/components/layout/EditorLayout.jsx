import ResumeEditor from "../../features/resume-editor/components/ResumeEditor";
import ResumePreview from "../../features/resume-preview/components/ResumePreview";

function EditorLayout({
  resume,
  dispatch,
  activeWorkspace,
  onWorkspaceChange,
  selectedTemplate,
  onTemplateChange,
  onExportPDF,
}) {
  const isEditorActive = activeWorkspace === "editor";
  const isPreviewActive = activeWorkspace === "preview";

  return (
    <main className="editor-layout">
      <nav className="mobile-workspace-nav" aria-label="Resume workspace">
        <button
          type="button"
          className={`mobile-workspace-nav__tab editor-tab ${
            isEditorActive ? "is-active" : ""
          }`}
          aria-current={isEditorActive ? "page" : undefined}
          onClick={() => onWorkspaceChange("editor")}
        >
          Edit
        </button>

        <button
          type="button"
          className={`mobile-workspace-nav__tab preview-tab ${
            isPreviewActive ? "is-active" : ""
          }`}
          aria-current={isPreviewActive ? "page" : undefined}
          onClick={() => onWorkspaceChange("preview")}
        >
          Preview
        </button>
      </nav>

      <ResumeEditor
        resume={resume}
        dispatch={dispatch}
        isActive={activeWorkspace === "editor"}
      />

      <ResumePreview
        resume={resume}
        isActive={isPreviewActive}
        selectedTemplate={selectedTemplate}
        onTemplateChange={onTemplateChange}
      />
    </main>
  );
}

export default EditorLayout;
