import { useState } from "react";
import { DESPESAS } from "../data/dados";
import GraficoBarra from "../components/GraficoBarra";
import GraficoPizza from "../components/GraficoPizza";

export default function GestaoPage() {
  const [filtro, setFiltro] = useState("todos");
  const dados = filtro === "todos" ? DESPESAS : DESPESAS.filter((d) => d.setor === filtro);

  return (
    <div style={{ background: "#f3f4f6", minHeight: "100vh", padding: "3rem 0" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 1.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#111827", marginBottom: "1.5rem" }}>
          Visão Geral da Gestão Pública
        </h1>

        {/* Filtro */}
        <div style={{ background: "white", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 2px 10px rgba(0,0,0,.07)", marginBottom: "1.5rem" }}>
          <label style={{ display: "block", fontSize: ".8rem", color: "#6b7280", marginBottom: ".3rem" }}>Tipo de gasto</label>
          <select
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            style={{ border: "1px solid #d1d5db", borderRadius: ".5rem", padding: ".5rem 1rem", color: "#111827", fontWeight: 600, cursor: "pointer" }}
          >
            <option value="todos">Todos</option>
            {DESPESAS.map((d) => <option key={d.setor} value={d.setor}>{d.setor}</option>)}
          </select>
        </div>

        {/* Gráficos */}
        <div className="gestao-charts">
          <GraficoBarra dados={dados} />
          <GraficoPizza dados={dados} />
        </div>

        {/* Indicadores */}
        <div className="gestao-indicadores" style={{ marginBottom: "1.5rem" }}>
          {[["R$ 2.36 Bi","Total Investido"],["87","Projetos Ativos"],["42","Obras em Execução"],["128","Contratos Ativos"]].map(([v, l]) => (
            <div key={l} style={{ background: "white", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,.07)", textAlign: "center" }}>
              <p style={{ color: "#6b7280", fontSize: ".85rem" }}>{l}</p>
              <p style={{ fontSize: "1.7rem", fontWeight: 800, marginTop: ".25rem" }}>{v}</p>
            </div>
          ))}
        </div>

        {/* Ranking */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,.07)", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>Ranking de Despesas</h2>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".75rem" }}>
            {[...dados].sort((a, b) => b.valor - a.valor).map((d, i) => (
              <li key={d.setor} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: ".75rem", borderBottom: i < dados.length - 1 ? "1px solid #f3f4f6" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: ".75rem" }}>
                  <span style={{ fontSize: ".7rem", fontWeight: 700, color: "#9ca3af", width: "1.25rem" }}>#{i + 1}</span>
                  <span style={{ fontWeight: 500 }}>{d.setor}</span>
                </div>
                <span style={{ fontWeight: 700 }}>R$ {d.valor.toFixed(2)} Mi</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tabela */}
        <div style={{ background: "white", borderRadius: "1rem", padding: "1.5rem", boxShadow: "0 2px 8px rgba(0,0,0,.07)" }}>
          <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "1.25rem" }}>Detalhamento de Despesas</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: ".9rem" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #e5e7eb", color: "#6b7280", textAlign: "left" }}>
                  <th style={{ padding: ".6rem .75rem" }}>Setor</th>
                  <th style={{ padding: ".6rem .75rem" }}>Projeto</th>
                  <th style={{ padding: ".6rem .75rem" }}>Valor</th>
                  <th style={{ padding: ".6rem .75rem" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Saúde","Reforma Hospital Municipal","R$ 45 milhões","Em execução","#dcfce7","#166534"],
                  ["Educação","Construção de Escola Técnica","R$ 28 milhões","Em análise","#fef9c3","#854d0e"],
                  ["Urbanismo","Revitalização de Avenida Principal","R$ 120 milhões","Planejamento","#dbeafe","#1e40af"],
                ].map(([s, p, v, st, bg, cl]) => (
                  <tr key={p} style={{ borderBottom: "1px solid #f3f4f6" }}>
                    <td style={{ padding: ".7rem .75rem", fontWeight: 500 }}>{s}</td>
                    <td style={{ padding: ".7rem .75rem", color: "#374151" }}>{p}</td>
                    <td style={{ padding: ".7rem .75rem", fontWeight: 600 }}>{v}</td>
                    <td style={{ padding: ".7rem .75rem" }}>
                      <span style={{ background: bg, color: cl, padding: ".2rem .6rem", borderRadius: ".3rem", fontSize: ".78rem", fontWeight: 600 }}>{st}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
