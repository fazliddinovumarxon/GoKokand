import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import isoCountries from "i18n-iso-countries";
import "./styles.css";

const countryCodes = Object.keys(isoCountries.getAlpha2Codes());

const places = [
  {
    id: 1,
    category: "history",
    duration_minutes: 90,
    name: {
      uz: "Xudoyorxon o‘rdasi",
      ru: "Дворец Худояр-хана",
      en: "Khudayar Khan Palace",
    },
    description: {
      uz: "Xonlik davrining bezakli saroyi va Qo‘qon tarixining muhim maskani.",
      ru: "Богато украшенный дворец и важная часть истории Кокандского ханства.",
      en: "An ornate palace and an important landmark of the Kokand Khanate.",
    },
  },
  {
    id: 2,
    category: "culture",
    duration_minutes: 60,
    name: {
      uz: "Jome masjidi va minorasi",
      ru: "Мечеть Джами и минарет",
      en: "Jami Mosque and Minaret",
    },
    description: {
      uz: "Yog‘och ustunlari va an’anaviy me’morchiligi bilan tanilgan tarixiy majmua.",
      ru: "Исторический комплекс, известный деревянными колоннами и традиционной архитектурой.",
      en: "A historic complex known for its wooden columns and traditional architecture.",
    },
  },
  {
    id: 3,
    category: "history",
    duration_minutes: 45,
    name: {
      uz: "Norbo‘tabiy madrasasi",
      ru: "Медресе Норбута-бия",
      en: "Norbut-biy Madrasa",
    },
    description: {
      uz: "Qo‘qonning qadimiy ta’lim va me’morchilik merosini kashf eting.",
      ru: "Откройте для себя образовательное и архитектурное наследие Коканда.",
      en: "Discover Kokand’s historic educational and architectural heritage.",
    },
  },
  {
    id: 4,
    category: "local",
    duration_minutes: 75,
    name: {
      uz: "Qo‘qon bozori",
      ru: "Кокандский базар",
      en: "Kokand Bazaar",
    },
    description: {
      uz: "Mahalliy taomlar, hunarmandchilik va shahar hayotini his qiling.",
      ru: "Познакомьтесь с местной кухней, ремеслами и жизнью города.",
      en: "Experience local food, crafts and everyday city life.",
    },
  },
];

const copy = {
  uz: {
    eyebrow: "QO‘QON • SAYOHAT YO‘RIQNOMASI",
    title: "Qo‘qonni o‘zingizga yaqin kashf eting",
    subtitle: "Tarix, me’morchilik va mahalliy hayot bilan tanishing.",
    planTrip: "Safaringizni rejalashtiring",
    planHint: "Sizga mos tavsiyalar uchun qisqacha ma’lumot kiriting.",
    country: "Davlatingiz",
    countryPlaceholder: "Davlatni tanlang",
    date: "Sayohat sanasi",
    travelers: "Sayohatchilar soni",
    continue: "Joylarni ko‘rish",
    back: "Orqaga",
    places: "Qo‘qondagi tavsiyalar",
    attractionsTab: "Diqqatga sazovor joylar",
    restaurantsTab: "Restoranlar",
    restaurantsTitle: "Mahalliy ta’mlar",
    restaurantsEmptyTitle: "Restoranlar ro‘yxati tayyorlanmoqda",
    restaurantsEmptyBody: "Ishonchli manzil, menyu va ish vaqtini joyiga borib tekshirgach qo‘shamiz.",
    collectionLabel: "MA’LUMOTLAR TEKSHIRILADI",
    discover: "Tarixiy meros",
    discoverNote: "Saroylar, masjidlar va Qo‘qonning o‘ziga xos me’morchiligi",
    detail: "Sayohat qo‘llanmasi",
    minutes: "daqiqa",
    recommend: "Yoqdi",
    notRecommend: "Yoqmadi",
    comment: "Izohingiz",
    commentPlaceholder: "Bu joy haqida qisqa fikr...",
    trip: "Safar rejangiz",
    category: { history: "Tarix", culture: "Madaniyat", local: "Mahalliy hayot" },
    localNote: "Eslatma: baho va izohlar faqat shu qurilmada saqlanadi, boshqa sayyohlarga ko‘rinmaydi.",
    saved: "Qurilmangizda saqlandi",
    notSaved: "Brauzer saqlashga ruxsat bermadi; ma’lumotlar vaqtincha saqlanadi.",
  },
  ru: {
    eyebrow: "КОКАНД • ПУТЕВОДИТЕЛЬ",
    title: "Откройте Коканд поближе",
    subtitle: "Познакомьтесь с историей, архитектурой и местной жизнью.",
    planTrip: "Спланируйте поездку",
    planHint: "Укажите несколько деталей, чтобы увидеть рекомендации.",
    country: "Ваша страна",
    countryPlaceholder: "Выберите страну",
    date: "Дата поездки",
    travelers: "Количество туристов",
    continue: "Посмотреть места",
    back: "Назад",
    places: "Места в Коканде",
    attractionsTab: "Достопримечательности",
    restaurantsTab: "Рестораны",
    restaurantsTitle: "Местные вкусы",
    restaurantsEmptyTitle: "Список ресторанов готовится",
    restaurantsEmptyBody: "Добавим проверенные адреса, меню и часы работы после посещения.",
    collectionLabel: "ДАННЫЕ ПРОВЕРЯЮТСЯ",
    discover: "Историческое наследие",
    discoverNote: "Дворцы, мечети и уникальная архитектура Коканда",
    detail: "Путеводитель",
    minutes: "мин",
    recommend: "Понравилось",
    notRecommend: "Не понравилось",
    comment: "Ваш комментарий",
    commentPlaceholder: "Кратко о месте...",
    trip: "Ваш план поездки",
    category: { history: "История", culture: "Культура", local: "Местная жизнь" },
    localNote: "Примечание: оценки и отзывы сохраняются только на этом устройстве и не видны другим туристам.",
    saved: "Сохранено на вашем устройстве",
    notSaved: "Браузер запретил сохранение; данные доступны временно.",
  },
  en: {
    eyebrow: "KOKAND • TRAVEL GUIDE",
    title: "Discover Kokand at your pace",
    subtitle: "Explore the city's history, architecture and local life.",
    planTrip: "Plan your visit",
    planHint: "Add a few details to see travel recommendations.",
    country: "Your country",
    countryPlaceholder: "Choose a country",
    date: "Travel date",
    travelers: "Number of travelers",
    continue: "Explore places",
    back: "Back",
    places: "Explore Kokand",
    attractionsTab: "Attractions",
    restaurantsTab: "Restaurants",
    restaurantsTitle: "Taste the city",
    restaurantsEmptyTitle: "Restaurant guide is being prepared",
    restaurantsEmptyBody: "Verified addresses, menus and opening hours will be added after on-site visits.",
    collectionLabel: "DETAILS TO BE VERIFIED",
    discover: "A city of heritage",
    discoverNote: "Palaces, mosques and Kokand's distinctive architecture",
    detail: "Travel guide",
    minutes: "min",
    recommend: "Liked it",
    notRecommend: "Not for me",
    comment: "Your comment",
    commentPlaceholder: "Write a short comment...",
    trip: "Your trip plan",
    category: { history: "History", culture: "Culture", local: "Local life" },
    localNote: "Note: ratings and comments are saved only on this device and are not shared with other travelers.",
    saved: "Saved on this device",
    notSaved: "Browser storage is unavailable; your data is temporary.",
  },
};

