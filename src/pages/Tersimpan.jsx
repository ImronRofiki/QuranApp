import { useEffect, useState } from "react";
import Swal from "sweetalert2";

function Tersimpan({ setPage, setSelectedSurah }) {
  const [savedReads, setSavedReads] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [isBatchMode, setIsBatchMode] = useState(false);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("savedReads")) || [];
    setSavedReads(data);
  }, []);

  const handleContinue = (nomor, namaSurah) => {
    setSelectedSurah(nomor);
    setPage("detail");

    // Optional: Show success message
    Swal.fire({
      icon: "success",
      title: `Membuka ${namaSurah}`,
      text: "Selamat membaca!",
      timer: 1500,
      showConfirmButton: false,
      background: "rgba(2, 44, 34, 0.95)",
      color: "#fff",
    });
  };

  const handleDelete = async (index, namaSurah) => {
    const result = await Swal.fire({
      title: "Hapus Bacaan?",
      html: `Apakah Anda yakin ingin menghapus <b>${namaSurah}</b>?`,
      text: "Data yang dihapus tidak bisa dikembalikan",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#064e3b",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      background: "rgba(2, 44, 34, 0.95)",
      color: "#fff",
    });

    if (result.isConfirmed) {
      const updated = [...savedReads];
      updated.splice(index, 1);

      setSavedReads(updated);
      localStorage.setItem("savedReads", JSON.stringify(updated));

      // Hapus dari selected items jika ada
      if (selectedItems.includes(index)) {
        setSelectedItems(selectedItems.filter((item) => item !== index));
      }

      Swal.fire({
        icon: "success",
        title: "Terhapus!",
        text: "Bacaan berhasil dihapus",
        confirmButtonColor: "#064e3b",
        background: "rgba(2, 44, 34, 0.95)",
        color: "#fff",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  const handleDeleteAll = async () => {
    if (savedReads.length === 0) return;

    const result = await Swal.fire({
      title: "Hapus Semua Bacaan?",
      text: `${savedReads.length} bacaan akan dihapus permanen`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#064e3b",
      confirmButtonText: "Ya, Hapus Semua",
      cancelButtonText: "Batal",
      background: "rgba(2, 44, 34, 0.95)",
      color: "#fff",
    });

    if (result.isConfirmed) {
      setSavedReads([]);
      setSelectedItems([]);
      setIsBatchMode(false);
      localStorage.removeItem("savedReads");

      Swal.fire({
        icon: "success",
        title: "Semua Terhapus!",
        text: "Semua bacaan berhasil dihapus",
        confirmButtonColor: "#064e3b",
        background: "rgba(2, 44, 34, 0.95)",
        color: "#fff",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  const handleBatchDelete = async () => {
    if (selectedItems.length === 0) return;

    const result = await Swal.fire({
      title: "Hapus Bacaan Terpilih?",
      html: `${selectedItems.length} bacaan akan dihapus permanen`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#064e3b",
      confirmButtonText: "Ya, Hapus",
      cancelButtonText: "Batal",
      background: "rgba(2, 44, 34, 0.95)",
      color: "#fff",
    });

    if (result.isConfirmed) {
      const updated = savedReads.filter(
        (_, index) => !selectedItems.includes(index),
      );

      setSavedReads(updated);
      setSelectedItems([]);
      setIsBatchMode(false);
      localStorage.setItem("savedReads", JSON.stringify(updated));

      Swal.fire({
        icon: "success",
        title: "Terhapus!",
        text: `${selectedItems.length} bacaan berhasil dihapus`,
        confirmButtonColor: "#064e3b",
        background: "rgba(2, 44, 34, 0.95)",
        color: "#fff",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  const toggleSelectItem = (index) => {
    if (selectedItems.includes(index)) {
      setSelectedItems(selectedItems.filter((item) => item !== index));
    } else {
      setSelectedItems([...selectedItems, index]);
    }
  };

  const toggleBatchMode = () => {
    setIsBatchMode(!isBatchMode);
    setSelectedItems([]);
  };

  const selectAll = () => {
    if (selectedItems.length === savedReads.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(savedReads.map((_, index) => index));
    }
  };

  const formatDate = (dateString) => {
    const options = {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  return (
    <div className="tersimpan-container">
      <h2>📌 Bacaan Tersimpan</h2>

      {savedReads.length > 0 && (
        <div className="batch-actions">
          <button
            className={`batch-btn ${isBatchMode ? "active" : ""}`}
            onClick={toggleBatchMode}
          >
            {isBatchMode ? "✕ Batal" : "✓ Pilih"}
          </button>

          {isBatchMode && (
            <>
              <button className="batch-btn select-all" onClick={selectAll}>
                {selectedItems.length === savedReads.length
                  ? "✕ Unselect All"
                  : "✓ Select All"}
              </button>

              <button
                className="batch-btn delete-all"
                onClick={handleBatchDelete}
                disabled={selectedItems.length === 0}
                style={{
                  opacity: selectedItems.length === 0 ? 0.5 : 1,
                  cursor:
                    selectedItems.length === 0 ? "not-allowed" : "pointer",
                }}
              >
                🗑️ Hapus ({selectedItems.length})
              </button>
            </>
          )}

          <button className="batch-btn delete-all" onClick={handleDeleteAll}>
            🗑️ Hapus Semua
          </button>
        </div>
      )}

      {savedReads.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📖</div>
          <p>Belum ada bacaan tersimpan</p>
          <p className="empty-subtitle">
            Mulai baca Al-Qur'an dan simpan ayat favoritmu
          </p>
          <button className="explore-btn" onClick={() => setPage("quran")}>
            ✨ Jelajahi Al-Qur'an Sekarang
          </button>
        </div>
      ) : (
        <div className="saved-grid">
          {savedReads.map((item, index) => (
            <div
              key={index}
              className={`saved-card ${isBatchMode && selectedItems.includes(index) ? "selected" : ""}`}
              onClick={() => isBatchMode && toggleSelectItem(index)}
            >
              {isBatchMode && (
                <div className="selection-indicator">
                  <div
                    className={`checkbox ${selectedItems.includes(index) ? "checked" : ""}`}
                  >
                    {selectedItems.includes(index) && "✓"}
                  </div>
                </div>
              )}

              <div className="saved-header">
                <h3>
                  {item.nama}
                  {item.nomor && (
                    <span className="surah-number">QS. {item.nomor}</span>
                  )}
                </h3>
                {!isBatchMode && (
                  <button
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(index, item.nama);
                    }}
                    title="Hapus bacaan"
                  >
                    ❌
                  </button>
                )}
              </div>

              <div className="saved-content">
                {item.catatan && item.catatan !== "-" && (
                  <p className="saved-note">
                    <span className="label">Catatan:</span> {item.catatan}
                  </p>
                )}

                <p className="saved-time">
                  <span className="label">Disimpan:</span>{" "}
                  {formatDate(item.waktu)}
                </p>

                {item.ayatTerakhir && (
                  <p className="saved-progress">
                    <span className="label">Terakhir baca:</span> Ayat ke-
                    {item.ayatTerakhir}
                  </p>
                )}
              </div>

              {!isBatchMode && (
                <button
                  className="continue-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleContinue(item.nomor, item.nama);
                  }}
                >
                  <span className="btn-icon">▶</span>
                  Lanjutkan Membaca
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {savedReads.length > 0 && (
        <div className="saved-stats">
          <p>
            Total {savedReads.length} bacaan tersimpan
            {selectedItems.length > 0 && ` (${selectedItems.length} dipilih)`}
          </p>
        </div>
      )}
    </div>
  );
}

export default Tersimpan;
