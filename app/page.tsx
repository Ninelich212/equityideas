"use client";

import { useMemo, useState } from "react";
import { LanguageSwitch, localDate, localTarget, useLanguage } from "./language";
import { coverage, getPublicationStatsByQuarter, research, type Market } from "./data";
import { displayTicker, formatQuote, formatQuoteDate, formatUpside, upsideClass, upsideFromQuote, useQuotes } from "./quote-utils";

const markets: Array<"Все" | Market> = [
  "Все",
  "Россия",
  "США",
  "Канада",
  "Япония",
  "Китай",
  "Гонконг",
  "Сингапур",
  "Криптовалюты",
];

const coverageMarketOrder: Record<Market, number> = {
  Россия: 0,
  США: 1,
  Канада: 2,
  Криптовалюты: 3,
  Япония: 4,
  Гонконг: 5,
  Китай: 6,
  Сингапур: 7,
};

const snapshotBadge = <span className="as-of">Срез данных: 24 декабря 2026</span>;

export default function Home() {
  const { lang, locale, t, content, internal } = useLanguage();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const [market, setMarket] = useState<(typeof markets)[number]>("Все");
  const [coverageMode, setCoverageMode] = useState<"current" | "all">("current");
  const { quotes, loading: quotesLoading } = useQuotes();
  const publicationStats = getPublicationStatsByQuarter();
  const now = new Date();
  const currentQuarter = `${now.getFullYear()}-Q${Math.floor(now.getMonth() / 3) + 1}`;
  const currentQuarterStats =
    publicationStats.find((stats) => stats.quarter === currentQuarter) ?? {
      quarter: currentQuarter,
      briefs: 0,
      research: 0,
      total: 0,
    };

  const visibleCoverage = useMemo(
    () => coverage
      .filter((idea) =>
        (market === "Все" || idea.market === market) &&
        (coverageMode === "all" || idea.status === "active"),
      )
      .sort((a, b) => coverageMarketOrder[a.market] - coverageMarketOrder[b.market]),
    [market, coverageMode],
  );

  const activeRecommendations = coverage.filter(
    (item) => item.status === "active",
  ).length;
  const activeMarkets = new Set(
    coverage.filter((item) => item.status === "active").map((item) => item.market),
  ).size;
  const tapeItems = coverage
    .filter((item) => item.status === "active")
    .slice(0, 13);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label={t("На главную", "Home")}>
          <span className="brand-mark">DL</span>
          <span className="brand-copy">
            <b>{t("Дмитрий Лозовой", "Dmitry Lozovoy")}</b>
            <small>{t("Аналитик TMT · инвестиционные идеи", "TMT analyst · investment ideas")}</small>
          </span>
        </a>
        <div className="header-actions">
          <p className="header-email">{t("Почта для связи:", "Contact:")} <span>lozovoi.dmitriy@mail.ru</span></p>
          <div className="header-navigation">
            <nav aria-label={t("Основная навигация", "Main navigation")}>
              <a href="#ideas">{t("Идеи", "Ideas")}</a>
              <a href="#research">{t("Ресерчи", "Research")}</a>
              <a className="nav-cta" href="#ideas">
                <span className="nav-cta-desktop">{t("Смотреть покрытие ↘", "View coverage ↘")}</span>
                <span className="nav-cta-mobile">{t("Покрытие ↘", "Coverage ↘")}</span>
              </a>
            </nav>
            <LanguageSwitch />
          </div>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{t("АВТОРСКОЕ ПОКРЫТИЕ · РОССИЯ / США / АЗИЯ", "RESEARCH COVERAGE · RUSSIA / U.S. / ASIA")}</p>
          <h1>{t("Инвестиционные идеи", "Investment ideas")}
            <br />
            <span>{t("в секторе TMT", "in the TMT sector")}</span>
          </h1>
          <p className="hero-text">{t("Личный хаб инвестиционных идей: целевые цены, потенциал роста, ключевые драйверы и риски — без лишнего информационного шума.", "A personal investment research hub with price targets, implied upside, key drivers and risks.")}
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#ideas">{t("Открыть идеи", "Explore ideas")} <span>↓</span>
            </a>
            {lang === "ru" ? snapshotBadge : <span className="as-of">Data as of {localDate(snapshotBadge.props.children.replace("Срез данных: ", ""), lang)}</span>}
          </div>
        </div>

        <div className="hero-panel" aria-label={t("Об аналитике", "About the analyst")}>
          <div className="panel-label">{t("ОБ АНАЛИТИКЕ", "ABOUT THE ANALYST")}</div>
          <div className="analyst-bio">
            <h2>{t("Дмитрий Лозовой", "Dmitry Lozovoy")}</h2>
            <p>{t("Ведущий инвестиционный аналитик Финама, специализирующийся на компаниях технологического, медийного и телекоммуникационного секторов России, США и Азии.", "Lead investment analyst at Finam covering technology, media and telecommunications companies in Russia, the U.S. and Asia.")}
            </p>
            <p>{t("Более шести лет занимается торговлей на финансовых рынках и управлением активами. До работы в Финаме получил опыт в Т-Банке и на Московской бирже, где занимался инвестиционной аналитикой и проектами, связанными с первичными размещениями акций.", "He has more than six years of experience trading financial markets and managing assets. Before joining Finam, he worked at T-Bank and Moscow Exchange on investment analysis and initial public offerings.")}
            </p>
            <p>{t("Автор исследований и комментариев для Forbes, РБК, Интерфакса, Коммерсанта и Российской газеты. География публикаций охватывает Россию, США, Китай, Японию, Канаду и Южную Корею.", "He has written research and commentary for Forbes, RBC, Interfax, Kommersant and Rossiyskaya Gazeta. His published work covers Russia, the U.S., China, Japan, Canada and South Korea.")}
            </p>
          </div>
          <div className="hero-metric split">
            <div>
              <strong>{activeRecommendations}</strong>
              <span>{t("активные рекомендации", "active recommendations")}</span>
            </div>
            <div>
              <strong>{activeMarkets}</strong>
              <span>{t("рынков", "markets")}</span>
            </div>
          </div>
          <div className="panel-foot">
            <span className="live-dot" /> {t("Покрытие обновлено", "Coverage updated")}
          </div>
        </div>
      </section>

      <div className="ticker-band">
        <div className="ticker-label">{t("Апсайды по оценкам аналитика", "Implied upside to analyst targets")}</div>
        <div className="ticker-strip" aria-label={t("Апсайды по текущим рекомендациям", "Implied upside for current recommendations")}>
          <div>
            {tapeItems.concat(tapeItems).map((idea, index) => (
              <span key={`${idea.ticker}-${index}`}>
              {displayTicker(idea.ticker)} <b className={upsideClass(upsideFromQuote(idea, quotes[idea.ticker]))}>{formatUpside(upsideFromQuote(idea, quotes[idea.ticker]), locale)}</b>
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="ideas-section" id="ideas">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("01 / АКТИВНЫЕ ИДЕИ", "01 / ACTIVE IDEAS")}</p>
            <h2>{t("Покрытие", "Coverage")}</h2>
          </div>
          <p>{t("Полный архив авторских рекомендаций. Нажмите на инструмент, чтобы выбрать большой ресерч или последнюю аналитическую записку.", "Browse the full archive of recommendations. Select an instrument to see its full research report or latest note.")}
          </p>
        </div>

        <div className="filters" role="group" aria-label={t("Фильтр по рынку", "Filter by market")}>
          {markets.map((item) => (
            <button
              className={item === market ? "active" : ""}
              key={item}
              onClick={() => setMarket(item)}
              type="button"
            >
              {item === "Все" ? t("Все", "All") : content(item)}
            </button>
          ))}
        </div>

        <div className="coverage-mode" role="group" aria-label={t("Статус покрытия", "Coverage status")}>
          <button className={coverageMode === "current" ? "active" : ""} onClick={() => setCoverageMode("current")} type="button">{t("Текущее покрытие", "Current coverage")}</button>
          <button className={coverageMode === "all" ? "active" : ""} onClick={() => setCoverageMode("all")} type="button">{t("Весь архив", "Full archive")}</button>
          <a href="https://www.finam.ru/authors/4499/" target="_blank" rel="noreferrer">{t("Профиль на Финаме ↗", "Finam profile ↗")}</a>
        </div>

        <div className="ideas-list">
          <div className="idea-header" aria-hidden="true">
            <span>{t("Эмитент", "Issuer")}</span>
            <span>{t("Рейтинг", "Rating")}</span>
            <span>{t("Текущая цена", "Current price")}</span>
            <span>{t("Целевая цена", "Price target")}</span>
            <span>{t("Апсайд", "Implied upside")}</span>
          </div>
          {visibleCoverage.map((idea, index) => (
              <article className="idea-row" key={idea.ticker}>
                <a className="idea-main" href={internal(`${basePath}/idea/?ticker=${encodeURIComponent(idea.ticker)}`)}>
                  <span className="idea-name">
                    <i>{String(index + 1).padStart(2, "0")}</i>
                    <span>
                      <b>{content(idea.company)}</b>
                      <small>
                        {displayTicker(idea.ticker)} · {content(idea.sector)}
                      </small>
                    </span>
                  </span>
                  <span className="coverage-rating">
                    {content(idea.rating)}
                  </span>
                  <span className="current-price">
                    <b>{quotesLoading ? "…" : formatQuote(idea, quotes[idea.ticker], locale)}</b>
                    <small>{quotes[idea.ticker] ? `${t("на", "as of")} ${formatQuoteDate(quotes[idea.ticker].date, locale)}` : t("котировка недоступна", "Quote unavailable")}</small>
                  </span>
                  <span className="target-price">
                    <b>{localTarget(idea.target, lang)}</b>
                    <small>{idea.targetSource
                      ? `${t("цель от", "target from")} ${localDate(idea.targetSource.date, lang)}`
                      : t("оценка аналитика", "Analyst estimate")}</small>
                  </span>
                  <span className={`potential-label ${upsideClass(upsideFromQuote(idea, quotes[idea.ticker]))}`}>
                    <b>{formatUpside(upsideFromQuote(idea, quotes[idea.ticker]), locale)}</b>
                  </span>
                </a>
              </article>
          ))}
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="section-heading inverse">
          <div>
            <p className="eyebrow">{t("02 / АНАЛИТИЧЕСКИЕ МАТЕРИАЛЫ", "02 / RESEARCH & INSIGHTS")}</p>
            <h2>{t("Аналитические материалы", "Research & insights")}</h2>
          </div>
          <p>{t("Ресерчи, брифы и прогнозы перед отчетностью. Полные тексты доступны по ссылкам на «Финам».", "Research reports, briefs and earnings previews. Follow the links to Finam for the original Russian publications.")}
          </p>
        </div>

        <div className="research-grid">
          {research.map((item, index) => (
            <article className="research-card" key={content(item.title)}>
              <div className="research-meta">
                <span>{content(item.label)}</span>
                <time>{localDate(item.date, lang)}</time>
              </div>
              <span className="research-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{content(item.title)}</h3>
              <p>{content(item.summary)}</p>
              <a
                href={("url" in item && item.url) ? item.url : "#ideas"}
                target={("url" in item && item.url) ? "_blank" : undefined}
                rel={("url" in item && item.url) ? "noreferrer" : undefined}
                aria-label={`${t("Открыть материал", "Open publication")}: ${content(item.title)}`}
              >
                {("url" in item && item.url) ? t("ОТКРЫТЬ ПУБЛИКАЦИЮ", "OPEN PUBLICATION") : t("СМОТРЕТЬ ТЕЗИС", "VIEW THESIS")} <span>↗</span>
              </a>
            </article>
          ))}
        </div>

        <footer>
          <div>
            <span>{t("ДМИТРИЙ ЛОЗОВОЙ · TMT", "DMITRY LOZOVOY · TMT")}</span>
            <p>{t("Инвестиционные идеи и аналитические материалы по технологическому сектору.", "Investment ideas and research on the technology sector.")}</p>
          </div>
          <p className="disclaimer">{t("Материалы носят информационный характер и не являются индивидуальной инвестиционной рекомендацией.", "This material is for informational purposes and does not constitute personalized investment advice.")}
          </p>
          <a href="#top">{t("Наверх ↑", "Back to top ↑")}</a>
        </footer>
      </section>

      <div
        hidden
        aria-hidden="true"
        data-material-counter="current-quarter"
        data-quarter={currentQuarterStats.quarter}
        data-briefs={currentQuarterStats.briefs}
        data-research={currentQuarterStats.research}
        data-total={currentQuarterStats.total}
      />
    </main>
  );
}
