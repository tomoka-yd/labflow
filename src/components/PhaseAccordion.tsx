import type { Phase } from "@/types/experiment";
import { useId } from "react";

type PhaseAccordionProps = {
  phase: Phase;
  isOpen: boolean;
  onToggle: () => void;
};

export function PhaseAccordion({
  phase,
  isOpen,
  onToggle,
}: PhaseAccordionProps) {
  const baseId = useId();
  const phaseButtonId = `${baseId}-button`;
  const phasePanelId = `${baseId}-panel`;

  return (
    <div>
      <h5>
        <button
          type="button"
          className="phase-accordion-trigger"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={phasePanelId}
          id={phaseButtonId}
        >
          <span className="phase-accordion-title">{phase.name}</span>
          <span className="accordion-icon" aria-hidden="true"></span>
        </button>
      </h5>
      <div
        id={phasePanelId}
        role="region"
        hidden={!isOpen}
        aria-labelledby={phaseButtonId}
      >
        {phase.memo ? <p>メモ：{phase.memo}</p> : <p>メモ：未記入</p>}
      </div>
    </div>
  );
}
