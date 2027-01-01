# LabFlow 開発引き継ぎ

## ここから再開

LabFlowは、研究室で実験の予定・実績・担当・工程を共有するためのReact/TypeScriptアプリ。最初に実験名だけ登録でき、後から情報を補える。現段階はフロントエンド試作で、共有MVPの完成・公開は確認できていない。

**次はMission 20-5a（論理削除）。** プロジェクトオーナーが20-4のCLEARを確認済み。20-5（Dirty State）は延期を継続し、20-6以降は既存計画を維持する。[ミッションログ](03_mission-log.md)

## Mission 20-5aの開始手順

1. Codex（主実装担当）とMuseが作業ツリー、[要件](01_requirements.md)、[バックログ](05_backlog.md)、関連Issueを照合する。改訂時点の `src/types/experiment.ts` ではExperimentだけが `deletedAt` を持つ。削除対象と既存仕様の境界を確認する。
2. プロジェクトオーナー（開発者本人）がChatGPT・Museと、削除対象、一覧や集計への影響、検証すべき操作、今回の範囲外を整理する。重要な設計判断と達成条件の承認を得てから実装へ進む。
3. [ミッション形式Ver.2.0](03_mission-log.md) のTypeと支援レベルLv.1〜5を確認する。設計・実装委任、読解、検証を主軸に、本人が自力実装を希望する箇所を明示する。各担当は [AGENTS.md](../AGENTS.md) の役割と変更管理に従う。

2027年1月1日付の[体制変更](02_decision-log.md)を20-5aから適用する。Codexが合意範囲の実装・テストを主導し、本人が設計の要点を読み、動作を確認してCLEARを判断する。MuseとChatGPTが進捗・Issue・学習記録と次の計画を整理する。

## 2026-11-26時点の引き継ぎ（履歴）

以下は当時の進捗と学習手順を保存したもの。再開時は冒頭のMission 20-5aの手順を使う。

**当時の課題はMission 19の「Step追加フォームを開いたときの自動フォーカス」。** 11/25の会話では未完了。11/26のローカルには実装があるので、次の担当者は既存コードを読み、重複実装を避け、確認から進める。[LabFlow-10.md 発言1865（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-99a86231-a3b6-4f7f-8597-86375329334e)、[LabFlow-10.md 発言1879（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-7c288631-ad80-4f93-9743-7ec3b529fe5f)、[LabFlow-10.md 発言1880（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-73ee9e55-b61d-46d1-8fd7-6b63137e49a5)、[LabFlow-10.md 発言1893（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-da583091-25dd-4f88-abcd-8a881d6ba38e)、[LabFlow-10.md 発言1894（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-27855c10-2bf3-47d7-9c10-04531e288c6e)

### 当時の仕様

- 基準は要件定義v1.1。その後の設計では Experiment → Run → Phase → Step。Runは並行管理でき、Stepはevent/period、予定と実績は別。実験の6ステータスと工程完了比率による進捗を区別。
- 19-8では空欄だけ完了日を補完。単日は実績日、期間は実績終了日。開始日は補完しない。既存日付と取消時の日付を維持し、完了後も編集できる。
- 11/24採用のUI方針はExperiment詳細ドロワー、Run・Phaseのアコーディオン、追加・編集のインライン化。現行のURL付き詳細・Runドロワーとの差を設計する。
- 共有MVPはログイン、同じ研究室の全件閲覧、担当者とmanagerの編集権限、担当・代理登録、共有DB、Timelineと両Dashboard、削除/復元、manager直接変更を含む。正式引き継ぎ申請・承認・通知とTimelineの日付ドラッグはMVP後。[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-08.md 発言1440（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-881cf5c5-b79c-4aaf-84cd-603ac2e5399e)、[LabFlow-10.md 発言1818（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-9e6145c6-b69b-4df5-9ca4-524a5ecf26d0)、[LabFlow-10.md 発言1823（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-be4cf17b-48d0-4528-bc2c-8be7ff109807)、[LabFlow-10.md 発言1877（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-39fd87fc-8732-48e2-a7f8-880b491466e3)、[LabFlow-10.md 発言1878（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-1d4afe98-7b07-4b89-8681-0eaec59000d4)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)

### 11/26時点で照合したローカルコード

確認先はデスクトップの「ポートフォリオ/LabFlow」。mainのHEADは b77f53e（11/22、Step編集ほぼ完成）。1f21b6bはStep追加、3b3a32dはPhase管理とStep生成、ce86dc8はRun追加・一覧・Run詳細。Gitのローカル状態のみ確認した。

| 確認対象               | 事実                                                                                                                                                            |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 未コミット差分         | package.json、package-lock.json、src/components/RunDetailPanel.tsx。Vite指定の更新と、Step関連の作業が含まれる                                                  |
| 画面と状態             | src/routes.tsxにDashboard、実験一覧、登録、詳細。src/contexts/ExperimentProvider.tsx が初期データ、選択タブ、実験・Run・Phase・Stepの更新、確認ダイアログを保持 |
| 作業ツリーの19-8       | RunDetailPanelのhandleToggleStepStatusとボタン接続あり。実績日時項目はStep編集フォームにある。保存時の入力欄と永続化の全ケースは未検証                          |
| 作業ツリーのフォーカス | Phase名とStep名のref、addingPhaseIdを監視するeffect、Phase追加の前後差分とMapを用いる処理あり。試作の画面動作とキーボード確認は未実施                           |
| 型チェック             | npm run typecheck がTS6133で失敗。RunDetailPanel.tsxのL1 statusLabels、L5 stepEditFormSchemaが未使用。ビルド・ブラウザ・リモート・DB確認は実施していない        |
| Zod                    | ソースがimportし、ロックに解決版があるが直接依存の宣言を確認できない。クリーンなインストールで再現性を点検                                                      |

