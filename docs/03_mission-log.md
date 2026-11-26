# ミッションログ

実践課題01〜04と、その後のMission 01〜19は番号体系が異なる。対象ファイルは当時の名前を含む。「コードあり」は2026-11-26のローカルで構造を確認したもの。「ユーザー確認」は本人の操作報告の範囲。

| 番号 | 目的・対象・実装 | 達成条件とレビュー | 状態・残作業 | 発言 |
| --- | --- | --- | --- | --- |
| 実践課題01〜04 | Experiment、BaseProcess、Event/Period、ダミーデータを自作。型設計メモ | 型とサンプルを照合。共通情報と個別の予定・実績を分離。分岐01で記号、必須項目と型の不整合を再確認 | 歴史的課題。保存用の現行Zod型に移行 | [LabFlow-02.md 発言0393（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-6edb4d57-ea97-4987-8de8-bcde171d1ece)、[LabFlow-02.md 発言0395（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-06fdfb03-f2d4-4133-8fb0-9c644eb50d24)、[LabFlow-02.md 発言0397（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-7b7293d5-b308-49ca-a587-181e31f281b0)、[LabFlow-02.md 発言0399（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-98bb5e8f-7ea7-4ae0-9e93-c27ea3854781)、[LabFlow-02.md 発言0400（2026-10-13）](../../../../Downloads/LabFlow-export/LabFlow-02.md#msg-3b1e06e4-303c-4264-acce-47c6b0d6c29a) |
| 01〜04 | Dashboardの抽出、StatusCard切り出し、件数、配列による表示 | filterは条件、mapは値・JSXの変換、lengthで件数。再利用できるカードpropsを定義 | 現行Dashboard・StatusCardに基本構造あり。表示対象は後に6区分 | [LabFlow-04.md 発言0677（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-3c1c9b7f-15d5-4342-9bee-e14cd7c66b65)、[LabFlow-04.md 発言0691（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-048f8f50-5376-4feb-a939-6342536b48b0)、[LabFlow-04.md 発言0709（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-2894389a-54c8-412f-a0a6-fed05fc1cda5)、[LabFlow-04.md 発言0719（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-7c4ba0e0-0b10-454f-a490-62ec1b2f0045) |
| 05〜07 | Dashboardカードから絞り込み済み一覧へ、タブ変更と空表示 | 子はクリック時に親の関数を呼ぶ。絞り込み条件を共有し、該当なしを表示 | ルーティング・Contextに移行。ユーザーの遷移確認あり | [LabFlow-04.md 発言0727（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-1294016c-7009-4679-86b3-7b944638cdf2)、[LabFlow-04.md 発言0735（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-dd598f9f-d8ce-425e-bb0b-e4c4f4c0649b)、[LabFlow-04.md 発言0759（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-dd865aa1-718b-4de5-b00a-3911681d26a4)、[LabFlow-04.md 発言0771（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-55a5f477-b6f0-4b29-80b6-e234219b76b0)、[LabFlow-04.md 発言0781（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-2b6c6bca-90ad-4889-83fc-25c104a7b8b7)、[LabFlow-06.md 発言1183（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a6ba75a2-37c5-47e8-85e7-fa49a6378d11) |
| 08〜10 | Appの状態更新、実験一覧から詳細へ | ID一致の要素だけ更新。09は状態に応じたボタン案と詳細表示の出題が混在。詳細への選択は10でも扱う | 基礎コードあり。後にRouterへ。旧番号の重複は原文どおり | [LabFlow-04.md 発言0787（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-5acc04b3-64b6-4522-a2e0-5c10e2be14c9)、[LabFlow-04.md 発言0795（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-b2248a59-2146-4a6b-8c72-292627324170)、[LabFlow-05.md 発言0801（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-5e70ee0d-ecb0-41f8-a26f-5c8aa7f8f429)、[LabFlow-05.md 発言0809（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-806cebc5-2972-40e4-b090-394f33f58efd)、[LabFlow-05.md 発言0813（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-88eef972-90fb-4a3e-97ed-37c2f73ccdab) |
| 11〜13 | ExperimentDetails閲覧/編集、下書き・保存/取消、ExperimentCreate新規登録 | Hooksの配置、保存と取消、クリック時の関数呼び出し、ID生成を確認 | 登録・詳細・編集のコードあり。後の18で検証強化 | [LabFlow-05.md 発言0819（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-d2f91b16-6a80-4d10-9029-66f6a0ddb316)、[LabFlow-05.md 発言0825（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-5ece4976-fa71-4cc3-b92e-fa46e31e9aae)、[LabFlow-05.md 発言0827（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-a3d8bee1-b4a6-46a6-8e14-d561e77756c9)、[LabFlow-05.md 発言0833（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-6a522700-b8b9-42e3-a899-e0491f42c910)、[LabFlow-05.md 発言0835（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-fd7f2a28-60d1-490c-8b16-ddc28d882efc)、[LabFlow-05.md 発言0857（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-24160252-4440-44bb-bbc5-15a66fb3fac3)、[LabFlow-05.md 発言0861（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-0e76111a-a43c-434f-895c-d32d8ed9e097) |
| 14-①〜㉒ | JSからTS。types、ファクトリ、App/list/detail/Dashboard/StatusCard | findのundefined、selectのstring、型ガード、Record、Object.entries、コールバックpropsを段階確認 | TS化コードあり。旧App内画面管理などは16で更新 | [LabFlow-05.md 発言0866（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-2c0e7b7d-0ce9-44e2-ae00-6f93bdf8bda5)、[LabFlow-05.md 発言0876（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-c3399af6-ac48-41c4-8169-f437dc35ffae)、[LabFlow-05.md 発言0888（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-a5ddc1b7-b124-400e-833f-708f87efdd20)、[LabFlow-05.md 発言0898（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-bb58ce7d-ad20-4f28-a401-a8654b7fb46a)、[LabFlow-05.md 発言0904（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-8e41b99b-f6d3-4bec-947b-f5ecc8d946e3)、[LabFlow-05.md 発言0926（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-0df408f7-d833-4925-8f9e-aae8830c5875)、[LabFlow-05.md 発言0936（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-c1efcf65-abae-4e9c-8497-cd960a8fe57e)、[LabFlow-05.md 発言0946（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-97e7399d-a90c-46cd-8571-b96b943014ce) |
| 15-①〜⑯、15.5 | App・一覧・ConfirmDialog。変更要求→保留→確定/取消 | 申請が親に届くか、dialogがDOMにあるか、showModalが呼ばれたかを順に確認。Hooksはコンポーネント内 | 共有状態はProviderへ移行。DOM/ブラウザ操作は現環境で再確認 | [LabFlow-05.md 発言0948（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-4f46666c-0aa2-4580-bb8b-8da5c697b69d)、[LabFlow-05.md 発言0954（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-5723950c-9816-4ede-9c4c-17983878f3d5)、[LabFlow-05.md 発言0984（2026-10-19）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-ec94b4ed-95bc-441b-9837-9d3b475169f5)、[LabFlow-06.md 発言1048（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-81a8eaf7-84a5-41fd-8f71-41ee57e0188c)、[LabFlow-06.md 発言1056（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-9b7575be-3dd3-4e05-970e-0597894bca27)、[LabFlow-06.md 発言1061（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-b0cdce3e-1800-47ff-94bd-89875ce0dd77)、[LabFlow-06.md 発言1062（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-058597c8-a018-472c-8828-4832f548fa28) |
| 16 | TailwindとUIの土台 | 既存画面を活かす。レイアウトとルーティングから段階導入 | Tailwind設定とスタイルあり | [LabFlow-06.md 発言1070（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-b0419be5-bca6-4ef4-9cba-88b189a80f28)、[LabFlow-06.md 発言1072（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-add5a0f4-c505-4a4c-870d-b1d0d655553b)、[LabFlow-06.md 発言1080（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-9eb9b983-dc56-4724-a318-0afdc47284f6) |
| 16-2〜16-16 | Router、AppLayout、Header、Sidebar、Content、詳細・新規・一覧への遷移、旧state撤去 | pathとOutlet、Link/NavLink、navigate、URLのID、戻る導線。props受け渡し案を経てContextへ | 主要ルートをコード確認。直リンク・再読込は静的ホスト込みで再確認 | [LabFlow-06.md 発言1082（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-dac17d1c-5811-4896-926b-030fc20448c1)、[LabFlow-06.md 発言1098（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-7f51a267-2405-433d-915f-8134e717f3ff)、[LabFlow-06.md 発言1102（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-beced450-5d6e-4aa6-be62-bdb24d9855ac)、[LabFlow-06.md 発言1122（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-18666e2e-d851-4ce8-91d0-41326fe91449)、[LabFlow-06.md 発言1130（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-49d2582e-bff0-4c02-8966-216f1d42bfb9)、[LabFlow-06.md 発言1140（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-3d97bea2-bfb6-433d-a902-6bfe41cb0cc5)、[LabFlow-06.md 発言1183（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a6ba75a2-37c5-47e8-85e7-fa49a6378d11) |
| 16-17〜16-29周辺 | ExperimentContext、Provider、useExperiment、各画面のContext対応 | Providerの外でHook使用時の扱い、URLで詳細データ取得、RouterProvider接続、遷移と更新 | 16-27等は候補を含む。16-29の分岐ラベル案と17の共通化を区別 | [LabFlow-06.md 発言1144（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-e00e7bd5-0c9d-4ee4-b64b-2dcbb46acb16)、[LabFlow-06.md 発言1146（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-5dfb0c92-8acf-4bb9-96b8-a7b010b8efd1)、[LabFlow-06.md 発言1176（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a1aaa473-4eb5-4275-b50b-cac655def70b)、[LabFlow-06.md 発言1183（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a6ba75a2-37c5-47e8-85e7-fa49a6378d11)、[LabFlow-06.md 発言1190（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-5712db58-23da-4a70-9334-ad73c98e28b9)、[分岐30](../../../../Downloads/LabFlow-export/LabFlow-branches.md) |
| 17-1〜17-7 | 六つのExperimentStatus、集計・ラベル、一覧のタブ | 旧グループを外してDashboard、一覧、カードを同期。定数からラベルを参照 | 六状態コードあり。ConfirmDialog等の重複の整理は候補 | [LabFlow-06.md 発言1196（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-5eb69dca-3908-4578-ba63-d53b81656902)、[LabFlow-06.md 発言1200（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-4e6cb437-d0ce-4520-9d71-36bf11e0ef7e)、[LabFlow-07.md 発言1201（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-f5a11783-55b4-40f1-b039-f44363b4cedf)、[LabFlow-07.md 発言1210（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-df72f015-bdc7-40bf-8f91-c9c7a7fa8323)、[LabFlow-07.md 発言1220（2026-11-04）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-0ef7d637-b86f-4bb8-8bb4-10337041c464) |
| 18-1〜18-7 | Zodへ移行。ChangeHistory、BaseProcess、event/period、Experiment、初期データ | extend、discriminatedUnion、inferで一貫させる。旧データと検証 | 実装あり。直接依存未宣言。現行の工程階層は19で変更 | [LabFlow-07.md 発言1240（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-a507795f-0a51-4fff-a171-97727c9563f9)、[LabFlow-07.md 発言1242（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-fccd207f-c018-4edd-8100-cbb9449dabf4)、[LabFlow-07.md 発言1248（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-46d8d54e-7d7f-4293-a26a-0e72ae41fb11)、[LabFlow-07.md 発言1250（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-3e21fe37-5173-4d45-a8ca-00f394fd032e)、[LabFlow-07.md 発言1252（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-3bc237c1-90f4-42c3-b675-5c24c3ec1063)、[LabFlow-07.md 発言1254（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-f8b0a08d-f5b8-47c5-8d85-7da6a5fcbf9d) |
| 18-8A/B/C | ExperimentCreate、createExperiment、フォーム用スキーマ | 概要等を登録、必須名をsafeParse。フォームの文字列と保存データを分離 | コードあり。全項目・再読込は未確認 | [LabFlow-07.md 発言1266（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-acbc6967-739c-4285-a782-0ffbb6b0395f)、[LabFlow-07.md 発言1270（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-6ab603e1-29ad-4a96-9f5c-fc39ad6b3566)、[LabFlow-07.md 発言1274（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-78b4e810-2097-4b1f-8f50-1080ae01bcf5)、[LabFlow-07.md 発言1276（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-fa7e00c5-dfe1-4847-b98f-b94e2452b936)、[LabFlow-07.md 発言1284（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-5b26004c-5a05-4fcb-8c23-a9dc40c39db2) |
| 18-9A、18-9B①〜⑬ | 詳細表示・編集、保存、取消、検証、エラー表示と解消 | 編集開始時に保存値を複写。保存時だけ共有データ更新。Zodエラーとフィールドを対応。推奨エラーAPIの検討 | 実装コードと11/11のコミット。詳細でステータス変更確認と保存の整合は要確認 | [LabFlow-07.md 発言1290（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-21b0b9ab-0bf5-4ce6-9f3e-0005cec55060)、[LabFlow-07.md 発言1292（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-912817df-f80d-4956-876a-252c57b3e5f8)、[LabFlow-07.md 発言1386（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-ecf035ba-a684-46c6-a94d-4080b9fc78ae)、[LabFlow-07.md 発言1394（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-2a18b1e4-0324-45e9-a57f-e427ac2a4802)、[LabFlow-07.md 発言1400（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-131692e9-fb5a-4a25-a9f5-68a7d500481b)、[LabFlow-08.md 発言1412（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-9518903f-2c60-4a90-b45b-dd3e202e89e3) |
| 18-10①② | Context定義とExperimentProviderを分割、利用画面を維持 | 既存の遷移・更新、Provider内外の責務を確認 | コードあり。読み取りによる照合 | [LabFlow-08.md 発言1413（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-b46bb425-4f0e-47f2-a790-01e88849af3f)、[LabFlow-08.md 発言1420（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-c7bc7e90-1f7f-4775-80c1-1bd4d8dd6794)、[LabFlow-08.md 発言1426（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-b3cd80b6-daa8-4405-b0e3-98bfe6852917)、[LabFlow-08.md 発言1432（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-f47a91eb-1e87-49bc-8a81-d0c98aaf492f) |
| 19-1、19-2①〜③、19-3 | 並行Runの要件、階層・スキーマ・初期データ | 実験→Run→Phase→Step。Stepだけが単日・期間の型を持つ。Phase進捗案は仕様確定と実装を要確認 | 階層と初期データはコードあり。集計・検索・DBモデルが残る | [LabFlow-08.md 発言1440（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-881cf5c5-b79c-4aaf-84cd-603ac2e5399e)、[LabFlow-08.md 発言1450（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-cc00f01d-5096-4501-8323-a1ac78427f5e)、[LabFlow-08.md 発言1460（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-3c1f2efd-4c47-4311-8b9f-e4cc43c76c86)、[LabFlow-08.md 発言1466（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-24fb96b3-db8f-4ea2-9425-6968ebcaed27) |
| 19-4①〜⑧ | createRun、Provider.addRun、ExperimentDetails、RunCreateDialog | ID生成、更新対象の実験だけrunsを追加、ダイアログの開閉とRun一覧表示 | b77f53e以前の実装。新しいRunを長い一覧に追加できるよう追加ボタンを見出し近くに配置 | [LabFlow-08.md 発言1474（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-72721ee3-d307-4d3a-91b4-1fded89f36a1)、[LabFlow-08.md 発言1499（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-59de6c2e-f4ec-414f-aa26-4fb9a9d25d9c)、[LabFlow-08.md 発言1502（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-d4e7ed44-dcdc-46fc-80e2-7f7313b2c757)、[LabFlow-08.md 発言1509（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-430ab407-e1f5-4144-97f2-d13894543eda) |
| 19-5①〜④ | 選択Run ID、find、RunDetailPanel・閉じる操作 | 選択対象だけ表示し、閉じる時に選択を解消。後日ネイティブdialog化 | ユーザー動作報告あり。現在のRunパネルと今後のExperimentパネルを区別 | [LabFlow-08.md 発言1517（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-22ece5a3-276f-4d41-a7f9-a1a1fd820028)、[LabFlow-08.md 発言1519（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-fe86213f-7af1-44fd-a5df-3cbe3128d4ce)、[LabFlow-08.md 発言1527（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-c01ce3dc-34d5-466c-b41d-61dfacce347a)、[LabFlow-08.md 発言1569（2026-11-13）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-c8e82c96-a1f3-4554-9da1-666b289bce4c) |
| 19-6①〜③ | createPhase、Provider.addPhase、RunDetailPanel | IDと空のstepsを持つPhaseを生成、対象Runだけ更新。空欄検証・フォーム開閉 | 追加の実装コードあり。フォーカスは後続 | [LabFlow-08.md 発言1531（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-df7041c7-64cd-4e1a-b374-40d1e103397e)、[LabFlow-08.md 発言1535（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-49915d31-5f40-4266-ad05-a15143e2d41f)、[LabFlow-08.md 発言1583（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-d78d13f0-4b2a-499b-b1aa-d354648637e3)、[LabFlow-08.md 発言1589（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-95e775b2-0ff0-4f05-a8b7-d98c73e91a9f)、[LabFlow-08.md 発言1591（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-5d4599b4-f347-4acd-93ef-6178eee798bd) |
| 19-7①〜⑨ | addStep/createStep、フォーム・分岐と表示 | 入れ子更新はStep←Phase←Run←Experimentを内側から構築。event/periodの入力と保存値を区別 | 追加はコミット 1f21b6b。様々な入力を最新コードで再確認 | [LabFlow-08.md 発言1597（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-ff51b845-a2d7-4892-a842-236177621ea2)、[LabFlow-08.md 発言1599（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-464deaf7-dfdb-41c2-9f88-468ad56e3383)、[LabFlow-09.md 発言1605（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-8b153c52-8292-49a7-a57a-1bdded1e57c7)、[LabFlow-09.md 発言1607（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-3cfbc7bf-391e-4e8e-9ebe-910509e7f17d)、[LabFlow-09.md 発言1625（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-916e0b21-af07-43bc-8b8c-6db4311b7b7f)、[LabFlow-09.md 発言1651（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-70fc4c5d-ba4a-46bb-80e0-d9c971c3ae67)、[LabFlow-09.md 発言1655（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-88f5205a-6094-4ec0-929e-e3f720654744)、[LabFlow-09.md 発言1664（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-ebb29524-f663-4e2d-9415-1b24a5401ced) |
| 19-8の編集小課題 | Step選択、編集フォーム、Provider.updateStep | 編集対象ID、フォーム表示と保存を分離。Stepドメイン型へ変換して同一IDだけ置換 | 11/22ユーザー動作報告、コミット b77f53e。Copilot修正を含む | [LabFlow-09.md 発言1676（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-67ceb398-0cf1-4000-b090-aae0220ec2da)、[LabFlow-09.md 発言1683（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-aa1ba9aa-d84b-482a-9423-5d288c5cbf09)、[LabFlow-09.md 発言1699（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-a7852d38-3dea-4db7-9ff7-bb58541fa94b)、[LabFlow-09.md 発言1733（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-68044360-d02c-4b2d-9bf7-e5f99417fb96)、[LabFlow-09.md 発言1787（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-7b5d3b60-603c-470f-9ac3-4ff88e797d89)、[LabFlow-09.md 発言1795（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-dfaba544-5af5-400e-b6ed-4abef0d55f0c)、[LabFlow-09.md 発言1799（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-c19626e2-7a93-4123-9a5f-c4b22313b444) |
| 19-8 完了・取消 | RunDetailPanel、既存onUpdateStepを再利用 | 日付なし→補完、既入力→保持、取消と再完了、period開始日空欄、予定やメモ不変 | 未コミットコード確認。会話で全テストケースを確認した証拠なし | [LabFlow-10.md 発言1818（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-9e6145c6-b69b-4df5-9ca4-524a5ecf26d0)、[LabFlow-10.md 発言1822（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-851707d8-ea9e-42ee-bf97-92ba6d1e0a1b)、[LabFlow-10.md 発言1823（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-be4cf17b-48d0-4528-bc2c-8be7ff109807)、[LabFlow-10.md 発言1829（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-8009ca7c-3246-4b5e-8388-1a25d12ce7d1)、[LabFlow-10.md 発言1835（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-40bf876e-c27e-4699-81f8-ab5b1736b182) |
| 19 フォーカス制御 | RunDetailPanel、Phase追加とStep追加、useRef/useEffect | Runを開く、Phase入力、Phase追加後、Step入力。最初の描画・キー操作・再レンダーで誤移動しない | 11/25時点の出題はStep入力への移動。11/26作業ツリーに実装あり。型エラーと実機確認が残る | [LabFlow-10.md 発言1837（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-88ae6900-03bf-4af1-bed9-b5c51ba5ee8b)、[LabFlow-10.md 発言1841（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-23970647-a645-4406-8fd4-3f9bcfb094b0)、[LabFlow-10.md 発言1843（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-654074e4-13e2-4dff-947c-0245872d2b2b)、[LabFlow-10.md 発言1855（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-0e8bc90b-ddba-4bde-8a98-fdac9f1c1741)、[LabFlow-10.md 発言1859（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-a63d5188-5574-42ac-b0ed-4c2b026ff8f6)、[LabFlow-10.md 発言1861（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-fecc4187-4dbf-4f78-8387-bf9516304289)、[LabFlow-10.md 発言1865（2026-11-23）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-99a86231-a3b6-4f7f-8597-86375329334e)、[LabFlow-10.md 発言1879（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-7c288631-ad80-4f93-9743-7ec3b529fe5f)、[LabFlow-10.md 発言1880（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-73ee9e55-b61d-46d1-8fd7-6b63137e49a5)、[LabFlow-10.md 発言1894（2026-11-25）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-27855c10-2bf3-47d7-9c10-04531e288c6e) |

## サブミッション見出し索引

本編に出現した番号を原文の出題見出しと結びつける。途中の改訂や重複は経緯として残す。見出しは出題・レビューの記録で、達成状況は上表を参照。

### Mission 01

- 01 中断中の実験だけ表示する。[LabFlow-04.md 発言0677（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-3c1c9b7f-15d5-4342-9bee-e14cd7c66b65)
- 01-② 最初の1行を書いてみよう！。[LabFlow-04.md 発言0679（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-77e923aa-a228-4c36-9710-57d07ed96bd5)
- 01-③ 次は `map()`！。[LabFlow-04.md 発言0681（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-7edef29f-942a-43e1-9a42-c501b230cf7f)

### Mission 02

- 02 Dashboardのカードを共通化！。[LabFlow-04.md 発言0691（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-048f8f50-5376-4feb-a939-6342536b48b0)
- 02-② 今度は親から呼び出そう！。[LabFlow-04.md 発言0695（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-797e0673-33b7-486b-a295-321f736de7f1)
- 02-③ いよいよ `map()` で共通化！。[LabFlow-04.md 発言0697（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-cb1c6bd0-678a-48f5-b130-4cedd783d463)

### Mission 03

- 03-② 進行中の実験を数えよう！。[LabFlow-04.md 発言0707（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-84b543e6-2145-4121-82cd-c205d294ac30)
- 03-③ 2つを組み合わせよう！。[LabFlow-04.md 発言0709（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-2894389a-54c8-412f-a0a6-fed05fc1cda5)
- 03-④ 計算した件数をカードに表示する！。[LabFlow-04.md 発言0715（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-d3e33bd9-853f-4dda-95f4-00074ca228b3)

### Mission 04

- 04 Dashboardのカードを配列で管理する！。[LabFlow-04.md 発言0719（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-7c4ba0e0-0b10-454f-a490-62ec1b2f0045)
- 04-② いよいよ `map()` で表示！。[LabFlow-04.md 発言0721（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-1c730172-7d87-46b6-bb60-400028d87e94)

### Mission 05

- 05-① まずはpropsを受け取ろう！。[LabFlow-04.md 発言0727（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-1294016c-7009-4679-86b3-7b944638cdf2)
- 05-② 関数もpropsで渡そう！。[LabFlow-04.md 発言0729（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-f359c599-193c-4386-b628-fb8c602edce7)
- 05-③ StatusCardをクリック可能にしよう！。[LabFlow-04.md 発言0731（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-5ecf426f-f07d-48ed-a810-e0c45a08d8ce)
- 05-④ 最後はAppとの接続！。[LabFlow-04.md 発言0733（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-16a3baf4-3016-4ce2-93a9-0439b50fdb76)
- 05-⑤ 最後の確認！。[LabFlow-04.md 発言0735（2026-10-14）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-dd598f9f-d8ce-425e-bb0b-e4c4f4c0649b)

### Mission 06

- 06 実験一覧のタブ連携。[LabFlow-04.md 発言0759（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-dd865aa1-718b-4de5-b00a-3911681d26a4)
- 06-① propsを受け取ろう！。[LabFlow-04.md 発言0759（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-dd865aa1-718b-4de5-b00a-3911681d26a4)
- 06-② いよいよ実験の絞り込み！。[LabFlow-04.md 発言0763（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-7a017591-8a8f-419d-b1ef-3aebd863352a)
- 06-③ 絞り込んだ実験を画面に表示！。[LabFlow-04.md 発言0765（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-5a70e97f-956d-44f5-ba75-15bc1034c5f4)
- 06-④ 実験が0件のときの表示。[LabFlow-04.md 発言0771（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-55a5f477-b6f0-4b29-80b6-e234219b76b0)
- 06-⑤ 選択中のタブ名を表示！。[LabFlow-04.md 発言0775（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-2eddf8ff-017b-4849-80fb-bcedb25a58ce)
- 06-⑥ タブ名を画面に表示！。[LabFlow-04.md 発言0777（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-3b843acb-6aab-490b-9434-788dae85e76d)

### Mission 07

- 07 実験一覧のタブをクリックで切り替える！。[LabFlow-04.md 発言0781（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-2b6c6bca-90ad-4889-83fc-25c104a7b8b7)
- 07、 ロジック完成！。[LabFlow-04.md 発言0785（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-d548a69f-bcd4-4b32-851e-649fd32f8ce9)

### Mission 08

- 08 実験のステータスを変更する！。[LabFlow-04.md 発言0787（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-5acc04b3-64b6-4522-a2e0-5c10e2be14c9)

### Mission 09

- 09 実験の状態に応じてボタンを出し分ける！。[LabFlow-04.md 発言0795（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-04.md#msg-b2248a59-2146-4a6b-8c72-292627324170)

### Mission 10

- 10 実験一覧から詳細画面を表示する！。[LabFlow-05.md 発言0809（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-806cebc5-2972-40e4-b090-394f33f58efd)

### Mission 11

- 11 実験詳細の閲覧／編集モード切り替え。[LabFlow-05.md 発言0819（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-d2f91b16-6a80-4d10-9029-66f6a0ddb316)

### Mission 12

- 12 編集内容を保存・キャンセルする。[LabFlow-05.md 発言0827（2026-10-15）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-a3d8bee1-b4a6-46a6-8e14-d561e77756c9)

### Mission 13

- 13 実験の新規登録機能を設計する！。[LabFlow-05.md 発言0835（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-fd7f2a28-60d1-490c-8b16-ddc28d882efc)
- 13の ゴール。[LabFlow-05.md 発言0835（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-fd7f2a28-60d1-490c-8b16-ddc28d882efc)
- 13、 次のステップ！。[LabFlow-05.md 発言0839（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-8e74d288-0145-4db6-80d5-4af9a57bce59)
- 13-④ 新規登録画面への移動。[LabFlow-05.md 発言0851（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-052cd037-07df-4207-bcd4-9e283bc0b998)
- 13-⑤ 新規登録ボタンをつなぐ！。[LabFlow-05.md 発言0853（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-9a42cd35-b772-4c7a-b73d-25e5ac4b1f89)
- 13-⑥ いよいよ画面を表示する！。[LabFlow-05.md 発言0855（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-d9ecf0ad-85b8-4dc9-9d19-f52644811ba1)

### Mission 14

- 14 TypeScript移行編。[LabFlow-05.md 発言0865（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-fc892626-4697-4e54-8136-dc20c9f34ea6)
- 14-① 型定義ファイルを作ろう！。[LabFlow-05.md 発言0866（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-2c0e7b7d-0ce9-44e2-ae00-6f93bdf8bda5)
- 14-② ！。[LabFlow-05.md 発言0868（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-fae9dc23-a627-4bf0-a8f6-b549db098062)
- 14-③ 新規実験を作る専用関数！。[LabFlow-05.md 発言0872（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-12e6d00d-79d0-4206-941a-4fdda326f251)
- 14-④ `App.jsx` → `App.tsx`。[LabFlow-05.md 発言0876（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-c3399af6-ac48-41c4-8169-f437dc35ffae)
- 14-⑤ 存在しないページを防げ！。[LabFlow-05.md 発言0878（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-75fc80ec-0984-4da3-ae6f-8afe6c7cf18c)
- 14-⑥ タブにも型を付けよう！。[LabFlow-05.md 発言0880（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-558f5ee7-9328-4e29-b482-21e40d84bee2)
- 14-⑦ 関数の引数にも型を付ける！。[LabFlow-05.md 発言0882（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-1382cb8e-b124-4053-9ca1-86703ba10340)
- 14-⑧ ステータス更新関数を型付け！。[LabFlow-05.md 発言0884（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-a77410e8-ed4b-4b2f-8290-7e229cad2f1c)
- 14-⑨ 残りの関数も型付け！。[LabFlow-05.md 発言0886（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-111bce53-c38c-41ca-abcc-cd04cec97297)
- 14-⑩ `.find()` の戻り値は？。[LabFlow-05.md 発言0888（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-a5ddc1b7-b124-400e-833f-708f87efdd20)
- 14-⑪ `undefined` の安全な扱い方！。[LabFlow-05.md 発言0890（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-8d73190d-5b81-41d0-a24c-ae30b109bbc4)
- 14-⑫ `draftStatus` の型はどうなる？。[LabFlow-05.md 発言0892（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-dd894cc9-a2a3-4efa-b3e9-b10403910080)
- 14-⑬ `<select>` と `ExperimentStatus` の型問題。[LabFlow-05.md 発言0898（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-bb58ce7d-ad20-4f28-a401-a8654b7fb46a)
- 14-⑭ `as` を使わずに型を守る！。[LabFlow-05.md 発言0900（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-dfbcd41f-7116-4e8a-a2f2-ee6dcfb6bbb0)
- 14-⑮ 型ガードを実際に使おう！。[LabFlow-05.md 発言0902（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-2d7722bc-7943-45e5-be92-d67d4a8bf4df)
- 14-⑯ `ExperimentList.tsx` のpropsを型付け！。[LabFlow-05.md 発言0908（2026-10-16）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-47a5b0ee-326a-48cd-ae9a-d22388512777)
- 14-⑰ `statusGroups` に型を付けよう！。[LabFlow-05.md 発言0912（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-b8a9dddb-696f-4aa9-9928-9e7852891ecd)
- 14-⑱ `Object.entries()` の型問題！。[LabFlow-05.md 発言0922（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-67ffdb70-6a53-4493-a78a-9fc42da78c49)
- 14-⑲ DashboardのPropsに型を付けよう！。[LabFlow-05.md 発言0930（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-55bd877a-235e-4142-8a77-58ce10310f60)
- 14-⑳ StatusCardのPropsを調査せよ！。[LabFlow-05.md 発言0934（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-57e3735f-563b-48bb-9955-894caa3fd161)
- 14-㉑ dashboardCardsの型を定義しよう！。[LabFlow-05.md 発言0938（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-4821b3bc-6c19-48c5-819c-f8a5bf7c2e4b)
- 14-㉒ LabFlowの型・Props・State総整理。[LabFlow-05.md 発言0944（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-ec62a304-732f-4093-9c42-4cde311bcac4)

### Mission 15

- 15-① ステータス変更機能の設計。[LabFlow-05.md 発言0948（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-4f46666c-0aa2-4580-bb8b-8da5c697b69d)
- 15-② 確認待ちの変更内容を型にしよう！。[LabFlow-05.md 発言0950（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-77fdc9a4-98d6-4c8d-b10e-c1c52bcdaa73)
- 15-③ 変更申請を受け付けよう！。[LabFlow-05.md 発言0952（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-96ebdf47-ced6-47f9-b194-db02ded520ea)
- 15-④ 確認待ち案件をキャンセルしよう！。[LabFlow-05.md 発言0954（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-5723950c-9816-4ede-9c4c-17983878f3d5)
- 15-⑤ ステータス変更を確定しよう！。[LabFlow-05.md 発言0956（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-a8eb92cf-d8a8-47a8-b2a8-981ea010d4d6)
- 15-⑥ 一覧画面と本社をつなごう！。[LabFlow-05.md 発言0958（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-018d9a5e-f607-43d2-b558-dd5750cff89c)
- 15-⑦ 変更したいステータスを選べるようにする！。[LabFlow-05.md 発言0960（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-2ded49dd-dc44-4ec2-af46-4fd3765fb0cd)
- 15-⑧ 選択肢を `<option>` に変換！。[LabFlow-05.md 発言0962（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-27828089-ef83-4729-a37a-ee4d5a46180c)
- 15-⑨ selectを実験データとつなぐ！。[LabFlow-05.md 発言0964（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-4ed8cf3a-5907-4f17-b6f2-c50848e9041a)
- 15-⑩ 選択したステータスを変更申請する！。[LabFlow-05.md 発言0966（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-f13d087c-4807-4eb4-b3aa-c413bb7e52a6)
- 15-⑪ 同じステータスなら変更申請しない！。[LabFlow-05.md 発言0968（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-4f7ef220-0f19-403c-aed1-72dea0168e13)
- 15-⑫ ConfirmDialogのPropsを設計しよう！。[LabFlow-05.md 発言0970（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-0442e6c8-74df-4ff7-af5d-c2faa7b5da49)
- 15-⑬ ConfirmDialogを実装しよう！。[LabFlow-05.md 発言0972（2026-10-17）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-e507bb53-ab48-4251-9ba4-179649d3f233)
- 15-⑭ AppからConfirmDialogを表示しよう！。[LabFlow-05.md 発言0976（2026-10-19）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-0d04a927-2544-49e2-bfba-144c817fd23b)
- 15-⑮ Propsをつなごう！。[LabFlow-05.md 発言0982（2026-10-19）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-5b5eb02e-aff8-40a3-ac4b-5c30dfeea057)
- 15-⑯ いよいよ動作確認！。[LabFlow-05.md 発言0984（2026-10-19）](../../../../Downloads/LabFlow-export/LabFlow-05.md#msg-ec94b4ed-95bc-441b-9837-9d3b475169f5)
- 15.5 ステータス変更が反映されない原因を探せ！。[LabFlow-06.md 発言1048（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-81a8eaf7-84a5-41fd-8f71-41ee57e0188c)

### Mission 16

- 16 LabFlowのデザイン基盤を作ろう！。[LabFlow-06.md 発言1070（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-b0419be5-bca6-4ef4-9cba-88b189a80f28)
- 16の 続き！。[LabFlow-06.md 発言1074（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-1f62d367-f8f3-4657-b848-42383bc7fe4b)
- 16は このデザインをTailwindで再現しよう！。[LabFlow-06.md 発言1078（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-9e6633be-03f4-42f8-b016-85cf79591180)
- 16-2 React Routerの準備。[LabFlow-06.md 発言1082（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-dac17d1c-5811-4896-926b-030fc20448c1)
- 16-2の 確認！。[LabFlow-06.md 発言1086（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-be1a7a92-5d53-46c4-ab27-2550e367ab55)
- 16-3 AppLayoutを作成せよ！。[LabFlow-06.md 発言1090（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-af4766bd-0e35-4d4c-96fc-15f096f8ac44)
- 16-4 AppLayoutを組み立てる！。[LabFlow-06.md 発言1096（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a9506114-a4ce-4435-a10e-52c0f9b93ce5)
- 16-5 HeaderとSidebarを作れ！。[LabFlow-06.md 発言1100（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-c36a7448-68a8-443d-b1b6-5efeb7ff3b0a)
- 16-6 最後の仕上げ。[LabFlow-06.md 発言1112（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-c20a5ec9-87c9-4e44-bd1d-693d34cf8702)
- 16-7 Routerの土台を完成させる。[LabFlow-06.md 発言1114（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-6d97ff50-8f9f-42dc-94b0-a4e446c49b0c)
- 16-8 Appの役割を整理！。[LabFlow-06.md 発言1116（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-e2d51efe-87fb-4c33-8668-e6aa01f494ab)
- 16-10 propsをどう渡す？。[LabFlow-06.md 発言1122（2026-11-02）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-18666e2e-d851-4ce8-91d0-41326fe91449)
- 16-12 実験詳細への遷移をRouter化！。[LabFlow-06.md 発言1130（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-49d2582e-bff0-4c02-8966-216f1d42bfb9)
- 16-13 新規登録画面への遷移！。[LabFlow-06.md 発言1132（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-d57519da-f64a-43c1-9c5e-e313745cc330)
- 16-14 Dashboardから実験一覧へ！。[LabFlow-06.md 発言1134（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-f209cc5f-b167-4737-9eec-7f3713a94e2e)
- 16-15 実験登録後の処理をRouter化！。[LabFlow-06.md 発言1136（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-da101f2f-c412-434f-97b1-4f5dd75ae944)
- 16-16 残った画面遷移を整理！。[LabFlow-06.md 発言1138（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-e4797e3d-6dd5-429f-9680-136788c2675d)
- 16-17 React Contextの土台を作る！。[LabFlow-06.md 発言1144（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-e00e7bd5-0c9d-4ee4-b64b-2dcbb46acb16)
- 16-18 Context本体を作ろう！。[LabFlow-06.md 発言1146（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-5dfb0c92-8acf-4bb9-96b8-a7b010b8efd1)
- 16-19 Providerでデータを共有せよ！。[LabFlow-06.md 発言1152（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-8bf18c44-4443-4d2b-ae87-950aa4a8f3cd)
- 16-20 Contextを受け取る！。[LabFlow-06.md 発言1154（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-7b12c53a-fcf7-4eb2-a43e-3c9cea611466)
- 16-21 カスタムHookを作ろう！。[LabFlow-06.md 発言1164（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-e719cbfa-725e-4ab2-a144-3fcb8d04479c)
- 16-22 DashboardをカスタムHookに切り替え！。[LabFlow-06.md 発言1166（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-77a79fdb-60a1-450a-895b-f2503a10b445)
- 16-23 ExperimentListをContext対応！。[LabFlow-06.md 発言1168（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-dfe2717d-8c1a-4476-80e6-ebbaa908f157)
- 16-24 ExperimentCreateをContext対応！。[LabFlow-06.md 発言1170（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-6f0ae759-2de6-4a13-b939-6ac5d6f32be7)
- 16-25 URLのIDから実験を取得する。[LabFlow-06.md 発言1174（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-60c748f3-6245-4c5f-a524-7e08edd31cf2)
- 16-25、 次の一手！。[LabFlow-06.md 発言1176（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-a1aaa473-4eb5-4275-b50b-cac655def70b)
- 16-26 RouterProviderを接続！。[LabFlow-06.md 発言1180（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-5ae84035-ec11-43f0-a23a-263f01abb6cb)
- 16-28 ページ再読み込みテスト！。[LabFlow-06.md 発言1186（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-45d885a5-37c9-4152-951d-e24017631d1f)

### Mission 17

- 17-1 まずは型を統一！。[LabFlow-06.md 発言1194（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-06.md#msg-46563ea2-0b09-4277-865e-0e98f5fb91af)
- 17-2 まずはグループ分けを撤去！。[LabFlow-07.md 発言1202（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-bbfd5676-60c1-4eb0-ab64-f3a9393468f7)
- 17-3 Dashboardの6ステータス化！。[LabFlow-07.md 発言1206（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-2b1e41ca-a97a-4b95-961f-fee5b18010ca)
- 17-5 ステータスラベルを共通化！。[LabFlow-07.md 発言1212（2026-11-03）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-598aaf70-5856-4c03-88f9-52a4ecefe52f)
- 17-7 共通化の動作確認！。[LabFlow-07.md 発言1220（2026-11-04）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-0ef7d637-b86f-4bb8-8bb4-10337041c464)

### Mission 18

- 18-1 Experiment型を拡張せよ！。[LabFlow-07.md 発言1236（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-7c3eb4ee-b5ec-4b70-9349-fa16359e9439)
- 18-2 ChangeHistoryをZod化せよ！。[LabFlow-07.md 発言1242（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-fccd207f-c018-4edd-8100-cbb9449dabf4)
- 18-3 BaseProcessをZod化せよ！。[LabFlow-07.md 発言1244（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-396191c4-48e4-4e4d-87e3-c7c0fcae87ce)
- 18-4 EventProcess・PeriodProcessをZod化せよ！。[LabFlow-07.md 発言1246（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-a370c4da-4344-4a1e-855f-f4e075595517)
- 18-5 ProcessをZod化せよ！。[LabFlow-07.md 発言1248（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-46d8d54e-7d7f-4293-a26a-0e72ae41fb11)
- 18-6 いよいよExperimentをZod化！。[LabFlow-07.md 発言1250（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-3e21fe37-5173-4d45-a8ca-00f394fd032e)
- 18-7 既存データを新しい型に対応させよ！。[LabFlow-07.md 発言1252（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-3bc237c1-90f4-42c3-b675-5c24c3ec1063)
- 18-8 新規登録フォームに実験概要を追加せよ！。[LabFlow-07.md 発言1256（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-e042b52c-2b69-4bd4-891e-2bc3a56a0d15)
- 18-8、 ちょっと改訂！。[LabFlow-07.md 発言1262（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-a480cf66-bf50-4cca-a95c-d17fe7456207)
- 18-8A フォーム用スキーマを作れ！。[LabFlow-07.md 発言1274（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-78b4e810-2097-4b1f-8f50-1080ae01bcf5)
- 18-8B createExperimentを変更。[LabFlow-07.md 発言1274（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-78b4e810-2097-4b1f-8f50-1080ae01bcf5)
- 18-8C 実際にZodで検証。[LabFlow-07.md 発言1274（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-78b4e810-2097-4b1f-8f50-1080ae01bcf5)
- 18-9 実験詳細に登録情報を表示！。[LabFlow-07.md 発言1288（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-0ecf8421-043f-409f-9533-edb482fea56f)
- 18-9A 登録情報を表示せよ！。[LabFlow-07.md 発言1290（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-21b0b9ab-0bf5-4ce6-9f3e-0005cec55060)
- 18-9B 詳細画面の編集機能を拡張！。[LabFlow-07.md 発言1292（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-912817df-f80d-4956-876a-252c57b3e5f8)
- 18-9B① ステータスのonChange。[LabFlow-07.md 発言1304（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-37e6f588-0e93-4f21-a290-d0da965afbcf)
- 18-9B② 保存処理。[LabFlow-07.md 発言1304（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-37e6f588-0e93-4f21-a290-d0da965afbcf)
- 18-9B③ 編集開始とキャンセル。[LabFlow-07.md 発言1304（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-37e6f588-0e93-4f21-a290-d0da965afbcf)
- 18-9B⑤ 実験名を編集できるようにする。[LabFlow-07.md 発言1352（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-18107d96-f73f-4d2a-955a-6dea4b3b4c2e)
- 18-9B⑥ まずは関数の型を考えよう！。[LabFlow-07.md 発言1360（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-d4b12bdb-6cf1-44a3-8143-e39bdacf748a)
- 18-9B⑦ 配列の中の実験を更新しよう！。[LabFlow-07.md 発言1362（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-91af9b6d-edc4-414e-bc71-873ad03578da)
- 18-9B⑧ いよいよ保存ボタン！。[LabFlow-07.md 発言1374（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-ce56984f-35ff-4b72-a2b0-bc6e8a252b0d)
- 18-9B⑨ 保存時のZodバリデーション。[LabFlow-07.md 発言1378（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-6ef8cfaa-b9ad-4d3c-8edd-c2dd3ad62b9a)
- 18-9B⑩ 保存前に検証する！。[LabFlow-07.md 発言1380（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-1b96c033-b2e8-4155-b5dc-2e585b325e5c)
- 18-9B⑪ エラー用stateを作ろう！。[LabFlow-07.md 発言1392（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-c430b9e1-75bc-47f9-b9dd-f24f911a0527)
- 18-9B⑫ 入力したらエラーを消そう！。[LabFlow-07.md 発言1400（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-131692e9-fb5a-4a25-a9f5-68a7d500481b)
- 18-9B⑬ 推奨APIへ変更！。[LabFlow-08.md 発言1408（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-ce58f8e2-bf6d-49d0-aea9-51e575460579)
- 18-10① ExperimentProviderを作ろう！。[LabFlow-08.md 発言1420（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-c7bc7e90-1f7f-4775-80c1-1bd4d8dd6794)
- 18-10 コードレビュー。[LabFlow-08.md 発言1428（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-e82d70e1-7610-4546-a5a0-5b9933053e82)
- 18-10② Provider分離後の動作確認。[LabFlow-08.md 発言1434（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-79e254fc-33a4-4c08-b515-69d81e53f69b)

### Mission 19

- 19へ の追加案：工程テンプレート。[LabFlow-07.md 発言1232（2026-11-07）](../../../../Downloads/LabFlow-export/LabFlow-07.md#msg-1877e8bf-b506-49d7-91e2-ff220a7c77e2)
- 19 実験工程の管理！。[LabFlow-08.md 発言1436（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-e47b232b-136b-4224-afdd-96fd2080e6b1)
- 19-1 まずはデータ構造を設計する。[LabFlow-08.md 発言1436（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-e47b232b-136b-4224-afdd-96fd2080e6b1)
- 19-2 型の設計。[LabFlow-08.md 発言1440（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-881cf5c5-b79c-4aaf-84cd-603ac2e5399e)
- 19-2① まずは命名と構造だけ！。[LabFlow-08.md 発言1442（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-30e9db35-44e9-47ef-844c-3753c79cfa0d)
- 19-2② 次に決めること。[LabFlow-08.md 発言1448（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-85f64b28-cdf1-4fbe-808e-110cd3292922)
- 19-2③ Schemaを整理しよう！。[LabFlow-08.md 発言1450（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-cc00f01d-5096-4501-8323-a1ac78427f5e)
- 19-3 型と初期データを整える！。[LabFlow-08.md 発言1452（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-5751cff3-a3d4-4e3f-ba43-1256f0c355e0)
- 19-3② 初期データを更新！。[LabFlow-08.md 発言1454（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-019d5cc6-86a3-4959-b834-9de7cb9d1a56)
- 19-4 Run追加機能。[LabFlow-08.md 発言1456（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-3202e77b-9d89-439c-a846-58cd2e3a430b)
- 19-4① Runを生成する関数。[LabFlow-08.md 発言1458（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-746f18e5-c9f5-4a92-94f9-f2860aa0280e)
- 19-4② `addRun()` を作ろう。[LabFlow-08.md 発言1460（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-3c1f2efd-4c47-4311-8b9f-e4cc43c76c86)
- 19-4④ Run追加UIの準備！。[LabFlow-08.md 発言1466（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-24fb96b3-db8f-4ea2-9425-6968ebcaed27)
- 19-4⑤ RunCreateDialogの土台！。[LabFlow-08.md 発言1474（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-72721ee3-d307-4d3a-91b4-1fded89f36a1)
- 19-4⑥ 次はstate！。[LabFlow-08.md 発言1480（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-24f2017e-3aa3-4f89-9c7e-050bba993b7c)
- 19-4⑦ 入力欄を作ろう！。[LabFlow-08.md 発言1482（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-66348d56-8502-4ee1-99bb-ba3b3cd9099f)
- 19-4⑧ Run一覧を表示！。[LabFlow-08.md 発言1498（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-b0fd9255-2441-4ea8-aa30-f8c987c44512)
- 19-5① Run選択state。[LabFlow-08.md 発言1508（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-5faf8456-6af9-4821-8c00-14611a73b89e)
- 19-5③ RunDetailPanelを作る！。[LabFlow-08.md 発言1516（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-a2fec951-047f-4edd-b0f9-402125d69691)
- 19-5 進捗。[LabFlow-08.md 発言1520（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-af6d6780-97a0-446d-87c4-ab28750f9bae)
- 19-5④ Run詳細ドロワーを作る！。[LabFlow-08.md 発言1526（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-9cbf0c18-74a9-4adf-9e43-3d6d7b897ee7)
- 19-6 Phase追加機能！。[LabFlow-08.md 発言1530（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-5e726ef5-9d55-4335-91f8-cdef0172f32d)
- 19-6① `createPhase()` を作ろう！。[LabFlow-08.md 発言1530（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-5e726ef5-9d55-4335-91f8-cdef0172f32d)
- 19-6② `addPhase()` をContextに登録！。[LabFlow-08.md 発言1542（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-317de20e-491f-4e38-bf62-60fa3de6b321)
- 19-6③ Phase追加フォームの開閉。[LabFlow-08.md 発言1548（2026-11-11）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-8411635d-e674-4f4c-8e9a-20db21767ed4)
- 19-7 Step管理を実装せよ！。[LabFlow-08.md 発言1598（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-8ec608ce-1245-492b-901f-720efbf0ecdb)
- 19-7① まずは `addStep()` の設計。[LabFlow-08.md 発言1598（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-08.md#msg-8ec608ce-1245-492b-901f-720efbf0ecdb)
- 19-7② `createStep()` の設計。[LabFlow-09.md 発言1606（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-ae02eb95-7c29-4c90-b113-e4ef85d221ea)
- 19-7③ まずStep一覧を表示！。[LabFlow-09.md 発言1630（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-11ee6ea5-5443-438d-8d38-9d8871a2f920)
- 19-7④ Step追加ボタン。[LabFlow-09.md 発言1634（2026-11-15）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-45a538e9-ce77-4c11-b394-c1621b3d84ae)
- 19-7⑥ Stepフォームのstate管理。[LabFlow-09.md 発言1648（2026-11-16）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-48dba8a2-f172-4525-835c-1b22026a42ab)
- 19-7⑦ 入力検証だけ実装！。[LabFlow-09.md 発言1652（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-d6426d76-4f14-4501-bc4e-e1b6143c59aa)
- 19-7⑧ Step保存処理を接続！。[LabFlow-09.md 発言1660（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-7fe65d8c-b85e-45d2-8504-45fdd961d1e8)
- 19-7⑨ 保存後にフォームを閉じる。[LabFlow-09.md 発言1664（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-ebb29524-f663-4e2d-9415-1b24a5401ced)
- 19-8 Step・Runの完了管理。[LabFlow-09.md 発言1676（2026-11-21）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-67ceb398-0cf1-4000-b090-aae0220ec2da)
- 19-8③ 続き！。[LabFlow-09.md 発言1712（2026-11-22）](../../../../Downloads/LabFlow-export/LabFlow-09.md#msg-a1f9134f-1145-47ef-9b4a-3d9323eeba77)
- 19の 区切り。[LabFlow-10.md 発言1870（2026-11-24）](../../../../Downloads/LabFlow-export/LabFlow-10.md#msg-488e599a-9e83-4385-8da2-69273b05ccb4)
