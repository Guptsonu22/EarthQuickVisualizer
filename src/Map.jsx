import React from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function EarthquakeMap({ features }) {
  const getColor = (mag) => {
    if (mag < 2) return "#ffff8d";
    if (mag < 3) return "#ffd700";
    if (mag < 4) return "#ffa500";
    if (mag < 5) return "#ff8c00";
    if (mag < 6) return "#ff4500";
    return "#b30000";
  };

  return (
    <div className="map-container">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {features.map((f) => {
          const [lon, lat, depth] = f.geometry.coordinates;
          const { mag, place, time } = f.properties;
          return (
            <CircleMarker
              key={f.id}
              center={[lat, lon]}
              radius={mag * 2}
              fillOpacity={0.6}
              color={getColor(mag)}
            >
              <Popup>
                <strong>{place}</strong>
                <br />
                Magnitude: {mag}
                <br />
                Depth: {depth} km
                <br />
                Time: {new Date(time).toLocaleString()}
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* Legend */}
      <div className="legend">
        <b>Magnitude</b>
        <div><span style={{ color: "#ffff8d" }}>⬤</span> 0–2</div>
        <div><span style={{ color: "#ffd700" }}>⬤</span> 2–3</div>
        <div><span style={{ color: "#ffa500" }}>⬤</span> 3–4</div>
        <div><span style={{ color: "#ff8c00" }}>⬤</span> 4–5</div>
        <div><span style={{ color: "#ff4500" }}>⬤</span> 5–6</div>
        <div><span style={{ color: "#b30000" }}>⬤</span> 6+</div>
      </div>
    </div>
  );
}
