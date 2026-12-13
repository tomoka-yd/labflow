import type { Run } from "@/types/experiment";
import { useId, useState, useEffect, useRef } from "react";
import { PhaseAccordion } from "./PhaseAccordion";
import { phaseNameSchema } from "@/types/experiment";

type RunAccordionProps = {
  run: Run;
  isOpen: boolean;
  onToggle: () => void;
  onAddPhase: (name: string, memo: string) => void;
};

export function RunAccordion({
  run,
  isOpen,
  onToggle,
  onAddPhase,
}: RunAccordionProps) {
  // HTML用のID
  const baseId = useId();
  const runButtonId = `${baseId}-button`;
  const runPanelId = `${baseId}-panel`;
  const phaseNameId = `${baseId}-phase-name`;
  const phaseMemoId = `${baseId}-phase-memo`;

  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>(null);
  const [isAddPhaseFormOpen, setIsAddPhaseFormOpen] = useState(false);

  // 入力値の状態
  const [phaseName, setPhaseName] = useState<string>("");
  const [phaseMemo, setPhaseMemo] = useState<string>("");

  // 実験名がない時のエラー
  const [phaseNameError, setPhaseNameError] = useState<string | null>(null);

  // ===================================
  // Ref
  // ===================================
  // Phase入力欄のRef
  const phaseNameInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isAddPhaseFormOpen) {
      phaseNameInputRef.current?.focus();
    }
  }, [isAddPhaseFormOpen]);

  // Phase追加前のID一覧を参照
  const beforePhaseIdsRef = useRef<Set<string>>(new Set());

  // 新しく追加されたPhaseがあるか
  const isAddingPhaseRef = useRef(false);

  // ===================================
  // イベントハンドラー（キャンセルボタン）
  // ===================================
  function handleAddPhaseCancel() {
    setPhaseName("");
    setPhaseMemo("");
    setIsAddPhaseFormOpen(false);
    setPhaseNameError(null);
  }

  // ===================================
  // イベントハンドラー（編集・保存ボタン）
  // ===================================
  function handleAddPhase() {
    const result = phaseNameSchema.safeParse(phaseName);
    if (!result.success) {
      setPhaseNameError(result.error.issues[0]?.message ?? null);
      return;
    }

    // Phase追加前のID一覧を保存
    beforePhaseIdsRef.current = new Set(run.phases.map((phase) => phase.id));
    isAddingPhaseRef.current = true;

    // Phase追加
    onAddPhase(phaseName.trim(), phaseMemo.trim());

    // 初期化
    setPhaseName("");
    setPhaseMemo("");
    setPhaseNameError(null);
    setIsAddPhaseFormOpen(false);
  }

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
        {run.memo ? <p>メモ：{run.memo}</p> : <p>メモ：未記入</p>}
        <div className="phase-head">
          <p>Phase一覧</p>
          <button
            type="button"
            className="add-phase-button"
            onClick={() => setIsAddPhaseFormOpen(true)}
          >
            + Phaseを追加
          </button>
        </div>
        {run.phases.length === 0 ? (
          <p>Phaseはまだありません</p>
        ) : (
          run.phases.map((phase) => (
            <PhaseAccordion
              key={phase.id}
              phase={phase}
              isOpen={selectedPhaseId === phase.id}
              onToggle={() => {
                setSelectedPhaseId((prev) =>
                  prev === phase.id ? null : phase.id,
                );
              }}
            />
          ))
        )}
        {/* Phase追加フォーム */}
        {isAddPhaseFormOpen && (
          <div>
            <label htmlFor={phaseNameId}>Phase名:</label>
            <input
              ref={phaseNameInputRef}
              type="text"
              name="phase-name"
              id={phaseNameId}
              value={phaseName}
              onChange={(e) => {
                setPhaseName(e.target.value);
              }}
            />
            {phaseNameError && <p role="alert">{phaseNameError}</p>}
            <label htmlFor={phaseMemoId}>メモ:</label>
            <textarea
              name="phase-memo"
              id={phaseMemoId}
              value={phaseMemo}
              onChange={(e) => {
                setPhaseMemo(e.target.value);
              }}
            />

            <button
              type="button"
              className="cancel-button"
              onClick={handleAddPhaseCancel}
            >
              キャンセル
            </button>
            <button
              type="button"
              className="create-button"
              onClick={handleAddPhase}
            >
              追加する
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
