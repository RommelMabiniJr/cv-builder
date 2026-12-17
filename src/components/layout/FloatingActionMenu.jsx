import { useEffect, useRef, useState } from "react";

import Icon from "../ui/Icon";

function FloatingActionMenu({ onExportPDF, onLoadSample, onStartBlank }) {
  const [isOpen, setIsOpen] = useState(true);
  const hoverTimeout = useRef(null);
  const triggerRef = useRef(null);

  function clearHoverTimeout() {
    if (hoverTimeout.current) {
      clearTimeout(hoverTimeout.current);
      hoverTimeout.current = null;
    }
  }

  function openWithDelay() {
    clearHoverTimeout();

    hoverTimeout.current = setTimeout(() => {
      setIsOpen(true);
    }, 300);
  }

  function closeWithDelay() {
    clearHoverTimeout();

    hoverTimeout.current = setTimeout(() => {
      setIsOpen(false);
    }, 250);
  }

  function handlePointerEnter(event) {
    if (event.pointerType === "mouse") {
      openWithDelay();
    }
  }

  function handlePointerLeave(event) {
    if (event.pointerType === "mouse") {
      closeWithDelay();
    }
  }

  function handleToggle() {
    clearHoverTimeout();
    setIsOpen((current) => !current);
  }

  function handleAction(action) {
    clearHoverTimeout();
    setIsOpen(false);
    triggerRef.current?.focus();
    action();
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && isOpen) {
        clearHoverTimeout();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      clearHoverTimeout();
    };
  }, [isOpen]);

  const actions = [
    {
      id: "export",
      label: "Export PDF",
      icon: "download",
      callback: onExportPDF,
    },
    {
      id: "sample",
      label: "Load Sample",
      icon: "folder-open",
      callback: onLoadSample,
    },
    {
      id: "blank",
      label: "Start Blank",
      icon: "empty",
      callback: onStartBlank,
    },
  ];

  return (
    <div
      className={`floating-actions ${isOpen ? "is-open" : ""}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <div
        id="floating-actions-menu"
        className="floating-actions__menu"
        role="group"
        aria-label="Resume actions"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        {actions.map((action) => (
          <div
            key={action.id}
            className={`floating-actions__item floating-actions__item--${action.id}`}
          >
            <span className="floating-actions__label">{action.label}</span>

            <button
              type="button"
              className="floating-actions__icon"
              aria-label={action.label}
              onClick={() => handleAction(action.callback)}
              tabIndex={isOpen ? 0 : -1}
            >
              <Icon name={action.icon} size={20} />
            </button>
          </div>
        ))}
      </div>

      <button
        ref={triggerRef}
        type="button"
        className="floating-actions__trigger"
        aria-label={isOpen ? "Close resume actions" : "Open resume actions"}
        aria-expanded={isOpen}
        aria-controls="floating-actions-menu"
        onClick={handleToggle}
      >
        <Icon name={isOpen ? "x" : "plus"} size={24} />
      </button>
    </div>
  );
}

export default FloatingActionMenu;
