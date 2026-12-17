import { RESUME_ACTIONS } from "../state/resumeActions";
import StickySectionHeader from "./StickySectionHeader";

const fields = [
  { name: "fullName", label: "Full name", type: "text", autocomplete: "name" },
  {
    name: "jobTitle",
    label: "Professional title",
    type: "text",
    autocomplete: "organization-title",
  },
  { name: "email", label: "Email", type: "email", autocomplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autocomplete: "tel" },
  {
    name: "location",
    label: "Location",
    type: "text",
    autocomplete: "address-level2",
  },
  { name: "website", label: "Website", type: "text" },
  { name: "linkedin", label: "LinkedIn", type: "text" },
];

function PersonalInfoForm({ personalInfo, dispatch }) {
  function handleChange(event) {
    const { name, value } = event.target;

    dispatch({
      type: RESUME_ACTIONS.UPDATE_PERSONAL_INFO,
      payload: { [name]: value },
    });
  }

  return (
    <section className="editor-section" aria-labelledby="personal-info-heading">
      <StickySectionHeader>
        <h2 id="personal-info-heading">Personal information</h2>
      </StickySectionHeader>

      <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
        {fields.map((field) => (
          <div className="form-field" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={field.autocomplete}
              value={personalInfo[field.name] ?? ""}
              onChange={handleChange}
            />
          </div>
        ))}
      </form>
    </section>
  );
}

export default PersonalInfoForm;
