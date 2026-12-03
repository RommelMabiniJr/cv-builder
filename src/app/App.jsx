import { useReducer } from "react";

import { resumeReducer } from "../features/resume-editor/state/resumeReducer";
import { createSampleResume } from "../data/sampleResume";

function App() {
  const [resume, dispatch] = useReducer(
    resumeReducer,
    undefined,
    createSampleResume,
  );

  return (
    <main>
      <h1>CV Builder</h1>

      <p>{resume.personalInfo.fullName}</p>
      <p>{resume.personalInfo.jobTitle}</p>

      <button onClick={() => dispatch({ type: "resume/startBlank" })}>
        Start blank
      </button>

      <button onClick={() => dispatch({ type: "resume/loadSample" })}>
        Load sample
      </button>
    </main>
  );
}

export default App;
