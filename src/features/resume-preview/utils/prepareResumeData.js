export function prepareResumeData(resume) {
  const personalInfo = resume.personalInfo ?? {};

  const experienceItems = (resume.experience ?? []).filter((item) =>
    [
      item.position,
      item.company,
      item.location,
      item.startDate,
      item.endDate,
      item.isCurrent,
      ...(item.bullets ?? []),
    ].some(Boolean),
  );

  const educationItems = (resume.education ?? []).filter((item) =>
    [
      item.qualification,
      item.institution,
      item.location,
      item.startDate,
      item.endDate,
      item.details,
    ].some(Boolean),
  );

  const skillGroups = (resume.skills ?? [])
    .map((group) => ({
      ...group,
      items: (group.items ?? []).filter(
        (skill) => typeof skill === "string" && skill.trim(),
      ),
    }))
    .filter((group) => group.category || group.items.length > 0);

  const projectItems = (resume.projects ?? [])
    .map((project) => ({
      ...project,
      technologies: (project.technologies ?? []).filter(Boolean),
      bullets: (project.bullets ?? []).filter(Boolean),
    }))
    .filter((project) =>
      [
        project.name,
        project.role,
        project.link,
        ...project.technologies,
        ...project.bullets,
      ].some(Boolean),
    );

  const certificationItems = (resume.certifications ?? []).filter((item) =>
    [item.name, item.issuer, item.date, item.link].some(Boolean),
  );

  const contactItems = [
    personalInfo.email && {
      label: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    personalInfo.phone && { label: personalInfo.phone },
    personalInfo.location && { label: personalInfo.location },
    personalInfo.website && {
      label: personalInfo.website,
      href: getExternalHref(personalInfo.website),
    },
    personalInfo.linkedin && {
      label: personalInfo.linkedin,
      href: getExternalHref(personalInfo.linkedin),
    },
  ].filter(Boolean);

  // Shared filtering and data preparation
  return {
    experienceItems,
    educationItems,
    skillGroups,
    projectItems,
    certificationItems,
    contactItems,
  };
}

export function getExternalHref(value) {
  if (!value) return "";

  const trimmedValue = value.trim();

  if (/^https?:\/\//i.test(trimmedValue)) {
    return trimmedValue;
  }

  if (/^[a-z][a-z\d+.-]*:/i.test(trimmedValue)) {
    return "";
  }

  return `https://${trimmedValue}`;
}