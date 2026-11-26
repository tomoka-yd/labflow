# 要件とMVP仕様

研究室で実験の予定、実績、工程、担当、進捗を共有する。名前だけで先に登録し、日程や担当が判明した段階で追記できるようにする。同じ研究室の実施者と管理者がログインし、共有DBでデータを扱う。研究室間の共有、外部公開、複数組織運用は未確定。[LabFlow-02.md 発言0349（2026-07-06）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-42192f26-dc53-4a67-ae1e-a8c6c8750967)、[LabFlow-02.md 発言0377（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-fe873908-8835-4110-bdae-822799d95fa9)、[LabFlow-06.md 発言1033（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d526b037-d5d9-49b9-9673-b69c56cfd484)、[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)

## 機能とデータ

| 対象 | 採用済みの要件 | コードとの差分・確認事項 |
| --- | --- | --- |
| 実験 | 名前のみ必須。主担当の初期表示は自分、変更・未設定・代理登録可。共同担当は複数。サンプル名、予定・実績の開始/終了、メモ、状態は任意。登録者と主担当を分ける | 現行フォームは名前、概要、サンプル名、予定日、メモが中心。担当UI・認証連携・実績項目を確認 |
| ステータス | 予定・進行中・一時停止・中止・データ待ち・完了。手動管理。業務上の初期値は未確定 | 試作は必須型で planned を既定値として使用 |
| 階層 | 11月の実装設計は Experiment → Run → Phase → Step。Runは一回分、Phaseは作業のまとまり、Stepは日付を持つ作業単位 | v1.1の実験と工程の論理モデルを、共有DBの物理設計と整合させる |
| 工程・Step | 名前のみ必須。event は単日、period は期間。予定と実績を別々に保持する。未日付・片側の日付も扱う | 追加と編集の入力型は別。フォームの未入力は空文字、保存値は null |
| 完了と取消 | event は空の実績日、period は空の実績終了日だけ完了時にローカル日付を補完。開始日は必須にせず補完しない。入力済みの日付と取消時の日付は保持。完了後に実績を編集できる | 作業ツリーにトグルと実績日入力欄あり。ケース別実機確認は未実施 |
| 進捗率 | 完了工程数÷全工程数×100、0件は0%。未日付も分母に含め、重み付けなし。実験ステータスとは独立 | Run・Phaseを介した集計、丸め、削除済み工程の除外は要確認 |

[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-07.md 発言1210（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-df72f015-bdc7-40bf-8f91-c9c7a7fa8323)、[LabFlow-08.md 発言1440（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-881cf5c5-b79c-4aaf-84cd-603ac2e5399e)、[LabFlow-08.md 発言1450（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-cc00f01d-5096-4501-8323-a1ac78427f5e)、[LabFlow-09.md 発言1676（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-67ceb398-0cf1-4000-b090-aae0220ec2da)、[LabFlow-10.md 発言1817（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-a050d588-08f2-4a59-a969-970e51033a29)、[LabFlow-10.md 発言1818（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-9e6145c6-b69b-4df5-9ca4-524a5ecf26d0)、[LabFlow-10.md 発言1823（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-be4cf17b-48d0-4528-bc2c-8be7ff109807)、[LabFlow-10.md 発言1824（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-0c8cc7dc-d9c3-4d60-87e7-411d3d433841)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)

## 画面と操作

| 画面 | 合意内容 |
| --- | --- |
| 共通ナビ | 上部 Dashboard / Experiments、Experimentsの左側に Timeline / 実験一覧。日本語中心、白と青緑 |
| Dashboard | 実施者は自分の担当、管理者は研究室全体。件数カードで対応ステータスの一覧へ。対象から詳細へ |
| 実験一覧 | ステータスタブ、検索、進捗バー。新規登録と詳細への導線。任意項目が空でも表示 |
| 実験詳細 | 閲覧で開き、権限のある人が編集。保存成功で閲覧へ、取消で保存済みの値へ。失敗時は下書き保持とエラー。11/24にExperiment詳細をドロワー、Run・Phaseをアコーディオン、追加・編集をインラインにする方針に合意 |
| Timeline | 時系列表示とクリック、下部パネルで権限に応じて閲覧・編集。未日付は詳細で扱う。日付変更のドラッグはMVP後 |
| 操作結果 | 実験ステータス変更の確認。取消は値を維持。詳細では保存が永続化の境界。更新成功はToast、失敗はエラー |
| ゴミ箱・メンバー | 論理削除・復元・無期限保管・手動完全削除。ログイン利用者をメンバーに紐づけ、役職・権限・在籍を管理 |

