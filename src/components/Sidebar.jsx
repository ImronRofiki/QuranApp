import { useState } from "react";

function Sidebar({ page, setPage }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <aside className="sidebar">
      {/* HEADER (desktop only via CSS) */}
      <div className="sidebar-header">
        <h2>📖 Al-Qur'an</h2>
        <span className="subtitle">Digital Muslim App</span>
      </div>

      <nav className="sidebar-menu">
        {/* MAIN MENU */}
        <button
          className={`menu-item ${page === "beranda" ? "active" : ""}`}
          onClick={() => setPage("beranda")}
        >
          <span className="icon">🏠</span>
          <span>Beranda</span>
        </button>

        <button
          className={`menu-item ${page === "quran" ? "active" : ""}`}
          onClick={() => setPage("quran")}
        >
          <span className="icon">📖</span>
          <span>Al-Qur'an</span>
        </button>

        <button
          className={`menu-item ${page === "cari" ? "active" : ""}`}
          onClick={() => setPage("cari")}
        >
          <span className="icon">🔍</span>
          <span>Cari</span>
        </button>

        <button
          className={`menu-item ${page === "tasbih" ? "active" : ""}`}
          onClick={() => setPage("tasbih")}
        >
          <span className="icon">📿</span>
          <span>Tasbih</span>
        </button>

        {/* MOBILE ONLY - LAINNYA */}
        <button
          className="menu-item more-btn"
          onClick={() => setShowMore(!showMore)}
        >
          <span className="icon">☰</span>
          <span>Lainnya</span>
        </button>

        {/* DROPDOWN MOBILE */}
        {showMore && (
          <div className="mobile-dropdown">
            <button onClick={() => setPage("simpan")}>⭐ Tersimpan</button>
            <button onClick={() => setPage("jadwal")}>🕌 Jadwal Sholat</button>
            <button onClick={() => setPage("kiblat")}>🧭 Arah Kiblat</button>
            <button onClick={() => setPage("quotes")}>💬 Quotes</button>
          </div>
        )}

        {/* DESKTOP EXTRA MENU */}
        <div className="desktop-extra">
          <button
            className={`menu-item ${page === "simpan" ? "active" : ""}`}
            onClick={() => setPage("simpan")}
          >
            <span className="icon">⭐</span>
            <span>Tersimpan</span>
          </button>

          <button
            className={`menu-item ${page === "jadwal" ? "active" : ""}`}
            onClick={() => setPage("jadwal")}
          >
            <span className="icon">🕌</span>
            <span>Jadwal Sholat</span>
          </button>

          <button
            className={`menu-item ${page === "kiblat" ? "active" : ""}`}
            onClick={() => setPage("kiblat")}
          >
            <span className="icon">🧭</span>
            <span>Arah Kiblat</span>
          </button>

          <button
            className={`menu-item ${page === "quotes" ? "active" : ""}`}
            onClick={() => setPage("quotes")}
          >
            <span className="icon">💬</span>
            <span>Quotes</span>
          </button>
        </div>
      </nav>

      <div className="sidebar-footer">
        <a
          href="https://www.instagram.com/imronrofiki/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-link"
        >
          <small>© ChatGPT x ImronRofiki x DeepSeek</small>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
