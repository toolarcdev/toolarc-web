---
name: weekly-intake
description: >-
  Builds ToolArc Wednesday weekly-intake (slot ② / Skill A) from GSC collector
  plus Coverage ZIP and ASP CSVs auto-discovered in the work folder. On trigger,
  runs `npm run analyze:weekly` then fills intake. Triggers on short prompts:
  週次メンテナンス実行, 週次インテーク, weekly-intake, Skill A;
  optional work-folder path on the next line. On Wednesday, path may be omitted
  (resolves 01_Daily/YYMM/YYMMDD from Get-Date). Not for Skill B Commit, daily
  maintenance, or reader-theme batch (⑤).
---

# weekly-intake（② Skill A）

## 起動（短プロンプト）

**本線（案1）** — パス必須:

```text
週次メンテナンス実行
D:\ObsidianVault\Vault\01_Daily\2607\260722
```

**水曜ショートカット（案2）** — パス省略可:

```text
週次メンテナンス実行
```

別名トリガー: `週次インテーク` / `weekly-intake` / `Skill A`（同じパス規則）。

長文の必須入力リストをユーザーに要求しない。足りないファイルだけ短く聞く。

## 作業フォルダの解決

1. `Get-Date` で日時取得（メタデータ用）
2. メッセージに `01_Daily\...` または絶対パスがあればそれを作業フォルダとする
3. パスが無く、かつ **今日が水曜** → `D:\ObsidianVault\Vault\01_Daily\{yyMM}\{yyMMdd}\`（例: 2026-07-22 → `2607\260722`）
4. パスなし・水曜以外は指定日から一意に決まればそのフォルダを使い、特定できなければ確認する。
5. フォルダが無ければ作成してよいか確認（または作成して intake を置く）

日付 `YYYY-MM-DD` はフォルダ名 `YYMMDD` から復元（`260722` → `2026-07-22`）。

## フォルダ内の自動探索

作業フォルダを走査し、見つかったパスを使う（複数なら最新の LastWriteTime）。

**必須（Cursor Glob / 索引検索は使わない）**: 探索は **シェルの実ファイル一覧**だけ。`.zip` は索引に乗らず、Glob では「無い」と誤判定する（2026-08-19: Coverage ZIP が格納済みでも HOLD した）。CSV も同じ一覧から照合する（二重探索しない）。

```powershell
Get-ChildItem -LiteralPath "<作業フォルダ>" -File |
  Sort-Object LastWriteTime -Descending |
  Select-Object Name, Length, LastWriteTime
