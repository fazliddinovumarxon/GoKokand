import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

const copy = {
  uz: {
    eyebrow: "QOQON • SAYOHAT YO'RIKNO'MASI",
    title: "Qoqonni o'zingizga yaqin kashf eting",
    subtitle: "Kuni, davlatingiz va sayohat yo'lingizga mos joylarni tanlaymiz.",
    country: "Davlat",
    countryPlaceholder: "Masalan: O'zbekiston",
    date: "Sayohat sanasi",
    travelers: "Sayohatchilar soni",
    continue: "Joylarni ko'rish",
    back: "Orqaga",
    places: "Siz uchun tavsiyalar",
    minutes: "daqiqa",
    recommend: "Yoqdi",
    notRecommend: "Yoqmadi",
    comment: "O'z sharhingiz",
    commentPlaceholder: "Bu joy haqida qisqa fikr...",
    saved: "Saqlanmadi",
    admin: "Admin",
    totalTravelers: "Sayohatchilar",
    totalPlaces: "Joylar",
    totalReviews: "Sharhlar",
  },
  ru: {
    eyebrow: "КОКАНД • ПУТЕВОДИТЕЛЬ",
    title: "Откройте Коканд поближе",
    subtitle: "Подберём места по вашей поездке и интересам.",
    country: "Страна",
    countryPlaceholder: "Например: Узбекистан",
    date: "Дата поездки",
    travelers: "Количество туристов",
    continue: "Посмотреть места",
    back: "Назад",
    places: "Рекомендации для вас",
    minutes: "мин",
    recommend: "Понравилось",
    notRecommend: "Не понравилось",
    comment: "Ваш комментарий",
    commentPlaceholder: "Кратко о месте...",
    saved: "Не сохранено",
    admin: "Админ",
    totalTravelers: "Туристы",
    totalPlaces: "Места",
    totalReviews: "Отзывы",
  },
  en: {
    eyebrow: "KOKAND • TRAVEL GUIDE",
    title: "Discover Kokand at your pace",
    subtitle: "Find places that fit your date, origin and travel style.",
    country: "Country",
    countryPlaceholder: "Example: Uzbekistan",
    date: "Travel date",
    travelers: "Number of travelers",
    continue: "Explore places",
    back: "Back",
    places: "Recommended for you",
    minutes: "min",
    recommend: "Liked it",
    notRecommend: "Not for me",
    comment: "Your review",
    commentPlaceholder: "Write a short review...",
    saved: "Not saved",
    admin: "Admin",
    totalTravelers: "Travelers",
    totalPlaces: "Places",
    totalReviews: "Reviews",
  },
};

function initData() {
  return window.Telegram?.WebApp?.initData || "";
}

async function api(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-Telegram-Init-Data": initData(),
      ...options.headers,
    },
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

function App() {
  const [lang, setLang] = useState(localStorage.getItem("gk_lang") || "uz");
  const [step, setStep] = useState("form");
  const [country, setCountry] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [places, setPlaces] = useState([]);
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState("");
  const t = copy[lang];

  useEffect(() => {
    window.Telegram?.WebApp?.ready();
    window.Telegram?.WebApp?.expand();
  }, []);

  function changeLang(value) {
    setLang(value);
    localStorage.setItem("gk_lang", value);
  }

  async function submitProfile(event) {
    event.preventDefault();
    setError("");
    try {
      await api("/api/profile", {
        method: "POST",
        body: JSON.stringify({
          language: lang,
          country,
          visit_date: date,
          travelers_count: travelers,
        }),
      });
      const data = await api(`/api/places?lang=${lang}`);
      setPlaces(data);
      setStep("places");
    } catch (err) {
      setError(err.message || t.saved);
    }
  }

  async function saveReview(placeId, isRecommended, comment) {
    try {
      await api("/api/reviews", {
        method: "POST",
        body: JSON.stringify({ place_id: placeId, is_recommended: isRecommended, comment }),
      });
    } catch (err) {
      setError(err.message || t.saved);
    }
  }

  async function openAdmin() {
    try {
      const data = await api("/api/admin/stats");
      setAdmin(data);
      setStep("admin");
    } catch {
      setError("403");
    }
  }

  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  return (
    <main className="shell">
      <nav className="topbar">
        <div className="brand"><span>G</span><b>GOKOKAND</b></div>
        <div className="actions">
          <select value={lang} onChange={(event) => changeLang(event.target.value)} aria-label="Language">
            <option value="uz">O'Z</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <button className="admin-button" onClick={openAdmin} title={t.admin}>•</button>
        </div>
      </nav>

      {error && <div className="notice">{error}</div>}

      {step === "form" && (
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="subtitle">{t.subtitle}</p>
          </div>
          <form className="planner" onSubmit={submitProfile}>
            <label>
              {t.country}
              <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder={t.countryPlaceholder} maxLength="80" required />
            </label>
            <div className="field-grid">
              <label>
                {t.date}
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={minDate} required />
              </label>
              <label>
                {t.travelers}
                <input type="number" value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} min="1" max="50" required />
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
          <div className="place-grid">
            {places.map((place, index) => (
              <PlaceCard key={place.id} place={place} index={index} t={t} onSave={saveReview} />
            ))}
          </div>
        </section>
      )}

      {step === "admin" && admin && (
        <section className="content">
          <button className="back" onClick={() => setStep("form")}>← {t.back}</button>
          <p className="eyebrow">ADMIN CONTROL</p>
          <h2>{t.admin}</h2>
          <div className="stats">
            <Stat value={admin.travelers} label={t.totalTravelers} />
            <Stat value={admin.places} label={t.totalPlaces} />
            <Stat value={admin.reviews} label={t.totalReviews} />
          </div>
          <div className="data-grid">
            <DataTable title="Davlatlar / Countries" rows={admin.by_country} name="country" />
            <DataTable title="Tillar / Languages" rows={admin.by_language} name="language" />
          </div>
        </section>
      )}
    </main>
  );
}

function Stat({ value, label }) {
  return <div className="stat"><strong>{value}</strong><span>{label}</span></div>;
}

function DataTable({ title, rows, name }) {
  return (
    <div className="table-card">
      <h3>{title}</h3>
      {rows.map((row) => <div className="table-row" key={row[name]}><span>{row[name]}</span><b>{row.count}</b></div>)}
    </div>
  );
}

function PlaceCard({ place, index, t, onSave }) {
  const [comment, setComment] = useState("");
  return (
    <article className="place-card">
      <div className={`place-art art-${index % 4}`}><span>{String(index + 1).padStart(2, "0")}</span></div>
      <div className="place-body">
        <div className="place-meta"><span>{place.category}</span><span>{place.duration_minutes} {t.minutes}</span></div>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        <div className="review-actions">
          <button onClick={() => onSave(place.id, true, comment)}>♥ {t.recommend}</button>
          <button onClick={() => onSave(place.id, false, comment)}>○ {t.notRecommend}</button>
        </div>
        <label className="comment-label">
          {t.comment}
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t.commentPlaceholder} maxLength="1000" />
        </label>
      </div>
    </article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
