import { useEffect, useState } from "react";

function SearchSurah({ onSelectSurah }) {
  const [surah, setSurah] = useState([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ambil data surah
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

  // Ambil histori dari localStorage
  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("searchHistory")) || [];
    setHistory(savedHistory);
  }, []);

  // Simpan histori ke localStorage
  const saveHistory = (keyword) => {
    if (!keyword.trim()) return;

    let newHistory = [keyword, ...history.filter((h) => h !== keyword)];
    if (newHistory.length > 10) {
      newHistory = newHistory.slice(0, 10);
    }

    setHistory(newHistory);
    localStorage.setItem("searchHistory", JSON.stringify(newHistory));
  };

  // Hapus 1 histori
  const removeHistory = (keyword) => {
    const updated = history.filter((h) => h !== keyword);
    setHistory(updated);
    localStorage.setItem("searchHistory", JSON.stringify(updated));
  };

  // Filter hasil
  useEffect(() => {
    if (search.trim() === "") {
      setResult([]);
      return;
    }

    const filtered = surah.filter((item) =>
      item.name.transliteration.id.toLowerCase().includes(search.toLowerCase()),
    );

    setResult(filtered);
  }, [search, surah]);

  if (loading) return <p>Memuat data...</p>;

  return (
    <div className="search-page">
      <h2>Cari Surah</h2>

      <input
        type="text"
        placeholder="Ketik nama surah..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            saveHistory(search);
          }
        }}
        className="search-input"
      />

      {/* HISTORI */}
      {history.length > 0 && search === "" && (
        <div className="search-history">
          <h4>Histori Pencarian</h4>
          {history.map((item, index) => (
            <div key={index} className="history-item">
              <span onClick={() => setSearch(item)} className="history-text">
                {item}
              </span>
              <button
                className="history-delete"
                onClick={() => removeHistory(item)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* HASIL */}
      <div className="search-result">
        {result.map((item) => (
          <div
            key={item.number}
            className="result-card"
            onClick={() => {
              saveHistory(search);
              onSelectSurah(item.number);
            }}
          >
            <h3>{item.name.transliteration.id}</h3>
            <p>{item.name.short}</p>
            <small>{item.numberOfVerses} ayat</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchSurah;
