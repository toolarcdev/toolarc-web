---
name: prepare-daily-workfolder
description: >-
  Prepares ToolArc daily work folder under Obsidian Vault 01_Daily
  (YYMM/YYMMDD) with DailyNote and AI-log. Uses Get-Date by default, or a
  user-specified date. Create only missing notes and preserve existing files.
  Asks the user when the target date is ambiguous. Use when the user asks for
  DailyNote作成, AI-log作成, 作業フォルダを用意, or 明日の作業フォルダ.
  Excludes daily maintenance and weekly tasks.
---

# prepare-daily-workfolder（DailyNote / AI-log 作業フォルダ用意）

## やること / やらないこと

- **やる**: 対象日の `01_Daily/{YYMM}/{YYMMDD}/` を用意し、DailyNote と AI-log を新規作成
- **やらない**: 既存ファイルの上書き、日次メンテ、記事公開、候補マスター更新

## 日付の決め方（必須）

1. 開始時に必ず実行（手入力・`user_info` 禁止）:

```powershell
Get-Date -Format "yyyy-MM-dd HH:mm"
Get-Date -Format "yyyy-MM-dd"
```

2. **対象日 `TargetDate`**:
   - 日付指定なし → 上記の当日
   - 明示日付（`2026-07-24` / `7/24` / `0724` 等）→ その日
   - 相対（`明日` / `明後日` / `昨日`）→ `Get-Date` 基準で算出
3. **迷い・ブレがあるとき**（解釈が複数、週の曖昧指定、タイムゾーン疑い等）:
   - **作成せず停止**
   - 候補日付を1つ提示し、ユーザー承認後に再開
4. 承認後も `TargetDate` からパスを再計算する（推測で進めない）

## パス規則

Vault ルート: `D:\ObsidianVault\Vault`

| 要素 | 形式 | 例（TargetDate=2026-07-23） |
|------|------|------------------------------|
| 月フォルダ | `YYMM` | `2607` |
| 日フォルダ | `YYMMDD` | `260723` |
| DailyNote | `{YYYY-MM-DD}.md` | `2026-07-23.md` |
| AI-log | `AI-log-{YYYY-MM-DD}.md` | `AI-log-2026-07-23.md` |

フル:

- `D:\ObsidianVault\Vault\01_Daily\{YYMM}\{YYMMDD}\{YYYY-MM-DD}.md`
- `D:\ObsidianVault\Vault\01_Daily\{YYMM}\{YYMMDD}\AI-log-{YYYY-MM-DD}.md`

## 上書き禁止（必須）

作成前に両ファイルの有無を確認する。

- 片方だけある場合は欠けた方だけを作成。両方あれば作成を省く。既存の内容には触れず、依頼済みの後続作業は続ける。
- 両方とも無い → フォルダを用意して新規作成（フォルダだけ先にあっても可）

`obsidian create` の `overwrite` は使わない。

## 作成経路（排他・必須）

作成は次のどちらか **一方のみ**。両方は禁止。

| 経路 | いつ使う | やること | やってはいけないこと |
|------|----------|----------|----------------------|
| A. `obsidian create` | Obsidian 起動中・CLI 利用可 | 未存在確認後に create のみ | 作成後に同パスへ直書き／再 create |
| B. Vault 直書き（UTF-8） | CLI 不可・文字化け・パス指定が楽なとき | 未存在確認後にファイル新規作成のみ | 直書き後に同パスで `obsidian create` |

- 既存パスへ `obsidian create` すると、上書きせず `… 1.md` のような別名が作られる
- 「登録のため」の再 create は不要（直書き済みなら Vault 上に既にある）

## 作成手順

1. `TargetDate` 確定（曖昧なら確認待ち）
2. 両パスを個別に確認。作成対象がなければ報告へ進む。
3. **経路 A または B のどちらか一方**で新規作成する（両方禁止）

**経路 A（既定）** — Obsidian 起動中。下の例から存在しないファイルのコマンドだけを選ぶ。

```bash
obsidian create path="01_Daily/{YYMM}/{YYMMDD}/{YYYY-MM-DD}.md" content="..." silent
obsidian create path="01_Daily/{YYMM}/{YYMMDD}/AI-log-{YYYY-MM-DD}.md" content="..." silent
```

**経路 B** — CLI 不可・文字化け時など。Vault 絶対パスへ UTF-8 で新規書き込み（内容はテンプレ準拠）。切替後は同パスで `obsidian create` しない。

4. **obsidian-markdown** に従い、Vault 内リンクは `[[wikilink]]`、埋め込みは `![[...]]`、callout 可
5. 衝突別名（`* 1.md`）があれば報告し、既存ファイルを削除しない。
6. 対象日、作成したものと既存のもの、作成経路を区別して報告する。

**フェーズ参照**: docs/plan/phase-now.md。予定と進捗はカレンダーで確認し、DailyNoteには当日の要点と恒久IDを記録する。

## DailyNote テンプレ（必須構造）

正本: Vault `運用設計` §3（レーンA/B）。骨格:

```markdown
# {YYYY-MM-DD}

## 今日の結論

- （作業後に追記）

## 今日やること

予定・進捗は[タスク管理カレンダー](http://127.0.0.1:4174/)と[[task-ledger]]。確認した当日・期限超過の恒久IDと実行条件を必要に応じて記録。

## 今日の成果物

## 学んだこと

## 再利用できる知識

## 問題・詰まった点

## 解決したこと

## 明日やること

次回は[タスク管理カレンダー](http://127.0.0.1:4174/)で予定を確認。必要な申し送りのみ恒久IDと共に記録。

## 作業ログ
```

## AI-log テンプレ

```markdown
# AI-log-{YYYY-MM-DD}

Last Updated: {Get-Date の yyyy-MM-dd HH:mm}
```

- **ルール読み込み枠は入れない**（Claude プロジェクト側で自動読み込み）
- それ以外の作業ログは書かない（開始時点は空）

## 完了報告（短く）

- TargetDate
- 作成・既存の各パス、または日付の確認が必要な理由
- 作成経路: A（`obsidian create`）または B（Vault 直書き）
- 固定台帳とカレンダーへの案内を記載
