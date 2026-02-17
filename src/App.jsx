import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import SurahList from "./pages/SurahList";
import SurahDetail from "./pages/SurahDetail";
import SearchSurah from "./pages/SearchSurah";
import Quotes from "./pages/Quotes";
import Tersimpan from "./pages/Tersimpan";
import PrayerTimes from "./pages/PrayerTimes";
import QiblaDirection from "./pages/QiblaDirection";
import Tasbih from "./pages/Tasbih";

function App() {
  const [page, setPage] = useState("beranda");
  const [selectedSurah, setSelectedSurah] = useState(null);

  const handleSelectSurah = (nomor) => {
    setSelectedSurah(nomor);
    setPage("detail");
  };

  return (
    <div className="app-layout">
      <Sidebar page={page} setPage={setPage} />

      <main className="main-content">
        {page === "beranda" && (
          <Home setPage={setPage} setSelectedSurah={setSelectedSurah} />
        )}

        {page === "quran" && <SurahList onSelectSurah={handleSelectSurah} />}

        {/* 🔎 HALAMAN SEARCH */}
        {page === "cari" && <SearchSurah onSelectSurah={handleSelectSurah} />}

        {page === "detail" && (
          <SurahDetail
            nomor={selectedSurah}
            setNomor={setSelectedSurah}
            onBack={() => setPage("quran")}
          />
        )}

        {page === "tasbih" && <Tasbih />}

        {page === "jadwal" && <PrayerTimes />}

        {page === "kiblat" && <QiblaDirection />}

        {page === "quotes" && <Quotes />}

        {page === "simpan" && (
          <Tersimpan setPage={setPage} setSelectedSurah={setSelectedSurah} />
        )}
      </main>
    </div>
  );
}

export default App;
