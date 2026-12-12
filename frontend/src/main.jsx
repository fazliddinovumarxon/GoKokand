import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import isoCountries from "i18n-iso-countries";
import "./styles.css";

const countryCodes = Object.keys(isoCountries.getAlpha2Codes());

const palaceCoordinates = { lat: 40.538611, lon: 70.937778 };

const places = [
  {
    id: "palace",
    category: "history",
    name: {
      uz: "Xudoyorxon o‘rdasi",
      ru: "Дворец Худояр-хана",
      en: "Khudayar Khan Palace",
    },
    description: {
      uz: "1870-yillarda qurilgan saroy. 1925-yildan beri bu yerda Qo‘qon o‘lkashunoslik muzeyi faoliyat yuritadi.",
      ru: "Дворец построен в 1870-х годах. С 1925 года здесь работает краеведческий музей Коканда.",
      en: "Built in the 1870s, the palace has housed Kokand's local history museum since 1925.",
    },
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Palace_of_Khudayar_Khan.jpg/1280px-Palace_of_Khudayar_Khan.jpg",
    imageAlt: {
      uz: "Qo‘qondagi Xudoyorxon saroyi",
      ru: "Дворец Худояр-хана в Коканде",
      en: "Khudayar Khan Palace in Kokand",
    },
    imageCredit: "Bgag · CC0 1.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Palace_of_Khudayar_Khan.jpg",
    source: "https://en.wikipedia.org/wiki/Palace_of_Khud%C3%A1y%C3%A1r_Kh%C3%A1n",
    coordinates: palaceCoordinates,
  },
  {
    id: "jami",
    category: "culture",
    name: {
      uz: "Jome masjidi majmuasi",
      ru: "Комплекс мечети Джами",
      en: "Jami Mosque Complex",
    },
    description: {
      uz: "Qo‘qondagi tarixiy masjid majmuasining darvozasi va me’morchiligini tomosha qiling.",
      ru: "Осмотрите ворота и архитектуру исторического комплекса мечети в Коканде.",
      en: "See the gate and architecture of Kokand's historic mosque complex.",
    },
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Gate_of_Jami_Mosque%2C_Kokand.jpg/1280px-Gate_of_Jami_Mosque%2C_Kokand.jpg",
    imageAlt: {
      uz: "Jome masjidi majmuasi darvozasi",
      ru: "Ворота комплекса мечети Джами",
      en: "Gate of the Jami Mosque complex",
    },
    imageCredit: "Bgag · CC0 1.0",
    imageSource: "https://commons.wikimedia.org/wiki/File:Gate_of_Jami_Mosque,_Kokand.jpg",
    source: "https://commons.wikimedia.org/wiki/Category:Jami_Mosque_of_Kokand",
    coordinates: { lat: 40.533153, lon: 70.949261 },
  },
];

const restaurants = [
  {
    id: "payitaht",
    name: "Payitaht",
    address: "Turkiston ko‘chasi",
    coordinates: { lat: 40.5342802, lon: 70.9430024 },
    source: "https://www.openstreetmap.org/node/10235190109",
  },
  {
    id: "mini-food",
    name: "Mini food coffee",
    address: "Turkiston ko‘chasi",
    coordinates: { lat: 40.5333033, lon: 70.943117 },
    source: "https://www.openstreetmap.org/node/6901777186",
  },
  {
    id: "chorsu-somsa",
    name: "Chorsu qarsildoq somsalar",
    address: "Furqat ko‘chasi",
    coordinates: { lat: 40.5245028, lon: 70.9560094 },
    source: "https://www.openstreetmap.org/node/12906446702",
  },
  {
    id: "shinam",
    name: "Shinam choyxona",
    address: "Bekbo‘tabek ko‘chasi",
    coordinates: { lat: 40.5482166, lon: 70.9500208 },
    source: "https://www.openstreetmap.org/node/5469789525",
  },
];

const hotels = [
  {
    id: "asmald",
    name: "Asmald Palace",
    address: "62A, Yangi Hayot ko‘chasi",
    coordinates: { lat: 40.5392965, lon: 70.9459293 },
    source: "https://www.openstreetmap.org/node/10601844870",
  },
  {
    id: "istiqlol",
    name: "Hotel Istiqlol",
    address: "1, Istiqlol 1-tor ko‘chasi",
    coordinates: { lat: 40.5362711, lon: 70.9332085 },
    source: "https://www.openstreetmap.org/node/4483229056",
  },
  {
    id: "khan",
    name: "Khan Hotel",
    address: "31, Istiqlol ko‘chasi",
    coordinates: { lat: 40.5363992, lon: 70.9321159 },
    source: "https://www.openstreetmap.org/node/2429304631",
  },
  {
    id: "silk-road",
    name: "Silk Road Kokand",
    address: "57A, Turkiston ko‘chasi",
    coordinates: { lat: 40.5495447, lon: 70.9374179 },
    source: "https://www.openstreetmap.org/way/779574250",
  },
];

