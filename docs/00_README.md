# LabFlow開発ナレッジ

研究室向け実験管理アプリの要件、設計理由、実装経緯と学習の記録。開発を再開するときは引き継ぎ、仕様を確認するときは要件と決定ログ、面接準備にはケーススタディから読む。

| ファイル                                               | 用途                                    |
| ------------------------------------------------------ | --------------------------------------- |
| [01_requirements.md](01_requirements.md)               | 業務要件・MVP・画面・データ・権限       |
| [02_decision-log.md](02_decision-log.md)               | 変更前後、選択理由、状態                |
| [03_mission-log.md](03_mission-log.md)                 | 実践課題、Missionと小課題の索引         |
| [04_technical-knowledge.md](04_technical-knowledge.md) | 技術ごとの役割、選定理由、LabFlowの応用 |
| [05_backlog.md](05_backlog.md)                         | 残作業、依存関係、MVPと後続             |
| [06_tech-stack.md](06_tech-stack.md)                   | 現行構成、導入状態、将来候補            |
| [07_learning-log.md](07_learning-log.md)               | ユーザーの試行とAI支援、復習ポイント    |
| [08_case-study.md](08_case-study.md)                   | ポートフォリオ・面接の材料              |
| [09_handoff.md](09_handoff.md)                         | 次のChatGPT・Codexでの再開手順          |

## 開発と学習の基本方針

**コードを書く量ではなく、身につけた能力で学習成果を評価する。**

2027年1月1日付の決定をMission 20-5aから適用する。プロジェクトオーナー（開発者本人）が要件・仕様と重要な設計を決め、動作を確認して最終承認する。Codex（主実装担当）が合意した機能を実装する。反復作業をAIに委任し、理解を深めたい箇所は本人が選んで実装する。AIが書いたコードも読解と検証の教材にし、2027年はLabFlowの完成・公開と実務への移行を目指す。

[役割と作業ルール](../AGENTS.md) · [決定の経緯](02_decision-log.md) · [ミッションの進め方](03_mission-log.md) · [学習成果の記録](07_learning-log.md) · [次の着手対象](09_handoff.md)

## 整理対象と根拠

