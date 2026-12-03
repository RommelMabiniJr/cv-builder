
import {
  createSampleResume,
} from "../../../data/sampleResume";

import {
  createBlankResume,
  createId,
} from "../../../data/createBlankResume";

import { RESUME_ACTIONS } from "./resumeActions";

const SECTION_NAMES = [
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
];

export function resumeReducer(state, action) {
  switch (action.type) {
    case RESUME_ACTIONS.LOAD_SAMPLE:
      return createSampleResume();

    case RESUME_ACTIONS.START_BLANK:
      return createBlankResume();

    case RESUME_ACTIONS.UPDATE_PERSONAL_INFO:
      return {
        ...state,
        personalInfo: {
          ...state.personalInfo,
          ...action.payload,
        },
      };

    case RESUME_ACTIONS.UPDATE_SUMMARY:
      return {
        ...state,
        summary: action.payload,
      };

    case RESUME_ACTIONS.ADD_SECTION_ITEM: {
      const { section } = action.payload;

      if (!SECTION_NAMES.includes(section)) {
        return state;
      }

      return {
        ...state,
        [section]: [
          ...state[section],
          {
            ...action.payload.item,
            id: action.payload.item?.id ?? createId(),
          },
        ],
      };
    }

    case RESUME_ACTIONS.UPDATE_SECTION_ITEM: {
      const { section, id, updates } = action.payload;

      if (!SECTION_NAMES.includes(section)) {
        return state;
      }

      return {
        ...state,
        [section]: state[section].map((item) =>
          item.id === id
            ? { ...item, ...updates, id: item.id }
            : item
        ),
      };
    }

    case RESUME_ACTIONS.REMOVE_SECTION_ITEM: {
      const { section, id } = action.payload;

      if (!SECTION_NAMES.includes(section)) {
        return state;
      }

      return {
        ...state,
        [section]: state[section].filter(
          (item) => item.id !== id
        ),
      };
    }

    case RESUME_ACTIONS.UPDATE_SETTINGS:
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload,
        },
      };

    default:
      return state;
  }
}
