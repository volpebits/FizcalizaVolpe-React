import { useState, useEffect } from "react";
import { buscarProposicoes, buscarDetalhesProposicao } from "../services/camaraApi";

function corStatus(st) {
  const s = (st || "").toLowerCase();
  if (s.includes("aprovad")) return { background: "#dcfce7", color: "#166534", borderColor: "#bbf7d0" };
  if (s.includes("rejeitad")) return { background: "#fee2e2", color: "#991b1b", borderColor: "#fca5a5" };
  if (s.includes("votaç")) return { background: "#ffedd5", color: "#9a3412", borderColor: "#fdba74" };
  if (s.includes("análise") || s.includes("tramitaç")) return { background: "#dbeafe", color: "#1e40af", borderColor: "#93c5fd" };
  return { background: "#f3f4f6", color: "#4b5563", borderColor: "#d1d5db" };
}

function ModalProjeto({ projeto, onClose }) {
  const [detalhe, setDetalhe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarDetalhesProposicao(projeto.id)
      .then(setDetalhe)
      .finally(() => setLoading(false));
  }, [projeto.id]);

  const st = detalhe?.detalhes?.statusProposicao?.descricaoSituacao || "EM TRAMITAÇÃO";
  const stStyle = corStatus(st);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div style={{ background: "white", borderRadius: "1rem", maxWidth: "36rem", width: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 25px 60px rgba(0,0,0,.18)" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: "1.5rem", borderBottom: "1px solid #f3f4f6", display: "flex", justifyContent: "space-between", alignItems: "flex-start", background: "#f9fafb", borderRadius: "1rem 1rem 0 0" }}>
          <div style={{ paddingRight: "1rem" }}>
            <span style={{ fontSize: ".65rem", fontWeight: 700, color: "#2563eb", textTransform: "uppercase", letterSpacing: ".1em", display: "block" }}>{projeto.tipo}</span>
            <h2 style={{ fontSize: ".95rem", fontWeight: 700, color: "#111827", lineHeight: 1.4, marginTop: ".15rem" }}>{projeto.titulo}</h2>
          </div>
          <button onClick={onClose} style={{ color: "#9ca3af", background: "none", border: "none", fontSize: "1.3rem", cursor: "pointer", flexShrink: 0 }}>✕</button>
        </div>
        <div style={{ padding: "1.5rem" }}>
          {loading ? (
            <p style={{ textAlign: "center", padding: "3rem 0", fontSize: ".75rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" }} className="animate-pulse">
              <span className="spinner" /> Carregando...
            </p>
          ) : detalhe ? (
            <>
              <span style={{ ...stStyle, padding: ".3rem .75rem", borderRadius: ".3rem", fontSize: ".65rem", fontWeight: 700, border: "1px solid", textTransform: "uppercase", display: "inline-block", marginBottom: "1rem" }}>{st}</span>
              <div style={{ background: "#f9fafb", padding: "1rem", borderRadius: ".6rem", border: "1px solid #f3f4f6", fontSize: ".8rem", lineHeight: 1.6, color: "#374151", fontWeight: 500, marginBottom: "1rem" }}>
                <strong>Ementa:</strong> {detalhe.detalhes.ementa || "Não disponível"}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", fontSize: ".78rem", fontWeight: 700 }}>
                <div>
                  <p style={{ color: "#9ca3af", fontSize: ".65rem", textTransform: "uppercase", letterSpacing: ".1em" }}>Autor</p>
                  <p style={{ color: "#111827", marginTop: ".2rem" }}>{detalhe.autores[0]?.nome || "—"}</p>
                </div>
                <div>
                  <p style={{ color: "#9ca3af", fontSize: ".65rem", textTransform: "uppercase", letterSpacing: ".1em" }}>Ano</p>
                  <p style={{ color: "#111827", marginTop: ".2rem" }}>{detalhe.detalhes.ano || "—"}</p>
                </div>
              </div>
            </>
          ) : (
            <p style={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontSize: ".8rem" }}>Detalhes não disponíveis no momento.</p>
          )}
        </div>
        <div style={{ padding: "1rem", borderTop: "1px solid #f3f4f6", background: "#f9fafb", borderRadius: "0 0 1rem 1rem", textAlign: "right" }}>
          <button onClick={onClose} style={{ background: "#2563eb", color: "white", padding: ".5rem 1.5rem", border: "none", borderRadius: ".5rem", fontWeight: 700, fontSize: ".75rem", cursor: "pointer" }}>FECHAR</button>
        </div>
      </div>
    </div>
  );
}

