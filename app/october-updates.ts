import { coverage, publications, research, type CoverageItem } from "./data";

const finam = "https://www.finam.ru/publications/item";

function dateValue(value: string) {
  const [day, month, year] = value.split(".").map(Number);
  return Date.UTC(year, month - 1, day);
}

function updateCoverage(ticker: string, update: Record<string, unknown>) {
  const item = coverage.find((entry) => entry.ticker === ticker);
  if (item) Object.assign(item, update);
}

updateCoverage("600570.SS", {
  rating: "Покупать",
  target: "CNY 33,66",
  status: "active",
  updated: "30.09.2026",
  commentDate: "30.09.2026",
  summary:
    "Hundsun остается одним из главных бенефициаров обновления финансовой ИТ-инфраструктуры Китая: UF3.0, O45, Risk5 и ИИ-продукты поддерживают долгосрочный рост, а текущая оценка остается привлекательной.",
  research: {
    date: "30.09.2026",
    title: "Hundsun — перестройка бизнеса на фоне перепроданности акций",
    url: `${finam}/hundsun--perestroyka-biznesa-na-fone-pereprodannosti-aktsiy-20261001-1306/`,
  },
  note: {
    date: "30.09.2026",
    title: "Hundsun — перестройка бизнеса на фоне перепроданности акций",
    url: `${finam}/hundsun--perestroyka-biznesa-na-fone-pereprodannosti-aktsiy-20261001-1306/`,
  },
});

updateCoverage("CIBR.O", {
  rating: "Держать",
  target: "$116,80",
  status: "active",
  updated: "07.10.2026",
  commentDate: "07.10.2026",
  summary:
    "Кибербезопасность остается одной из наиболее сильных структурных тем в IT благодаря росту числа атак, развитию ИИ и миграции бизнеса в облако. После роста фонда потенциал ограничен, поэтому наиболее интересной точкой входа станет заметная коррекция.",
  research: {
    date: "07.10.2026",
    title: "CIBR — ИИ-бум подстегнул лихорадку кибербезопасности",
    url: `${finam}/cibr--ii-bum-podstegnul-likhoradku-kiberbezopasnosti-20261008-1549/`,
  },
  note: {
    date: "07.10.2026",
    title: "CIBR — ИИ-бум подстегнул лихорадку кибербезопасности",
    url: `${finam}/cibr--ii-bum-podstegnul-likhoradku-kiberbezopasnosti-20261008-1549/`,
  },
});

coverage.sort((a, b) => dateValue(b.updated) - dateValue(a.updated));

const octoberResearch = [
  {
    date: "07.10.2026",
    label: "ETF",
    title: "CIBR — ИИ-бум подстегнул лихорадку кибербезопасности",
    summary:
      "Целевая цена повышена до $116,80. Долгосрочные драйверы сектора остаются сильными, однако после роста фонда рейтинг сохранен на уровне «Держать», а более интересной точкой входа станет коррекция.",
    url: `${finam}/cibr--ii-bum-podstegnul-likhoradku-kiberbezopasnosti-20261008-1549/`,
  },
  {
    date: "30.09.2026",
    label: "Ресерч",
    title: "Hundsun — перестройка бизнеса на фоне перепроданности акций",
    summary:
      "Сохраняем рейтинг «Покупать» и целевую цену CNY 33,66: обновление ключевых платформ, рост риск-менеджмента и внедрение ИИ поддерживают инвестиционный кейс.",
    url: `${finam}/hundsun--perestroyka-biznesa-na-fone-pereprodannosti-aktsiy-20261001-1306/`,
  },
];

const octoberUrls = new Set(octoberResearch.map((item) => item.url));
const mergedResearch = [
  ...octoberResearch,
  ...research.filter((item) => !("url" in item && octoberUrls.has(item.url))),
].sort((a, b) => dateValue(b.date) - dateValue(a.date));

research.splice(0, research.length, ...mergedResearch);

if (!publications.some((item) => item.title === "CIBR — ИИ-бум подстегнул лихорадку кибербезопасности")) {
  publications.push({
    date: "07.10.2026",
    kind: "research",
    title: "CIBR — ИИ-бум подстегнул лихорадку кибербезопасности",
  });
}

