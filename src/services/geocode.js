export async function geocodificarEndereco({ bairro, cidade, estado }) {
  try {
    const q = encodeURIComponent(`${bairro}, ${cidade}, ${estado}, Brasil`);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`
    );
    const data = await res.json();
    if (data.length > 0) {
      return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    }
  } catch {}
  // Fallback: centro de SP
  return { lat: -23.55052, lng: -46.633308 };
}