### 当時の小課題と達成条件

1. 差分を読み、Step追加フォームのrefとeffectが既にあることを確認する。未使用importを整理する際、スキーマ全体を検証する残作業なのか、整理漏れなのかを判断する。既存作業を保存しながら型チェックを通す。
2. Runを開く→Phase追加ボタン、Phaseフォームを開く→Phase名、Phaseを追加→そのPhaseのStep追加ボタン、Stepフォームを開く→Step名を確認。既存Phaseがある初回表示、入力中の再レンダー、閉じて開き直す操作、Tab・Escとフォーカス復帰を確認する。
3. 19-8はeventの空欄・入力済み、periodの開始日空欄・終了日の保持、取消・再完了、他の項目不変、完了後編集を個別に確認。必要なら全体の型チェック、ビルド、静的ホストの直リンク・再読込まで確認し、結果だけを達成済みに更新する。
4. フォーカスの区切り後に、詳細パネル・アコーディオン・インライン化へ。現在の状態を守りながら、小さな単位で導線を切り替える。共有運用の要件は[バックログ](05_backlog.md)を参照。

### 当時の未確認事項

仕様書の任意ステータスとコードの既定値、詳細URLとドロワー、階層と進捗・DB集約、削除範囲、日付の前後検証、確認ダイアログと詳細保存の境界、担当・権限・在籍・同時編集、公開設定を照合する。最新のGitリモート状態、型チェック回復後のビルド、ブラウザ、別アカウント・共有DBの受け入れは未確認。

### 当時の学習とレビューの進め方

- 小課題を元のMission番号で提示し、対象ファイル、目的、達成条件、最小のヒントを先に示す。自力実装モードではユーザーが書いてからレビューし、必要なときだけ完成例へ進む。
- レビューは動作を止める点、状態と型のズレ、受け入れ条件を先に扱う。問題の切り分けは一度に一段。称賛や出題だけで完了扱いせず、ユーザーの実行報告と確認範囲を残す。
- AI活用モードでは、ユーザーが要件・境界・確認条件を決め、AIが設計の比較、補完、レビュー、指定範囲の実装を受け持つ。変更の意図を本人が説明できるようにし、支援箇所と検証結果を分ける。
- Step追加フォームでは、addingPhaseIdが「どこに追加するか」と「開いているか」を表す理由を説明してからeffectを読む。null→対象ID→nullの順序が復習点。[LabFlow-02.md 発言0393（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-6edb4d57-ea97-4987-8de8-bcde171d1ece)、[LabFlow-09.md 発言1699（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-a7852d38-3dea-4db7-9ff7-bb58541fa94b)、[LabFlow-09.md 発言1733（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-68044360-d02c-4b2d-9bf7-e5f99417fb96)、[LabFlow-10.md 発言1822（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-851707d8-ea9e-42ee-bf97-92ba6d1e0a1b)、[LabFlow-10.md 発言1865（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-99a86231-a3b6-4f7f-8597-86375329334e)、[LabFlow-10.md 発言1889（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-b40d4ca0-98ce-4874-a352-337a9dd9f618)、[LabFlow-10.md 発言1891（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-37b8cabd-dbe2-4ce5-a91e-ff92165cd38a)、[LabFlow-10.md 発言1894（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-27855c10-2bf3-47d7-9c10-04531e288c6e)

[要件](01_requirements.md) · [設計判断](02_decision-log.md) · [Mission](03_mission-log.md) · [技術](04_technical-knowledge.md) · [バックログ](05_backlog.md) · [構成](06_tech-stack.md) · [学習記録](07_learning-log.md)

### 2026-11-26 · AI協働開発体制の運用開始

- LabFlow専用ChatGPTプロジェクトを設立。本人が要件・設計・採用の最終判断を行い、ChatGPTは自力実装を支える技術メンター、Codexは合意した作業範囲を担う実装パートナー兼技術アドバイザーとして利用する。
- ルートに14章の [AGENTS.md](../AGENTS.md) を配置済み。改訂後、新規CodexチャットでLabFlow固有の指示の読み込みを確認済み。ここでの確認対象は指示の読み込み。
- Codexで開発を再開する際は、[資料の索引](00_README.md) とこの引き継ぎを読み、依頼に関係する資料と現在のコードを照合する。開発資料の正本は `docs/`。抽出・保存した2,003メッセージの原文アーカイブの保管先と参照方法は索引を参照。
- 明示的に合意した変更を進め、仕様判断や範囲の拡大が必要になった場合は事前に確認する。実装時の検証・報告と依存関係の変更承認は `AGENTS.md` に従う。

[採用経緯](02_decision-log.md) · [AI開発支援環境](06_tech-stack.md)
