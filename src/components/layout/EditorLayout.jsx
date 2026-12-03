import ResumeEditor from "../../features/resume-editor/components/ResumeEditor";
import ResumePreview from "../../features/resume-preview/components/ResumePreview";

function EditorLayout({ resume }) {
  return (
    <main className="editor-layout">
      <ResumeEditor resume={resume} />
      <ResumePreview resume={resume} />
    </main>
  );
}

export default EditorLayout;
