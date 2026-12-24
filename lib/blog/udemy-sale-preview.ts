export const udemyPreviewOffers = [
  {
    slug: "chatgpt-wh", name: "仕事を任せる講座", regularPrice: "3,600円", salePrice: "1,500円", discount: 58, impactUrl: "https://trk.udemy.com/L0QG3Z",
    learns: "返信案、会議後の整理、Excelでの売上集計。",
    audience: "日々のメール返信や売上の月次報告にChatGPTを取り入れたい人。",
    requirements: "PC推奨。講座案内では基礎は無料版ChatGPTから。Gmail・Todoistの演習を試すなら、職場で連携できるか確認。",
    purchaseReason: "Gmailの返信案づくりから、売上の月次報告まで学べます。",
  },
  {
    slug: "01_chatgpt", name: "ChatGPT実践講座", regularPrice: "3,000円", salePrice: "1,500円", discount: 50, impactUrl: "https://trk.udemy.com/9VX3ZW",
    learns: "メール作成、Excel分析、議事録。",
    audience: "プロンプトの書き方と回答の確かめ方を学びたい人には、この講座が候補です。",
    requirements: "端末の基本操作。GPTsを自分で新規作成する演習は、個人のChatGPTアカウントでは実践できません。",
    purchaseReason: "メールやExcelで役立つ指示の出し方と、回答の確かめ方を学べます。",
  },
  {
    slug: "aichatgptcopilotgemini", name: "複数AI実践講座", regularPrice: "2,600円", salePrice: "1,500円", discount: 42, impactUrl: "https://trk.udemy.com/rE7xyQ",
    learns: "敬語メール、担当・期限つき議事録、Excel関数と集計。",
    audience: "職場で使えるAIを、敬語メールや会議などの作業に合わせて選びたい人。",
    requirements: "開始にはPCの基本操作と対象AI1つの無料アカウント。文字起こしを試すなら、TeamsやZoomなどの契約・権限を確認。",
    purchaseReason: "敬語メールや会議の文字起こしで、AIの選び方を学べます。",
  },
];

const observedAt = "2026年12月23日 02:53（日本時間）";

/** 過去の公式表示を開発環境で再現する。公開用のセール情報には使用しない。 */
export function renderUdemyPreview(markdown: string, sale: boolean) {
  const priceNote = sale
    ? `セール価格と残り時間は${observedAt}の表示です。`
    : "単品価格は2026年12月24日 09:01（日本時間）に確認しました。";
  const content = markdown.replace(
    "<!-- article-notes:end -->",
    `\n${priceNote} 最新の価格・期間は各講座ページでご確認ください。\n<!-- article-notes:end -->`,
  );

  const sections = content.split(/(?=^## )/m);
  return sections.map((section) => {
    if (section.startsWith("## UdemyのChatGPT仕事向け講座3選を比較")) {
      return {
        kind: "comparison" as const,
        content: section.replace(/^\|[^\r\n]*\r?\n(?:\|[^\r\n]*\r?\n)*/m, ""),
      };
    }
    const match = /^(## [^\r\n]+)\r?\n\r?\n!\[([^\r\n]+)\]\((course-[abc]\.jpg)\)/.exec(section);
    if (!match) return { kind: "markdown" as const, content: section };

    const [, heading, alt, image] = match;
    const offer = udemyPreviewOffers.find(({ name }) => heading.startsWith(`## ${name}`));
    if (!offer) return { kind: "markdown" as const, content: section };
    const cta = /^\[(.+の価格・詳細を見る)\]\((https:\/\/[^\s]+) "cta"\)\s*$/m;
    const link = cta.exec(section);
    if (!link) return { kind: "markdown" as const, content: section };

    return {
      kind: "course" as const, heading, alt, image, offer,
      label: link[1],
      details: section.slice(match[0].length).replace(cta, "").trim(),
    };
  });
}
