---
title: "Cursor（Grok Build）のモデルの選び方｜用途別おすすめとAuto・Freeの違い"
description: Grok Build（旧Cursor）のデスクトップ版で、チャットやAgentに使うモデルを選ぶ方法を紹介します。普段の実装に使うComposer 2.5やClaudeなどの用途別候補、Free・Plusと上位プランの違い、Autoのモードごとにどの利用枠から料金が引かれるかを確認できます。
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

# Cursor（Grok Build）のモデルの選び方｜用途別おすすめとAuto・Freeの違い

2026年11月30日、CursorはGrok Buildのデスクトップアプリに改称されました。この記事では、チャットでコードについて質問したり、Agentに修正を任せたりするときのモデルの選び方を紹介します。手順は、段階的に提供されているデスクトップ版のAgents Windowを基準にしています。[改称の公式発表](https://grok.com/news/cursor-is-now-grok-build)

普段の実装なら、選択欄にあるComposer 2.5から試せます。Autoが表示される契約では、作業ごとのモデル選びを任せる方法もあります。複雑な設計や複数ファイルの修正では、契約で選べるモデルを確かめてから作業に合う候補を選びます。

> **今日の結論**
>
> - 会話しながら進める普段の実装は **Composer 2.5**。選択欄に **Auto** があれば、日常作業の候補にします。
> - 範囲が決まった修正は **Claude Sonnet 5.5**、複雑な設計は **Claude Opus 5.5**、難しい長時間作業は **Grok 4.7** が候補です。
> - **FreeとPlus** はGrokやComposerなどの自社モデルが対象です。**PlusにはAutoが含まれません。**
> - 他社モデルやチームのAutoを使う前に、モデルの単価と、自分の契約でどの利用枠や残高から引かれるかを確かめます。

## 作業別に選ぶGrok Buildのモデル

まず作業内容から候補を絞り、難しい場面だけ別のモデルに切り替えると、毎回の選択が簡単になります。

| モデル | 特徴・おすすめの使い方 | 注意点 | 旧プランの利用枠例 |
| --- | --- | --- | --- |
| [Auto](https://docs.grok.com/build/agents-window/help/models-and-usage/available-models) | 毎回候補を選ぶ手間を減らしたいとき。日常作業から始め、結果を見て手動選択に切り替える | Costと、対象チームで使えるBalance・Intelligenceとでは課金が異なります。Autoを選んだ後に表示されるモードを確かめてください | 選ばれたモデルによる |
| [Composer 2.5](https://docs.grok.com/build/agents-window/models/cursor-composer-2-5) | 会話しながら進める実装、反復的な修正、普段のAgent作業。公式では速度とコスト効率を重視するモデルとして案内しています | 複雑な設計や長い作業で行き詰まったら、依頼を分割するか別モデルを試します | Cursor Models |
| [Claude Sonnet 5.5](https://docs.grok.com/build/agents-window/models/claude-sonnet-5-5) | 対象範囲のはっきりしたバグ修正や小さな機能追加など、品質と消費量のバランスを取りたい作業 | より高い思考設定はトークン消費が増えます。難所の最高品質を優先する用途とは分けます | Other Models |
| [Gemini 3.8 Flash](https://docs.grok.com/build/agents-window/models/gemini-3-8-flash) | 大きめのコードベースを扱う作業や、速さと低いトークン単価を重視する反復作業。長いコンテキストにも対応します | 読み込ませる範囲が広いほど、実際の総消費量も増えます | Other Models |
| [Muse Wonder](https://docs.grok.com/build/agents-window/models/muse-wonder) | 多段階のデバッグ、長いツール操作、大規模リポジトリを扱うAgent作業 | 高い思考設定ほどトークンを多く使います。Teams／Enterpriseでは管理者によるMetaモデルの有効化が必要な場合があります | Other Models |
| [Grok 4.7](https://docs.grok.com/build/agents-window/models/grok-4-7) | 難しい実装や、時間のかかるAgent作業。長い作業を続け、結果を自己確認する用途 | 日常の軽作業すべてに固定する必要はありません。長文脈の利用条件はモデル設定と料金表で確認します | Cursor Models |
| [Claude Opus 5.5](https://docs.grok.com/build/agents-window/models/claude-opus-5-5) | 複雑な設計、UI実装、長いAgent作業、複数の作業をまとめる判断 | SonnetやComposerより利用枠を早く消費しやすいため、難所に絞ると扱いやすくなります | Other Models |
| [Claude Fable 5.2](https://docs.grok.com/build/agents-window/models/claude-fable-5-2) | 途中確認を少なくして進めたい、長時間の自律的な多段階作業 | 高単価です。Anthropicによる入力・出力の保持条件があり、Privacy Mode利用時や組織利用では事前承認が必要になる場合があります | Other Models |

OpenAIのモデルを選びたい場合は、選択欄の名前を[現行のモデル・料金表](https://docs.grok.com/build/agents-window/models-and-pricing)と照らし合わせてください。公式表にはGPT-6.2 Solなどが掲載されています。自分のアカウントで選べるモデルから、単価と用途を見て候補を決めます。

右端の「Cursor Models」「Other Models」は旧Cursor Proの画面に出ていた月次利用枠の名前です。現行プランの課金は下の表で確認してください。作業別の使い分けは公式のモデル説明をもとにした目安です。

Claude Fable 5.2には個別のデータ保持条件があります。Anthropicは入力・出力を保持し、原則30日後に削除すると案内しています。安全性の調査や法的な保全が必要な場合は例外があります。Privacy Modeを有効にしている契約やEnterpriseでは、利用前に管理画面でデータ保持条件への同意が必要です。ソースコードを送る前に[Fable 5.2のデータ保持条件](https://docs.grok.com/build/agents-window/models/claude-fable-5-2#data-retention)を確認してください。

1. デスクトップ版のAgents Windowでチャットを開き、入力欄の上にあるモデル選択欄を開きます。
2. 表示された個別モデルから名前を選びます。Autoが表示されていれば、作業ごとのモデル選びを任せることもできます。
3. 既定のモデルを設定するには **Settings → Models** を開きます。候補が見当たらないときは、契約プラン、提供地域、チームのモデル利用制限を確認します。[モデルの切り替え手順](https://docs.grok.com/build/agents-window/agent/prompting#changing-models)・[提供地域の案内](https://docs.grok.com/build/agents-window/help/security-and-privacy/regions)

画像は2026年10月7日の旧Cursor Proで撮ったモデル設定です。当時のSettings画面に表示されていた有効・無効の切り替えを確認できます。

![Cursor SettingsのModels画面に表示されたモデル一覧と有効・無効のトグル例。](models-enabled-example.png)

## Free・有料プラン・Autoの違い

現行のFreeとPlusで選べるのは、Grok 4.7、Grok 4.6、Grok 4.5、Composer 2.5などの自社モデルです。PlusにはAutoが含まれません。Freeで選べる候補は、自分のモデル選択欄で確かめてください。現行の個人契約ではPremium以上でClaude、Gemini、GPTなどの他社モデルを選べます。他社モデルを使った分は、モデルの公表API単価で前払い残高から差し引かれます。[プラン別のモデル・料金](https://docs.grok.com/build/agents-window/models-and-pricing)

**Autoはモデル選択欄の項目で、Grok Build RouterはTeams・Enterpriseでリクエストごとにモデルを選ぶ仕組みです。** 個人プランでAutoを使える場合、モードはCostです。Teams・EnterpriseでRouterが有効なら、チームの設定に応じてBalanceやIntelligenceも選べます。Enterpriseでの有効化は管理者が行います。[Grok Build Routerの仕様](https://docs.grok.com/build/agents-window/cursor-router)

現行プランのCostは、実際に処理したモデルにかかわらず、プラン内のモデルを使ったときと同様に週次枠から差し引かれます。BalanceとIntelligenceは実際に使われたモデルの単価で計算します。プラン内のモデルなら週次枠、他社モデルなら前払い残高から差し引かれ、対象の他社モデルにはGrok Build Token Rateが加わります。[Autoのモード別料金](https://docs.grok.com/build/agents-window/models-and-pricing#auto-modes)

Cursorの候補にない外部モデルを接続したい場合は、[DeepSeekをCursorで使う設定手順](/blog/deepseek-cursor-setup)を確認できます。Kimi K3が表示される場合の設定例と提供状況の確認点は、[CursorでKimi K3を使う方法](/blog/kimi-k3-cursor-guide)にまとめています。

## 利用枠と追加料金を確認する

最初に、契約が現行のThe X Subscriptionか、旧Cursorプランかを確認します。利用枠の更新周期と他社モデルの支払い方法が異なるためです。

| 契約 | Grok・Composerなどの利用枠 | Claude・Gemini・GPTなどの他社モデル | 追加利用 |
| --- | --- | --- | --- |
| 現行The X Subscription | 有料プランはGrokと共有する週次枠。Freeは利用制限あり | Free/Plusは対象外。Premium以上では前払い残高からAPI公示単価で支払い | 残高追加と月間の追加利用上限を確認 |
| 旧Cursorプラン | 月次のCursor Models枠 | 対象のPro/Pro+/Ultra等では月次のOther Models枠 | オンデマンド利用と支出上限を確認 |

条件は[現行のモデル・料金表](https://docs.grok.com/build/agents-window/models-and-pricing)と[旧プランの比較表](https://docs.grok.com/build/agents-window/account/pricing/legacy-cursor-plans)で確認できます。同じUltraという名前でも新旧の契約があるため、名前だけで判断せず請求画面を確認してください。

以下は2026年10月7日の旧ProアカウントのPlan & Usage画面例です。2つの月次枠がある旧契約の例として残しており、現行プランの週次枠や前払い残高を示す画像ではありません。画面内の使用率も、このアカウントでの値です。

![旧Cursor ProのPlan & Usage画面でCursor ModelsとOther Modelsの利用状況を示す2026年10月7日の例。](usage-pools-pro-example.png)

追加費用を避けたいときは、自分の契約に対応する管理画面で残量と追加利用の設定を確認します。旧契約のオンデマンド設定と、現行契約の残高追加・月間上限は別の仕組みです。モデルごとの単価と上限を確認してから追加利用を有効にしてください。

APIキーを持ち込める契約では、モデル利用料を各プロバイダーへ直接支払います。Teams・Enterpriseでは対象の他社モデルにGrok Build Token Rateが加わります。PlusにはAPIキーの持ち込みが含まれません。[APIキー持ち込み時の料金と利用枠](https://docs.grok.com/build/agents-window/help/models-and-usage/api-keys)

## 迷ったときの切り替え方

次の順で試すと、モデル名を片端から選び直さずに済みます。

1. 普段の実装は、自分が選べるComposer 2.5やAutoから始めます。
2. 修正範囲が明確な作業ではSonnet 5.5、大きなコードベースを扱う作業ではGemini 3.8 FlashまたはMuse Wonderを試します。
3. 設計の選択肢を比較したいときはClaude Opus 5.5、時間のかかる実装を進めるときはGrok 4.7を候補にします。
4. Fable 5.2を使う場合は、費用とデータ保持条件を先に確認します。
5. 生成された変更を確認し、利用枠の減り方も見て、普段使いの候補を決めます。

毎日使うモデルと、難所で使うモデルを分けておくと選びやすくなります。モデルの優劣を一般化せず、自分の作業とプランに合う組み合わせを選んでください。

## よくある質問

### 設定してもモデル選択欄に出ないのはなぜですか？

設定にモデル名があっても、契約や地域の対象外だったり、チーム管理者が利用を制限していたりすると選べない場合があります。自分の契約名とチームのモデルアクセス設定を確認してください。

### Freeから有料プランに変えると、モデル選択欄も変わりますか？

現行プランではPremium以上、旧プランではProなどで他社モデルを利用できます。Plusは有料ですが、自社モデルが対象で、Autoも含まれません。表示されるモデルは契約プランやチーム設定によるため、変更後はモデル選択欄で確認してください。

迷ったときは、目の前の作業を表の候補に当てはめて1つ試し、生成された変更と利用枠を見て次回の既定を決めます。

Cursorのモデル選びに加えて、生成AI全般の活用方法を基礎から学びたい方は、[AIスキルアカデミーの無料セミナーを見る](affiliate:ai-skill-academy:text-main:cta)こともできます。

---

モデル名・プラン・操作手順は2026-12-03時点のGrok Build公式資料で確認しました。掲載画面は2026年10月7日の旧Cursor Proの例です。選択欄の表示は契約、地域、チーム設定で異なります。作業別の候補は公式説明をもとにした目安です。料金や提供条件は契約前に公式の料金表と自分の画面で確認してください。
