import ResumeEditor from "../../features/resume-editor/components/ResumeEditor";
import ResumePreview from "../../features/resume-preview/components/ResumePreview";

function EditorLayout({
  resume,
  dispatch,
  activeWorkspace,
  onWorkspaceChange,
  selectedTemplate,
}) {
  const isEditorActive = activeWorkspace === "editor";
  const isPreviewActive = activeWorkspace === "preview";

  return (
    <main className="editor-layout">
      <div
        className="mobile-workspace-nav"
        role="group"
        aria-label="Resume workspace"
      >
        <button
          type="button"
          className={`mobile-workspace-nav__tab editor-tab ${
            isEditorActive ? "is-active" : ""
          }`}
          aria-pressed={isEditorActive}
          onClick={() => onWorkspaceChange("editor")}
        >
          Edit
        </button>

        <button
          type="button"
          className={`mobile-workspace-nav__tab preview-tab ${
            isPreviewActive ? "is-active" : ""
          }`}
          aria-pressed={isPreviewActive}
          onClick={() => onWorkspaceChange("preview")}
        >
          Preview
        </button>
      </div>

      <ResumeEditor
        resume={resume}
        dispatch={dispatch}
        isActive={activeWorkspace === "editor"}
      />

      <ResumePreview
        resume={resume}
        isActive={isPreviewActive}
        selectedTemplate={selectedTemplate}
      />
    </main>
  );
}

export default EditorLayout;