[LabFlow-02.md 発言0369（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-ecdb57f4-753d-4abe-87a2-2c80f26f0fa8)、[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-09.md 発言1753（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-15a99906-8fb6-4ef8-93e7-292acbbe7036)、[LabFlow-10.md 発言1873（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-42741012-d5dd-469b-ada3-346906d0fce0)、[LabFlow-10.md 発言1875（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-9b991754-27b4-4064-92b5-c646132a512a)、[LabFlow-10.md 発言1877（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-39fd87fc-8732-48e2-a7f8-880b491466e3)、[LabFlow-10.md 発言1878（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-1d4afe98-7b07-4b89-8681-0eaec59000d4)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)

## 権限・バリデーション・MVP境界

- 認証ユーザー、メンバー、実験、共同担当の関連、工程が主要な論理エンティティ。作成者・更新者・日時、削除者・削除日時を保持する方針。役職 lecturer / assistantProfessor / researcher / student / other とアプリ権限は独立。
- 研究室内の user・manager は全件閲覧、登録、代理登録が可能。userは主担当または共同担当の実験・工程を編集できる。登録者であること自体は編集権限にならない。managerは全件編集と主担当変更が可能。担当未設定はmanagerが編集する。UIとDB/APIで保存時にも権限を確認する。
- 入力時は空白だけの必須名を拒否し、単日と期間の項目を区別する。日付欠損は許容する。前後逆転、日付の形式と部分入力時の相互制約、クライアントとDBでの検証分担は仕様・実装を照合する。
- 共有運用MVPは認証、共有DB、権限、在籍、実験・工程、Timeline、両Dashboard、ゴミ箱・復元・手動完全削除、managerの直接変更。担当変更履歴は余力枠。主担当からの正式な引き継ぎ申請、manager一人による承認、履歴、通知・既読はMVP後。
- 受け入れでは別ユーザーで保存と閲覧を試し、非担当の更新拒否、代理登録、実績・取消・進捗、Timeline操作、削除・復元、保存失敗と競合、バックアップ・復元を確認する。詳細はv1.1 §11。[LabFlow-02.md 発言0383（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-ee9b8206-9915-421a-9c58-92ad38c06c3b)、[LabFlow-02.md 発言0385（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-648d56b9-9fa6-4324-9db7-bcf3a2c56174)、[LabFlow-03.md 発言0477（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-03.md#msg-618bef77-7a4b-4d71-a674-30fdc3784252)、[LabFlow-03.md 発言0480（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-03.md#msg-9d83883e-8e43-47a3-a0f8-d85a58f5d8d4)、[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-08.md 発言1440（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-881cf5c5-b79c-4aaf-84cd-603ac2e5399e)、[LabFlow-10.md 発言1823（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-be4cf17b-48d0-4528-bc2c-8be7ff109807)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)

## 未確定・要照合

- v1.1のステータス任意とコードの必須型・既定値の差。種別の業務上の初期値も未確定。
- 詳細URLとExperimentドロワーを、直リンク、再読込、戻る操作込みでどう共存させるか。既存のRunドロワーは対象が異なる。
- 削除権限、完全削除時の関連データ処理、Step単独削除と集計、在籍・退室、招待・初回manager、監査履歴、同時編集、大学の共有データ方針、バックアップ。
- 検索対象・列・並び・ページ分割、Dashboard対象期間・表示切替、Timelineの粒度と片日付・予定実績の表示、確認と保存のタイミング、Toastの寿命、未保存離脱、実験と工程の保存単位。[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-08.md 発言1450（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-cc00f01d-5096-4501-8323-a1ac78427f5e)、[LabFlow-10.md 発言1823（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-be4cf17b-48d0-4528-bc2c-8be7ff109807)、[LabFlow-10.md 発言1877（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-39fd87fc-8732-48e2-a7f8-880b491466e3)、[LabFlow-10.md 発言1878（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-1d4afe98-7b07-4b89-8681-0eaec59000d4)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)
