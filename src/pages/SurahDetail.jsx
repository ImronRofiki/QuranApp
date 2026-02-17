import { useEffect, useState } from "react";
import Swal from "sweetalert2";

function SurahDetail({ nomor, onBack, setNomor }) {
  const [surah, setSurah] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!nomor) return;

    setLoading(true);

    fetch(`https://api.quran.gading.dev/surah/${nomor}`)
      .then((res) => res.json())
      .then((data) => {
        setSurah(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [nomor]);

  const handleNext = () => {
    if (nomor < 114) {
      setNomor((prev) => Number(prev) + 1);
    }
  };

  const handlePrev = () => {
    if (nomor > 1) {
      setNomor((prev) => Number(prev) - 1);
    }
  };

  const handleSaveLastRead = async () => {
    if (!surah) return;

    const { value: catatan } = await Swal.fire({
      title: "Simpan Bacaan",
      input: "text",
      inputLabel: "Tulis catatan bacaan",
      inputPlaceholder: "Contoh: Ali 'Imran Ayat 10",
      showCancelButton: true,
      confirmButtonText: "Simpan",
      cancelButtonText: "Batal",
      confirmButtonColor: "#064e3b",
    });

    if (!catatan) return;

    const savedData = JSON.parse(localStorage.getItem("savedReads")) || [];

    const newSave = {
      nomor: surah.number,
      nama: surah.name.transliteration.id,
      catatan: catatan,
      waktu: new Date().toLocaleString(),
    };

    savedData.push(newSave);

    localStorage.setItem("savedReads", JSON.stringify(savedData));

    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "Bacaan berhasil disimpan",
      confirmButtonColor: "#064e3b",
    });
  };

  if (loading) return <p>Memuat surah...</p>;
  if (!surah) return <p>Surah tidak ditemukan</p>;

  return (
    <div className="surah-detail">
      <button className="back-btn" onClick={onBack}>
        ← Kembali
      </button>

      <h2>{surah.name.transliteration.id}</h2>

      {surah.verses.map((ayat) => (
        <div key={ayat.number.inSurah} className="ayat-card">
          {/* Tambahin wrapper untuk nomor ayat */}
          <div className="arab-text-wrapper">
            <p className="arab-text">{ayat.text.arab}</p>
            <span className="arab-ayat-number">{ayat.number.inSurah}</span>
          </div>

          <p className="arti">{ayat.translation.id}</p>

          <audio controls>
            <source src={ayat.audio.primary} type="audio/mpeg" />
          </audio>
        </div>
      ))}

      <div className="surah-navigation">
        <button className="nav-btn" onClick={handlePrev} disabled={nomor <= 1}>
          ← Surah Sebelumnya
        </button>

        <button className="save-btn" onClick={handleSaveLastRead}>
          ⭐ Simpan Bacaan Terakhir
        </button>

        <button
          className="nav-btn"
          onClick={handleNext}
          disabled={nomor >= 114}
        >
          Surah Berikutnya →
        </button>
      </div>
    </div>
  );
}

export default SurahDetail;
