import { useState } from "react";
import { createId } from "../../../data/createBlankResume";
import { RESUME_ACTIONS } from "../state/resumeActions";

import Icon from "../../../components/ui/Icon";
import StickySectionHeader from "./StickySectionHeader";

function ProjectCard({ project, index, dispatch }) {
  const [newTechnology, setNewTechnology] = useState("");

  function updateProject(updates) {
    dispatch({
      type: RESUME_ACTIONS.UPDATE_SECTION_ITEM,
      payload: {
        section: "projects",
        id: project.id,
        updates,
      },
    });
  }

  function addTechnology(event) {
    event.preventDefault();

    const technology = newTechnology.trim();

    if (!technology) return;

    const alreadyExists = project.technologies.some(
      (item) => item.toLowerCase() === technology.toLowerCase(),
    );

    if (alreadyExists) return;

    updateProject({
      technologies: [...project.technologies, technology],
    });

    setNewTechnology("");
  }

  function updateTechnology(technologyIndex, value) {
    updateProject({
      technologies: project.technologies.map((item, itemIndex) =>
        itemIndex === technologyIndex ? value : item,
      ),
    });
  }

  function removeTechnology(technologyIndex) {
    updateProject({
      technologies: project.technologies.filter(
        (_, itemIndex) => itemIndex !== technologyIndex,
      ),
    });
  }

  function updateBullet(bulletIndex, value) {
    updateProject({
      bullets: project.bullets.map((item, itemIndex) =>
        itemIndex === bulletIndex ? value : item,
      ),
    });
  }

  function addBullet() {
    updateProject({
      bullets: [...project.bullets, ""],
    });
  }

  function removeBullet(bulletIndex) {
    updateProject({
      bullets: project.bullets.filter(
        (_, itemIndex) => itemIndex !== bulletIndex,
      ),
    });
  }

  function removeProject() {
    dispatch({
      type: RESUME_ACTIONS.REMOVE_SECTION_ITEM,
      payload: {
        section: "projects",
        id: project.id,
      },
    });
  }

  return (
    <article className="experience-card">
      <div className="experience-card__header">
        <h3>
          {project.name.trim() ||
            `Project ${String(index + 1).padStart(2, "0")}`}
        </h3>

        <button
          type="button"
          className="button button--danger"
          onClick={removeProject}
          aria-label={`Remove project ${index + 1}`}
        >
          <Icon name="trash-2" size={15} />
          Remove project
        </button>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`project-name-${project.id}`}>Project name</label>
          <input
            id={`project-name-${project.id}`}
            value={project.name}
            onChange={(event) => updateProject({ name: event.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor={`project-role-${project.id}`}>Your role</label>
          <input
            id={`project-role-${project.id}`}
            value={project.role}
            onChange={(event) => updateProject({ role: event.target.value })}
          />
        </div>

        <div className="form-field">
          <label htmlFor={`project-link-${project.id}`}>Project URL</label>
          <input
            id={`project-link-${project.id}`}
            type="url"
            value={project.link}
            placeholder="https://example.com"
            onChange={(event) => updateProject({ link: event.target.value })}
          />
        </div>
      </div>

      <div className="skill-list">
        <label>Technologies used</label>

        {project.technologies.map((technology, technologyIndex) => (
          <div
            className="skill-item"
            key={`${project.id}-technology-${technologyIndex}`}
          >
            <input
              aria-label={`Technology ${technologyIndex + 1} for project ${index + 1}`}
              value={technology}
              onChange={(event) =>
                updateTechnology(technologyIndex, event.target.value)
              }
            />

            <button
              type="button"
              className="button button--danger"
              onClick={() => removeTechnology(technologyIndex)}
              aria-label={`Remove ${technology || `technology ${technologyIndex + 1}`}`}
            >
              <Icon name="trash-2" size={15} />
              Remove
            </button>
          </div>
        ))}
      </div>

      <form className="add-skill-form" onSubmit={addTechnology}>
        <div className="form-field">
          <label htmlFor={`new-technology-${project.id}`}>Add technology</label>

          <input
            id={`new-technology-${project.id}`}
            value={newTechnology}
            onChange={(event) => setNewTechnology(event.target.value)}
            placeholder="e.g. React"
          />
        </div>

        <button
          type="submit"
          className="button button--secondary"
          disabled={!newTechnology.trim()}
        >
          + Add technology
        </button>
      </form>

      <div className="project-bullets">
        <div className="experience-card__header">
          <h4>Achievements and descriptions</h4>

          <button
            type="button"
            className="button button--secondary"
            onClick={addBullet}
          >
            + Add bullet
          </button>
        </div>

        {project.bullets.map((bullet, bulletIndex) => (
          <div
            className="skill-item"
            key={`${project.id}-bullet-${bulletIndex}`}
          >
            <input
              aria-label={`Achievement ${bulletIndex + 1} for project ${index + 1}`}
              value={bullet}
              onChange={(event) =>
                updateBullet(bulletIndex, event.target.value)
              }
              placeholder="Describe your contribution or achievement"
            />

            <button
              type="button"
              className="button button--danger"
              onClick={() => removeBullet(bulletIndex)}
              aria-label={`Remove project bullet ${bulletIndex + 1}`}
            >
              <Icon name="trash-2" size={15} />
              Remove
            </button>
          </div>
        ))}
      </div>
    </article>
  );
}

function ProjectsSection({ projects, dispatch }) {
  function addProject() {
    dispatch({
      type: RESUME_ACTIONS.ADD_SECTION_ITEM,
      payload: {
        section: "projects",
        item: {
          id: createId(),
          name: "",
          role: "",
          link: "",
          technologies: [],
          bullets: [],
        },
      },
    });
  }

  return (
    <section className="editor-section" aria-labelledby="projects-heading">
      <StickySectionHeader>
        <div>
          <h2 id="projects-heading">Projects</h2>
          <p className="section-description">
            Showcase projects you've worked on and what you accomplished.
          </p>
        </div>

        <button
          type="button"
          className="button button--secondary"
          onClick={addProject}
        >
          + Add project
        </button>
      </StickySectionHeader>

      {projects.length === 0 ? (
        <p className="empty-state">No projects added yet.</p>
      ) : (
        <div className="experience-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              dispatch={dispatch}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
