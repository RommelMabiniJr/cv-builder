import { useReducer, useState } from "react";

import AppHeader from "../components/layout/AppHeader";
import EditorLayout from "../components/layout/EditorLayout";
import FloatingActionMenu from "../components/layout/FloatingActionMenu";

import { resumeReducer } from "../features/resume-editor/state/resumeReducer";
import { RESUME_ACTIONS } from "../features/resume-editor/state/resumeActions";
import { createSampleResume } from "../data/sampleResume";

function App() {
  const [resume, dispatch] = useReducer(
    resumeReducer,
    undefined,
    createSampleResume,
  );

  const [activeWorkspace, setActiveWorkspace] = useState("editor");

  const selectedTemplate = resume.settings?.template || "modern";

  function handleTemplateChange(event) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SETTINGS,
      payload: {
        template: event.target.value,
      },
    });
  }

  function handleStartBlank() {
    const confirmed = window.confirm(
      "Start a blank resume? Your current edits will be lost.",
    );

    if (confirmed) {
      dispatch({ type: RESUME_ACTIONS.START_BLANK });
      setActiveWorkspace("editor");
    }
  }

  function handleLoadSample() {
    const confirmed = window.confirm(
      "Load the original sample resume? Your current edits will be lost.",
    );

    if (confirmed) {
      dispatch({ type: RESUME_ACTIONS.LOAD_SAMPLE });
      setActiveWorkspace("editor");
    }
  }

  return (
    <div className="app-shell">
      <AppHeader
        selectedTemplate={selectedTemplate}
        onTemplateChange={handleTemplateChange}
      />

      <EditorLayout
        resume={resume}
        dispatch={dispatch}
        activeWorkspace={activeWorkspace}
        onWorkspaceChange={setActiveWorkspace}
        selectedTemplate={selectedTemplate}
        onTemplateChange={handleTemplateChange}
        onExportPDF={handleExportPDF}
      />

      <FloatingActionMenu
        onExportPDF={handleExportPDF}
        onLoadSample={handleLoadSample}
        onStartBlank={handleStartBlank}
      />
    </div>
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

export default App;
