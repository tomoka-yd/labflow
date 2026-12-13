# 技術構成

## 作業ツリーで確認した技術

2026-11-26のローカルmain（HEAD b77f53e）を参照。記載バージョンはローカルpackage.json・ロックの宣言。公開環境のバージョンではない。

| 技術                                   | 役割・理由                                             | 導入状況                                                                                          |
| -------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| React / React DOM 19.3.1               | 状態に応じた画面、再利用できるカード・フォーム・パネル | 採用。JSからTypeScriptへ段階移行                                                                  |
| TypeScript 6.0.3                       | Experiment/Stepとpropsの型、更新経路や条件分岐の検証   | 採用。strict、noEmit。現行の型チェックは2件で失敗                                                 |
| Vite                                   | 開発サーバー、静的ビルド                               | 採用。HEAD 8.3.5、作業ツリー ^8.4.0。ビルド実行は未実施                                           |
| React Router ^8.5.1                    | URLに画面IDを持たせ、共通レイアウトで切り替える        | 採用。Dashboard、Experiments、登録、詳細。Timelineルートなし                                      |
| React Context／useExperiment           | 実験データ・操作を画面間共有し、propsの中継を減らす    | 採用。Provider、Context定義、Hookを分離。試作データはメモリ                                       |
| Zod                                    | 実行時の入力検証と型推論                               | 採用してソースで使用。package.jsonに直接依存なし、ロックには4.6.7。再現性を要確認                 |
| Tailwind CSS 4.3.3／Vite plugin        | デザインの土台、余白・色・レイアウト                   | 採用。global.cssと設定、コンポーネント内クラスを確認                                              |
| ネイティブdialog、HTMLフォーム         | モーダル、キーボード操作、ラベル、入力の土台           | ConfirmDialog、RunCreateDialog、RunDetailPanelで使用                                              |
| Git/GitHub、Node/npm、ESLint、Prettier | 履歴、ツール実行、静的チェックと整形                   | ローカルコミットを確認。package.jsonにtypecheck/build/lint/format/check。公開リモート・CIは未確認 |

[LabFlow-05.md 発言0866（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-2c0e7b7d-0ce9-44e2-ae00-6f93bdf8bda5)、[LabFlow-06.md 発言1072（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-add5a0f4-c505-4a4c-870d-b1d0d655553b)、[LabFlow-06.md 発言1082（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-dac17d1c-5811-4896-926b-030fc20448c1)、[LabFlow-06.md 発言1183（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a6ba75a2-37c5-47e8-85e7-fa49a6378d11)、[LabFlow-07.md 発言1240（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-a507795f-0a51-4fff-a171-97727c9563f9)、[LabFlow-07.md 発言1301（2026-11-10）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-fe09f873-12ed-48ee-ad42-1d4ef45ebabe)、[LabFlow-08.md 発言1412（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-9518903f-2c60-4a90-b45b-dd3e202e89e3)、[LabFlow-08.md 発言1420（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-c7bc7e90-1f7f-4775-80c1-1bd4d8dd6794)、[LabFlow-09.md 発言1799（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-c19626e2-7a93-4123-9a5f-c4b22313b444)

## 検討中と将来案

