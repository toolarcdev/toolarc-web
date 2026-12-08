"use client";

import { Fragment } from "react";
import { AiOutputScroll } from "@/components/blog/AiOutputScroll";
import { ArticleDisclosure } from "@/components/blog/ArticleDisclosure";
import { EmbedRenderer } from "@/components/blog/EmbedRenderer";
import { InternalLinkCard } from "@/components/blog/InternalLinkCard";
import { MarkdownArticle } from "@/components/blog/MarkdownArticle";
import { AffiliateBanner } from "@/components/affiliate/AffiliateBanner";
import { AffiliateImpression } from "@/components/affiliate/AffiliateImpression";
import { collectAffiliateImpressions, getCreative } from "@/lib/affiliate";
import { splitAffiliateSections } from "@/lib/affiliate/split-affiliate-sections";
import { splitEmbedSections } from "@/lib/blog/split-embed-sections";
import { splitInternalCardSections } from "@/lib/blog/split-internal-card-sections";
import { splitScrollSections } from "@/lib/blog/split-scroll-sections";
import { splitMarkedMarkdown } from "@/lib/blog/split-marked-markdown";
import { splitArticleNotes } from "@/lib/blog/article-notes";
import { splitArticleDisclosures } from "@/lib/blog/article-disclosures";
import styles from "./ArticlePage.module.css";
import type { BlogSlug } from "@/lib/blog/posts";

type ArticleBodyProps = {
  content: string;
  imageBasePath: string;
  slug?: BlogSlug;
  variant?: "default" | "hands-on";
};

type ArticleBodyBlock = {
  body: string;
  style?: "smallPrint" | "glossary" | "calculationTable";
};

function renderAffiliateSegments(
  content: string,
  imageBasePath: string,
  keyPrefix: string,
  variant: "default" | "hands-on" = "default",
) {
  const segments = splitAffiliateSections(content);

  return segments.map((segment, index) => {
    if (segment.type === "banner") {
      return (
        <AffiliateBanner
          key={`${keyPrefix}-banner-${index}`}
          programId={segment.programId}
          creativeId={segment.creativeId}
        />
      );
    }

    return (
      <MarkdownArticle
        key={`${keyPrefix}-md-${index}`}
        content={segment.content}
        imageBasePath={imageBasePath}
        variant={variant}
      />
    );
  });
}

function renderInternalCardSegments(
  content: string,
  imageBasePath: string,
  keyPrefix: string,
  variant: "default" | "hands-on" = "default",
) {
  const segments = splitInternalCardSections(content);

  return segments.map((segment, index) => {
    if (segment.type === "internal-card") {
      return (
        <InternalLinkCard
          key={`${keyPrefix}-card-${index}`}
          href={segment.href}
          title={segment.title}
        />
      );
    }

    return (
      <div key={`${keyPrefix}-card-md-${index}`}>
        {renderAffiliateSegments(
          segment.content,
          imageBasePath,
          `${keyPrefix}-${index}`,
          variant,
        )}
      </div>
    );
  });
}

function renderMarkdownWithEmbeds(
  content: string,
  imageBasePath: string,
  keyPrefix: string,
  slug?: BlogSlug,
  variant: "default" | "hands-on" = "default",
) {
  const embedSegments = splitEmbedSections(content);

  return embedSegments.map((segment, index) => {
    if (segment.type === "embed") {
      if (!slug) return null;
      return (
        <EmbedRenderer
          key={`${keyPrefix}-embed-${index}`}
          slug={slug}
          componentName={segment.componentName}
        />
      );
    }

    // Parse the disclosure before a card can separate its opening and closing markers.
    const chunks = variant === "hands-on"
      ? [{ kind: "markdown" as const, body: segment.content }]
      : splitArticleDisclosures(segment.content);

    return (
      <div key={`${keyPrefix}-embed-md-${index}`}>
        {chunks.map((chunk, chunkIndex) => {
          const chunkKey = `${keyPrefix}-${index}-${chunkIndex}`;
          const body = renderInternalCardSegments(chunk.body, imageBasePath, chunkKey, variant);
          if (chunk.kind === "markdown") {
            return <Fragment key={chunkKey}>{body}</Fragment>;
          }
          return (
            <ArticleDisclosure
              key={chunkKey}
              heading={<MarkdownArticle content={chunk.heading} imageBasePath={imageBasePath} />}
            >
              {body}
            </ArticleDisclosure>
          );
        })}
      </div>
    );
  });
}

