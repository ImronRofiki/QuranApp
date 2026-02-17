import { useEffect, useState } from "react";

function PrayerTimes() {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(true);
  const [hijriDate, setHijriDate] = useState("");
  const [nextPrayer, setNextPrayer] = useState("");
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation tidak didukung browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // 1. Ambil nama kota dari koordinat (REVERSE GEOCODING)
          const geoResponse = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=id`,
          );

          const geoData = await geoResponse.json();

          // Format nama kota yang rapi
          let cityName = "";
          if (geoData.city) {
            cityName = geoData.city;
          } else if (geoData.locality) {
            cityName = geoData.locality;
          } else if (geoData.principalSubdivision) {
            cityName = geoData.principalSubdivision;
          } else {
            cityName = "Lokasi Anda";
          }

          // Tambahkan negara jika ada
          if (geoData.countryName) {
            cityName += `, ${geoData.countryName}`;
          }

          setCity(cityName);

          // 2. Ambil jadwal sholat
          const response = await fetch(
            `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=11`,
          );

          const data = await response.json();
          const timings = data.data.timings;

          setPrayerTimes(timings);

          // 3. Ambil tanggal hijriyah
          const hijri = data.data.date.hijri;
          setHijriDate(`${hijri.day} ${hijri.month.en} ${hijri.year} H`);

          setLoading(false);

          calculateNextPrayer(timings);
        } catch (error) {
          console.error(error);
          setLoading(false);
        }
      },
      (error) => {
        console.error(error);
        setLoading(false);
      },
    );
  }, []);

  // Hitung sholat berikutnya
  const calculateNextPrayer = (timings) => {
    const now = new Date();

    const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

    for (let prayer of prayers) {
      const [hour, minute] = timings[prayer].split(":");
      const prayerTime = new Date();
      prayerTime.setHours(hour, minute, 0);

      if (prayerTime > now) {
        setNextPrayer(prayer);
        startCountdown(prayerTime);
        return;
      }
    }

    // Jika semua sudah lewat → besok Subuh
    const [hour, minute] = timings["Fajr"].split(":");
    const tomorrowFajr = new Date();
    tomorrowFajr.setDate(tomorrowFajr.getDate() + 1);
    tomorrowFajr.setHours(hour, minute, 0);

    setNextPrayer("Fajr");
    startCountdown(tomorrowFajr);
  };

  const startCountdown = (targetTime) => {
    // Bersihkan interval sebelumnya jika ada
    if (window.countdownInterval) {
      clearInterval(window.countdownInterval);
    }

    window.countdownInterval = setInterval(() => {
      const now = new Date();
      const diff = targetTime - now;

      if (diff <= 0) {
        // Hitung ulang waktu berikutnya
        calculateNextPrayer(prayerTimes);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setCountdown(`${hours}j ${minutes}m ${seconds}d`);
    }, 1000);
  };

  const prayerNames = {
    Fajr: "Subuh",
    Dhuhr: "Dzuhur",
    Asr: "Ashar",
    Maghrib: "Maghrib",
    Isha: "Isya",
  };

  return (
    <div className="prayer-container">
      <div className="prayer-header">
        <h2>Jadwal Sholat</h2>
        <div className="prayer-city">
          {city ? (
            <>
              <span className="city-icon">📍</span> {city}
            </>
          ) : (
            "Mendeteksi lokasi..."
          )}
        </div>
      </div>

      <div className="hijri-date">📅 {hijriDate || "Memuat tanggal..."}</div>

      {loading && <div className="loading-text">Loading jadwal sholat...</div>}

      {!loading && prayerTimes && (
        <div className="prayer-list">
          {["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"].map((item) => (
            <div
              key={item}
              className={`prayer-card ${
                item === nextPrayer ? "active-prayer" : ""
              }`}
            >
              <div>
                <div className="prayer-name">{prayerNames[item]}</div>
                {item === nextPrayer && (
                  <div className="countdown">⏳ {countdown}</div>
                )}
              </div>

              <div className="prayer-time">{prayerTimes[item]}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PrayerTimes;
