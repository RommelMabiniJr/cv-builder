import ResumeEditor from "../../features/resume-editor/components/ResumeEditor";
import ResumePreview from "../../features/resume-preview/components/ResumePreview";

function EditorLayout({ resume, dispatch }) {
  return (
    <main className="editor-layout">
      <ResumeEditor resume={resume} dispatch={dispatch} />
      <ResumePreview resume={resume} dispatch={dispatch} />
    </main>
  );
}

export default EditorLayout;