const museumPhoto = {
  url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Kokan_Khan_Khudoyar_Khan%27s_personal_Koran_book.jpg/960px-Kokan_Khan_Khudoyar_Khan%27s_personal_Koran_book.jpg",
  source: "https://commons.wikimedia.org/wiki/File:Kokan_Khan_Khudoyar_Khan%27s_personal_Koran_book.jpg",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  credit: "Anvarkhoja · CC BY-SA 4.0",
};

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
    hotelsTab: "Mehmonxonalar",
    mapTab: "Xarita va yo‘nalish",
    restaurantsTitle: "Mahalliy ta’mlar",
    hotelsTitle: "Qo‘qonda tunash",
    collectionLabel: "XARITADA RO‘YXATGA OLINGAN",
    directoryNote: "Manzil va joy nomlari OpenStreetMap ma’lumotlaridan olingan. Borishdan oldin ish vaqti, xizmatlar va mavjudligini tekshiring.",
    mapOpen: "Xaritada ko‘rish",
    source: "Manba",
    imageSource: "Rasm manbasi",
    address: "Manzil",
    mapRouteTitle: "Saroyga yo‘nalish",
    mapRouteHint: "Mehmonxonani tanlang va xaritada piyoda yo‘nalishini oching.",
    chooseHotel: "Qayerdan yo‘lga chiqasiz?",
    walkingRoute: "Google Maps’da piyoda yo‘nalishi",
    osmRoute: "OpenStreetMap’da yo‘nalish",
    mapAttribution: "Xarita ma’lumotlari © OpenStreetMap contributors",
    mapDisclaimer: "Yo‘nalish va safar vaqti xarita xizmatida yangilanadi. Manzilni borishdan oldin tekshiring.",
    museumTitle: "Muzey ichida nimalar bor?",
    museumIntro: "Saroyda Qo‘qon o‘lkashunoslik muzeyi joylashgan. Quyidagi ma’lumotlar ochiq manbalarga asoslangan; ko‘rgazma tarkibi o‘zgarishi mumkin.",
    museumItems: [
      "Tiklangan taxt xonasida asl taxt emas, uning nusxasi bor; asl taxt Sankt-Peterburgdagi Ermitajda saqlanadi.",
      "Saroy interyerlarida yog‘och o‘ymakorligi, bezakli shiftlar va devor rasmlarini ko‘rish mumkin.",
      "Wikimedia Commons’dagi surat izohida Xudoyorxonning shaxsiy Qur’oni deb ko‘rsatilgan. Hozir muzeyda namoyish etilayotgani tasdiqlanmagan.",
    ],
    museumPhotoCaption: "Surat izohida Xudoyorxonning shaxsiy Qur’oni deb berilgan; hozirgi namoyish holati noma’lum.",
    museumPeriod: "Muzey 1925-yildan beri saroyda faoliyat yuritadi.",
    openHoursUnknown: "Ish vaqti va narx ko‘rsatilmagan — oldindan aniqlashtiring.",
    discover: "Tarixiy meros",
    discoverNote: "Saroylar, masjidlar va Qo‘qonning o‘ziga xos me’morchiligi",
    detail: "Sayohat qo‘llanmasi",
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
    hotelsTab: "Отели",
    mapTab: "Карта и маршрут",
    restaurantsTitle: "Местные вкусы",
    hotelsTitle: "Где остановиться",
    collectionLabel: "ОБЪЕКТЫ НА КАРТЕ",
    directoryNote: "Названия и адреса взяты из OpenStreetMap. Перед визитом уточните часы работы, услуги и наличие мест.",
    mapOpen: "Открыть на карте",
    source: "Источник",
    imageSource: "Источник фото",
    address: "Адрес",
    mapRouteTitle: "Маршрут к дворцу",
    mapRouteHint: "Выберите отель, чтобы открыть пешеходный маршрут на карте.",
    chooseHotel: "Откуда начать путь?",
    walkingRoute: "Пешком в Google Maps",
    osmRoute: "Маршрут в OpenStreetMap",
    mapAttribution: "Данные карты © OpenStreetMap contributors",
    mapDisclaimer: "Маршрут и время в пути рассчитываются картографическим сервисом. Проверьте адрес перед поездкой.",
    museumTitle: "Что посмотреть в музее?",
    museumIntro: "Во дворце находится краеведческий музей Коканда. Данные основаны на открытых источниках; состав экспозиции может меняться.",
    museumItems: [
      "В восстановленном тронном зале установлена копия трона; оригинал хранится в Эрмитаже в Санкт-Петербурге.",
      "В интерьерах дворца можно увидеть резьбу по дереву, расписные потолки и настенные росписи.",
      "Подпись к фото на Wikimedia Commons называет объект личным Кораном Худояр-хана. Наличие его в нынешней экспозиции не подтверждено.",
    ],
    museumPhotoCaption: "В подписи фото он назван личным Кораном Худояр-хана; текущая экспозиция не подтверждена.",
    museumPeriod: "Краеведческий музей работает во дворце с 1925 года.",
    openHoursUnknown: "Часы работы и цены не указаны — уточните их заранее.",
    discover: "Историческое наследие",
    discoverNote: "Дворцы, мечети и уникальная архитектура Коканда",
    detail: "Путеводитель",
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
    hotelsTab: "Hotels",
    mapTab: "Map & directions",
    restaurantsTitle: "Taste the city",
    hotelsTitle: "Places to stay",
    collectionLabel: "LISTED ON THE MAP",
    directoryNote: "Names and addresses come from OpenStreetMap. Check opening hours, services and availability before visiting.",
    mapOpen: "View on map",
    source: "Source",
    imageSource: "Photo source",
    address: "Address",
    mapRouteTitle: "Route to the palace",
    mapRouteHint: "Choose a hotel to open a walking route in a map app.",
    chooseHotel: "Where are you starting?",
    walkingRoute: "Walking route in Google Maps",
    osmRoute: "Route in OpenStreetMap",
    mapAttribution: "Map data © OpenStreetMap contributors",
    mapDisclaimer: "The map service calculates the route and travel time. Confirm the address before setting off.",
    museumTitle: "What is inside the museum?",
    museumIntro: "The palace houses Kokand's local history museum. These details come from public sources; exhibits may change.",
    museumItems: [
      "The restored throne room has a replica; the original throne is kept at the Hermitage in St Petersburg.",
      "Palace interiors feature wood carving, decorated ceilings and wall paintings.",
      "A Wikimedia Commons photo caption identifies an object as Khudayar Khan's personal Quran. Its current display status is unverified.",
    ],
    museumPhotoCaption: "The photo caption identifies it as Khudayar Khan's personal Quran; its current display status is unknown.",
    museumPeriod: "The local history museum has been housed here since 1925.",
    openHoursUnknown: "Hours and prices are not listed — please check before visiting.",
    discover: "A city of heritage",
    discoverNote: "Palaces, mosques and Kokand's distinctive architecture",
    detail: "Travel guide",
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
  const [selectedHotelId, setSelectedHotelId] = useState(hotels[0].id);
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
            <div className="hero-art">
              <img src={places[0].image} alt={places[0].imageAlt[lang]} />
              <div className="hero-art-shade" />
              <div className="hero-art-caption">
                <span>{t.discover}</span>
                <small>{t.discoverNote}</small>
              </div>
              <a
                className="hero-photo-credit"
                href={places[0].imageSource}
                target="_blank"
                rel="noreferrer"
              >
                {places[0].imageCredit}
              </a>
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
            <button
              className={activeTab === "hotels" ? "active" : ""}
              onClick={() => setActiveTab("hotels")}
              role="tab"
              aria-selected={activeTab === "hotels"}
            >
              {t.hotelsTab}
            </button>
            <button
              className={activeTab === "map" ? "active" : ""}
              onClick={() => setActiveTab("map")}
              role="tab"
              aria-selected={activeTab === "map"}
            >
              {t.mapTab}
            </button>
          </div>
          {savedNotice && <div className="saved-notice">{savedNotice}</div>}
          {activeTab === "attractions" && (
            <>
              <div className="place-grid">
                {places.map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    lang={lang}
                    t={t}
                    review={reviews[place.id]}
                    onSave={saveReview}
                  />
                ))}
              </div>
              <MuseumSection t={t} />
            </>
          )}
          {activeTab === "restaurants" && (
            <DirectorySection
              title={t.restaurantsTitle}
              items={restaurants}
              t={t}
            />
          )}
          {activeTab === "hotels" && (
            <DirectorySection
              title={t.hotelsTitle}
              items={hotels}
              t={t}
            />
          )}
          {activeTab === "map" && (
            <MapSection
              lang={lang}
              selectedHotel={hotels.find((hotel) => hotel.id === selectedHotelId)}
              onSelectHotel={setSelectedHotelId}
              t={t}
            />
          )}
          <p className="local-note">{storageAvailable ? t.localNote : t.notSaved}</p>
          <p className="map-attribution">
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              {t.mapAttribution}
            </a>
          </p>
        </section>
      )}
    </main>
  );
}

