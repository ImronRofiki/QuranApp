import { useEffect, useState } from "react";

function QiblaDirection() {
  const [direction, setDirection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation tidak didukung browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        const kaabaLat = 21.4225;
        const kaabaLng = 39.8262;

        const qibla = calculateQiblaDirection(
          latitude,
          longitude,
          kaabaLat,
          kaabaLng,
        );

        setDirection(qibla.toFixed(2));
        setLoading(false);
      },
      (error) => {
        console.error(error);
        setLoading(false);
      },
    );
  }, []);

  const calculateQiblaDirection = (lat1, lon1, lat2, lon2) => {
    const toRadians = (deg) => (deg * Math.PI) / 180;
    const toDegrees = (rad) => (rad * 180) / Math.PI;

    const φ1 = toRadians(lat1);
    const φ2 = toRadians(lat2);
    const Δλ = toRadians(lon2 - lon1);

    const y = Math.sin(Δλ) * Math.cos(φ2);
    const x =
      Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);

    const θ = Math.atan2(y, x);
    return (toDegrees(θ) + 360) % 360;
  };

  return (
    <div className="qibla-container">
      <h2>Arah Kiblat</h2>

      {loading && <p>Menghitung arah kiblat...</p>}

      {!loading && direction && (
        <>
          <div className="compass">
            <div
              className="arrow"
              style={{ transform: `rotate(${direction}deg)` }}
            >
              ▲
            </div>
          </div>

          <p className="degree-text">{direction}° dari Utara</p>
        </>
      )}
    </div>
  );
}

export default QiblaDirection;
