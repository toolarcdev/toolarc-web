---
name: publish-article
description: >-
  Publishes ToolArc blog articles to toolarc-web (slot ①): place Markdown under
  content/blog, register slug in lib/blog/posts.ts, set publish dates via Get-Date,
  run npm run build, add internal links and light debt fixes. Stops before
  commit/PR/merge — hand off to git-commit-pr then git-merge-cleanup. Use when
  the user asks for 記事公開, slot ①, posts.ts registration, or publishing a blog
  slug.
---

Last Updated: 2026-12-13 05:58

# publish-article（① 記事公開）

Skill = 手順。制約（公開日 Get-Date・PoE2 JSON 禁止）は `.cursor/rules/` が強制する。

## やること / やらないこと

**やる**: MD配置、`posts.ts` 登録、必要時 `series.ts`、内部リンク、`npm run build`、軽負債（コード側）、公開日確定  
**やらない**: 初稿・リライト案（④）、GSC（②）、Next 基盤横断（③）、PoE2/api、Vault 候補マスター本書き、**commit / PR / merge / DailyNote・AI-log 追記**（後段 Skill へ委譲）

## Git 後段との接続

```text
本 Skill（①・リポ編集+build）
  → 依頼済みの範囲で git-commit-pr（commit / PR）
  → 人間が GitHub 差分を確認
  → 対象差分の明示承認後に git-merge-cleanup
```

公開準備だけの依頼では検証結果と残件を報告する。Git操作は承認された範囲で後段へ渡す。


## 編集済み原稿の受渡し

新規記事は確認済みsource、原稿の対象版、Jevの評価記録（修正時は再評価）、未解決点への対応、人間の原稿確認を受け取る。未了なら該当工程へ戻す。L1は別途依頼時のみ。既存記事の採用済み最小修正は対象差分と検証を受け取り、新規制作をやり直さない。原稿了承をマージ許可に読み替えない。日付・description実測・配置・series・画像・buildの条件は維持する。

## 手順

1. **公開日を確定**: `Get-Date -Format "yyyy-MM-dd"`（手入力・inbox `publishDate`・初稿 `date` は使わない）
2. **本文 MD**: `content/blog/<contentId>/` に配置。contentId は `docs/ai-context/content-folders.md` の判断フロー（既存シリーズ、既存テーマ、未使用番号の新テーマの順に確認）。**`20` へ新規は置かない**
3. **posts.ts**: slug キーで1件追加。`markdownFile` / `imageBasePath` / `publishedAt` / `category` を既存に合わせる
4. **日付反映**
   - 新規: frontmatter `date` と `publishedAt` を実装日で一致。免責「執筆時点」も同じ日
   - リライト: `date` / `publishedAt` 据え置き。`last_update` と免責日のみ実装日
5. **description 字数ゲート（必須・ハードストップ）** — 正本: `docs/ai-context/writing-rules.md` Frontmatter  
   - 触った各 MD の `description` を **Unicode 文字数で実測**する（推測・目視不可）
   - **合格: 120〜160 文字（両端含む）**。未満・超過は **未完了**（build 前でも commit/PR に進まない。MD を直してから再開）
   - 計測例:
     ```powershell
     node -e "const fs=require('fs'); const t=fs.readFileSync('PATH','utf8'); const m=t.match(/^description:\s*\"([^\"]+)\"/m); console.log([...m[1]].length)"
     ```
   - 完了報告に `description: NNN字` を必ず書く（複数 slug なら一覧）
   - **CTR meta**（title/H1/description のみ〜冒頭）のとき: ④/作業側で **案3つ＋各字数＋採用理由** が無い／字数未測なら①で止め、差し戻す（Vault `ctr-rewrite-queue`「meta 完了ゲート」）
6. **シリーズ（既存 A 追記時のみ）**: `lib/series/series.ts` に spoke 追加 ＋ **同一 PR で Hub 本文にスポーク反映**
7. **内部リンク**: `/blog/slug` のみ。未公開は「準備中」。同日複数本は公開順クロスリンク。B は同ジャンル相互リンク
8. **build**: `npm run build` 成功。新 slug が静的生成に含まれること
9. **軽負債**（`docs/ai-context/debt-paydown-workflow.md`）: 上記6–7。`promotion_status`（A=`hub_updated` / B=`standalone`）は必要時に記録する
10. 検証結果と未了事項を報告する。Git操作とVault追記は後段の担当に分ける。

## 完了報告

- 公開 URL（`/blog/[slug]`）
- 変更ファイル一覧
- **description 字数**（各 slug: `NNN字`。120–160 外なら報告せず差し戻し）
- build 結果
- 相互リンク先
- 日付: 新規=一致確認 / リライト=据え置き+`last_update`
- 次手定型:

```text
公開準備の結果、buildの成否、残件と承認待ちの範囲を記載する。
```

## 参照（必要時のみ）

- Rule（強制制約）: `.cursor/rules/article-publish.mdc`
- 承認済み差分と観測保護を確認する。rich-toc改稿では埋め込みの位置・名称、layout、登録先を保持する。
- 許可されたcommit・PR作成は `git-commit-pr`、対象差分への人間の明示承認後は `git-merge-cleanup` に引き継ぐ。マージ後にmain同期・本番確認・記録更新を行い、ブランチ削除・pruneは行わない。追記先のDailyNote・AI-logがない場合は追記を省き通知する。欠落だけで承認済みマージを止めない。変更前の観測記録を保存し、対象タスクの14日・28日観測と日次の残件確認へ渡す。
- フォルダ: `docs/ai-context/content-folders.md`
- 広告素材とURL: `lib/affiliate/programs/`。運用上の注意: `docs/ai-context/affiliate-registry.md`
- 記事本文ルールは扱わない（`writing-rules.md`）
- 後段: 個人 Skill `git-commit-pr` / `git-merge-cleanup`
