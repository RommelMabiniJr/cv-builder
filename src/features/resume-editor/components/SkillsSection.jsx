import { useState } from "react";
import { createId } from "../../../data/createBlankResume";
import { RESUME_ACTIONS } from "../state/resumeActions";

import StickySectionHeader from "./StickySectionHeader";

import Icon from "../../../components/ui/Icon";

function SkillCategoryCard({ category, index, dispatch }) {
  const [newSkill, setNewSkill] = useState("");

  function updateCategory(updates) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SECTION_ITEM,
      payload: {
        section: "skills",
        id: category.id,
        updates,
      },
    });
  }

  function addSkill(event) {
    event.preventDefault();

    const skill = newSkill.trim();

    if (!skill) return;

    const alreadyExists = category.items.some(
      (item) => item.toLowerCase() === skill.toLowerCase(),
    );

    if (alreadyExists) return;

    updateCategory({
      items: [skill, ...category.items],
    });

    setNewSkill("");
  }

  function updateSkill(skillIndex, value) {
    const updatedItems = category.items.map((item, itemIndex) =>
      itemIndex === skillIndex ? value : item,
    );

    updateCategory({ items: updatedItems });
  }

  function removeSkill(skillIndex) {
    updateCategory({
      items: category.items.filter((_, itemIndex) => itemIndex !== skillIndex),
    });
  }

  function removeCategory() {
    dispatch({
      type: RESUME_ACTIONS.REMOVE_SECTION_ITEM,
      payload: {
        section: "skills",
        id: category.id,
      },
    });
  }

  return (
    <article className="experience-card">
      <div className="experience-card__header">
        <h3>
          {category.category.trim() ||
            `Category ${String(index + 1).padStart(2, "0")}`}
        </h3>

        <button
          type="button"
          className="button button--danger"
          onClick={removeCategory}
          aria-label={`Remove skill category ${index + 1}`}
        >
          <Icon name="trash-2" size={15} />
          Remove category
        </button>
      </div>

      <div className="form-field">
        <label htmlFor={`skill-category-${category.id}`}>Category name</label>

        <input
          id={`skill-category-${category.id}`}
          value={category.category}
          placeholder="e.g. Frontend Development"
          onChange={(event) => updateCategory({ category: event.target.value })}
        />
      </div>

      <div className="skill-list">
        <label>Skills</label>

        {category.items.map((skill, skillIndex) => (
          <div className="skill-item" key={`${category.id}-${skillIndex}`}>
            <input
              aria-label={`Skill ${skillIndex + 1} in category ${index + 1}`}
              value={skill}
              onChange={(event) => updateSkill(skillIndex, event.target.value)}
            />

            <button
              type="button"
              className="button button--danger"
              onClick={() => removeSkill(skillIndex)}
              aria-label={`Remove ${skill || `skill ${skillIndex + 1}`}`}
            >
              <Icon name="trash-2" size={15} />
              Remove
            </button>
          </div>
        ))}
      </div>

      <form className="add-skill-form" onSubmit={addSkill}>
        <div className="form-field">
          <label htmlFor={`new-skill-${category.id}`}>Add a skill</label>

          <input
            id={`new-skill-${category.id}`}
            value={newSkill}
            onChange={(event) => setNewSkill(event.target.value)}
            placeholder="e.g. React"
          />
        </div>

        <button
          type="submit"
          className="button button--secondary"
          disabled={!newSkill.trim()}
        >
          + Add skill
        </button>
      </form>
    </article>
  );
}

function SkillsSection({ skills, dispatch }) {
  function addCategory() {
    dispatch({
      type: RESUME_ACTIONS.ADD_SECTION_ITEM,
      payload: {
        section: "skills",
        item: {
          id: createId(),
          category: "",
          items: [],
        },
      },
    });
  }

  return (
    <section className="editor-section" aria-labelledby="skills-heading">
      <StickySectionHeader>
        <div>
          <h2 id="skills-heading">Skills</h2>
          <p className="section-description">
            Organize your technical and professional skills into groups.
          </p>
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={addCategory}
        >
          + Add category
        </button>
      </StickySectionHeader>

      {skills.length === 0 ? (
        <p className="empty-state">No skill categories added yet.</p>
      ) : (
        <div className="experience-list">
          {skills.map((category, index) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              index={index}
              dispatch={dispatch}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default SkillsSection;
