import Image from "next/image";
import { CtaButton } from "@/components/affiliate/CtaButton";
import { ArticleBody } from "./ArticleBody";
import styles from "./ArticlePage.module.css";
import { headingToId } from "@/lib/blog/heading-id";
import { renderUdemyPreview } from "@/lib/blog/udemy-sale-preview";
import { udemyPreviewSlug } from "@/lib/blog/posts";
import { UdemyCoursePrice, UdemySalePanel, UdemySaleProvider } from "./UdemySale";
import { udemySaleObservations } from "@/lib/blog/udemy-sale-observations";

export function UdemyPreviewBody({ content, imageBasePath, sale }: {
  content: string;
  imageBasePath: string;
  sale: boolean;
}) {
  const sections = renderUdemyPreview(content, sale);
  const courses = sections.filter((section) => section.kind === "course");
  const comparison = sections.find((section) => section.kind === "comparison");
  const goals = ["メール・会議・月次報告", "指示と回答確認の基本", "職場でのAIの使い分け"];
  const hasGuide = courses.length === goals.length && comparison &&
    sections.some((section) => section.kind === "markdown" && section.content.includes("](course-summary-neutral.png)"));

  const body = sections.map((section, index) => {
    const markdown = (body: string) => (
      <ArticleBody content={body} imageBasePath={imageBasePath} slug={udemyPreviewSlug} />
    );
    if (section.kind === "markdown") {
      const summary = /^(.*\]\(course-summary-neutral\.png\))\r?$/m.exec(section.content);
      if (summary?.index !== undefined && hasGuide) {
        const end = summary.index + summary[0].length;
        return (
          <div key={index}>
            {markdown(section.content.slice(0, summary.index))}
            <nav className={styles.udemyCourseJump} aria-label="仕事で学びたいことから講座を選ぶ">
              <h2 id={headingToId(comparison.content.split(/\r?\n/)[0].slice(3))}>仕事で学びたいことから選ぶ</h2>
              <ul>
                {courses.map(({ heading, offer }, i) => (
                  <li key={offer.slug}>
                    <a href={`#${headingToId(heading.slice(3))}`}>
                      <span className={styles.udemyJumpCourse}>
                        <strong>{goals[i]}</strong>
                        <span>{offer.name}</span>
                      </span>
                      <small>{heading.match(/（(\d+分)）/)?.[1]}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <UdemySalePanel />
            {markdown(section.content.slice(end))}
          </div>
        );
      }
      return <div key={index}>{!hasGuide && index === 0 && <UdemySalePanel />}{markdown(section.content)}</div>;
    }
    if (section.kind === "comparison") {
      const body = hasGuide ? section.content.split(/\r?\n/).slice(1).join("\n") : section.content;
      return <div key={index}>{markdown(body)}</div>;
    }
    const { heading, image, alt, offer, details } = section;
    const title = heading.slice(3);
    const id = headingToId(title);
    return (
      <section key={offer.slug} className={styles.udemyCourse} aria-labelledby={id}>
        <div className={styles.udemyCourseCard}>
          <header className={styles.udemyCourseHeading}>
            <Image src={`${imageBasePath}/${image}`} alt={alt} width={480} height={270} />
            <div>
              <h2 id={id}>{title.split("｜")[0].trim()}</h2>
              <p className={styles.udemyPurchaseReason}>{offer.purchaseReason}</p>
            </div>
          </header>
          <dl>
            <div><dt>学べること</dt><dd>{offer.learns}</dd></div>
            <div><dt>向いている人</dt><dd>{offer.audience}</dd></div>
            <div><dt>受講条件</dt><dd>{offer.requirements}</dd></div>
          </dl>
          <div className={styles.udemyCourseAction}>
            <UdemyCoursePrice slug={offer.slug} regularPrice={offer.regularPrice} />
            <CtaButton
              href={offer.impactUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              variant="article-accent"
              outboundLabel={section.label}
            >
              {section.label}
            </CtaButton>
          </div>
        </div>
        <details className={styles.udemyCourseDetails}>
          <summary>講座内容を詳しく見る</summary>
          {markdown(details)}
        </details>
      </section>
    );
  });
  return <UdemySaleProvider observations={udemySaleObservations} preview={sale}>{body}</UdemySaleProvider>;
}