- 元アーカイブは2026-07-02〜11-25（JST）。本編1,899発言と分岐104発言。LabFlow構想が明示されたのは7月6日、設計・実装の主要期間は10月13日〜11月25日。[LabFlow-02.md 発言0349（2026-07-06）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-42192f26-dc53-4a67-ae1e-a8c6c8750967)、[LabFlow-02.md 発言0373（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-2a20d104-f5df-4d9a-b017-5dc95a6dc378)、[LabFlow-10.md 発言1894（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-27855c10-2bf3-47d7-9c10-04531e288c6e)、[抽出時の目次](../../../../Downloads/LabFlow-export/LabFlow-README.md)
- 本編は [01](../../../../Downloads/LabFlow-export/LabFlow-01.md) → [02](../../../../Downloads/LabFlow-export/LabFlow-02.md) → [03](../../../../Downloads/LabFlow-export/LabFlow-03.md) → [04](../../../../Downloads/LabFlow-export/LabFlow-04.md) → [05](../../../../Downloads/LabFlow-export/LabFlow-05.md) → [06](../../../../Downloads/LabFlow-export/LabFlow-06.md) → [07](../../../../Downloads/LabFlow-export/LabFlow-07.md) → [08](../../../../Downloads/LabFlow-export/LabFlow-08.md) → [09](../../../../Downloads/LabFlow-export/LabFlow-09.md) → [10](../../../../Downloads/LabFlow-export/LabFlow-10.md)。重要箇所から発言番号・日付付きで原文へリンクする。分岐は連番と分岐元を手掛かりに確認できる。[分岐原文](../../../../Downloads/LabFlow-export/LabFlow-branches.md)
- 10月26日版v1.1を業務仕様の基準とする。v0.1、v1.0、旧型・構成メモは履歴。11月に合意した追加・変更は根拠を付けて読む。[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)、[LabFlow_要件定義・MVP仕様書_v1.0.md](../../../../Downloads/LabFlow-export/attachments/file_000000000e488208aa61aad3d909bb6d/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.0.md)、[LabFlow 仕様・設計まとめ v0 1 3f9973b7f9bc8042893bf5c6fe4c27f6.md](../../../../Downloads/LabFlow-export/attachments/file_00000000807c82069cb11ccbb025f326/LabFlow%20%E4%BB%95%E6%A7%98%E3%83%BB%E8%A8%AD%E8%A8%88%E3%81%BE%E3%81%A8%E3%82%81%20v0%201%203f9973b7f9bc8042893bf5c6fe4c27f6.md)、[Experiment Process の型定義 3f8973b7f9bc8084bee1fa8648c88804.md](../../../../Downloads/LabFlow-export/attachments/file_00000000be4482068cb2166d5f673312/Experiment%20Process%20%E3%81%AE%E5%9E%8B%E5%AE%9A%E7%BE%A9%203f8973b7f9bc8084bee1fa8648c88804.md)、[現段階のファイル コンポーネント構成と内容 3f9973b7f9bc80da84f0d310dc1477ec.md](../../../../Downloads/LabFlow-export/attachments/file_00000000b3a482068cf39c87dee3ddd9/%E7%8F%BE%E6%AE%B5%E9%9A%8E%E3%81%AE%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB%20%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%E6%A7%8B%E6%88%90%E3%81%A8%E5%86%85%E5%AE%B9%203f9973b7f9bc80da84f0d310dc1477ec.md)
- 参照した関連添付は[Vol 9｜フォーム編【実務改訂版】 3fc973b7f9bc81dd90f5f71ba709d8df.md](../../../../Downloads/LabFlow-export/attachments/file_0000000097ac8206bbce7957d8bc28ca/Vol%209%EF%BD%9C%E3%83%95%E3%82%A9%E3%83%BC%E3%83%A0%E7%B7%A8%E3%80%90%E5%AE%9F%E5%8B%99%E6%94%B9%E8%A8%82%E7%89%88%E3%80%91%203fc973b7f9bc81dd90f5f71ba709d8df.md)、[13_vol-12_revised.md](../../../../Downloads/LabFlow-export/attachments/file_00000000fe3c82069e20b38d61d94c2b/13_vol-12_revised.md)、[14_vol-13_revised.md](../../../../Downloads/LabFlow-export/attachments/file_00000000432082068cd0acecfe532d01/14_vol-13_revised.md)、[15_vol-14_revised.md](../../../../Downloads/LabFlow-export/attachments/file_0000000031bc82069a1abe7373d9bb08/15_vol-14_revised.md)、[16_vol-15_revised.md](../../../../Downloads/LabFlow-export/attachments/file_00000000aa7c8206a950f60384495cc8/16_vol-15_revised.md)、Step編集・フォーカスのコード抜粋、モダンCSS記事。画像はアーカイブ内の参照位置と周辺発言を確認し、実機動作の証拠には用いなかった。[LabFlow-09.md 発言1775（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-18242766-d83c-4ff6-bef5-b2c106f58adc)、[LabFlow-09.md 発言1777（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-5d5c8db6-3cef-44c0-80e4-613141877607)、[LabFlow-09.md 発言1797（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-85670398-c116-47aa-9884-ccafe1f3837d)、[LabFlow-10.md 発言1841（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-23970647-a645-4406-8fd4-3f9bcfb094b0)、[LabFlow-10.md 発言1885（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8e756395-7352-4464-bcd5-46868d198ff6)、[12 CSS and HTML Features That Replace UI JavaScript in 2026.pdf](../../../../Downloads/LabFlow-export/attachments/file_00000000adbc8206ac2d38a918b64f2d/12%20CSS%20and%20HTML%20Features%20That%20Replace%20UI%20JavaScript%20in%202026.pdf)
- 「貼り付けられたテキスト（1 点）.txt」は原本欠落。LabFlowと無関係な雑談、個人・職場の個別事情、個別の研究手順、独立した制作案件は採録対象外。開発・学習・公開に関わる相談は含めた。[LabFlow-01.md 発言0143（2026-07-03）](../../../../Downloads/LabFlow-export/LabFlow-01.md#msg-649e9f63-cdd2-4ce6-9812-15daa90cf785)、[LabFlow-02.md 発言0349（2026-07-06）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-42192f26-dc53-4a67-ae1e-a8c6c8750967)、[LabFlow-10.md 発言1897（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-88413cf4-48af-4d67-9a45-f0652483f638)
- 2026-11-26にローカルリポジトリのHEADと作業ツリーを読み取り確認。会話の自己報告、コミット、未コミットの実装、実機確認を区別する。照合結果は[引き継ぎ](09_handoff.md)。

## 更新方法

仕様の変更時は決定ログに日付・旧案・理由・根拠を追記し、要件の該当箇所も更新する。仕様状態は「提案／検討中／採用決定」、開発状態は「未着手／実装中／実装済み／動作確認済み」を独立して記録する。確認済みにする際は日付、操作、確認環境を添える。実装の更新時は対象ファイル、コミットまたは作業ツリー、確認範囲をミッションログに追記し、残作業をバックログ・引き継ぎに反映する。

## 正本と原文アーカイブ

開発資料の正本は、このリポジトリの `docs/` にある10ファイル。開発再開時はこの索引と [09_handoff.md](09_handoff.md) を読み、担当する作業に必要な資料を追加で参照する。

原文アーカイブは、この Mac の `~/Downloads/LabFlow-export/` に保管されている。[原文アーカイブの目次](../../../../Downloads/LabFlow-export/LabFlow-README.md) から本編・分岐・添付を参照できる。資料内の原文リンクは、リポジトリと原文アーカイブの現在の配置を基準にした相対リンク。別の場所でリンクが開けない場合は、原文ファイル名をアーカイブの目次から探し、リンクに記載された発言番号または `#msg-…` の識別子で該当箇所を確認する。添付はアーカイブ内の `attachments/` を参照する。
