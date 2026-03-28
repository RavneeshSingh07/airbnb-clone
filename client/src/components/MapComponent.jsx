import React, { useState, useMemo, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import axios from "axios";
import { Link } from "react-router-dom";

// Stores real Leaflet map instance in a ref
function MapCapture({ mapRef }) {
  const map = useMap();
  useEffect(() => { mapRef.current = map; }, [map, mapRef]);
  return null;
}

export default function MapComponent({ properties, hoveredPropertyId, setHoveredPropertyId, universalSearch }) {
  const leafletMap = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const validProperties = useMemo(() =>
    properties.filter(p => typeof p.lat === "number" && typeof p.lng === "number"),
    [properties]
  );

  // Sync with Universal Search from Navbar
  useEffect(() => {
    if (universalSearch && universalSearch.length > 1) {
        const fetchLocation = async () => {
            try {
                const res = await fetch(
                    `https://photon.komoot.io/api/?q=${encodeURIComponent(universalSearch)}&limit=1`,
                    { credentials: "omit" }
                );
                const data = await res.json();
                if (data.features?.length > 0) {
                    const [lng, lat] = data.features[0].geometry.coordinates;
                    leafletMap.current?.flyTo([lat, lng], 10, { duration: 2 });
                }
            } catch (e) {
                console.error("Universal search flyTo error:", e);
            }
        };
        fetchLocation();
    }
  }, [universalSearch]);

  // Search using Photon (free, no API key, works in browser)
  // Using native fetch() with credentials:'omit' to avoid CORS issues from global axios config
  const handleSearch = async (q) => {
    setSearchQuery(q);
    if (q.length < 2) { setSuggestions([]); return; }
    try {
      const res = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=5&lang=en`,
        { credentials: "omit" }
      );
      const data = await res.json();
      setSuggestions(data?.features || []);
    } catch (e) {
      console.error("Search error:", e);
      setSuggestions([]);
    }
  };

  // When user picks a suggestion — just zoom the map there
  const pickLocation = (feature) => {
    const [lng, lat] = feature.geometry.coordinates;
    if (leafletMap.current) {
      leafletMap.current.setView([lat, lng], 11);
    }
    setSearchQuery(feature.properties.name || "");
    setSuggestions([]);
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: "1rem" }}>

      {/* Search Bar */}
      <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", zIndex: 1000, width: "90%", maxWidth: 360 }}>
        <input
          type="text"
          value={searchQuery}
          onChange={e => handleSearch(e.target.value)}
          placeholder="Search a city or place..."
          style={{ width: "100%", padding: "11px 18px", borderRadius: 9999, border: "none", outline: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.18)", fontSize: 14, boxSizing: "border-box" }}
        />
        {suggestions.length > 0 && (
          <div style={{ position: "absolute", top: 50, left: 0, right: 0, background: "#fff", borderRadius: 12, boxShadow: "0 8px 24px rgba(0,0,0,0.15)", overflow: "hidden", maxHeight: 220, overflowY: "auto", zIndex: 1001 }}>
            {suggestions.map((f, i) => (
              <div key={i}
                onMouseDown={() => pickLocation(f)}
                style={{ padding: "11px 16px", cursor: "pointer", borderBottom: "1px solid #f0f0f0", fontSize: 13 }}
                onMouseEnter={e => e.currentTarget.style.background = "#f7f7f7"}
                onMouseLeave={e => e.currentTarget.style.background = "#fff"}
              >
                <strong>{f.properties.name}</strong>
                <span style={{ color: "#999", marginLeft: 6, fontSize: 11 }}>
                  {[f.properties.city, f.properties.state, f.properties.country].filter(Boolean).join(", ")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Map */}
      <MapContainer
        center={[20, 0]} zoom={2} minZoom={2}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
        zoomControl={false}
      >
        <MapCapture mapRef={leafletMap} />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
        />

        {validProperties.map(prop => {
          const isActive = hoveredPropertyId === prop._id || selectedProperty?._id === prop._id;
          const price = `₹${prop.price?.toLocaleString("en-IN") || 0}`;
          const icon = L.divIcon({
            html: `<div style="padding:5px 11px;border-radius:9999px;font-weight:700;font-size:13px;white-space:nowrap;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,0.15);background:${isActive ? "#000" : "#fff"};color:${isActive ? "#fff" : "#000"};border:2px solid ${isActive ? "#000" : "transparent"}">${price}</div>`,
            className: "",
            iconSize: [null, null],
            iconAnchor: [0, 0],
          });
          return (
            <Marker key={prop._id} position={[prop.lat, prop.lng]} icon={icon}
              eventHandlers={{
                click: () => { setSelectedProperty(prop); setHoveredPropertyId?.(prop._id); leafletMap.current?.setView([prop.lat, prop.lng], 12); },
                mouseover: () => setHoveredPropertyId?.(prop._id),
                mouseout: () => setHoveredPropertyId?.(null),
              }}
            />
          );
        })}

        {selectedProperty && (
          <Popup position={[selectedProperty.lat, selectedProperty.lng]} onClose={() => setSelectedProperty(null)} closeButton={false}>
            <div style={{ width: 220, borderRadius: 10, overflow: "hidden" }}>
              <div style={{ height: 130, background: "#e5e7eb", overflow: "hidden" }}>
                {selectedProperty.photos?.[0] && (
                  <img src={selectedProperty.photos[0].startsWith('http') ? selectedProperty.photos[0] : `http://localhost:5002/uploads/${selectedProperty.photos[0]}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.currentTarget.style.display = "none"} alt="" />
                )}
              </div>
              <div style={{ padding: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#111", marginBottom: 3 }}>{selectedProperty.title}</div>
                <div style={{ color: "#666", fontSize: 12, marginBottom: 8 }}>₹{selectedProperty.price?.toLocaleString("en-IN")} / night</div>
                <Link to={`/property/${selectedProperty._id}`} style={{ display: "block", textAlign: "center", background: "#000", color: "#fff", borderRadius: 7, padding: "7px 0", fontSize: 12, fontWeight: 600, textDecoration: "none" }}>View Details</Link>
              </div>
            </div>
          </Popup>
        )}
      </MapContainer>

      <style>{`
        .leaflet-container { background: #aad3df !important; }
        .leaflet-popup-content-wrapper { padding: 0 !important; border-radius: 10px !important; overflow: hidden !important; border: 0 !important; box-shadow: 0 6px 20px rgba(0,0,0,0.15) !important; }
        .leaflet-popup-content { margin: 0 !important; }
        .leaflet-popup-tip-container { display: none !important; }
      `}</style>
    </div>
  );
}
