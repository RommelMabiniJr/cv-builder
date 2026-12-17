# CV: Resume Builder

A lightweight, responsive CV builder that helps users create clean, professional, and ATS-friendly resumes with a live preview and multiple document templates.

Built with React and Vite, the application focuses on a straightforward editing experience, structured resume data, and print-ready output without requiring user accounts or external services.


## Preview

![Resume Builder Application](./docs/screenshots/application-preview.png)

<p align="center">
  <a href="YOUR_DEPLOYED_URL" target="_blank">
    Try Resume Builder
  </a>
</p>


## Features

- **Sample-first experience** – Start with a fully editable professional sample resume or create a blank resume.
- **Live resume preview** – See changes reflected immediately while editing.
- **Multiple templates** – Choose between Modern, Classic, and Minimal resume designs.
- **Structured content editing** – Manage personal information, professional summary, work experience, education, skills, projects, and certifications.
- **ATS-friendly output** – Uses semantic HTML and selectable text rather than image-based resume content.
- **PDF export** – Export resumes through the browser's native print functionality.
- **Responsive interface** – Supports desktop and mobile editing and preview workflows.
- **Print-ready layouts** – Includes print-specific styling for A4 documents, page breaks, and content wrapping.
- **No account required** – Start creating a resume immediately without registration or login.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI and application state |
| JavaScript (ES6+) | Application logic and data handling |
| HTML5 | Semantic document structure |
| CSS3 | Responsive layouts, design system, and print styling |
| Vite | Development server and production build tooling |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/RommelMabiniJr/cv-builder.git
   ```

2. Navigate to the project directory:

   ```bash
   cd cv-builder
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL provided by Vite in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint checks |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build locally |

## Application Architecture

The application follows a feature-oriented structure that separates resume editing, data management, preview rendering, and shared UI components.

```text
src/
├── app/
│   └── App.jsx
│
├── components/
│   ├── layout/
│   └── ui/
│
├── features/
│   ├── resume-editor/
│   │   ├── components/
│   │   └── state/
│   │
│   └── resume-preview/
│       ├── components/
│       ├── templates/
│       └── utils/
│
├── data/
│
├── styles/
│
└── main.jsx
```

### Key Architectural Decisions

**1. Centralized Resume State**

Resume information is managed through React's `useReducer` and a centralized reducer.

This keeps resume updates predictable and provides a consistent way to manage different editing actions.

**2. Separation of Data and Presentation**

Resume content is maintained as structured JavaScript data, independently of the visual templates.

The preview layer consumes the same resume data and renders it through the selected template.

**3. Independent Resume Templates**

Each template is implemented as a separate presentation component:

- Modern
- Classic
- Minimal

A template selection mechanism determines which component renders the current resume without changing its underlying data structure.

**4. Shared Data Preparation**

A dedicated utility prepares resume information for presentation, keeping data filtering and formatting logic outside individual templates.

**5. Native PDF Export**

The application uses the browser's native printing functionality through `window.print()`.

Print-specific CSS controls document sizing, pagination, spacing, and content visibility without introducing an external PDF generation dependency.

## How It Works

1. The application initializes with a sample resume.
2. Users can edit existing information or start with a blank resume.
3. Changes update the centralized resume state.
4. The selected template renders the latest resume data.
5. Users can switch templates without losing their content.
6. The browser's print dialog allows users to save the finished resume as a PDF.

## Data Persistence

Resume data is currently maintained in application memory.

- No account or registration is required.
- No backend or database is used.
- Resume changes are not automatically saved.
- Refreshing or reopening the application restores the original sample resume.

Users should export their resume as a PDF before leaving or refreshing the application.

## Design Approach

The application follows a Neo-Grid Bold visual direction, emphasizing:

- Minimal and structured layouts.
- Strong typography and visual hierarchy.
- High-contrast colors and clear borders.
- Consistent spacing and reusable design tokens.
- Responsive desktop and mobile experiences.

The application interface and resume documents use separate typography and styling systems to ensure that the visual identity of the editor does not interfere with the exported resume.

## Accessibility and Compatibility

The application aims to provide:

- Semantic HTML for document structure.
- Accessible form labels and controls.
- Keyboard-accessible interactions.
- Visible focus indicators.
- Responsive layouts across different screen sizes.
- Selectable resume text for compatibility with document parsing tools.

**Note:** ATS compatibility depends on the receiving system and its parsing rules. The application is designed with ATS-friendly document structure in mind but does not guarantee compatibility with every ATS platform.

## Future Improvements

Potential enhancements include:

- Undo and redo functionality.
- Additional resume templates.
- More resume customization options.
- Automated accessibility and component testing.
- Additional browser and PDF rendering validation.

## License

This project is currently intended as a portfolio and learning project.

A formal open-source license has not yet been specified.