```

一覧の `Name` で照合する。Glob 0件だけで未受領と判定しない。

| 用途 | パターン（例） |
|------|----------------|
| Coverage | `*Coverage*.zip` / `*coverage*.zip` |
| A8 | `*program_detail_monthly*.csv` |
| もしも（サイト合計・必須） | `*report-kpi-site*.csv` / `*kpi-site*.csv`（`*report-kpi-promotion*` はサイト合計の代用にしない） |
| もしも（案件別・任意） | `*report-kpi-promotion*.csv`（汚染切り分け用。サイト合計の上に載せない） |
| AT | `*site_report*.csv` |
| VC | 未受領なら§4に未受領と記録。実測ゼロ・契約なしと区別する |
| 既存 intake | `weekly-intake-*.md` |
| DailyNote | `YYYY-MM-DD.md` |
| AI-log | `AI-log-*.md`（A では参照任意） |

Collector 既定: `D:\ObsidianVault\Vault\03-gsc-collector`  
必須資料の不足は資料名と対象期間を記録し、該当指標と依存する合計・比較だけを保留する。出所・期間を明記できる受領分は参考値として集計可。集計可能な資料がなければ受領待ち。サイトログインはしない。

### 週次分析（`analyze:weekly`）— Skill 内で実行

- **いつ**: 人間が本 Skill を発動したとき（週次メンテ②）。**固定時刻は無し**。スケジューラ登録もしない
- **誰が起動**: 人間が「週次メンテナンス実行」等で指示 → **Agent が Skill 手順の中で** `npm run analyze:weekly` を実行する（②の事前手動実行は不要）
- **コマンド**: `cd c:\projects\seo-data-collector && npm run analyze:weekly`（必要なら `--as-of=YYYY-MM-DD`）
- **失敗時**: ログを短く報告し、§2/テーマ/主クエリは `page-daily` 等へフォールバック（intake 全体は止めない）

| 用途 | パス（直近の日付ファイル） | intake への載せ方 |
|------|---------------------------|-------------------|
| **A-OPP**（§2 本線） | `analysis/a-opp/a-opp-candidates-YYYY-MM-DD.csv` | §2 表を埋める。**page-daily 手抽出はフォールバック** |
| **A-THEME** | `analysis/a-theme/a-theme-YYYY-MM-DD.csv` | §1 判断1行の根拠、または §3 にシェア・WoW・**win3_total** を要約 |
| **A-PQMAP** | `analysis/a-pqmap/a-pqmap-pages-YYYY-MM-DD.csv` | §2 の各候補に **primary_query** を付記（slug 突合） |

仕様: Vault `GSC分析仕様書（骨子）` / `GSC分析 設計書兼作業管理表`。

## 正本

| 層 | パス |
|----|------|
| **テンプレ** | Vault `00-dashboard/weekly-intake-template.md` |
| **設計・付録** | Vault `06_toolarc-business/202607/週次メンテSKILL化/週次メンテSKILL化_段階計画.md`（付録A/B） |
| **後段** | `.cursor/skills/weekly-maintenance/`（Skill B — 集計・分析と優先順位点検） |
| 方針 | Vault `06_toolarc-business/評価フェーズ移行検討/toolarc.jp_評価フェーズ移行_現状と方針検討_2026-07-31.md` §5.2・§5.4 |
| フェーズ | `docs/plan/phase-now.md` / `docs/seo-goals.md` |

**やらないこと**: dashboard 転記（B）、⑤ batch、§5.1 執筆、日次メンテ、未承認候補の台帳登録。

## 手順

1. フォルダ解決 → Get-ChildItemで一覧化 → 受領範囲と不足を区別
2. 変更計画の承認後に `weekly-intake-YYYY-MM-DD.md` を編集する。なければテンプレから新規作成し、既存の記録は保持する。
3. **週次分析**: `cd c:\projects\seo-data-collector && npm run analyze:weekly` を実行し、`analysis/a-opp|a-theme|a-pqmap/` の出力を確認
4. **Collector**: 完全窓 weekly MD → §1 Performance。クエリ上位10〜15 → §1.5。ページ表示上位 → **§1.6**（人気スロット約3 slug）
5. **§2 CTRキュー**: 優先 `analysis/a-opp/a-opp-candidates-*.csv`（最新 asOf）。無ければ `page-daily.csv` 手集計フォールバック。A-PQMAP pages CSV があれば候補に `primary_query` を付記
6. **A-THEME**: `a-theme-*.csv` があれば §3（または判断1行）にシェア・WoW・勝ち3（`win3_total`）を載せる
7. §1.5 統合クラスタ → **§5 柱C handoff（勝ち≤1・本数ノルマなし）**。§1 KPI クエリ3件は別記載可
8. **Coverage**: 索引系。最終更新 ≤ 前週水 → `更新なし（最終更新: …）`
9. **ASP**はCSVの文字コード、実際の期間と集計単位を確認し、同期間の重複やサイト計と案件別の二重加算を除外して集計 → §4（期間日付必須）。もしもは **サイト合計CSVを正**。案件別（promotion）があれば CTR≥100%／click>imp の案件を汚染疑いとしてメモ（サイト合計CTRが正常でも案件異常があり得る）。**報告は読者由来累計 N/10**（Phase2-0 卒業＝禁止開始 **2026-07-29** 以降の増分 ≥10。汚染期間の画面合計は参考のみ）。`analyze:weekly` は GSC専用で ASP CSV を読まない
10. 判断1行・先週比（dashboard 前週列）。§5.1 は触らない
11. §0には必須項目が揃った場合だけ `②受領完了`、不足時は一部受領と未確定箇所を記す。追加の変更が承認範囲を超える場合は確認する。

**Skill A の役割境界**: intake §5 柱C handoff は **`new` 候補の原料**。Skill B で例外ゲート（§5.2）と既存タスクを確認し、採用済みの作業は固定台帳へ随時登録。薄味inbox・枠埋め目的の柱Cは禁止。

## 完了報告（短く）

- 作業フォルダ / intake パス
- 使用したZIP・CSVと、未受領の資料、対象期間、保留中の指標
- analyze:weekly 実行結果（asOf / ran / skipped）
- §1 要約 / Coverage 更新なし有無 / **読者ASP N/10**（2026-07-29〜）
- §1.6 人気スロット候補 slug（あれば）
- §2 件数 + primary_query 付与有無
- §5 柱C handoff 件数
- ⑤に渡せる範囲とSkill Bで転記・点検できる範囲を分け、同じ作業フォルダを引き継ぐ。

Last Updated: 2026-12-13 05:58