function PlaceCard({ place, lang, t, review, onSave }) {
  const [comment, setComment] = useState(review?.comment || "");
  return (
    <article className="place-card">
      <div className="place-art">
        <img src={place.image} alt={place.imageAlt[lang]} loading="lazy" />
        <a href={place.imageSource} target="_blank" rel="noreferrer" className="photo-credit">
          {place.imageCredit}
        </a>
      </div>
      <div className="place-body">
        <div className="place-meta">
          <span>{t.category[place.category]}</span>
        </div>
        <h3>{place.name[lang]}</h3>
        <p>{place.description[lang]}</p>
        <div className="card-links">
          <a href={place.source} target="_blank" rel="noreferrer">{t.source}</a>
          <a
            href={`https://www.openstreetmap.org/?mlat=${place.coordinates.lat}&mlon=${place.coordinates.lon}#map=17/${place.coordinates.lat}/${place.coordinates.lon}`}
            target="_blank"
            rel="noreferrer"
          >
            {t.mapOpen}
          </a>
        </div>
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

function DirectorySection({ title, items, t }) {
  return (
    <section className="directory-section">
      <div className="directory-heading">
        <div>
          <p className="eyebrow">{t.collectionLabel}</p>
          <h3>{title}</h3>
        </div>
        <p>{t.directoryNote}</p>
      </div>
      <div className="directory-grid">
        {items.map((item) => (
          <article className="directory-card" key={item.id}>
            <div className="directory-icon" aria-hidden="true">⌖</div>
            <div className="directory-info">
              <h4>{item.name}</h4>
              <p><strong>{t.address}:</strong> {item.address}</p>
              <p className="directory-hours">{t.openHoursUnknown}</p>
              <div className="card-links">
                <a
                  href={`https://www.openstreetmap.org/?mlat=${item.coordinates.lat}&mlon=${item.coordinates.lon}#map=17/${item.coordinates.lat}/${item.coordinates.lon}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.mapOpen}
                </a>
                <a href={item.source} target="_blank" rel="noreferrer">{t.source}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MuseumSection({ t }) {
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${palaceCoordinates.lat},${palaceCoordinates.lon}&travelmode=walking`;
  return (
    <section className="museum-section">
      <div className="museum-copy">
        <p className="eyebrow">{t.detail}</p>
        <h3>{t.museumTitle}</h3>
        <p>{t.museumIntro}</p>
        <ul>
          {t.museumItems.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="museum-period">{t.museumPeriod}</p>
        <div className="card-links">
          <a href={places[0].source} target="_blank" rel="noreferrer">{t.source}</a>
          <a href={directions} target="_blank" rel="noreferrer">{t.walkingRoute}</a>
        </div>
      </div>
      <figure className="museum-photo">
        <img src={museumPhoto.url} alt={t.museumPhotoCaption} loading="lazy" />
        <figcaption>
          <span>{t.museumPhotoCaption}</span>
          <a href={museumPhoto.licenseUrl} target="_blank" rel="noreferrer">{museumPhoto.credit}</a>
          <a href={museumPhoto.source} target="_blank" rel="noreferrer">{t.imageSource}</a>
        </figcaption>
      </figure>
    </section>
  );
}

function MapSection({ lang, selectedHotel, onSelectHotel, t }) {
  const origin = `${selectedHotel.coordinates.lat},${selectedHotel.coordinates.lon}`;
  const destination = `${palaceCoordinates.lat},${palaceCoordinates.lon}`;
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=walking`;
  const openStreetMapUrl = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${encodeURIComponent(`${origin};${destination}`)}`;

  return (
    <section className="map-section">
      <div className="map-panel">
        <iframe
          title={t.mapRouteTitle}
          src={`https://www.openstreetmap.org/export/embed.html?bbox=70.925%2C40.528%2C70.953%2C40.55&layer=mapnik&marker=${palaceCoordinates.lat}%2C${palaceCoordinates.lon}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="route-panel">
        <p className="eyebrow">{t.detail}</p>
        <h3>{t.mapRouteTitle}</h3>
        <p>{t.mapRouteHint}</p>
        <label>
          {t.chooseHotel}
          <select
            value={selectedHotel.id}
            onChange={(event) => onSelectHotel(event.target.value)}
          >
            {hotels.map((hotel) => (
              <option value={hotel.id} key={hotel.id}>{hotel.name}</option>
            ))}
          </select>
        </label>
        <p className="route-origin">{selectedHotel.address} → {places[0].name[lang]}</p>
        <a className="route-button" href={googleMapsUrl} target="_blank" rel="noreferrer">
          {t.walkingRoute}<span>↗</span>
        </a>
        <a className="route-secondary" href={openStreetMapUrl} target="_blank" rel="noreferrer">
          {t.osmRoute}
        </a>
        <p className="route-disclaimer">{t.mapDisclaimer}</p>
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);
