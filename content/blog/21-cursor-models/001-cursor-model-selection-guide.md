---
title: "Cursor（Grok Build）のモデルの選び方｜作業別のおすすめと料金"
description: Cursor（Grok Build）で、コードの質問、小さな修正、複数ファイルにまたがる実装にどのモデルを選ぶかを解説します。ComposerやClaudeなどの使い分け、Free・Plus・Premium以上で選べる範囲、Autoのモード別の課金、旧Cursorプランとの違いまで確認できます。
date: 2026-07-29
tags:
  - Cursor
  - Cursor Pro
  - AIコーディング
  - モデル選定
last_update: 2026-12-03
site: toolarc.jp
target: "Cursorでどのモデルを選ぶか、Freeと有料プランで何が違うか知りたい利用者"
---

# Cursor（Grok Build）のモデルの選び方｜作業別のおすすめと料金

Cursorでコードの質問や小さな修正を頼むなら、モデル選択欄にあるComposer 2.5から試せます。複数ファイルにまたがる設計や、やり直しの多い修正を任せるときは、Grok 4.7やClaude Opus 5.5も候補です。Claudeなどの他社モデルを選ぶ前に、自分の契約で使えるか、料金がどこから引かれるかを確かめてください。

2026年11月30日に、CursorはGrok Buildのデスクトップアプリへ改称されました。この記事ではデスクトップ版のAgents Windowを基準に、作業に合う候補を選び、契約と利用枠を確認してから切り替える順に説明します。[改称の公式発表](https://grok.com/news/cursor-is-now-grok-build)

> **今日の結論**
>
> - コードの質問や小さな実装は **Composer 2.5**、難しい実装や長時間の作業は **Grok 4.7** から検討します。
> - Claudeなどを選びたい場合、現行の個人契約では **Premium以上** が必要で、他社モデルを使った分は最初のリクエストから前払い残高で支払います。
> - **Autoが表示される場合** は、選べるモードと引き落とし先を確認してから使います。PlusにはAutoが含まれません。

## 作業別に選ぶGrok Buildのモデル

ふだんのモデルを一つ決めておき、同じ指示をやり直しているときや、設計の比較が必要なときに切り替えると、選択に迷いにくくなります。作業別の候補は公式のモデル説明と料金表をもとに選んでいます。切り替えるか迷ったら、自分の作業で差分を確認し、手直しの量と利用枠の減り方を比べてください。[モデル一覧と選び方](https://docs.grok.com/build/agents-window/help/models-and-usage/available-models)

| やりたいこと | 候補 | 選ぶ目安 |
| --- | --- | --- |
| コードの質問や小さな機能追加を何度もやり取りする | [Composer 2.5](https://docs.grok.com/build/agents-window/models/cursor-composer-2-5) | 待ち時間を抑えながら、差分を確認して少しずつ進めたいとき |
| 原因の見当がついたバグを修正する | [Claude Sonnet 5.5](https://docs.grok.com/build/agents-window/models/claude-sonnet-5-5) | 修正する範囲を絞り、実装と確認を続けて頼みたいとき。現行の個人契約では他社モデルの利用条件を確認 |
| 設計案を比べたり、複数ファイルの修正方針を立てたりする | [Claude Opus 5.5](https://docs.grok.com/build/agents-window/models/claude-opus-5-5) | 実装前に、影響範囲や選択肢を比較したいとき。Sonnet 5.5より入出力の単価が高いため、必要な場面に絞る |
| 難しい実装や時間のかかるデバッグを任せる | [Grok 4.7](https://docs.grok.com/build/agents-window/models/grok-4-7) | 自社モデルから、複数の手順を要する作業の候補を選びたいとき |
| 多くのファイルを参照する | Gemini 3.8 Flash／[Muse Wonder](https://docs.grok.com/build/agents-window/models/muse-wonder) | 費用を見ながら候補を絞るならGemini 3.8 Flash、多段階の調査や修正ならMuse Wonder。表示されるモデルは契約や管理者設定を確認 |

モデルを毎回選ぶ手間を減らしたいなら、Autoが表示される契約で使えます。修正結果を同じ条件で比較したいときは、個別モデルを指定してください。

Claude Fable 5.2は長時間の多段階作業にも対応しますが、公式表では入力・出力ともにClaude Opus 5.5の約2倍の単価です。Anthropicが入力と出力を保持する条件があり、Privacy Modeを有効にしたアカウントや組織によっては利用前に承認が必要です。コードを渡す前に、契約側の設定と保持条件を確認してください。[Fable 5.2のデータ保持条件](https://docs.grok.com/build/agents-window/models/claude-fable-5-2#data-retention)・[モデル別の料金表](https://docs.grok.com/build/agents-window/models-and-pricing)

OpenAIのモデルを使う場合も、料金表に名前があるだけで自分の契約から選べるとは限りません。実際の選択欄に出ている名前と料金表を照らし合わせます。[現行のモデル・料金表](https://docs.grok.com/build/agents-window/models-and-pricing)

## Free・有料プラン・Autoの違い

まず請求画面で、現行のThe X Subscriptionと旧Cursorプランのどちらを契約しているか確認します。どちらにもUltraという名称があり、名前だけでは利用枠を判別できません。

| 契約 | 選べるモデルと利用枠 | 追加利用の確認先 |
| --- | --- | --- |
| 現行のFree | GrokやComposerなどの自社モデルが対象。Agent・Chatの利用量に制限がある | 自分の選択欄と利用状況を確認 |
| 現行のPlus | GrokやComposerなどの自社モデルを週次枠で利用。Auto、他社モデル、APIキー持ち込みは対象外 | 週次枠の残量・更新日、追加利用の設定を確認 |
| 現行のPremium・Super・Ultra | 自社モデルはGrokとGrok Buildで共有する週次枠。Claude・Gemini・GPTなどの他社モデルは最初のリクエストから公表API単価で前払い残高を使用 | 残高、自動追加、月間の追加利用上限を確認 |
| 旧Cursorプラン | 自社モデルは月次枠。旧Pro・Pro+・Ultra・Teamsなどの対象契約では他社モデルに月次のOther Models枠を使用 | オンデマンド課金の設定と支出上限を確認 |

たとえば現行PremiumでComposerを使った後にClaudeへ切り替えると、Claudeの利用分は週次枠が残っていても前払い残高から引かれます。自社モデルで週次枠を使い切った場合も、追加利用が可能な契約・設定なら前払い残高を使って続けられます。旧契約を切り替える前には、他社モデルに使える月次枠がどう変わるかも確かめてください。[現行プランと追加利用](https://docs.grok.com/build/agents-window/models-and-pricing)・[旧プランの条件](https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans)

以下は2026年10月7日の旧Cursor ProのPlan & Usage画面です。「Cursor Models」と「Other Models」の2枠は旧契約の例です。週次枠の残量や前払い残高は、利用中の契約の管理画面で確認してください。

![旧Cursor ProのPlan & Usage画面でCursor ModelsとOther Modelsの利用状況を示す2026年10月7日の例。](usage-pools-pro-example.png)

### Autoを使うときはモードと引き落とし先を確認する

Autoはモデル選択欄の項目です。現行の個人契約でAutoを使える場合はCostのみ。BalanceとIntelligenceは、Grok Build Routerが有効なTeams・Enterpriseで、管理者の設定に応じて選べます。[Grok Build Routerの仕様](https://docs.grok.com/build/agents-window/cursor-router)

| Autoのモード | 現行契約での料金の考え方 |
| --- | --- |
| Cost | どのモデルが処理しても、プラン内のモデルを使ったものとして週次枠から引かれます。Grok Build Token Rateは加算されません |
| Balance・Intelligence | 選ばれたモデルの単価で計算します。自社モデルなら週次枠、他社モデルなら前払い残高を使い、対象モデルにはGrok Build Token Rateが加算されます |

APIキーを持ち込める契約で自分のキーを使うと、モデル利用料は各プロバイダーから直接請求されます。Teams・Enterpriseでは、対象の他社モデルにGrok Build Token Rateも適用されます。[Autoのモード別料金](https://docs.grok.com/build/agents-window/models-and-pricing#auto-modes)・[APIキー持ち込み時の料金](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)

## モデルを切り替えて、結果と利用枠を確認する

1. デスクトップ版のAgents Windowでチャットを開き、入力欄の上にあるモデル選択欄から候補を選びます。日常の作業ならComposer 2.5、または自分の契約で使えるAutoが試しやすい候補です。
2. 作業を一つ頼み、生成された差分と利用枠の減り方を見ます。意図と違う変更が繰り返されるなら、依頼を小さく分けるか、上の表から難所に合うモデルへ切り替えます。
3. 普段使うモデルが決まったら、**Settings → Models** から既定に設定します。候補が見つからない場合は、契約とチームの利用制限を先に確認してください。[モデルの切り替え手順](https://docs.grok.com/build/agents-window/agent/prompting#changing-models)・[提供地域の案内](https://docs.grok.com/build/agents-window/help/security-and-privacy/regions)

以下は2026年10月7日の旧Cursor Proで撮ったモデル設定です。当時のSettings画面で、モデルの有効・無効を切り替える位置を確認できます。

![Cursor SettingsのModels画面に表示されたモデル一覧と有効・無効のトグル例。](models-enabled-example.png)

## よくある質問

### 設定にモデル名があるのに選択欄に出ないのはなぜですか？

契約や提供地域の対象外だったり、チーム管理者が利用を制限していたりすると選べない場合があります。自分の契約名、チームのモデルアクセス設定、提供地域の順に確認してください。外部モデルの設定例は、[DeepSeekをCursorで使う手順](/blog/deepseek-cursor-setup)と[Kimi K3をCursorで使う方法](/blog/kimi-k3-cursor-guide)でも確認できます。

### FreeからPlusに変えるとClaudeを選べますか？

現行の個人向けPlusで選べるのは、GrokやComposerなどの自社モデルです。個人でClaudeを使いたい場合はPremium以上を確認してください。Claudeを使った分は前払い残高から引かれるので、契約前に使いたいモデルと単価を確認してください。旧契約のProなどは課金の条件が異なります。

コードを書く場面以外でも生成AIを使ってみたい方には、AIスキルアカデミーの初心者向け無料オンラインセミナーがあります。主催者は、ChatGPTの基本から仕事での使い方まで学べると案内しています。所要時間は約2時間半で、顔出しは不要です。

ToolArcのセミナー案内では、仕事での使い方を考える例として、文章の要約や画像作成を紹介しています。セミナー内で有料スクールを案内する場合があります。

申込ページで参加したい日程を選んで予約します。参加方法は、登録したメールアドレス宛ての案内で確認してください。

[AIスキルアカデミー](affiliate:ai-skill-academy:text-main:cta)

---

モデル名・プラン・操作手順は2026-12-03時点のGrok Build公式資料で確認しました。掲載画面は2026年10月7日の旧Cursor Proの例です。選択欄の表示は契約、地域、チーム設定で異なります。作業別の候補は公式説明をもとにした目安です。料金や提供条件は契約前に公式の料金表と自分の画面で確認してください。
