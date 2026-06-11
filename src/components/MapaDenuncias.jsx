import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Fix ícones do Leaflet com CRA
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapaDenuncias({ denuncias }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div style={{ height: 320, background: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#64748b" }}>
        Carregando mapa...
      </div>
    );
  }

  const validas = (denuncias || []).filter((d) => typeof d.lat === "number" && typeof d.lng === "number");

  return (
    <MapContainer center={[-23.55052, -46.633308]} zoom={12} style={{ height: 320, width: "100%", zIndex: 0 }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap contributors" />
      {validas.map((d) => (
        <Marker key={d.id} position={[d.lat, d.lng]}>
          <Popup>
            <div style={{ color: "#111827" }}>
              <strong style={{ color: "#1d4ed8", display: "block" }}>{d.categoria}</strong>
              <p style={{ margin: ".3rem 0", fontSize: ".82rem" }}>{d.descricao}</p>
              <p style={{ fontSize: ".75rem", color: "#6b7280", fontWeight: 600 }}>{d.bairro}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
