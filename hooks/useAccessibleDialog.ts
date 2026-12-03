import { useEffect, useRef } from "react";

const focusableSelector =
  'button:not([disabled]):not([tabindex="-1"]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

type AccessibleDialogOptions = {
  initialFocusSelector?: string;
  onEscape?: () => void;
};

export function useAccessibleDialog<T extends HTMLElement>(
  isOpen: boolean,
  { initialFocusSelector, onEscape }: AccessibleDialogOptions = {},
) {
  const dialogRef = useRef<T | null>(null);
  const onEscapeRef = useRef(onEscape);

  useEffect(() => {
    onEscapeRef.current = onEscape;
  }, [onEscape]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    window.requestAnimationFrame(() => {
      const initialFocus = initialFocusSelector
        ? dialog?.querySelector<HTMLElement>(initialFocusSelector)
        : dialog?.querySelector<HTMLElement>(focusableSelector);
      initialFocus?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onEscapeRef.current?.();
        return;
      }

      if (event.key !== "Tab" || !dialog) {
        return;
      }

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => !element.hasAttribute("disabled"));
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [initialFocusSelector, isOpen]);

  return dialogRef;
}
