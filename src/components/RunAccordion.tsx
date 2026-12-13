import type { Run } from "@/types/experiment";
import { useId } from "react";

type RunAccordionProps = {
  run: Run;
  isOpen: boolean;
  onToggle: () => void;
};

export function RunAccordion({ run, isOpen, onToggle }: RunAccordionProps) {
  const baseId = useId();
  const runButtonId = `${baseId}-button`;
  const runPanelId = `${baseId}-panel`;

  return (
    <div>
      <h4>
        <button
          type="button"
          className="run-accordion-trigger"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={runPanelId}
          id={runButtonId}
        >
          <span className="run-accordion-title">{run.name}</span>
          <span className="accordion-icon" aria-hidden="true"></span>
        </button>
      </h4>
      <div
        id={runPanelId}
        role="region"
        hidden={!isOpen}
        aria-labelledby={runButtonId}
      >
        <p>{run.memo}</p>
      </div>
    </div>
  );
}
