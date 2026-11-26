import { statusLabels } from "@/constants/experiment";
import type { Run, Step } from "@/types/experiment";
import { phaseNameSchema, stepNameSchema } from "@/types/experiment";
import type { StepFormValues, StepEditFormValues } from "@/types/experiment";
import { useRef, useEffect, useState } from "react";

type RunDetailPanelProps = {
  run: Run;
  onClose: () => void;
  onAddPhase: (name: string, memo: string) => void;
  onAddStep: (phaseId: string, stepInput: StepFormValues) => void;
  onUpdateStep: (phaseId: string, updatedStep: Step) => void;
};

export function RunDetailPanel({
  run,
  onClose,
  onAddPhase,
  onAddStep,
  onUpdateStep,
}: RunDetailPanelProps) {
  const [isAddPhaseFormOpen, setIsAddPhaseFormOpen] = useState(false);
  // 入力値の状態
  const [phaseName, setPhaseName] = useState<string>("");
  const [phaseMemo, setPhaseMemo] = useState<string>("");

  // 実験名がない時のエラー
  const [phaseNameError, setPhaseNameError] = useState<string | null>(null);
  const [stepNameError, setStepNameError] = useState<string | null>(null);
  const [stepEditNameError, setStepEditNameError] = useState<string | null>(
    null,
  );

  // 追加するPhaseID
  const [addingPhaseId, setAddingPhaseId] = useState<string | null>(null);

  // Step編集時のPhaseID
  const [editingPhaseId, setEditingPhaseId] = useState<string | null>(null);

  // Step編集時のStepID
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);

  // step初期値
  const initialStepForm: StepFormValues = {
    name: "",
    type: "event",
    plannedDate: "",
    plannedStartDate: "",
    plannedEndDate: "",
    memo: "",
  };

  // step作成
  const [stepForm, setStepForm] = useState<StepFormValues>(initialStepForm);

  // 編集するPhase
  const selectedPhase = run.phases.find((phase) => phase.id === editingPhaseId);
  // 編集するStep
  const selectedStep = selectedPhase?.steps.find(
    (step) => step.id === selectedStepId,
  );

  // Step編集画面初期値（選択中のStep情報）
  const stepCurrentValues: StepEditFormValues = {
    name: "",
    type: "event",
    memo: "",
    plannedDate: "",
    actualDate: "",
  };

  // Step編集フォームState
  const [stepEditForm, setStepEditForm] =
    useState<StepEditFormValues>(stepCurrentValues);

  // ===================================
  // Ref
  // ===================================
  // dialogを参照する
  const runDetailPanelRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = runDetailPanelRef.current;
    // ↓ <dialog>を参照できなかったら処理を終了
    if (!dialog) return;
    // ↓ モーダルとして開く
    dialog.showModal();
    // ↓ クリーンアップ時（アンマウント時）に閉じる
    return () => {
      dialog.close();
    };
  }, []);

  // Phase追加前のID一覧を参照
  const beforePhaseIdsRef = useRef<Set<string>>(new Set());

  // 新しく追加されたPhaseがあるか
  const isAddingPhaseRef = useRef(false);

  // Phase入力欄のRef
  const phaseNameInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isAddPhaseFormOpen) {
      phaseNameInputRef.current?.focus();
    }
  }, [isAddPhaseFormOpen]);

  // Step追加ボタンをphase.idとボタンのセットで参照
  const addStepButtonRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  useEffect(() => {
    if (!isAddingPhaseRef.current) return;
    // 追加前のID一覧を取得
    const beforePhaseIds = beforePhaseIdsRef.current;
    // 追加前には存在しなかったPhaseを探す
    const newPhase = run.phases.find((phase) => !beforePhaseIds.has(phase.id));
    // 新しいPhaseが見つからなければ終了
    if (!newPhase) return;
    // Step追加ボタンにフォーカス
    addStepButtonRef.current.get(newPhase.id)?.focus();

    isAddingPhaseRef.current = false;
  }, [run.phases]);

  // Step追加フォームを開いたときにStep名にフォーカス
  const stepNameInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!addingPhaseId) return;
    stepNameInputRef.current?.focus();
  }, [addingPhaseId]);

  // Step編集フォームを開いたときにStep名にフォーカス
  const editStepNameInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!selectedStepId) return;
    editStepNameInputRef.current?.focus();
  }, [selectedStepId]);

  // ===================================
  // イベントハンドラー（キャンセルボタン）
  // ===================================
  function handleAddPhaseCancel() {
    setIsAddPhaseFormOpen(false);
    setPhaseNameError(null);
  }

  function handleCancelStep() {
    setStepForm(initialStepForm);
    setStepNameError(null);
    setAddingPhaseId(null);
  }

  function handleCancelEditStep() {
    setStepEditForm(stepCurrentValues);
    setStepEditNameError(null);
    setSelectedStepId(null);
    setEditingPhaseId(null);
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

  function handleAddStep() {
    const result = stepNameSchema.safeParse(stepForm.name);
    if (!result.success) {
      setStepNameError(result.error.issues[0]?.message ?? null);
      return;
    }

    if (!addingPhaseId) return;

    onAddStep(addingPhaseId, stepForm);
    setStepNameError(null);
    // 入力内容を初期化
    setStepForm(initialStepForm);
    // 選択中のPhaseを解除してフォームを閉じる
    setAddingPhaseId(null);
  }

  function handleEditStep(phaseId: string, step: Step) {
    setEditingPhaseId(phaseId);
    setSelectedStepId(step.id);
    if (step.type === "event") {
      setStepEditForm({
        name: step.name,
        type: "event",
        memo: step.memo,
        plannedDate: step?.plannedDate ?? "",
        actualDate: step?.actualDate ?? "",
      });
    } else {
      setStepEditForm({
        name: step.name,
        type: "period",
        memo: step.memo,
        plannedStartDate: step?.plannedStartDate ?? "",
        plannedEndDate: step?.plannedEndDate ?? "",
        actualStartDate: step?.actualStartDate ?? "",
        actualEndDate: step?.actualEndDate ?? "",
      });
    }
  }

  function handleUpdateStep() {
    const result = stepNameSchema.safeParse(stepEditForm.name);
    if (!result.success) {
      setStepEditNameError(result.error.issues[0]?.message ?? null);
      return;
    }

    // 編集対象が見つからなければ処理を終了
    if (!editingPhaseId || !selectedStep) return;
    // 型が一致しなければ処理を終了
    if (selectedStep.type !== stepEditForm.type) return;

    if (selectedStep.type === "event" && stepEditForm.type === "event") {
      const updatedStep = {
        ...selectedStep,
        name: stepEditForm.name,
        memo: stepEditForm.memo,
        plannedDate: stepEditForm.plannedDate || null,
        actualDate: stepEditForm.actualDate || null,
      };
      onUpdateStep(editingPhaseId, updatedStep);
    } else if (
      selectedStep.type === "period" &&
      stepEditForm.type === "period"
    ) {
      const updatedStep = {
        ...selectedStep,
        name: stepEditForm.name,
        memo: stepEditForm.memo,
        plannedStartDate: stepEditForm.plannedStartDate || null,
        plannedEndDate: stepEditForm.plannedEndDate || null,
        actualStartDate: stepEditForm.actualStartDate || null,
        actualEndDate: stepEditForm.actualEndDate || null,
      };
      onUpdateStep(editingPhaseId, updatedStep);
    }

    setStepEditNameError(null);
    setStepEditForm(stepCurrentValues);
    setSelectedStepId(null);
    setEditingPhaseId(null);
  }

  const handleToggleStepStatus = (phaseId: string, step: Step) => {
    // 自動入力時の日付
    const today = () => {
      const d = new Date();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${d.getFullYear()}-${month}-${day}`;
    };
    // 現在のStatusで次の状態を決める(planned と completed の切り替え)
    const nextStatus = step.status === "planned" ? "completed" : "planned";

    if (step.type === "event") {
      const updatedStepStatus: Extract<Step, { type: "event" }> = {
        ...step,
        status: nextStatus,
        actualDate:
          nextStatus === "completed"
            ? step.actualDate || today()
            : step.actualDate,
      };
      onUpdateStep(phaseId, updatedStepStatus);
    } else if (step.type === "period") {
      const updatedStepStatus: Extract<Step, { type: "period" }> = {
        ...step,
        status: nextStatus,
        actualEndDate:
          nextStatus === "completed"
            ? step.actualEndDate || today()
            : step.actualEndDate,
      };
      onUpdateStep(phaseId, updatedStepStatus);
    }
  };

  // Phase存在確認
  if (!run.phases) return null;

  // 表示
  return (
    <div>
      <dialog
        ref={runDetailPanelRef}
        className="detail-dialog fixed inset-y-0 right-0 left-auto m-0 w-full max-w-lg h-dvh bg-surface z-50 shadow-xl overflow-y-auto backdrop:bg-black/40"
      >
        <div className="panel_inner flex flex-col items-start justify-between gap-8">
          <div>
            <h3>{run.name}</h3>
            <p>{run.memo}</p>
          </div>
          <div className="w-full flex items-start justify-between">
            <p>Phase一覧</p>
            <button type="button" onClick={() => setIsAddPhaseFormOpen(true)}>
              Phaseを追加する
            </button>
          </div>
          <div>
            {/* Phase一覧 */}
            {run.phases.length === 0 ? (
              <p>Phaseはまだありません</p>
            ) : (
              run.phases.map((phase) => (
                <div key={phase.id}>
                  <p>Phase名:{phase.name}</p>
                  <p>メモ：{phase.memo || "未入力"}</p>
                  <button
                    type="button"
                    ref={(element) => {
                      if (element) {
                        addStepButtonRef.current.set(phase.id, element);
                      } else {
                        addStepButtonRef.current.delete(phase.id);
                      }
                    }}
                    onClick={() => setAddingPhaseId(phase.id)}
                  >
                    Stepを追加する
                  </button>
                  {/* Step一覧 */}
                  {phase.steps.length === 0 ? (
                    <p>Stepはまだありません</p>
                  ) : (
                    phase.steps.map((step) => (
                      <div key={step.id}>
                        <p>{step.name}</p>
                        <p>{step.status}</p>
                        <p>{step.memo}</p>
                        {step.type === "event" && (
                          <div>
                            <p>予定日：{step.plannedDate || "未入力"}</p>
                            <p>実施日：{step.actualDate || "未入力"}</p>
                          </div>
                        )}
                        {step.type === "period" && (
                          <div>
                            <p>
                              開始予定日：{step.plannedStartDate || "未入力"}
                            </p>
                            <p>終了予定日：{step.plannedEndDate || "未入力"}</p>
                            <p>開始日：{step.actualStartDate || "未入力"}</p>
                            <p>終了日：{step.actualEndDate || "未入力"}</p>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => handleEditStep(phase.id, step)}
                        >
                          Stepを編集する
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStepStatus(phase.id, step)}
                        >
                          {step.status === "planned"
                            ? "完了にする"
                            : "完了を取り消す"}
                        </button>
                        {step.id === selectedStepId && (
                          <div>
                            <h3>Step編集</h3>
                            <label htmlFor="step-edit-name">Step名:</label>
                            <input
                              ref={editStepNameInputRef}
                              type="text"
                              name="step-edit-name"
                              id="step-edit-name"
                              value={stepEditForm.name}
                              onChange={(e) =>
                                setStepEditForm((prev) => ({
                                  ...prev,
                                  name: e.target.value,
                                }))
                              }
                            />
                            {stepEditNameError && (
                              <p role="alert">{stepEditNameError}</p>
                            )}
                            <label htmlFor="step-edit-memo">メモ：</label>
                            <textarea
                              name="step-edit-memo"
                              id="step-edit-memo"
                              value={stepEditForm.memo}
                              onChange={(e) =>
                                setStepEditForm((prev) => ({
                                  ...prev,
                                  memo: e.target.value,
                                }))
                              }
                            ></textarea>
                            {stepEditForm.type === "event" ? (
                              <div>
                                <label htmlFor="step-edit-event-planned-date">
                                  予定日：
                                </label>
                                <input
                                  type="date"
                                  name="step-edit-event-planned-date"
                                  id="step-edit-event-planned-date"
                                  value={stepEditForm.plannedDate}
                                  onChange={(e) =>
                                    setStepEditForm((prev) => ({
                                      ...prev,
                                      plannedDate: e.target.value,
                                    }))
                                  }
                                />
                                <label htmlFor="step-edit-event-actual-date">
                                  実施日：
                                </label>
                                <input
                                  type="date"
                                  name="step-edit-event-actual-date"
                                  id="step-edit-event-actual-date"
                                  value={stepEditForm.actualDate}
                                  onChange={(e) =>
                                    setStepEditForm((prev) => ({
                                      ...prev,
                                      actualDate: e.target.value,
                                    }))
                                  }
                                />
                              </div>
                            ) : (
                              <div>
                                <label htmlFor="step-edit-period-planned-start-date">
                                  開始予定日：
                                </label>
                                <input
                                  type="date"
                                  name="step-edit-period-planned-start-date"
                                  id="step-edit-period-planned-start-date"
                                  value={stepEditForm.plannedStartDate}
                                  onChange={(e) =>
                                    setStepEditForm((prev) => ({
                                      ...prev,
                                      plannedStartDate: e.target.value,
                                    }))
                                  }
                                />
                                <label htmlFor="step-edit-period-planned-end-date">
                                  終了予定日：
                                </label>
                                <input
                                  type="date"
                                  name="step-edit-period-planned-end-date"
                                  id="step-edit-period-planned-end-date"
                                  value={stepEditForm.plannedEndDate}
                                  onChange={(e) =>
                                    setStepEditForm((prev) => ({
                                      ...prev,
                                      plannedEndDate: e.target.value,
                                    }))
                                  }
                                />
                                <label htmlFor="step-edit-period-actual-start-date">
                                  開始日：
                                </label>
                                <input
                                  type="date"
                                  name="step-edit-period-actual-start-date"
                                  id="step-edit-period-actual-start-date"
                                  value={stepEditForm.actualStartDate}
                                  onChange={(e) =>
                                    setStepEditForm((prev) => ({
                                      ...prev,
                                      actualStartDate: e.target.value,
                                    }))
                                  }
                                />
                                <label htmlFor="step-edit-period-actual-end-date">
                                  終了日：
                                </label>
                                <input
                                  type="date"
                                  name="step-edit-period-actual-end-date"
                                  id="step-edit-period-actual-end-date"
                                  value={stepEditForm.actualEndDate}
                                  onChange={(e) =>
                                    setStepEditForm((prev) => ({
                                      ...prev,
                                      actualEndDate: e.target.value,
                                    }))
                                  }
                                />
                              </div>
                            )}
                            <button
                              type="button"
                              onClick={handleCancelEditStep}
                            >
                              キャンセル
                            </button>
                            <button type="button" onClick={handleUpdateStep}>
                              保存する
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              ))
            )}
          </div>
          {/* Phase追加フォーム */}
          {isAddPhaseFormOpen && (
            <div>
              <label htmlFor="phase-name">Phase名:</label>
              <input
                ref={phaseNameInputRef}
                type="text"
                name="phase-name"
                id="phase-name"
                value={phaseName}
                onChange={(e) => {
                  setPhaseName(e.target.value);
                }}
              />
              {phaseNameError && <p role="alert">{phaseNameError}</p>}
              <label htmlFor="phase-memo">メモ:</label>
              <textarea
                name="phase-memo"
                id="phase-memo"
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
          {/* Step追加フォーム */}
          {addingPhaseId && (
            <div>
              <h3>Step追加フォーム</h3>
              <div className="flex flex-col">
                <label htmlFor="step-name">Step名:</label>
                <input
                  ref={stepNameInputRef}
                  type="text"
                  name="step-name"
                  id="step-name"
                  value={stepForm.name}
                  onChange={(e) =>
                    setStepForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
                {stepNameError && <p role="alert">{stepNameError}</p>}
                <label htmlFor="step-memo">メモ：</label>
                <textarea
                  name="step-memo"
                  id="step-memo"
                  value={stepForm.memo}
                  onChange={(e) =>
                    setStepForm((prev) => ({ ...prev, memo: e.target.value }))
                  }
                ></textarea>
                <fieldset>
                  <legend>Stepの種類</legend>
                  <div>
                    <input
                      type="radio"
                      name="step-type"
                      id="step-type-event"
                      value="event"
                      checked={stepForm.type === "event"}
                      onChange={() =>
                        setStepForm((prev) => ({ ...prev, type: "event" }))
                      }
                    />
                    <label htmlFor="step-type-event">単日</label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      name="step-type"
                      id="step-type-period"
                      value="period"
                      checked={stepForm.type === "period"}
                      onChange={() =>
                        setStepForm((prev) => ({ ...prev, type: "period" }))
                      }
                    />
                    <label htmlFor="step-type-period">期間</label>
                  </div>
                </fieldset>
                {stepForm.type === "event" ? (
                  <div>
                    <label htmlFor="step-event-date">予定日：</label>
                    <input
                      type="date"
                      name="step-event-date"
                      id="step-event-date"
                      value={stepForm.plannedDate}
                      onChange={(e) =>
                        setStepForm((prev) => ({
                          ...prev,
                          plannedDate: e.target.value,
                        }))
                      }
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="step-period-start-date">開始予定日：</label>
                    <input
                      type="date"
                      name="step-period-start-date"
                      id="step-period-start-date"
                      value={stepForm.plannedStartDate}
                      onChange={(e) =>
                        setStepForm((prev) => ({
                          ...prev,
                          plannedStartDate: e.target.value,
                        }))
                      }
                    />
                    <label htmlFor="step-period-end-date">終了予定日：</label>
                    <input
                      type="date"
                      name="step-period-end-date"
                      id="step-period-end-date"
                      value={stepForm.plannedEndDate}
                      onChange={(e) =>
                        setStepForm((prev) => ({
                          ...prev,
                          plannedEndDate: e.target.value,
                        }))
                      }
                    />
                  </div>
                )}
              </div>
              <button type="button" onClick={handleCancelStep}>
                キャンセル
              </button>
              <button
                type="button"
                className="create-button"
                onClick={handleAddStep}
              >
                追加する
              </button>
            </div>
          )}
        </div>
        <button type="button" onClick={onClose}>
          閉じる
        </button>
      </dialog>
    </div>
  );
}