// Public Finam archive since the October refresh. One record feeds both the
// visible material list and, where eligible, the hidden quarterly counter.
type ArchiveItem = [date: string, kind: "research" | "brief" | "comment", label: string, title: string, slug: string, summary: string];

const q4Archive: ArchiveItem[] = [
  ["29.12.2026","research","Ресерч","CIBR — киберугрозы растут, но рынок опережает прогнозы","cibr--kiberugrozy-rastut-no-rynok-operezhaet-prognozy-20261229-1646","Долгосрочный спрос на кибербезопасность силён, но цены уже опережают ожидания. Рейтинг «Держать» сохранён; цель повышена до $118,45."],
  ["29.12.2026","comment","Комментарий","IonQ войдёт в индекс S&P MidCap 400","ionq-voydyot-v-indeks-sp-midcap-400-20261229-1601","Включение IonQ в S&P MidCap 400 с 4 января может расширить круг инвесторов и повысить ликвидность. Рейтинг «Покупать» и цель $47,32 подтверждены."],
  ["29.12.2026","comment","Обзор рынка","Мировые рынки завершают год умеренным ростом","mirovye-rynki-zavershayut-god-umerennym-rostom-20261229-1209","Европейские и азиатские площадки восстанавливались после слабой сессии в США; российским акциям помогало закрытие коротких позиций перед праздниками."],
  ["28.12.2026","comment","Обзор рынка","Российский рынок вновь перешел к снижению накануне праздников","rossiyskiy-rynok-vnov-pereshel-k-snizheniyu-nakanune-prazdnikov-20261228-1850","Фиксация позиций перед праздниками и геополитический риск давили на российские акции. В США сохранялось давление из-за новых экспортных ограничений на ИИ-чипы."],
  ["24.12.2026","brief","Бриф","Oracle — хороший отчет при плохих ожиданиях","oracle--khoroshiy-otchet-pri-plokhikh-ozhidaniyakh-20261224-1411","Спрос на ИИ-инфраструктуру и рост облачной выручки поддерживают Oracle, однако высокая капиталоемкость и удорожание долга остаются ключевыми рисками."],
  ["22.12.2026","comment","Обзор рынка","Мировые рынки двигаются разнонаправлено","mirovye-rynki-dvigayutsya-raznonapravleno-20261222-1200","Американский рынок восстановился при поддержке крупных технологических компаний, Европа росла, Азия преимущественно снижалась; российский рынок отыграл часть утренних потерь."],
  ["17.12.2026","brief","ETF / Бриф","KOMP: коррекция создает точку входа в инновации","komp-korrektsiya-sozdaet-tochku-vkhoda-v-innovatsii-20261217-1413","После снижения фонда от июньского максимума «Финам» подтвердил рейтинг «Покупать». Тезис опирается на инвестиции в новые технологии и их коммерциализацию."],
  ["15.12.2026","comment","Обзор рынка","Мировые рынки испугались крепкого доллара","mirovye-rynki-ispugalis-krepkogo-dollara-20261215-1159","Укрепление доллара и сомнения в окупаемости вложений в ИИ давили на мировые рынки. В обзоре также разобрана динамика российского рынка."],
  ["15.12.2026","research","Ресерч","IonQ — ставка на квантовый прорыв 2027 год","ionq--stavka-na-kvantovyy-proryv-2027-god-20261215-1045","Старт покрытия квантовых технологий: «Покупать» по IonQ с целью $47,32 на 12 месяцев. В фокусе коммерциализация квантовых вычислений и оценка относительно аналогов."],
  ["14.12.2026","comment","Обзор рынка","На российском рынке отскок после распродаж","na-rossiyskom-rynke-otskok-posle-rasprodazh-20261214-1843","Российские акции отыграли часть пятничного снижения на фоне движения нефти и новостей саммита G20."],
  ["08.12.2026","comment","Обзор рынка","Мировые рынки отскакивают после коррекции в понедельник","mirovye-rynki-otskakivayut-posle-korrektsii-v-ponedelnik-20261208-1153","После слабой сессии в США мировые площадки пытались восстановиться, а российские акции торговались разнонаправленно."],
  ["07.12.2026","comment","Обзор рынка","Российский рынок вновь окрасился в красный","rossiyskiy-rynok-vnov-okrasilsya-v-krasnyy-20261207-1853","На российском рынке возобновилось снижение, а в США продолжились продажи акций полупроводниковых компаний."],
  ["01.12.2026","comment","Обзор рынка","Мировые рынки восстанавливаются после ноябрьской коррекции","mirovye-rynki-vosstanavlivayutsya-posle-noyabrskoy-korrektsii-20261201-1157","Спрос на технологические акции поддержал восстановление мировых рынков, пока российский рынок оставался под давлением."],
  ["04.12.2026", "brief", "Бриф", "Salesforce — коррекция открывает возможности для покупки", "salesforce--korrektsiya-otkryvaet-vozmozhnosti-dlya-pokupki-20261204-1612", "Выручка и скорректированная прибыль на акцию превзошли ожидания; автор считает реакцию рынка чрезмерной."],
  ["03.12.2026", "brief", "Бриф", "Palo Alto — очень сильный бизнес, но дорогие акции", "palo-alto--ochen-silnyy-biznes-no-dorogie-aktsii-20261203-1340", "Рост выручки и контрактных обязательств усиливает кейс, но в оценке акций уже отражено многое."],
  ["01.12.2026", "brief", "Бриф", "АФК «Система» — снижение долга в фокусе", "afk-sistema--snizhenie-dolga-v-fokuse-20261201-1150", "Долг корпоративного центра снизился, но неполное раскрытие повышает неопределенность по чистому результату."],
  ["26.11.2026", "comment", "Пререпорт", "АФК «Система» — ожидаем роста операционных показателей и сокращения чистого убытка", "afk-sistema--ozhidaem-rosta-operatsionnykh-pokazateley-i-sokrashcheniya-chistogo-ubytka-20261126-1725", "Что ждать от отчетности холдинга и как на результат могут повлиять операционная динамика и расходы на обслуживание долга."],
  ["25.11.2026", "research", "Ресерч", "МТС — новая дивидендная политика и потенциал роста", "mts--novaya-dividendnaya-politika-i-potentsial-rosta-20261126-1525", "В оценке учтены новая модель выплат, обратный выкуп и ограничения, связанные со свободным денежным потоком."],
  ["18.11.2026", "research", "Ресерч", "Singtel — устойчивый бизнес и хорошая дивидендная история", "singtel--ustoychivyy-biznes-i-khoroshaya-dividendnaya-istoriya-20261119-1042", "Начало покрытия сингапурского оператора: денежные потоки, дивиденды и роль региональных активов."],
  ["16.11.2026", "brief", "Пререпорт", "Palo Alto Networks — чего ждать от квартального отчета", "palo-alto-networks-ozhidaem-silnykh-finansovykh-rezultatov-na-fone-rastushchego-sprosa-na-kiberbezopasnost-20261116-1704", "Перед отчетом подтверждены рейтинг и целевая цена; в центре внимания спрос на киберзащиту и рост платформенных продаж."],
  ["16.11.2026", "brief", "Бриф", "МТС — пересмотр дивидендной политики станет драйвером роста", "mts-peresmotr-dividendnoy-politiki-stanet-drayverom-rosta-20261116-1454", "Потенциальное изменение выплат и переоценка влияния дивидендной политики на инвестиционный кейс МТС."],
  ["16.11.2026", "comment", "Пререпорт", "Циан — чего ждать от результатов за третий квартал", "tsian-ozhidaem-rosta-finansovykh-pokazateley-po-itogam-iii-kvartala-2026-goda-20261116-1425", "Прогноз квартальных показателей и причины, по которым оценка акций остается на пересмотре."],
  ["13.11.2026", "brief", "Бриф", "HeadHunter — погашение выкупленных акций укрепляет доверие инвесторов", "headhunter--pogashenie-vykuplennykh-aktsiy-ukreplyaet-doverie-investorov-20261113-1753", "Разбор решения о погашении выкупленных бумаг и его значения для акционеров."],
  ["13.11.2026", "brief", "Бриф", "HeadHunter — выручка стабилизировалась, но рентабельность под давлением", "headhunter--vyruchka-stabilizirovalas-no-rentabelnost-pod-davleniem-20261113-1459", "Стабилизация продаж пока не привела к восстановлению маржи; рейтинг и целевая цена подтверждены."],
  ["12.11.2026", "brief", "Бриф", "Ростелеком — цифровой бизнес ускорился, но рентабельность под давлением", "rostelekom--tsifrovoy-biznes-uskorilsya-no-rentabelnost-pod-davleniem-20261112-1708", "Цифровые услуги поддержали выручку; долговая нагрузка и динамика маржи остаются ключевыми рисками."],
  ["10.11.2026", "brief", "Пререпорт", "HeadHunter — сезонность поможет результатам, но найм остается слабым", "headhunter--sezonnost-podderzhit-rezultaty-no-rynok-truda-ostayotsya-slabym-20261110-1339", "Ожидания накануне отчета: сезонность помогает выручке, но рынок найма сдерживает восстановление."],
  ["06.11.2026", "brief", "Бриф", "Sony — прибыль ускорилась, а потенциал акций сократился", "sony--pribyl-uskoryaetsya-pered-vykhodom-gta-vi-20261106-1247", "Игры и кино помогли росту операционной прибыли; после скачка котировок автор понизил рейтинг."],
  ["05.11.2026", "brief", "Бриф", "Nintendo — рост прибыли на фоне замедления Switch 2", "nintendo--rost-pribyli-na-fone-zamedleniya-switch-2-20261106-1357", "Рентабельность за полугодие улучшилась, несмотря на снижение выручки и более слабый второй квартал."],
  ["02.11.2026", "comment", "Комментарий", "Sony — потребительский спрос и ожидания по прибыли", "potrebitelskiy-spros-formiruet-finansovye-ozhidaniya-sony-20261102-1945", "Как спрос в игровых и развлекательных сегментах влияет на ожидания по результатам Sony."],
  ["30.10.2026", "brief", "Бриф", "Alphabet — сильный отчет и появившийся апсайд", "alphabet--silnyy-otchet-i-poyavivshiysya-apsayd-20261030-1522", "Сильная операционная динамика поддержала повышение рейтинга при неизменной целевой цене."],
  ["30.10.2026", "brief", "Бриф", "Microsoft — бурное развитие Azure продолжается", "microsoft--burnoe-razvitie-azure-prodolzhaetsya-20261030-0925", "Облачное подразделение ускорилось; рейтинг «Покупать» и целевая цена сохранены."],
  ["29.10.2026", "brief", "Бриф", "Яндекс — рост сохраняется, но неопределенность усилилась", "yandeks--rost-sokhranyaetsya-no-neopredelennost-usililas-20261029-1755", "Отчет подтвердил рост бизнеса, несмотря на неопределенность вокруг инфраструктурных расходов."],
  ["28.10.2026", "comment", "Пререпорт", "Alphabet — ускорение облака на фоне высоких капзатрат", "alphabet-uskorenie-rosta-oblachnogo-biznesa-sderzhivaetsya-vysokimi-kapitalnymi-zatratami-20261028-1535", "Перед квартальным отчетом инвесторы оценивали ускорение Google Cloud и сроки окупаемости инвестиций в ИИ."],
  ["21.10.2026", "research", "ETF", "KOMP ETF — инвестиции в инновации растут, на первый план выходит окупаемость", "komp-etf--investitsii-v-innovatsii-rastut-na-pervyy-plan-vykhodit-okupaemost-20261021-1810", "Обновленная оценка фонда учитывает рост инвестиций в инновации и способность компаний превращать их в денежный поток."],
  ["16.10.2026", "research", "Ресерч", "Яндекс — геополитический риск уже учтен в оценке", "yandeks--geopoliticheskiy-risk-uzhe-uchten-v-otsenke-20261016-1335", "Модель пересмотрена с учетом инфраструктурного риска, капзатрат и прогнозов по облаку и финтеху."],
  ["14.10.2026", "brief", "Бриф", "АФК «Система» — процесс монетизации активов начался", "afk-sistema--protsess-monetizatsii-aktivov-nachalsya-20261014-1255", "Монетизация активов и потенциальное сокращение долга сопоставлены с рисками жестких денежно-кредитных условий."],
  ["14.10.2026", "brief", "Бриф", "Циан — очередные дивиденды", "ocherednye-dividendy-tsiana-20261014-1017", "Разбор дивидендного решения и его значения для акционеров Циана."],
  ["12.10.2026", "brief", "Бриф", "Яндекс — акции поставлены на пересмотр", "geopoliticheskiy-risk-realizovalsya-silnee-ozhidaniy-stavim-aktsii-yandeksa-na-peresmotr-20261012-1136", "Историческая заметка о пересмотре оценки. Более свежий материал от 16 октября отражает обновленный взгляд."],
];

