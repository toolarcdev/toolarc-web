---
name: growth-run-handoff
description: >-
  Prepare a standalone Growth handoff document only on explicit request.
  Verify the run, decisions and task ledger before reporting eligible work.
  This skill writes the handoff document; it does not run Growth, change a queue,
  edit an article, or authorize execution.
---

# Growthの引き継ぎ資料

通常の引き継ぎは `growth_operator` が担当する。独立資料を求められた場合のみ、対象・根拠・実行可能範囲・完了条件をVaultノートにまとめる。過去の `growth/operations/cursor-queue-spec-2026-09-11.md` は書式例に限る。

## 入力と照合

1. 指定されたrun IDを優先する。未指定なら `growth/latest.json` のrun IDを固定し、対応する `runs/<run_id>/manifest.json`、`opportunities.json`、`board.md`、`quality.json`、`handoff.md` を読む。run_id、as_of、generated_at、警告、品質、候補数を揃える。
2. `growth/inputs/decisions.json` の `decision_id`、`opportunity_id`、`revision`、`source_run_id`、`queue_ref` を候補と突合する。判断の `accepted`、記録の `complete`、runの `execution_authorized` は別の意味として表示する。
3. queue_refは**ファイル名とIDの組**で解決する。固定台帳・完了ログ・CTRキュー・観測ロック・当日AI-logを照合する。旧 week-queue は元ファイルと元IDで開く。run生成後の変更は後続の運用記録として示す。
4. 候補の対象が複数記事なら個々の対象とキューの実作業対象を分ける。自動解析が解決できなかったqueue対象は手動照合結果と警告を両方残す。

## 判断を作業指示へ変換する条件

- `WAIT`、`OBSERVE`、`review_required`、`execution_authorized: false` の候補は、実行指示に変換しない。既存の採用履歴やqueue_refがあっても、新規作業の許可ではない。現状、保護、測定待ち、再開条件だけ記す。
- 実行可能な候補だけ、対象ファイル、正本、変更層、具体作業、触らない範囲、検証、計測窓、ロールバック、完了報告をqueue単位で書く。既存行がある場合は二重queueを提案しない。
- data unavailable/partial、未解析リンク、policy変更、ロック、判定母数不足は明記する。空値をゼロや効果成功と読まない。実験の事前登録がない場合は因果効果を確定しない。
- runのas_of後に公開・merge・判定された事項は、証拠元と日時を併記し、run自体がその後続事実を判定したとは書かない。矛盾があれば停止点と照合先を示す。

## 出力

ユーザーの保存先指定を優先する。未指定ならVault `03-gsc-collector/growth/operations/cursor-queue-spec-YYYY-MM-DD.md` を使い、既存ファイルを上書きしない。編集直前に `Get-Date -Format 'yyyy-MM-dd HH:mm'` で `Last Updated` を取得する。Vault内ノートはwikilink、公開記事は `/blog/slug`。`obsidian-markdown` のToolArc制約に従う。

ノートには用途、固定run/as_of、参照資料、品質と警告、候補→decision→実在queue_refの判断表、各queueの作業可否と理由、実行可能な行だけの具体仕様、担当からGrowthへ返す報告テンプレートを入れる。実行可能行が0なら、その事実を冒頭に書き、状態確認用の資料として完成させる。記事・Growth入力・過去run・queueはこのスキルで変更しない。

最後にIDの一対一対応、queue_refの実在、警告の記載、run後の状態の区別を検証し、保存先と未確定事項を報告する。