function renderScrollAwareContent(
  content: string,
  imageBasePath: string,
  keyPrefix: string,
  slug?: BlogSlug,
  variant: "default" | "hands-on" = "default",
) {
  const segments = splitScrollSections(content);

  if (segments.length === 1 && segments[0].type === "markdown") {
    return renderMarkdownWithEmbeds(
      segments[0].content,
      imageBasePath,
      keyPrefix,
      slug,
      variant,
    );
  }

  return segments.map((segment, index) => {
    if (segment.type === "markdown") {
      return (
        <div key={`scroll-md-wrap-${index}`}>
          {renderMarkdownWithEmbeds(
            segment.content,
            imageBasePath,
            `seg-${index}`,
            slug,
            variant,
          )}
        </div>
      );
    }
    return (
      <AiOutputScroll key={`scroll-${index}`} label={segment.label}>
        <MarkdownArticle
          content={segment.content}
          imageBasePath={imageBasePath}
          variant={variant}
        />
      </AiOutputScroll>
    );
  });
}

export function ArticleBody({
  content,
  imageBasePath,
  slug,
  variant = "default",
}: ArticleBodyProps) {
  const textImpressions = collectAffiliateImpressions(content).filter(
    (ref) => !getCreative(ref.programId, ref.creativeId)?.bannerImageUrl,
  );

  return (
    <>
      {splitArticleNotes(content).map((chunk, index) => {
        const rendered = splitMarkedMarkdown(chunk.body, "article-recommendations").map((part, partIndex) => (
          <div key={partIndex} className={part.kind === "marked" ? styles.recommendations : undefined}>
            {splitMarkedMarkdown(part.body, "article-summary-table").map((section, sectionIndex) => {
              const blocks = splitMarkedMarkdown(section.body, "article-small-print").flatMap<ArticleBodyBlock>((block) => {
                if (block.kind === "marked") return [{ body: block.body, style: "smallPrint" }];
                return splitMarkedMarkdown(block.body, "article-glossary").flatMap<ArticleBodyBlock>((note) => {
                  if (note.kind === "marked") return [{ body: note.body, style: "glossary" }];
                  return splitMarkedMarkdown(note.body, "article-calculation-table").map((table) => ({
                    body: table.body,
                    style: table.kind === "marked" ? "calculationTable" : undefined,
                  }));
                });
              });
              const sectionContent = blocks.map((block, blockIndex) => {
                const blockContent = renderScrollAwareContent(
                  block.body,
                  imageBasePath,
                  `root-${index}-${partIndex}-${sectionIndex}-${blockIndex}`,
                  slug,
                  variant,
                );
                if (block.style === "glossary") {
                  return (
                    <aside key={blockIndex} className={`${styles.smallPrint} ${styles.glossary}`} aria-label="用語解説">
                      <span className={styles.glossaryIcon} aria-hidden="true" />
                      <div>{blockContent}</div>
                    </aside>
                  );
                }
                return block.style ? (
                  <div key={blockIndex} className={styles[block.style]}>{blockContent}</div>
                ) : (
                  <Fragment key={blockIndex}>{blockContent}</Fragment>
                );
              });
              return section.kind === "marked" ? (
                <div key={sectionIndex} className={styles.summaryTable}>{sectionContent}</div>
              ) : (
                <Fragment key={sectionIndex}>{sectionContent}</Fragment>
              );
            })}
          </div>
        ));
        return chunk.kind === "notes" ? (
          <aside key={index} className={styles.notes} aria-label="免責・出典">
            {rendered}
          </aside>
        ) : <div key={index}>{rendered}</div>;
      })}
      {textImpressions.map((ref) => (
        <AffiliateImpression
          key={`${ref.programId}:${ref.creativeId}`}
          src={ref.impressionUrl}
        />
      ))}
    </>
  );
}