function isStorageError(error) {
  return error?.name === "SecurityError" || error?.name === "QuotaExceededError";
}

function getStorage() {
  try {
    const storage = window.localStorage;
    return storage && typeof storage.getItem === "function" ? storage : null;
  } catch (error) {
    if (isStorageError(error)) return null;
    throw error;
  }
}

function readStorage(key, fallback) {
  const storage = getStorage();
  if (!storage) return fallback;
  try {
    return storage.getItem(key) ?? fallback;
  } catch (error) {
    if (isStorageError(error)) return fallback;
    throw error;
  }
}

function writeStorage(key, value) {
  const storage = getStorage();
  if (!storage || typeof storage.setItem !== "function") return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch (error) {
    if (isStorageError(error)) return false;
    throw error;
  }
}

function loadReviews() {
  const saved = readStorage("gk_reviews", "");
  if (!saved) return {};

  try {
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error("Could not read locally saved reviews", error);
      return {};
    }
    throw error;
  }
}

function App() {
  const [lang, setLang] = useState(() => readStorage("gk_lang", "uz"));
  const [step, setStep] = useState("form");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [reviews, setReviews] = useState(loadReviews);
  const [savedNotice, setSavedNotice] = useState("");
  const [storageAvailable, setStorageAvailable] = useState(() => Boolean(getStorage()));
  const [activeTab, setActiveTab] = useState("attractions");
  const t = copy[lang];

  useEffect(() => {
    window.Telegram?.WebApp?.ready();
    window.Telegram?.WebApp?.expand();
  }, []);

  function changeLang(value) {
    setLang(value);
    setStorageAvailable(writeStorage("gk_lang", value));
  }

  function submitProfile(event) {
    event.preventDefault();
    setStorageAvailable(writeStorage("gk_trip", JSON.stringify({
      country,
      visitDate: date,
      travelers,
    })));
    setStep("places");
  }

  function saveReview(placeId, isRecommended, comment) {
    const nextReviews = {
      ...reviews,
      [placeId]: { isRecommended, comment: comment.trim() },
    };
    const saved = writeStorage("gk_reviews", JSON.stringify(nextReviews));
    setReviews(nextReviews);
    setStorageAvailable(saved);
    setSavedNotice(saved ? t.saved : t.notSaved);
    window.setTimeout(() => setSavedNotice(""), 2200);
  }

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const countries = useMemo(() => {
    const locale = { uz: "uz-UZ", ru: "ru-RU", en: "en-US" }[lang];
    const displayNames = typeof Intl.DisplayNames === "function"
      ? new Intl.DisplayNames([locale], { type: "region" })
      : null;
    return countryCodes
      .map((code) => ({ code, name: displayNames?.of(code) || code }))
      .sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [lang]);
  const countryName = countries.find((item) => item.code === country)?.name || "";
  const formattedDate = date
    ? new Intl.DateTimeFormat({ uz: "uz-UZ", ru: "ru-RU", en: "en-US" }[lang], {
        dateStyle: "long",
      }).format(new Date(`${date}T12:00:00`))
    : "";

  return (
    <main className="shell">
      <nav className="topbar">
        <div className="brand"><span>G</span><b>GOKOKAND</b></div>
        <div className="actions">
          <select value={lang} onChange={(event) => changeLang(event.target.value)} aria-label="Language">
            <option value="uz">O‘Z</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
        </div>
      </nav>

      {step === "form" && (
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="subtitle">{t.subtitle}</p>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-art-sun" />
              <div className="hero-art-arch">
                <div className="hero-art-door" />
                <div className="hero-art-dome" />
              </div>
              <div className="hero-art-caption">
                <span>{t.discover}</span>
                <small>{t.discoverNote}</small>
              </div>
              <span className="hero-art-mark">K</span>
            </div>
          </div>
          <form className="planner" onSubmit={submitProfile}>
            <div className="planner-heading">
              <span>01</span>
              <div>
                <h2>{t.planTrip}</h2>
                <p>{t.planHint}</p>
              </div>
            </div>
            <label>
              {t.country}
              <select
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                required
              >
                <option value="" disabled>{t.countryPlaceholder}</option>
                {countries.map((item) => (
                  <option key={item.code} value={item.code}>{item.name}</option>
                ))}
              </select>
            </label>
            <div className="field-grid">
              <label>
                {t.date}
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  min={minDate}
                  required
                />
              </label>
              <label>
                {t.travelers}
                <input
                  type="number"
                  value={travelers}
                  onChange={(event) => setTravelers(Number(event.target.value))}
                  min="1"
                  max="50"
                  required
                />
              </label>
            </div>
            <button className="primary" type="submit">{t.continue}<span>→</span></button>
          </form>
        </section>
      )}

      {step === "places" && (
        <section className="content">
          <button className="back" onClick={() => setStep("form")}>← {t.back}</button>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.places}</h2>
          <div className="trip-summary">
            <strong>{t.trip}</strong>
            <span>{countryName} · {formattedDate} · {travelers}</span>
          </div>
          <div className="section-tabs" role="tablist" aria-label={t.detail}>
            <button
              className={activeTab === "attractions" ? "active" : ""}
              onClick={() => setActiveTab("attractions")}
              role="tab"
              aria-selected={activeTab === "attractions"}
            >
              {t.attractionsTab}
            </button>
            <button
              className={activeTab === "restaurants" ? "active" : ""}
              onClick={() => setActiveTab("restaurants")}
              role="tab"
              aria-selected={activeTab === "restaurants"}
            >
              {t.restaurantsTab}
            </button>
          </div>
          {savedNotice && <div className="saved-notice">{savedNotice}</div>}
          {activeTab === "attractions" ? (
            <div className="place-grid">
              {places.map((place, index) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  index={index}
                  lang={lang}
                  t={t}
                  review={reviews[place.id]}
                  onSave={saveReview}
                />
              ))}
            </div>
          ) : (
            <section className="restaurant-empty">
              <div className="restaurant-empty-icon" aria-hidden="true">✦</div>
              <p className="eyebrow">{t.collectionLabel}</p>
              <h3>{t.restaurantsEmptyTitle}</h3>
              <p>{t.restaurantsEmptyBody}</p>
            </section>
          )}
          <p className="local-note">{storageAvailable ? t.localNote : t.notSaved}</p>
        </section>
      )}
    </main>
  );
}

function PlaceCard({ place, index, lang, t, review, onSave }) {
  const [comment, setComment] = useState(review?.comment || "");
  return (
    <article className="place-card">
      <div className={`place-art art-${index % 4}`}><span>{String(index + 1).padStart(2, "0")}</span></div>
      <div className="place-body">
        <div className="place-meta">
          <span>{t.category[place.category]}</span>
          <span>{place.duration_minutes} {t.minutes}</span>
        </div>
        <h3>{place.name[lang]}</h3>
        <p>{place.description[lang]}</p>
        <div className="review-actions">
          <button
            className={review?.isRecommended === true ? "selected" : ""}
            onClick={() => onSave(place.id, true, comment)}
          >
            ♥ {t.recommend}
          </button>
          <button
            className={review?.isRecommended === false ? "selected" : ""}
            onClick={() => onSave(place.id, false, comment)}
          >
            ○ {t.notRecommend}
          </button>
        </div>
        <label className="comment-label">
          {t.comment}
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder={t.commentPlaceholder}
            maxLength="1000"
          />
        </label>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
