import React, { useState, useEffect } from "react";
import axios from "axios";
import EarthquakeMap from "./Map";
import MagnitudeChart from "./Chart";
import "./index.css";

const FEEDS = {
  "Past Hour": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson",
  "Past Day": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson",
  "Past Week": "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson",
};

export default function App() {
  const [feedUrl, setFeedUrl] = useState(FEEDS["Past Day"]);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(feedUrl);
      setFeatures(response.data.features || []);
    } catch (err) {
      setError("Failed to load data. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [feedUrl]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌎 Earthquake Visualizer</h1>
        <div className="controls">
          <select value={feedUrl} onChange={(e) => setFeedUrl(e.target.value)}>
            {Object.entries(FEEDS).map(([label, url]) => (
              <option key={label} value={url}>
                {label}
              </option>
            ))}
          </select>
          <button onClick={fetchData}>🔄 Refresh</button>
        </div>
      </header>

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Loading data...</p>}

      <div className="map-section">
        <EarthquakeMap features={features} />
      </div>

      <MagnitudeChart features={features} />
    </div>
  );
}