const q4Cards = q4Archive.map(([date, , label, title, slug, summary]) => ({
  date, label, title, summary, url: `${finam}/${slug}/`,
}));
const q4Urls = new Set(q4Cards.map((item) => item.url));
research.splice(0, research.length, ...[
  ...q4Cards,
  ...research.filter((item) => !("url" in item && item.url && q4Urls.has(item.url))),
].sort((a, b) => dateValue(b.date) - dateValue(a.date)));

for (const [date, kind, , title] of q4Archive) {
  if (!publications.some((item) => item.date === date && item.title === title)) {
    publications.push({ date, kind, title });
  }
}

const cardsBySlug = new Map(q4Archive.map((entry, i) => [entry[4], q4Cards[i]]));

function card(slug: string) {
  const item = cardsBySlug.get(slug);
  if (!item) throw new Error(`Unknown publication: ${slug}`);
  return item;
}

function material(slug: string) {
  const { date, title, url } = card(slug);
  return { date, title, url };
}

function apply(ticker: string, note: string, update: Partial<CoverageItem> = {}) {
  updateCoverage(ticker, { note: material(note), commentDate: material(note).date, summary: card(note).summary, ...update });
}

apply("YDEX.MM", "yandeks--rost-sokhranyaetsya-no-neopredelennost-usililas-20261029-1755", { rating: "Покупать", target: "₽5 125,18", updated: "29.10.2026", research: material("yandeks--geopoliticheskiy-risk-uzhe-uchten-v-otsenke-20261016-1335") });
apply("MTSS.MM", "mts--novaya-dividendnaya-politika-i-potentsial-rosta-20261126-1525", { rating: "Покупать", target: "₽214,21", updated: "25.11.2026", research: material("mts--novaya-dividendnaya-politika-i-potentsial-rosta-20261126-1525") });
apply("AFKS.MM", "afk-sistema--snizhenie-dolga-v-fokuse-20261201-1150", { updated: "01.12.2026" });
apply("HEAD.MM", "headhunter--vyruchka-stabilizirovalas-no-rentabelnost-pod-davleniem-20261113-1459", { rating: "Покупать", target: "₽4 285,92", updated: "13.11.2026" });
apply("RTKM.MM", "rostelekom--tsifrovoy-biznes-uskorilsya-no-rentabelnost-pod-davleniem-20261112-1708", { rating: "Покупать", target: "₽75,28", updated: "12.11.2026" });
apply("RTKM_p.MM", "rostelekom--tsifrovoy-biznes-uskorilsya-no-rentabelnost-pod-davleniem-20261112-1708", { rating: "Покупать", target: "₽75,28", updated: "12.11.2026" });
apply("CNRU.MM", "tsian-ozhidaem-rosta-finansovykh-pokazateley-po-itogam-iii-kvartala-2026-goda-20261116-1425", { rating: "Пересмотр", target: "—", status: "review", updated: "16.11.2026" });
apply("MSFT.O", "microsoft--burnoe-razvitie-azure-prodolzhaetsya-20261030-0925", { rating: "Покупать", target: "$579,20", updated: "30.10.2026" });
apply("GOOGL.O", "alphabet--silnyy-otchet-i-poyavivshiysya-apsayd-20261030-1522", { rating: "Покупать", target: "$352,41", updated: "30.10.2026" });
apply("KOMP.K", "komp-korrektsiya-sozdaet-tochku-vkhoda-v-innovatsii-20261217-1413", { rating: "Покупать", target: "$94,22", updated: "21.10.2026", research: material("komp-etf--investitsii-v-innovatsii-rastut-na-pervyy-plan-vykhodit-okupaemost-20261021-1810") });
apply("PANW.O", "palo-alto--ochen-silnyy-biznes-no-dorogie-aktsii-20261203-1340", { rating: "Держать", target: "$330,10", updated: "16.11.2026" });
apply("CIBR.O", "cibr--kiberugrozy-rastut-no-rynok-operezhaet-prognozy-20261229-1646", { rating: "Держать", target: "$118,45", updated: "29.12.2026", research: material("cibr--kiberugrozy-rastut-no-rynok-operezhaet-prognozy-20261229-1646") });
apply("ORCL.K", "oracle--khoroshiy-otchet-pri-plokhikh-ozhidaniyakh-20261224-1411", { target: "$178,59", updated: "24.12.2026" });
apply("CRM", "salesforce--korrektsiya-otkryvaet-vozmozhnosti-dlya-pokupki-20261204-1612", { rating: "Покупать" });
apply("7974.T", "nintendo--rost-pribyli-na-fone-zamedleniya-switch-2-20261106-1357");
apply("6758.T", "sony--pribyl-uskoryaetsya-pered-vykhodom-gta-vi-20261106-1247", {
  rating: "Снижен", target: "¥4 514,39", updated: "06.11.2026",
  targetSource: {
    date: "20.10.2026",
    url: `${finam}/finam-nazval-vykhod-gta-vi-katalizatorom-dlya-aktsiy-sony-20261020-1000/`,
  },
});

