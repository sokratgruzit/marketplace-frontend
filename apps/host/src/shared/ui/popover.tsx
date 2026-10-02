import { useState, useEffect, useRef, ReactNode } from "react";

interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Shared Low-Level Presentation UI Component.
 * Purely handles structural floating layers, absolute coordinate anchors, and outside click closures.
 */
export const Popover = ({
  trigger,
  children,
  className = "",
}: PopoverProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isOpen]);

  return (
    <div ref={popoverRef} className="relative inline-block">
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className="cursor-pointer select-none"
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          className={`absolute right-0 mt-2 bg-white border border-stone-200 rounded-xl shadow-xl z-50 animate-in fade-in slide-in-from-top-1 duration-150 ${className}`}
        >
          <div onClick={() => setIsOpen(false)}>{children}</div>
        </div>
      )}
    </div>
  );
};