const POR_PAG = 10;

export default function ProjetosPage({ onTotalLoaded }) {
  const [projetos, setProjetos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");
  const [ano, setAno] = useState("TODOS");
  const [pagina, setPagina] = useState(1);
  const [selecionado, setSelecionado] = useState(null);

  useEffect(() => {
    buscarProposicoes({ itens: 150 }).then(({ dados }) => {
      const mapeados = dados.map((p) => ({
        id: p.id,
        titulo: p.ementa || p.siglaTipo || "—",
        tipo: `${p.siglaTipo} ${p.numero}/${p.ano}`,
        status: p.statusProposicao?.descricaoSituacao || "Em tramitação",
        ano: p.ano,
      }));
      setProjetos(mapeados);
      if (onTotalLoaded) onTotalLoaded(mapeados.length);
    }).finally(() => setLoading(false));
  }, [onTotalLoaded]);

  const filtrados = projetos.filter((p) => {
    const okB = p.titulo.toLowerCase().includes(busca.toLowerCase()) || p.tipo.toLowerCase().includes(busca.toLowerCase());
    const okA = ano === "TODOS" || String(p.ano) === ano;
    return okB && okA;
  });

  const total = Math.ceil(filtrados.length / POR_PAG);
  const slice = filtrados.slice((pagina - 1) * POR_PAG, pagina * POR_PAG);

  let pStart = Math.max(pagina - 2, 1);
  let pEnd = Math.min(pStart + 4, total);
  if (pEnd - pStart < 4) pStart = Math.max(pEnd - 4, 1);
  const paginas = Array.from({ length: pEnd - pStart + 1 }, (_, i) => pStart + i);

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh", padding: "1.5rem 1rem" }}>
      {selecionado && <ModalProjeto projeto={selecionado} onClose={() => setSelecionado(null)} />}

      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#111827", fontStyle: "italic", textTransform: "uppercase", letterSpacing: "-.5px", marginBottom: "1rem" }}>
          Projetos de Lei
        </h1>

        {/* Resumo */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: ".75rem", marginBottom: "1rem" }}>
          <div style={{ background: "white", padding: "1rem", borderRadius: ".6rem", border: "1px solid #e5e7eb", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,.05)" }}>
            <p style={{ fontSize: ".65rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".1em" }}>Total na Base</p>
            <p style={{ fontSize: "1.3rem", fontWeight: 800 }}>{projetos.length}</p>
          </div>
          <div style={{ background: "white", padding: "1rem", borderRadius: ".6rem", border: "1px solid #e5e7eb", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,.05)" }}>
            <p style={{ fontSize: ".65rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".1em" }}>Filtrados</p>
            <p style={{ fontSize: "1.3rem", fontWeight: 800, color: "#2563eb" }}>{filtrados.length}</p>
          </div>
          <div style={{ background: "white", padding: "1rem", borderRadius: ".6rem", border: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,.05)" }}>
            <p style={{ fontSize: ".9rem", fontWeight: 700, color: "#1e40af", fontStyle: "italic", textTransform: "uppercase" }}>Câmara Federal</p>
          </div>
        </div>

        {/* Busca */}
        <div style={{ display: "flex", gap: ".5rem", marginBottom: "1rem" }}>
          <input
            placeholder="Buscar por título ou número..."
            value={busca}
            onChange={(e) => { setBusca(e.target.value); setPagina(1); }}
            style={{ flex: 1, background: "white", padding: ".6rem .9rem", borderRadius: ".5rem", border: "1px solid #e5e7eb", fontSize: ".8rem", fontWeight: 500 }}
          />
          <select
            value={ano}
            onChange={(e) => { setAno(e.target.value); setPagina(1); }}
            style={{ background: "white", padding: ".6rem .75rem", borderRadius: ".5rem", border: "1px solid #e5e7eb", fontSize: ".75rem", fontWeight: 700, color: "#6b7280", cursor: "pointer" }}
          >
            <option value="TODOS">TODOS OS ANOS</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
          </select>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", padding: "3rem 0", fontSize: ".75rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase" }} className="animate-pulse">
            <span className="spinner" /> Sincronizando com a Câmara Federal...
          </p>
        ) : (
          <div style={{ background: "white", borderRadius: ".6rem", border: "1px solid #e5e7eb", boxShadow: "0 1px 4px rgba(0,0,0,.05)", overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
              <thead style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                <tr style={{ fontSize: ".65rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".15em" }}>
                  <th style={{ padding: ".75rem", width: "22%", textAlign: "left" }}>ID</th>
                  <th style={{ padding: ".75rem", width: "54%", textAlign: "left" }}>Ementa</th>
                  <th style={{ padding: ".75rem", width: "24%", textAlign: "center" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((p) => {
                  const st = corStatus(p.status);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => setSelecionado(p)}
                      style={{ cursor: "pointer", borderBottom: "1px solid #f3f4f6" }}
                    >
                      <td style={{ padding: ".75rem", fontSize: ".7rem", fontWeight: 700, color: "#2563eb", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.tipo}</td>
                      <td style={{ padding: ".75rem", fontSize: ".7rem", color: "#6b7280", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.titulo}</td>
                      <td style={{ padding: ".75rem", textAlign: "center" }}>
                        <span style={{ ...st, padding: ".2rem .5rem", borderRadius: ".25rem", fontSize: ".6rem", fontWeight: 700, border: "1px solid", textTransform: "uppercase", whiteSpace: "nowrap" }}>{p.status}</span>
                      </td>
                    </tr>
                  );
                })}
                {slice.length === 0 && (
                  <tr><td colSpan={3} style={{ padding: "2rem", textAlign: "center", color: "#9ca3af", fontSize: ".8rem" }}>Nenhum resultado encontrado.</td></tr>
                )}
              </tbody>
            </table>

            {total > 1 && (
              <div style={{ padding: ".75rem", background: "#f9fafb", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e5e7eb" }}>
                <span style={{ fontSize: ".65rem", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".15em" }}>Pág {pagina} / {total}</span>
                <div style={{ display: "flex", gap: ".25rem" }}>
                  <button onClick={() => setPagina(1)} disabled={pagina === 1} style={{ padding: ".3rem .6rem", border: "1px solid #e5e7eb", borderRadius: ".3rem", fontSize: ".7rem", fontWeight: 700, background: "white", cursor: "pointer", opacity: pagina === 1 ? .4 : 1 }}>«</button>
                  {paginas.map((n) => (
                    <button key={n} onClick={() => setPagina(n)} style={{ padding: ".3rem .6rem", borderRadius: ".3rem", fontSize: ".7rem", fontWeight: 700, border: `1px solid ${pagina === n ? "#2563eb" : "#e5e7eb"}`, background: pagina === n ? "#2563eb" : "white", color: pagina === n ? "white" : "#6b7280", cursor: "pointer" }}>{n}</button>
                  ))}
                  <button onClick={() => setPagina(total)} disabled={pagina === total} style={{ padding: ".3rem .6rem", border: "1px solid #e5e7eb", borderRadius: ".3rem", fontSize: ".7rem", fontWeight: 700, background: "white", cursor: "pointer", opacity: pagina === total ? .4 : 1 }}>»</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
