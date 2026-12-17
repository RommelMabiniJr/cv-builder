const ICONS = {
  "file-down": (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M12 12v6" />
      <path d="m9 15 3 3 3-3" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" strokeWidth="2.8" />
      <path d="M5 12h14" strokeWidth="2.8" />
    </>
  ),
  empty: (
    <>
      {/* Top corners */}
      <path d="M5.5 2H3.5A1.5 1.5 0 0 0 2 3.5v2" />
      <path d="M18.5 2h2A1.5 1.5 0 0 1 22 3.5v2" />

      {/* Bottom corners */}
      <path d="M2 18.5v2A1.5 1.5 0 0 0 3.5 22h2" />
      <path d="M22 18.5v2a1.5 1.5 0 0 1-1.5 1.5h-2" />

      {/* Center markers */}
      <path d="M9.5 2h5" />
      <path d="M9.5 22h5" />
      <path d="M2 9.5v5" />
      <path d="M22 9.5v5" />
    </>
  ),
  "trash-2": (
    <>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="m19 6-1 14H6L5 6" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="1" />
      <path d="M8 7V4h8v3" />
      <path d="M3 12h18" />
      <path d="M10 12v2h4v-2" />
    </>
  ),
  "download": (
    <>
      {/* Downward arrow */}
      <path d="M12 3v12" strokeWidth="2.6" />
      <path d="m7 10 5 5 5-5" strokeWidth="2.6" />

      {/* Receiving tray */}
      <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" strokeWidth="2.6" />
    </>
  ),
  "folder-open": (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M3 10h18" />
    </>
  ),
  x: (
    <>
      <path d="m18 6-12 12" strokeWidth="2.8" />
      <path d="m6 6 12 12" strokeWidth="2.8" />
    </>
  ),
};


function Icon({ name, size = 18, strokeWidth = 1.8, className = "" }) {
  const icon = ICONS[name];

  if (!icon) {
    console.warn(`Icon "${name}" was not found.`);
    return null;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {icon}
    </svg>
  );
}


export default Icon;
