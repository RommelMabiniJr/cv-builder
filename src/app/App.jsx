import { useReducer } from "react";

import AppHeader from "../components/layout/AppHeader";
import EditorLayout from "../components/layout/EditorLayout";

import { resumeReducer } from "../features/resume-editor/state/resumeReducer";
import { RESUME_ACTIONS } from "../features/resume-editor/state/resumeActions";
import { createSampleResume } from "../data/sampleResume";

import "../styles/editor.css";

function App() {
  const [resume, dispatch] = useReducer(
    resumeReducer,
    undefined,
    createSampleResume,
  );

  function handleStartBlank() {
    const confirmed = window.confirm(
      "Start a blank resume? Your current edits will be lost.",
    );

    if (confirmed) {
      dispatch({ type: RESUME_ACTIONS.START_BLANK });
    }
  }

  function handleLoadSample() {
    const confirmed = window.confirm(
      "Load the original sample resume? Your current edits will be lost.",
    );

    if (confirmed) {
      dispatch({ type: RESUME_ACTIONS.LOAD_SAMPLE });
    }
  }

  return (
    <div className="app-shell">
      <AppHeader
        onStartBlank={handleStartBlank}
        onLoadSample={handleLoadSample}
      />

      <EditorLayout resume={resume} dispatch={dispatch}/>
    </div>
  );
}

export default App;
