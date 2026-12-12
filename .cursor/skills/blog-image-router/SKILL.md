---
name: blog-image-router
description: >-
  Routes ToolArc blog image work by intent and reuse gates, then delegates to
  annotate-screenshot, generate-decision-diagram, the built-in imagegen skill, or blog
  PNG lightening (optimize.md). Use when the user asks how to handle article images, which
  image skill to use, image compression / 軽量化, or for image routing without
  generating yet. Use when the user says ジョブ化 or 画像準備 for a ToolArc article
  infographic image-job: write image-job-{slug}.md. Do not generate when only
  preparing a job. Do not use ジョブ化 for non-image tasks, LP, Hallmark,
  eyecatch/OG, or comparison diagrams.
---

# blog-image-router

画像の目的を判定し、既存素材を確認してから、用途に合う手段へ案内する。
記事 `diagram-infographic` のジョブ票を作る場合も本手順を使う。

参照: `docs/ai-context/image-intent-map.md` / `.cursor/rules/blog-image-tone.mdc`

## 起動条件

- 「この記事の画像」「画像どうする」「どの Skill」「注釈か生成か」など、振り分け・方針の依頼
- 「画像を軽量化」「400KB未満」「巨大PNGを落として」など圧縮だけの依頼
- **ジョブ化** / **画像準備**: 記事挿絵（`diagram-infographic`）のジョブ票を書いて止まる。source.md は触らない

画像生成の依頼は、下の「生成の依頼を受けたとき」に従う。

## 手順（毎回・振り分け）

1. slug / `imageBasePath` / 目的（本文挿絵・OG・Series 帯・軽量化など）を1文で確認する
2. Claude「画像提案」やジョブ票があれば、手段列に落とす（自動生成しない）
3. `public/images/blog/<imageBasePath>/` と `caption.md` を読む（**流用ゲート省略禁止**。軽量化のみのときはサイズ確認が主）
4. 流用できそうなら生成せず候補を提示し、人間確認を待つ（軽量化依頼ではスキップ可）
5. 下表で専門へ委譲する（委譲先の SKILL.md／正本を読んで続行）。**ジョブ化のときは委譲せず A で止まる**

## 振り分け表

| 条件 | 委譲先 | 備考 |
|------|--------|------|
| 実UI手順・設定画面・エラー画面 | `annotate-screenshot` | 撮影は人間。偽UI生成禁止 |
| 比較・分岐・チェック入口の図 | `generate-decision-diagram` | 流用優先。後編集必須。番号付きの単系列ステップはここへ送らない |
| ラベルで読む概念図（階層・段階・型） | Codex標準の `imagegen`（`diagram-infographic`） | 生成時に日本語を焼いてよい。確認済みのジョブ票を生成の入力に使う |
| eyecatch / og / mood / section | Codex標準の `imagegen` | 明示の生成依頼で着手。ジョブ票は不要。OGは本文図の流用または新規生成 |
| 既存 PNG の軽量化・圧縮（生成なし） | `blog-image-router/references/optimize.md` ＋ `scripts/optimize-blog-png.cjs` | 目標 200〜400KB。目視必須。独立 Skill ではない |
| 数値表・ランキング表 | （生成しない） | 本文表 / Canvas / コード |
| `posts.ts` / build / 公開日 | `publish-article` | 画像配線の最終登録 |
| LP / Hallmark | 該当する制作手順 | 記事画像のジョブ票を作らない |

番号付きステップ ≠ decision。入れ子の構造図 ≠ スクショ。本文図の日本語ラベル ≠ OG帯。

## A. ジョブ化（記事 infographic のみ）

対象: ラベルで読む本文挿絵（`diagram-infographic`）。eyecatch／OG／mood／section／比較図／注釈／Hallmark は対象外。

slug は開いている記事 MD で足りることが多い。必要なら `ジョブ化 mcp-postgres-setup`。

1. 記事 MD と当日 AI-log の「画像提案」を読む。**source.md は開かない・書かない**
2. 種別を1行で決める。番号付きの単系列ステップや入れ子は decision にしない。
3. 流用ゲート: `public/images/blog/<slug>/` を見る。無ければ新規。同シリーズ完成図は**転用禁止・参照専用**
4. 本文から Subject / Composition / Outcome / Labels を抜く。Labels は省略・言い換えしない
5. 当日フォルダ（`01_Daily/YYMM/YYMMDD/`。日付は `Get-Date`）に `image-job-{slug}.md` を書く。型は 013 の `image-job-mcp-filesystem-setup`（ジョブ票・依頼文・画像生成用プロンプト全文・合否欄）。`Last Updated` は `Get-Date -Format "yyyy-MM-dd HH:mm"`
6. AI-log の画像提案下に「ジョブ化」を短く追記。**source.md は更新しない**
7. ジョブ票のみの依頼なら未生成と報告して終了。対象画像の生成まで依頼済みなら「生成の依頼を受けたとき」へ進む。

同粒度のレバー（013 実測）:

- 焼く日本語を全文固定する
- 正サンプルを `referenced_image_paths` に付ける（記事画像としては使わない）
- 3箱でも各箱本文＋補足＋下部注記2本
- 「3ステップの図を作って」だけでは情報が落ちる
- description に `heading:` / `sub:` を書かない（焼き込まれる）
- 番号はカードだけ（見出しに①を付けない）

### ジョブ票に必ず入れるもの

- slug / 種別 `diagram-infographic` / 挿入位置（H2）
- 流用候補（なし、または参照専用パス）
- WIP: `output/imagegen/<slug>/`（`public/` 直置きしない）
- 参照画像パス（正サンプル。NG は書かない）
- Agent への依頼文
- 画像生成用プロンプト全文（ラベルを省略しない）
- 合否欄（空でよい）

## 生成の依頼を受けたとき

- 本文のラベル入り概念図は、既存のジョブ票を使い、Codex標準の `imagegen` で生成する。票の保存日が以前でも、現在の原稿と合っていれば使える。票がなければ用途・構図・ラベル・挿入位置を整理する。
- アイキャッチ・OG・挿絵は、既存素材を確認したうえで `imagegen` を使う。比較図・注釈は振り分け表に従う。
- 生成候補の日本語、工程順、スマホ幅での読みやすさを確認して提示する。本文挿入と `public/` への配置は、その画像への明示的なレビューOKの後に行う。

## 出力（ハブ完了時）

振り分けのとき:

- 判定した手段と委譲先 Skill 名（1行）
- 流用候補の有無（パス or なし）
- 依頼範囲と未了事項

ジョブ化（A）のとき:

- ジョブ票パス
- 生成の有無と、生成済みなら候補の保存先・配置の承認状況

## 禁止

- 流用ゲートを飛ばして専門へ丸投げすること
- WIP を `public/` に直接置くこと
  - 記事 infographic ジョブ: 採用前は `output/imagegen/<slug>/`
  - その他（注釈・eyecatch 等）: 採用前は Vault `blog-image-staging`
- source.md を読む・書くこと（A の画像フロー）
- 画像準備のみの依頼で生成まで進めること
- C（`public/`・caption・本文挿入）を短い起動語で始めること