if (!coverage.some((item) => item.ticker === "STEL.SI")) {
  coverage.push({
    ticker: "STEL.SI", company: "Singtel", market: "Сингапур",
    sector: "Телекоммуникации", rating: "Покупать", target: "SGD 5,47",
    updated: "18.11.2026", commentDate: "18.11.2026", currencyCode: "SGD",
    analyst: "Дмитрий Лозовой", assetClass: "Акции", companyCountry: "Сингапур",
    exchangeCountry: "Сингапур", status: "active", summary: card("singtel--ustoychivyy-biznes-i-khoroshaya-dividendnaya-istoriya-20261119-1042").summary,
    research: material("singtel--ustoychivyy-biznes-i-khoroshaya-dividendnaya-istoriya-20261119-1042"), note: material("singtel--ustoychivyy-biznes-i-khoroshaya-dividendnaya-istoriya-20261119-1042"),
  });
}

coverage.sort((a, b) => dateValue(b.updated) - dateValue(a.updated));

if (!coverage.some((item) => item.ticker === "IONQ")) {
  coverage.unshift({
    ticker: "IONQ", company: "IonQ", market: "США",
    sector: "Квантовые вычисления", rating: "Покупать", target: "$47,32",
    updated: "15.12.2026", commentDate: "15.12.2026", currencyCode: "USD",
    analyst: "Дмитрий Лозовой", assetClass: "Акции", companyCountry: "США",
    exchangeCountry: "США", status: "active", summary: card("ionq--stavka-na-kvantovyy-proryv-2027-god-20261215-1045").summary,
    research: material("ionq--stavka-na-kvantovyy-proryv-2027-god-20261215-1045"), note: material("ionq--stavka-na-kvantovyy-proryv-2027-god-20261215-1045"),
  });
  coverage.sort((a, b) => dateValue(b.updated) - dateValue(a.updated));
}

apply("IONQ", "ionq-voydyot-v-indeks-sp-midcap-400-20261229-1601");
