import { useEffect, useRef, useState } from "react";

function StickySectionHeader({ children, className = "" }) {
  const headerRef = useRef(null);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const editor = header?.closest(".editor-content");
    const section = header?.closest(".editor-section");

    if (!header || !editor || !section) return;

    let animationFrameId;

    function checkSticky() {
      const editorStyle = window.getComputedStyle(editor);
      const isEditorScrollable = editorStyle.overflowY !== "visible";
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      let rootTop = 0;

      if (isEditorScrollable) {
        // Desktop: editor has its own scroll container.
        rootTop = editor.getBoundingClientRect().top;
      } else if (isMobile) {
        // Mobile: page scrolls beneath the main header and workspace tabs.
        const mobileNav = editor
          .closest(".app-shell")
          ?.querySelector(".mobile-workspace-nav");

        rootTop = mobileNav?.getBoundingClientRect().bottom ?? 0;
      }

      const headerRect = header.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();

      const sticky =
        headerRect.top <= rootTop + 1 &&
        sectionRect.bottom > rootTop + headerRect.height;

      setIsSticky((previous) => (previous === sticky ? previous : sticky));
    }
    
    function handleScroll() {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }

      animationFrameId = requestAnimationFrame(checkSticky);
    }

    editor.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    checkSticky();

    return () => {
      editor.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      ref={headerRef}
      className={["editor-section__header", isSticky && "is-sticky", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}

export default StickySectionHeader;