- Supabase PostgreSQL / Auth / RLSは共有基盤の有力候補。PHP＋MySQLと比べ、認証や行単位の制御をサービス側で組み立てられる。採用・接続・料金プラン・保管条件は未確認。大学で扱えるデータの範囲と、メンバー・実験・担当・工程・削除の権限を設計してから検証する。[LabFlow-03.md 発言0541（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-03.md#msg-d3e8acb9-81e0-4089-a413-f6c516f08f69)、[LabFlow-03.md 発言0543（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-03.md#msg-05b35e3f-291e-4158-b93c-a7bdd8a12b4d)、[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-10.md 発言1808（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8accc91d-429a-456b-8308-b2d71dd4663a)、[LabFlow_要件定義・MVP仕様書_v1.1.md](../../../../Downloads/LabFlow-export/attachments/file_00000000af348206803a53d7b6ce9129/LabFlow_%E8%A6%81%E4%BB%B6%E5%AE%9A%E7%BE%A9%E3%83%BBMVP%E4%BB%95%E6%A7%98%E6%9B%B8_v1.1.md)
- フロント配信はXserverや静的ホスティングの相談あり。GitHub Pagesの試作デモは提案段階。BrowserRouterの詳細URL、ベースパス、直リンク、再読込の対処が必要。SQL・Linuxは開発と運用の学習として記録する。[LabFlow-03.md 発言0541（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-03.md#msg-d3e8acb9-81e0-4089-a413-f6c516f08f69)、[LabFlow-10.md 発言1805（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-7986c2e9-b438-49cf-91c1-dd1dea177dad)、[LabFlow-10.md 発言1808（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8accc91d-429a-456b-8308-b2d71dd4663a)、[LabFlow-10.md 発言1897（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-88413cf4-48af-4d67-9a45-f0652483f638)、[LabFlow-10.md 発言1898（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8f41cfec-fdaf-443a-bf1d-12e666d531f5)
- React Hook Formはフォーム数・複雑さを見て検討。JotaiはContextで実際に不足するとき。useDebounceは検索入力の更新頻度、lazy/Suspenseは計測結果で判断する。Zod導入とフォーム管理ライブラリ導入は別。[LabFlow-05.md 発言0996（2026-10-20）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-421e16ad-b322-480f-81c1-a1e8fa92579f)、[LabFlow-06.md 発言1012（2026-10-22）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-fd9a22fb-aac0-4b05-b872-629fc429380c)、[LabFlow-06.md 発言1019（2026-10-24）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-40d88e22-c5e2-4233-97d2-61f9ad118212)、[LabFlow-06.md 発言1028（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-6f6e9137-971a-4d23-bc4a-762ce78d4268)、[LabFlow-06.md 発言1035（2026-10-26）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d1b2ef03-6d6d-4387-a418-71bd1ef2f768)、[LabFlow-08.md 発言1422（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-9341e8ec-e6f7-42dc-b4b0-195d30e78d30)
- Motionは順序入替、モダンCSSは再利用可能な部品の配置やフォーム表示。パッケージや機能の採用は、利用箇所と必要な操作を明確にしてから判断する。[LabFlow-09.md 発言1751（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-560d97c3-6ec3-45ad-8660-05cc319cfb70)、[LabFlow-09.md 発言1753（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-15a99906-8fb6-4ef8-93e7-292acbbe7036)、[LabFlow-10.md 発言1885（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8e756395-7352-4464-bcd5-46868d198ff6)、[LabFlow-10.md 発言1887（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-927965af-6fd2-4276-95f1-21e8876e8316)

## 2026-11-26 · AI開発支援環境

| 構成                                       | 用途・運用                                                                                                     |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| LabFlow専用ChatGPTプロジェクト             | 技術解説、設計相談、ミッションを通じた自力実装の学習を継続する場。自力実装モードでは完成コードを先に提示しない |
| Codex                                      | ローカルリポジトリの調査、合意した範囲での実装支援、レビュー、検証                                             |
| リポジトリ直下の [AGENTS.md](../AGENTS.md) | 14章のLabFlow専用ガイドライン。役割分担、資料参照、変更承認、依存関係、検証、既存作業の保護を定義              |
| [docs/ の索引](00_README.md)               | 10種類のMarkdown資料の入口。開発再開時は [09_handoff.md](09_handoff.md) も読み、作業に関係する資料を参照       |
| 原文アーカイブ                             | ChatGPTのエクスポートから抽出した2,003メッセージの保存先。保管場所と参照方法は資料の索引に記載                 |

初代Codexが実環境を調査し、別名で置かれていたガイドをルートの `AGENTS.md` に改名した。あわせて資料の参照先、承認範囲、依存パッケージとロックファイルの扱い、検証の条件を明文化した。改訂後、新規CodexチャットでLabFlow固有の指示が読み込まれることを確認した。

## 2026-12-13 · 開発依存のセキュリティ更新

| 開発依存      | 解決バージョン   | 利用経路                                                                   |
| ------------- | ---------------- | -------------------------------------------------------------------------- |
| `cross-spawn` | 7.1.2（PR #3）   | ESLint                                                                     |
| `minimatch`   | 11.0.12（PR #2） | ESLint本体、`@eslint/config-array`、`@typescript-eslint/typescript-estree` |

両更新を組み合わせた隔離環境で、通常の `npm audit` と本番依存のみの `npm audit --omit=dev` はともに0件だった。[マージと検証の記録](03_mission-log.md#2026-12-13--dependabotのセキュリティ更新)
