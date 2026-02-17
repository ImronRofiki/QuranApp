import { useState } from "react";
import Swal from "sweetalert2";

const dzikirList = [
  // Dzikir awal
  {
    text: "Alhamdulillah",
    arab: "ٱلْحَمْدُ لِلَّٰهِ",
    latin: "Alhamdulillah",
    arti: "Segala puji bagi Allah",
  },
  {
    text: "Subhanallah",
    arab: "سُبْحَانَ ٱللَّٰهِ",
    latin: "Subhanallah",
    arti: "Maha Suci Allah",
  },
  {
    text: "Astaghfirullahal 'adzim",
    arab: "أَسْتَغْفِرُ ٱللَّٰهَ ٱلْعَظِيمَ",
    latin: "Astaghfirullahal 'adzim",
    arti: "Aku memohon ampun kepada Allah Yang Maha Agung",
  },
  // Dzikir tambahan - Takbir & Tahlil
  {
    text: "Allahu Akbar",
    arab: "ٱللَّٰهُ أَكْبَرُ",
    latin: "Allahu Akbar",
    arti: "Allah Maha Besar",
  },
  {
    text: "La ilaha illallah",
    arab: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    latin: "La ilaha illallah",
    arti: "Tidak ada Tuhan selain Allah",
  },
  // Dzikir Sholawat
  {
    text: "Allahumma sholli 'ala sayyidina Muhammad wa 'ala ali sayyidina Muhammad",
    arab: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ وَعَلَىٰ آلِ سَيِّدِنَا مُحَمَّدٍ",
    latin:
      "Allahumma sholli 'ala sayyidina Muhammad wa 'ala ali sayyidina Muhammad",
    arti: "Ya Allah, limpahkan rahmat kepada junjungan kami Nabi Muhammad dan kepada keluarga junjungan kami Nabi Muhammad",
  },
  // Dzikir Tasbih Lengkap
  {
    text: "Subhanallah wal hamdulillah wa la ilaha illallah wallahu akbar",
    arab: "سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ",
    latin: "Subhanallah wal hamdulillah wa la ilaha illallah wallahu akbar",
    arti: "Maha Suci Allah, segala puji bagi Allah, tidak ada Tuhan selain Allah, Allah Maha Besar",
  },
  {
    text: "Subhanallah wa bihamdihi subhanallahil 'adzim",
    arab: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ سُبْحَانَ ٱللَّٰهِ ٱلْعَظِيمِ",
    latin: "Subhanallah wa bihamdihi subhanallahil 'adzim",
    arti: "Maha Suci Allah dengan segala puji-Nya, Maha Suci Allah Yang Maha Agung",
  },
  // Dzikir La hawla
  {
    text: "La hawla wa la quwwata illa billahil 'aliyyil 'adzim",
    arab: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ ٱلْعَلِيِّ ٱلْعَظِيمِ",
    latin: "La hawla wa la quwwata illa billahil 'aliyyil 'adzim",
    arti: "Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah Yang Maha Tinggi lagi Maha Agung",
  },
  // Dzikir Hasbunallah
  {
    text: "Hasbunallah wa ni'mal wakil ni'mal maula wa ni'man nasir",
    arab: "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ نِعْمَ ٱلْمَوْلَىٰ وَنِعْمَ ٱلنَّصِيرُ",
    latin: "Hasbunallah wa ni'mal wakil ni'mal maula wa ni'man nasir",
    arti: "Cukuplah Allah menjadi penolong kami, dan Allah sebaik-baik pelindung, sebaik-baik penguasa, dan sebaik-baik penolong",
  },
];

function Tasbih() {
  const [count, setCount] = useState(0);
  const [index, setIndex] = useState(0);
  const [showLatin, setShowLatin] = useState(false);

  const nextDzikir = async () => {
    const result = await Swal.fire({
      title: "✨ Dzikir Selesai",
      html: `<b>33x ${dzikirList[index].text}</b><br/>Mau lanjut dzikir berikutnya?`,
      icon: "success",
      showCancelButton: true,
      confirmButtonText: "Lanjut",
      cancelButtonText: "Cukup",
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#6b7280",
    });

    if (result.isConfirmed) {
      setCount(0);
      setIndex((prev) => (prev + 1) % dzikirList.length);
    } else {
      setCount(0);
      setIndex(0);
    }
  };

  const handleAdd = async () => {
    if (count + 1 === 33) {
      await nextDzikir();
    } else {
      setCount((prev) => prev + 1);
    }
  };

  const handleMinus = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  // HAPUS fungsi handleSelectDzikir - tidak boleh pindah manual!

  return (
    <div className="tasbih-page">
      <h2>📿 Tasbih Digital</h2>

      <div className="dzikir-box">
        <p className="dzikir-arab">{dzikirList[index].arab}</p>
        <p className="dzikir-text">{dzikirList[index].text}</p>
        {/* {showLatin && <p className="dzikir-latin">{dzikirList[index].latin}</p>} */}
        <p className="dzikir-arti">{dzikirList[index].arti}</p>
      </div>

      {/* Toggle Latin - di-comment sesuai permintaan */}
      {/* <button
        className="toggle-latin-btn"
        onClick={() => setShowLatin(!showLatin)}
      >
        {showLatin ? "🙈 Sembunyikan Latin" : "👁️ Tampilkan Latin"}
      </button> */}

      {/* TOMBOL UTAMA */}
      <button className="tasbih-button" onClick={handleAdd}>
        {count}
      </button>

      {/* KONTROL */}
      <div className="tasbih-controls">
        <button onClick={handleMinus}>−</button>
        <button onClick={handleReset}>⟳</button>
        <button onClick={handleAdd}>+</button>
      </div>

      {/* INFO JUMLAH DZIKIR */}
      <div className="dzikir-counter-info">
        {index + 1} dari {dzikirList.length} dzikir
      </div>

      {/* LIST DZIKIR - SEKARANG HANYA INDIKATOR, TIDAK BISA DI KLIK */}
      <div className="dzikir-list dzikir-list-static">
        {dzikirList.map((d, i) => (
          <div
            key={i}
            className={`dzikir-item ${i === index ? "active" : ""} ${
              i < index ? "completed" : ""
            }`}
            // HAPUS onClick - tidak bisa pindah!
          >
            <span className="dzikir-item-text">{d.text}</span>
            {i === index && <span className="dzikir-item-badge">▶</span>}
            {i < index && <span className="dzikir-item-check">✓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasbih;
