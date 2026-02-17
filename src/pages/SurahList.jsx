import { useEffect, useState } from "react";

function SurahList({ onSelectSurah }) {
  const [surah, setSurah] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.quran.gading.dev/surah")
      .then((res) => res.json())
      .then((data) => {
        setSurah(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="loading">Memuat daftar surah...</p>;
  }

  return (
    <div className="surah-list">
      {surah.map((item) => (
        <div
          key={item.number}
          className="surah-card"
          onClick={() => onSelectSurah(item.number)}
        >
          <div className="surah-number">{item.number}</div>
          <div className="surah-info">
            <h3>{item.name.transliteration.id}</h3>
            <p className="arab">{item.name.short}</p>
            <small>
              {item.numberOfVerses} ayat • {item.revelation.id}
            </small>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SurahList;
