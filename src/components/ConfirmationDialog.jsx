import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

import "./ConfirmationDialog.css";

const focusableSelector =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function ConfirmationDialog({
  title,
  description,
  children,
  confirmLabel = "Confirm",
  onConfirm,
  onCancel,
  returnFocusRef,
  fallbackFocusRef,
}) {
  const titleId = useId();
  const descriptionId = useId();
  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    const previousFocus = returnFocusRef?.current || document.activeElement;
    const fallbackFocus = fallbackFocusRef?.current;
    const previousBodyOverflow = document.body.style.overflow;
    const previousPageOverflow = document.documentElement.style.overflow;
    const background = Array.from(document.body.children)
      .filter((element) => element !== backdrop)
      .map((element) => ({
        element,
        inert: element.getAttribute("inert"),
        ariaHidden: element.getAttribute("aria-hidden"),
      }));

    // The portal keeps this dialog outside animated or transformed page wrappers.
    cancelRef.current?.focus();
    background.forEach(({ element }) => {
      element.setAttribute("inert", "");
      element.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    function getFocusableElements() {
      return Array.from(dialog.querySelectorAll(focusableSelector)).filter(
        (element) => !element.closest('[hidden], [inert], [aria-hidden="true"]')
      );
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onCancel();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      const first = focusableElements[0];
      const last = focusableElements.at(-1);
      const isOnControl = focusableElements.includes(document.activeElement);

      if (!first) {
        event.preventDefault();
        dialog.focus();
      } else if (event.shiftKey && (!isOnControl || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!isOnControl || document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      }
    }

    function keepFocusInDialog(event) {
      if (!dialog.contains(event.target)) cancelRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", keepFocusInDialog);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", keepFocusInDialog);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousPageOverflow;
      background.forEach(({ element, inert, ariaHidden }) => {
        if (inert === null) element.removeAttribute("inert");
        else element.setAttribute("inert", inert);
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      });

      // Confirming a removal can also remove the button that opened the dialog.
      const focusTarget = previousFocus?.isConnected
        ? previousFocus
        : fallbackFocus?.isConnected
          ? fallbackFocus
          : null;
      focusTarget?.focus({ preventScroll: true });
    };
  }, [onCancel, returnFocusRef, fallbackFocusRef]);

  return createPortal(
    <div className="confirmation-dialog-backdrop" ref={backdropRef}>
      <section
        className="confirmation-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
      >
        <h2 id={titleId}>{title}</h2>
        <div id={descriptionId} className="confirmation-dialog-description">
          <p>{description}</p>
          {children}
        </div>
        <div className="confirmation-dialog-actions">
          <button
            ref={cancelRef}
            type="button"
            className="button-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="button-danger"
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </section>
    </div>,
    document.body
  );
}

export default ConfirmationDialog;
