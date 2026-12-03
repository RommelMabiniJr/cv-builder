
export function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  // Fallback for environments without crypto.randomUUID().
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createBlankResume() {
  return {
    personalInfo: {
      fullName: "",
      jobTitle: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
    },

    summary: "",

    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],

    settings: {
      template: "modern",
      accentColor: "#2563eb",
    },
  };
}
