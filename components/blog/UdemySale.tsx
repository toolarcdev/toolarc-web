"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { formatUdemySaleRemaining, getActiveUdemySale, type UdemySaleObservations } from "@/lib/blog/udemy-sale";
import { udemyPreviewOffers } from "@/lib/blog/udemy-sale-preview";
import styles from "./ArticlePage.module.css";

const SaleContext = createContext<{
  now: number | null;
  preview: boolean;
  observations: UdemySaleObservations;
}>({ now: null, preview: false, observations: {} });

function subscribe(listener: () => void) {
  const timer = window.setInterval(listener, 1000);
  window.addEventListener("focus", listener);
  document.addEventListener("visibilitychange", listener);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", listener);
    document.removeEventListener("visibilitychange", listener);
  };
}

const idleSubscribe = () => () => {};
const readClock = () => Math.floor(Date.now() / 1000) * 1000;
const noClock = () => null;

export function UdemySaleProvider({ observations, preview, children }: {
  observations: UdemySaleObservations;
  preview: boolean;
  children: ReactNode;
}) {
  const watchClock = !preview && Object.keys(observations).length > 0;
  const now = useSyncExternalStore(
    watchClock ? subscribe : idleSubscribe,
    watchClock ? readClock : noClock,
    noClock,
  );
  return <SaleContext.Provider value={{ observations, preview, now }}>{children}</SaleContext.Provider>;
}

export function UdemySalePanel() {
  const { preview, observations, now } = useContext(SaleContext);
  const active = udemyPreviewOffers.flatMap<(typeof udemyPreviewOffers)[number] & { remaining?: string }>((course) => {
    if (preview) return [{ ...course, remaining: "残り21時間" }];
    if (now === null) return [];
    const offer = getActiveUdemySale(observations[course.slug], now);
    return offer ? [{ ...course, ...offer, remaining: formatUdemySaleRemaining(offer.endsAt, now) }] : [];
  });
  if (active.length === 0) return null;
  const sharedRemaining = active.every(({ remaining }) => remaining === active[0].remaining)
    ? active[0].remaining
    : undefined;

  return (
    <aside aria-labelledby="udemy-sale-heading" className={styles.courseSale}>
      <div className={styles.courseSaleHeading}>
        <h2 id="udemy-sale-heading">セール中{sharedRemaining && <span>{sharedRemaining}</span>}</h2>
      </div>
      <ul>
        {active.map(({ slug, name, regularPrice, salePrice, discount, impactUrl, remaining }) => (
          <li key={slug}>
            <a href={impactUrl} target="_blank" rel="sponsored noopener noreferrer">
              <span>
                {name} <span className={styles.udemyExternalIcon} aria-hidden="true" />
                <span className="sr-only">をUdemyで見る（広告・別タブ）</span>
                {!sharedRemaining && remaining && <small> {remaining}</small>}
              </span>
              <span className={styles.courseSalePrices}>
                <s aria-label={`通常料金 ${regularPrice}`}>{regularPrice}</s>
                <strong>{salePrice}</strong>
                <b>{discount}%OFF</b>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function UdemyCoursePrice({ slug, regularPrice }: { slug: string; regularPrice: string }) {
  const { preview, observations, now } = useContext(SaleContext);
  const sale = preview
    ? udemyPreviewOffers.find((course) => course.slug === slug)
    : now === null ? undefined : getActiveUdemySale(observations[slug], now);
  return sale
    ? <p>セール価格 <strong>{sale.salePrice}</strong> <span>{sale.discount}%OFF</span></p>
    : <p>確認時の単品価格 <strong>{regularPrice}</strong></p>;
}
