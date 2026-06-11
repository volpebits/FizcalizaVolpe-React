import { DESPESAS, PROJETOS_DESTAQUE } from "../data/dados";
import GraficoBarra from "../components/GraficoBarra";
import GraficoPizza from "../components/GraficoPizza";

export default function HomePage({ setPage, denuncias, projetosTotal }) {
  const total = DESPESAS.reduce((a, b) => a + b.valor, 0);

  function statusStyle(status) {
    const s = (status || "").toUpperCase().replace("_", " ");
    if (s === "RESOLVIDO") return { background: "#dcfce7", color: "#166534", borderColor: "#bbf7d0" };
    if (s === "EM ANALISE") return { background: "#dbeafe", color: "#1e40af", borderColor: "#93c5fd" };
    return { background: "#fef9c3", color: "#854d0e", borderColor: "#fde68a" };
  }

  return (
    <div style={{ background: "#eff6ff", padding: "2.5rem 0", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 1.25rem" }}>

        {/* Cards */}
        <div className="cards-top">
          <div style={{ background: "linear-gradient(135deg,#2563eb,#3b82f6)", color: "white", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 4px 16px rgba(37,99,235,.25)", textAlign: "center" }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: ".5rem" }}>Despesas Públicas</h2>
            <p style={{ fontSize: "1.75rem", fontWeight: 800 }}>R$ {(total * 1_000_000).toLocaleString("pt-BR")}</p>
            <p style={{ color: "#bfdbfe", fontSize: ".8rem", marginTop: ".4rem" }}>Gastos no mês atual</p>
          </div>

          <div style={{ background: "white", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 4px 16px rgba(0,0,0,.07)", textAlign: "center", border: "1px solid #e5e7eb" }}>
            <h2 style={{ color: "#1e3a8a", fontSize: "1rem", fontWeight: 600, marginBottom: ".5rem" }}>Projetos de Lei</h2>
            <div style={{ display: "flex", alignItems: "flex-end", gap: ".5rem", justifyContent: "center" }}>
              <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "#1e40af" }}>{projetosTotal || "—"}</span>
              <span style={{ color: "#6b7280", fontSize: ".8rem", paddingBottom: ".4rem" }}>em andamento</span>
            </div>
            <p style={{ color: "#6b7280", fontSize: ".8rem", marginTop: ".5rem" }}>Acompanhe propostas em votação</p>
          </div>

          <div style={{ background: "linear-gradient(135deg,#f97316,#fb923c)", color: "white", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 4px 16px rgba(249,115,22,.25)", textAlign: "center" }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: ".4rem" }}>Enviar Denúncia</h2>
            <p style={{ color: "#fed7aa", marginBottom: "1rem", fontSize: ".9rem" }}>Faça sua denúncia!</p>
            <button onClick={() => setPage("denuncias")} style={{ background: "white", color: "#ea580c", fontWeight: 700, padding: ".5rem 1.2rem", border: "none", borderRadius: ".6rem", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,.1)" }}>
              Fazer denúncia
            </button>
          </div>
        </div>

        {/* Grid principal */}
        <div className="home-grid">
          {/* Esquerda */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <h2 style={{ color: "#1d4ed8", fontSize: "1.6rem", fontWeight: 800 }}>Visão Geral da Gestão Pública</h2>
            <GraficoBarra dados={DESPESAS} />
            <GraficoPizza dados={DESPESAS} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" }}>
              {[["120","Licitações Recentes"],["85","Obras em Execução"],["45","Contratos Ativos"]].map(([n, l]) => (
                <div key={l} style={{ background: "#bfdbfe", padding: "1rem", borderRadius: ".75rem", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,.06)" }}>
                  <span style={{ fontSize: "1.8rem", fontWeight: 800, color: "#1e3a8a" }}>{n}</span>
                  <p style={{ fontSize: ".75rem", color: "#1e3a8a", marginTop: ".3rem" }}>{l}</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center" }}>
              <button onClick={() => setPage("gestao")} style={{ background: "#1e3a8a", color: "white", padding: ".6rem 1.5rem", border: "none", borderRadius: ".6rem", cursor: "pointer", fontWeight: 600, boxShadow: "0 2px 8px rgba(30,58,138,.2)" }}>
                Ver detalhes
              </button>
            </div>
          </div>

          {/* Direita */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Projetos destaque */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,.07)" }}>
              <h3 style={{ color: "#1d4ed8", fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>Projetos de Lei em Destaque</h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1rem" }}>
                {PROJETOS_DESTAQUE.map((p) => (
                  <li key={p.titulo} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#1e3a8a", fontWeight: 600 }}>{p.titulo}</span>
                    <span style={{ background: p.cor, color: "white", fontSize: ".78rem", padding: ".2rem .6rem", borderRadius: ".3rem" }}>{p.status}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "1.25rem", textAlign: "right" }}>
                <button onClick={() => setPage("projetos")} style={{ color: "#1e3a8a", fontWeight: 700, background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>
                  Ver todos
                </button>
              </div>
            </div>

            {/* Feed denúncias */}
            <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,.07)" }}>
              <h3 style={{ color: "#1d4ed8", fontSize: "1.1rem", fontWeight: 700, marginBottom: ".75rem" }}>Últimas Denúncias</h3>
              {denuncias.length === 0 ? (
                <p style={{ fontSize: ".85rem", color: "#9ca3af", fontStyle: "italic" }}>Nenhuma denúncia ainda.</p>
              ) : (
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".6rem" }}>
                  {denuncias.slice(0, 4).map((d) => {
                    const st = statusStyle(d.status);
                    return (
                      <li key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: ".6rem", borderBottom: "1px solid #f3f4f6" }}>
                        <div>
                          <p style={{ fontSize: ".85rem", fontWeight: 600, color: "#1e3a8a" }}>{d.titulo}</p>
                          <p style={{ fontSize: ".75rem", color: "#6b7280" }}>{d.bairro || "—"}</p>
                        </div>
                        <span style={{ ...st, padding: ".2rem .75rem", borderRadius: 999, fontSize: ".65rem", fontWeight: 900, border: "1px solid", textTransform: "uppercase", letterSpacing: ".1em" }}>
                          {(d.status || "PENDENTE").replace("_", " ")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              <div style={{ marginTop: "1rem", textAlign: "right" }}>
                <button onClick={() => setPage("denuncias")} style={{ color: "#1e3a8a", fontWeight: 700, background: "none", border: "none", cursor: "pointer", fontSize: ".85rem", textDecoration: "underline" }}>
                  Ver todas
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
