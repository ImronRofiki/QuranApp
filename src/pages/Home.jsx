import { useEffect, useState, useRef } from "react";
import moment from "moment-hijri";

function Home({ setPage, setSelectedSurah }) {
  const [time, setTime] = useState(new Date());
  const [lastRead, setLastRead] = useState(null);
  const [nextPrayer, setNextPrayer] = useState("");
  const [countdown, setCountdown] = useState("");
  const [randomAyat, setRandomAyat] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date());
    }, 1000);

    const saved = JSON.parse(localStorage.getItem("savedReads")) || [];
    if (saved.length > 0) {
      setLastRead(saved[saved.length - 1]);
    }

    getPrayerTimes();
    getRandomAyat();

    return () => {
      clearInterval(clock);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const getPrayerTimes = () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const response = await fetch(
        `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=11`,
      );

      const data = await response.json();
      calculateNextPrayer(data.data.timings);
    });
  };

  const calculateNextPrayer = (timings) => {
    const now = new Date();
    const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

    for (let prayer of prayers) {
      const [hour, minute] = timings[prayer].split(":");
      const prayerTime = new Date();
      prayerTime.setHours(hour, minute, 0);

      if (prayerTime > now) {
        setNextPrayer(formatPrayerName(prayer));
        startCountdown(prayerTime);
        return;
      }
    }
  };

  const startCountdown = (targetTime) => {
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      const now = new Date();
      const diff = targetTime - now;

      if (diff <= 0) return;

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setCountdown(`${hours}j ${minutes}m ${seconds}s`);
    }, 1000);
  };

  const formatPrayerName = (name) => {
    const map = {
      Fajr: "Subuh",
      Dhuhr: "Dzuhur",
      Asr: "Ashar",
      Maghrib: "Maghrib",
      Isha: "Isya",
    };
    return map[name];
  };

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 11) return "Selamat Pagi ";
    if (hour < 15) return "Selamat Siang ";
    if (hour < 18) return "Selamat Sore ";
    return "Selamat Malam ";
  };

  const getRandomAyat = async () => {
    try {
      const randomNumber = Math.floor(Math.random() * 6236) + 1;

      const response = await fetch(
        `https://api.alquran.cloud/v1/ayah/${randomNumber}/editions/quran-uthmani,id.indonesian`,
      );

      const data = await response.json();

      setRandomAyat({
        arab: data.data[0].text,
        arti: data.data[1].text,
        surah: data.data[0].surah.englishName,
        ayat: data.data[0].numberInSurah,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const hijriDate = moment().format("iD iMMMM iYYYY");
  const masehiDate = moment().format("DD MMMM YYYY");

  const progress =
    lastRead && lastRead.nomor ? Math.round((lastRead.nomor / 114) * 100) : 0;

  return (
    <div className="home">
      {/* HEADER */}
      <div className="home-top">
        <div>
          <h2>{getGreeting()}</h2>
          <p>{hijriDate}</p>
          <p>{masehiDate}</p>
        </div>

        <div className="clock">
          <h2>{time.toLocaleTimeString()}</h2>
        </div>
      </div>

      {/* NEXT PRAYER */}
      <div className="home-card prayer-card">
        <div className="prayer-row">
          <span>🕌 Waktu Sholat Berikutnya:</span>
          <strong>{nextPrayer}</strong>
        </div>
        <h2>{countdown}</h2>
      </div>

      {/* SHORTCUT */}
      <div className="shortcut-grid">
        <div onClick={() => setPage("quran")} className="shortcut-card">
          📖 <span>Al-Qur'an</span>
        </div>
        <div onClick={() => setPage("jadwal")} className="shortcut-card">
          🕌 <span>Jadwal</span>
        </div>
        <div onClick={() => setPage("tasbih")} className="shortcut-card">
          📿 <span>Tasbih</span>
        </div>
        <div onClick={() => setPage("simpan")} className="shortcut-card">
          ⭐ <span>Tersimpan</span>
        </div>
      </div>

      {/* LANJUTKAN */}
      {lastRead && (
        <div className="home-card continue-card">
          <h3>📖 Lanjutkan Bacaan</h3>
          <p>{lastRead.nama}</p>

          <button
            className="primary-btn"
            onClick={() => {
              setSelectedSurah(lastRead.nomor);
              setPage("detail");
            }}
          >
            ▶ Buka Lagi
          </button>

          <div className="progress-wrapper">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <small>{progress}% progress</small>
        </div>
      )}

      {/* AYAT HARI INI */}
      {randomAyat && (
        <div className="home-card ayat-card">
          <h3>✨ Ayat Hari Ini</h3>
          <p className="arab">{randomAyat.arab}</p>
          <p className="arti">{randomAyat.arti}</p>
          <small>
            QS {randomAyat.surah} : {randomAyat.ayat}
          </small>
        </div>
      )}
    </div>
  );
}

export default Home;
