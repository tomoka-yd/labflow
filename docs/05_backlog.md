# バックログ

先行順は直近の会話または技術上の依存関係。プロダクトとしての優先順位が合意されていない項目は「未定」。試作の公開と研究室の共有MVPは別の到達点として管理する。

| 作業 | 状態 | 優先順位・依存関係 | 範囲 |
| --- | --- | --- | --- |
| Step追加フォームのフォーカス、19-8完了・取消 | 作業ツリーにコード。型チェックに未使用import 2件。動作確認待ち | 直近の再開項目。型チェックを回復後、追加・編集・完了・取消・日付保持とTab/Escを確認 | MVPの操作基盤 |
| Zodの直接依存とクリーンなビルド | 技術的負債。ソースにimport、package.jsonに直接宣言なし | ビルド再現性の確認に必要。ロックと実行環境を照合 | 共通 |
| Experiment詳細ドロワー、Run・Phaseアコーディオン、インラインフォーム | 11/24採用。現行は詳細ルートとRunドロワー | フォーカスの区切り後。URLと戻る動作、下書き破棄を先に設計 | UI改善 |
| Step保存後のフォーカス・閉じた際の復帰 | 提案・検討中 | 未定。追加後の操作の流れとDOMが決まってから | UI改善 |
| Step編集の小分け、エラーと正規化、ラベル重複 | 改善候補。RunDetailPanelに追加/編集/完了/フォーカスが集中 | 未定。操作の回帰確認後。trim後の値、日付の前後、エラーの紐づけを再検討 | 共通 |
| 削除・復元・手動完全削除 | 仕様採用。型にdeletedAt、画面・処理は未確認 | 公開前にやりたいとの本人意向。完全削除は権限と関連データ方針の確定後 | MVP |
| Progress・検索 | 仕様採用、現行の実装確認が残る | 未定。Step単位の集約、部分検索、削除除外、階層表示を決める | MVP |
| Timeline | 表示・クリック・下部パネルを採用、既存ルートなし | 公開前候補。日付モデル、予定実績の表示、未日付・片側、編集権限に依存 | MVP |
| 共有DB・認証・権限・在籍 | 要件採用、サービス候補の段階。現行は試作state | 共有MVPの必須。大学データ方針、スキーマ、ID、招待、在籍、競合・バックアップの合意が前提 | MVP |
| Dashboardの役割別集計、担当・代理登録、manager直接変更 | 要件採用。試作カードとメンバー型あり | 未定。認証と担当のDB関連、在籍と権限に依存 | MVP |
| Toast、失敗した保存の扱い | 要件採用 | 未定。保存の成功・エラーを区別、下書き保持と再試行 | MVP |
| 担当変更履歴 | 余力枠。型のhistoryは監査の実装証拠にならない | 未定。直接変更、変更者と時刻の設計に依存 | MVP余力 |
| 申請・承認・通知・既読、Timeline日付ドラッグ | 方針採用、実装待ち | 未定。共有基盤・権限・Timelineが先 | MVP後 |
| Run/Phase/Stepの並べ替え | ユーザー意向。Motion候補 | 未定。順序の保管、保存、キーボード代替を確認。Timelineの日付を変える操作と別 | 改善候補 |
| マニュアル、個人/共有、複数手順、お気に入り、実験への紐づけ、Plate Editor、Calculator、自動日程、工程テンプレート、分析・出力 | 将来候補 | ほぼ未定。天気はv1.1で低。共有・版管理・対象範囲は別途合意 | 将来候補 |
| 静的デモ公開 | 11/25に相談。公開・URL・動作の証拠なし | 未定。ビルド、ダミーデータ、ベースパス、直リンク・再読込、公開データの確認 | 試作デモ |

[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-08.md 発言1439（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-6e6d4d88-6ae2-4638-a64e-369b084707d9)、[LabFlow-08.md 発言1450（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-cc00f01d-5096-4501-8323-a1ac78427f5e)、[LabFlow-09.md 発言1753（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-15a99906-8fb6-4ef8-93e7-292acbbe7036)、[LabFlow-10.md 発言1803（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-2b7dbd50-df27-4520-af55-08e3e68431d9)、[LabFlow-10.md 発言1807（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-2598e642-28b7-4b09-a73b-d3980282e2ea)、[LabFlow-10.md 発言1808（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8accc91d-429a-456b-8308-b2d71dd4663a)、[LabFlow-10.md 発言1823（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-be4cf17b-48d0-4528-bc2c-8be7ff109807)、[LabFlow-10.md 発言1877（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-39fd87fc-8732-48e2-a7f8-880b491466e3)、[LabFlow-10.md 発言1879（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-7c288631-ad80-4f93-9743-7ec3b529fe5f)、[LabFlow-10.md 発言1894（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-27855c10-2bf3-47d7-9c10-04531e288c6e)、[LabFlow-10.md 発言1897（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-88413cf4-48af-4d67-9a45-f0652483f638)、[LabFlow-10.md 発言1898（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8f41cfec-fdaf-443a-bf1d-12e666d531f5)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)

11/22の年内公開案は計画の記録。v1.1にある共有MVPの受け入れを緩める合意は確認できない。日程を見積もるときは、上の依存関係と実機確認の結果から更新する。
