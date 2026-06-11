function statusStyle(status) {
  const s = (status || "").toUpperCase().replace("_", " ");
  if (s === "RESOLVIDO") return { background: "#dcfce7", color: "#166534", borderColor: "#bbf7d0" };
  if (s === "EM ANALISE" || s === "EM REALIZAÇÃO") return { background: "#dbeafe", color: "#1e40af", borderColor: "#93c5fd" };
  return { background: "#fef9c3", color: "#854d0e", borderColor: "#fde68a" };
}

export default function ModalDenuncia({ denuncia, onClose }) {
  if (!denuncia) return null;
  const st = statusStyle(denuncia.status);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: "2.5rem", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <h3 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#1e3a8a", fontStyle: "italic", textTransform: "uppercase", letterSpacing: -1 }}>
            {denuncia.titulo || "DETALHES"}
          </h3>
          <button onClick={onClose} style={{ color: "#9ca3af", background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ padding: "2.5rem", display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div style={{ display: "flex", gap: "2rem" }}>
            <div>
              <span style={{ fontSize: ".65rem", fontWeight: 900, color: "#3b82f6", textTransform: "uppercase", letterSpacing: ".1em", display: "block" }}>Categoria</span>
              <p style={{ fontSize: "1.2rem", fontWeight: 900 }}>{denuncia.categoria}</p>
            </div>
            <div>
              <span style={{ fontSize: ".65rem", fontWeight: 900, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".1em", display: "block" }}>Situação</span>
              <span style={{ ...st, padding: ".3rem .75rem", borderRadius: 999, fontSize: ".65rem", fontWeight: 900, border: "1px solid", textTransform: "uppercase", letterSpacing: ".1em", display: "inline-block" }}>
                {(denuncia.status || "PENDENTE").replace("_", " ")}
              </span>
            </div>
          </div>
          <div style={{ background: "#f9fafb", padding: "2rem", borderRadius: "1.5rem", border: "1px solid #f3f4f6", fontStyle: "italic", fontWeight: 700 }}>
            {denuncia.descricao}
          </div>
          <div style={{ paddingTop: "1.5rem", borderTop: "1px solid #f3f4f6" }}>
            <span style={{ fontSize: ".65rem", fontWeight: 900, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".1em", display: "block", marginBottom: ".75rem" }}>Localização</span>
            <p style={{ fontWeight: 900, color: "#111827", fontSize: "1.15rem" }}>{denuncia.bairro || "—"} — {denuncia.cidade || ""}/{denuncia.estado || ""}</p>
            <p style={{ color: "#6b7280", fontWeight: 700, marginTop: ".25rem", fontSize: ".9rem" }}>{denuncia.rua || "Não informada"}, {denuncia.numero}</p>
          </div>
        </div>
        <div style={{ padding: "2rem" }}>
          <button onClick={onClose} style={{ width: "100%", background: "#1d4ed8", color: "white", padding: "1rem", border: "none", borderRadius: "1rem", fontWeight: 900, fontSize: ".75rem", textTransform: "uppercase", letterSpacing: ".15em", cursor: "pointer", boxShadow: "0 4px 16px rgba(29,78,216,.25)" }}>
            FECHAR DETALHES
          </button>
        </div>
      </div>
    </div>
  );
}
