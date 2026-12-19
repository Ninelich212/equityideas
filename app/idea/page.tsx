"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { dateOrder, LanguageSwitch, localDate, localTarget, useLanguage } from "../language";
import { coverage } from "../data";
import { displayTicker, formatQuote, formatQuoteDate, formatUpside, upsideClass, upsideFromQuote, useQuotes } from "../quote-utils";

function IdeaPageContent() {
  const params = useSearchParams();
  const { lang, locale, t, content, internal } = useLanguage();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const ticker = params.get("ticker") ?? "";
  const item = coverage.find((entry) => entry.ticker === ticker);
  const { quotes, loading: quotesLoading } = useQuotes();

  if (!item) {
    return (
      <main className="detail-page">
        <div className="detail-topbar"><LanguageSwitch /></div>
        <a className="detail-back" href={internal(`${basePath}/#ideas`)}>{t("← Вернуться к покрытию", "← Back to coverage")}</a>
        <h1 className="detail-error">{t("Рекомендация не найдена", "Recommendation not found")}</h1>
      </main>
    );
  }

  return (
    <main className="detail-page">
      <header className="detail-topbar">
        <a className="brand" href={internal(`${basePath}/`)} aria-label={t("На главную", "Home")}>
          <span className="brand-mark">DL</span>
          <span className="brand-copy">
            <b>{t("Дмитрий Лозовой", "Dmitry Lozovoy")}</b>
            <small>{t("Аналитик TMT · инвестиционные идеи", "TMT analyst · investment ideas")}</small>
          </span>
        </a>
        <div className="header-actions">
          <p className="header-email">{t("Почта для связи:", "Contact:")} <span>lozovoi.dmitriy@mail.ru</span></p>
          <div className="header-navigation detail-navigation">
          <a className="detail-back" href={internal(`${basePath}/#ideas`)}>{t("← Все рекомендации", "← All recommendations")}</a>
          <LanguageSwitch />
          </div>
        </div>
      </header>

      <section className="detail-hero">
        <div className="detail-copy">
          <div className="detail-latest-summary">
            <span>{t("КРАТКИЙ ВЫВОД", "KEY TAKEAWAY")} · {dateOrder(item.note.date) >= dateOrder(item.research.date) ? t("ПОСЛЕДНЯЯ ЗАПИСКА", "LATEST NOTE") : t("ПОСЛЕДНИЙ РЕСЕРЧ", "LATEST RESEARCH REPORT")}</span>
            <p>{content(item.summary)}</p>
          </div>
          <p className="eyebrow">{content(item.market)} · {content(item.sector)}</p>
          <h1 className="detail-title">{content(item.company)}</h1>
        </div>
        <aside className="detail-quote">
          <span>{displayTicker(item.ticker)}</span>
          <strong>{content(item.rating)}</strong>
          <p>{t("Целевая цена", "Price target")}</p>
          <b>{localTarget(item.target, lang)}</b>
          {item.targetSource && (
            <small>
              <a href={item.targetSource.url} target="_blank" rel="noreferrer">
                {t("Цель в публикации от", "Target published on")} {localDate(item.targetSource.date, lang)} ↗
              </a>
            </small>
          )}
          <div className="detail-returns">
            <span><small>{t("Текущая цена", "Current price")}</small>{quotesLoading ? "…" : formatQuote(item, quotes[item.ticker], locale)}</span>
            <span className={upsideClass(upsideFromQuote(item, quotes[item.ticker]))}><small>{t("Апсайд", "Implied upside")}</small>{formatUpside(upsideFromQuote(item, quotes[item.ticker]), locale)}</span>
          </div>
          <small>{quotes[item.ticker] ? `${t("Котировка на", "Quote as of")} ${formatQuoteDate(quotes[item.ticker].date, locale)}` : t("Котировка недоступна", "Quote unavailable")}</small>
          <small>{t("Обновлено", "Updated")} {localDate(item.updated, lang)}</small>
        </aside>
      </section>

      {item.isin && (
        <section className="detail-facts" aria-label={t("Параметры рекомендации", "Recommendation details")}>
          <div><span>{t("Дата обновления", "Last updated")}</span><b>{localDate(item.updated, lang)}</b></div>
          <div><span>{t("Дата комментария", "Note date")}</span><b>{localDate(item.commentDate ?? item.updated, lang)}</b></div>
          <div><span>{t("Валюта", "Currency")}</span><b>{item.currencyCode}</b></div>
          <div><span>ISIN</span><b>{item.isin}</b></div>
          <div><span>{t("Класс активов", "Asset class")}</span><b>{content(item.assetClass)}</b></div>
          <div><span>{t("Страна компании", "Company country")}</span><b>{content(item.companyCountry)}</b></div>
          <div><span>{t("Страна биржи", "Exchange country")}</span><b>{content(item.exchangeCountry)}</b></div>
          <div><span>{t("Аналитик", "Analyst")}</span><b>{content(item.analyst)}</b></div>
        </section>
      )}

      <section className="materials-section">
        <div className="materials-heading">
          <p className="eyebrow">{t("МАТЕРИАЛЫ ПО ИДЕЕ", "RELATED RESEARCH")}</p>
          <h2>{t("Что открыть?", "Explore the research")}</h2>
        </div>
        <div className="material-grid">
          {item.ticker === "ETH-USD" ? (
            <article className="material-card primary-material">
              <div className="material-meta"><span>{t("ОСНОВА ОЦЕНКИ", "BASIS FOR THE TARGET")}</span><time>{localDate(item.updated, lang)}</time></div>
              <h3>{t("Мнение автора, основанное на техническом анализе и макроэкономическом прогнозе", "Analyst’s view based on technical analysis and the macroeconomic outlook")}</h3>
              <p>{t("Целевой уровень отражает авторский сценарий движения рынка и не является результатом фундаментальной оценки стоимости актива.", "The target reflects the analyst’s market scenario, not a fundamental valuation of the asset.")}</p>
            </article>
          ) : (
          <>
          <a className="material-card primary-material" href={item.research.url} target="_blank" rel="noreferrer">
            <div className="material-meta"><span>{t("ПОЛНЫЙ РЕСЕРЧ", "FULL RESEARCH REPORT")}</span><time>{localDate(item.research.date, lang)}</time></div>
            <h3>{content(item.research.title)}</h3>
            <p>{t("Развернутый инвестиционный кейс: бизнес, финансовые результаты, оценка, драйверы и риски.", "The full investment case: business, financial results, valuation, drivers and risks.")}</p>
            <span className="material-link">{t("Открыть на Финаме ↗", "Open on Finam ↗")}</span>
          </a>
          <a className="material-card" href={item.note.url} target="_blank" rel="noreferrer">
            <div className="material-meta"><span>{t("ПОСЛЕДНЯЯ ЗАПИСКА", "LATEST NOTE")}</span><time>{localDate(item.note.date, lang)}</time></div>
            <h3>{content(item.note.title)}</h3>
            <p>{t("Последнее опубликованное обновление взгляда, рекомендации или ключевого инвестиционного тезиса.", "The latest published update to the investment view, recommendation or thesis.")}</p>
            <span className="material-link">{t("Открыть на Финаме ↗", "Open on Finam ↗")}</span>
          </a>
          </>
          )}
        </div>
        {item.ticker !== "ETH-USD" && <p className="source-note">{t("Материалы открываются на Finam.ru — официальном первоисточнике публикаций. Часть полного текста может быть доступна после авторизации на сайте.", "Original publications are in Russian on Finam.ru. Some articles may require signing in to read the full text.")}</p>}
      </section>
    </main>
  );
}

export default function IdeaPage() {
  const { t } = useLanguage();
  return (
    <Suspense fallback={<main className="detail-page">{t("Загрузка рекомендации…", "Loading recommendation…")}</main>}>
      <IdeaPageContent />
    </Suspense>
  );
}
