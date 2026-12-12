# ToolArc AGENTS Rules

Last Updated: 2026-12-13 05:54

読者の理解と判断を助け、SEOを軸にアクセスと収益を伸ばす。3年以内に月収100万円を目指し、効果と工数で優先順位を決める。

## 作業原則

- 既存仕様を確認し、依頼の範囲だけを変更する。解釈の違いが目的や成果物に重大な影響を及ぼす場合は実装前に確認し、軽微な判断は依頼の意図と既存仕様に沿って進める。
- マージ・本番反映には対象PRの差分に対する人間の明示承認が必要。採用・原稿確認・PR作成の承認で代用せず、承認範囲を超えたら再確認する。承認の確認・記録はVaultの `human-review-operations.md` に従う。
- 公開リポジトリにPoE2・ゲームJSONをコピー・生成・commitしない。正本は `toolarc-data`、API用コピーは `toolarc-api`。

## 作業別の参照先

該当する資料だけを読む。ファイル名のみの資料は `docs/ai-context/`、制作・週次Skillは `.cursor/skills/<名前>/SKILL.md` を参照する。

- 事業・記事の優先判断と新規条件は `docs/plan/phase-now.md`、サイト概要は `project-context.md`、週次KPIは `docs/seo-goals.md`、シリーズ負債は `debt-paydown-workflow.md`。
- 新規記事は企画・source・原稿の各段階で人間の確認を受ける。既存記事の修正は採用範囲に限る。執筆は `writing-rules.md`、禁止表現と追記は `llm-forbidden-phrases.md`・`editorial-room-terms.md`、配置は `content-folders.md`。
- 新規企画は `article_input_planner`、承認済みinputの設計は `article_source_designer`。Jev制作を指定した場合の担当はVaultの `jev-article-pilot-runbook.md` に従う。アフィリエイトLPは `affiliate_lp_builder` が担当する。
- 記事品質の判断はJevに一任する。共有可能な資料だけを渡し、執筆・修正は `jev_article_writer`、根拠と未解決点の整理は `jev_article_editor`、修正後の再評価はJevが担う。親は承認範囲・版・受け渡し・記録を管理し、L1レビューも全文編集も行わない。Jev未確認なら品質判定は保留し、人間の原稿確認とマージ承認は別に扱う。
- 企画・設計は `create-source-md`、公開は `publish-article` と `.cursor/rules/article-publish.mdc`、画像は `blog-image-router`、収益記事は `revenue-article-template`。`toolarc-ja-prose` と `l1-review-article` は各担当への明示依頼時だけ使う。
- 案件は `affiliate-registry.md`、直アフィ可否は `lib/affiliate/policy.ts`。
- 日次はVaultの `00-dashboard/daily-workflow.md` に従い、旧日次フローは起動しない。水曜週次は `weekly-intake` と `weekly-maintenance`。
- 「カレンダー開いて」「カレンダー起動して」は `C:/projects/toolarc-task-calendar/README.md` の「Codexでカレンダーを開く」に従う。予定・進捗は同カレンダーで確認し、更新は同READMEのCLIを使う（予定日変更は同じサーバーの画面でも可）。完了条件・人間承認・観測基準日・対象期間・観測ロックを保持する。
- Vaultは `obsidian-markdown`・`obsidian-cli` に従う。日時は `Get-Date -Format "yyyy-MM-dd HH:mm"` で取得し、編集したファイルだけ同一セッションで `Last Updated` を更新する。詳細はVaultの `00-dashboard/maintenance_1min-Tips.md`「メタデータ日時」節。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
