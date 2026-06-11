import { useState, useEffect, useRef } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import MapaDenuncias from "../components/MapaDenuncias";
import ModalDenuncia from "../components/ModalDenuncia";
import { buscarEnderecoPorCep } from "../services/viacep";
import { geocodificarEndereco } from "../services/geocode";
import { saveDenuncias } from "../services/storage";
import { CHART_COLORS } from "../data/dados";

function statusStyle(status) {
  const s = (status || "").toUpperCase().replace("_", " ");
  if (s === "RESOLVIDO") return { background: "#dcfce7", color: "#166534", borderColor: "#bbf7d0" };
  if (s === "EM ANALISE" || s === "EM REALIZAÇÃO") return { background: "#dbeafe", color: "#1e40af", borderColor: "#93c5fd" };
  return { background: "#fef9c3", color: "#854d0e", borderColor: "#fde68a" };
}

const FORM_VAZIO = { titulo: "", categoria: "", cep: "", bairro: "", cidade: "", estado: "", rua: "", numero: "", descricao: "" };

export default function DenunciasPage({ denuncias, setDenuncias, showToast }) {
  const [form, setForm] = useState(FORM_VAZIO);
  const [loadingCep, setLoadingCep] = useState(false);
  const [exibidos, setExibidos] = useState(5);
  const [selecionada, setSelecionada] = useState(null);

  const grafico = Object.values(
    denuncias.reduce((acc, { categoria }) => {
      const k = categoria || "OUTROS";
      acc[k] = acc[k] || { name: k, value: 0 };
      acc[k].value += 1;
      return acc;
    }, {})
  );

  const handleCep = async (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 5) val = `${val.slice(0, 5)}-${val.slice(5, 8)}`;
    setForm((f) => ({ ...f, cep: val }));
    if (val.replace("-", "").length === 8) {
      setLoadingCep(true);
      const res = await buscarEnderecoPorCep(val);
      setLoadingCep(false);
      if (res) setForm((f) => ({ ...f, rua: res.logradouro || "", bairro: res.bairro || "", cidade: res.localidade || "", estado: res.uf || "" }));
    }
  };

  const enviar = async () => {
    if (!form.titulo || !form.categoria || !form.descricao) {
      alert("Preencha pelo menos: Título, Categoria e Descrição.");
      return;
    }
    const coords = form.bairro || form.cidade
      ? await geocodificarEndereco({ bairro: form.bairro, cidade: form.cidade, estado: form.estado })
      : { lat: -23.55052, lng: -46.633308 };

    const nova = { ...form, id: Date.now(), status: "PENDENTE", data: new Date().toISOString().slice(0, 10), ...coords };
    const novaLista = [nova, ...denuncias];
    setDenuncias(novaLista);
    saveDenuncias(novaLista);
    setForm(FORM_VAZIO);
    setExibidos(5);
    showToast("✅ Denúncia enviada com sucesso!");
  };

  const inp = (id, overrides = {}) => ({
    value: form[id],
    onChange: (e) => setForm((f) => ({ ...f, [id]: e.target.value })),
    style: { width: "100%", padding: ".75rem", border: "1.5px solid #9ca3af", borderRadius: ".5rem", fontSize: ".9rem", fontWeight: 500, color: "#111827", ...overrides },
  });

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh", paddingBottom: "5rem" }}>
      {/* Mapa */}
      <MapaDenuncias denuncias={denuncias} />

      <div style={{ maxWidth: 896, margin: "0 auto", padding: "2rem 1rem", display: "flex", flexDirection: "column", gap: "3rem" }}>
        {/* Gráfico */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "1rem", boxShadow: "0 2px 10px rgba(0,0,0,.08)", border: "1px solid #e5e7eb", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 900, color: "#1e3a8a", textAlign: "center", textTransform: "uppercase", fontStyle: "italic", letterSpacing: -1, marginBottom: "1.5rem" }}>Resumo de Ocorrências</h2>
          {grafico.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={grafico} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {grafico.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,.1)" }} />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p style={{ color: "#9ca3af", fontStyle: "italic", fontWeight: 700, padding: "2rem" }}>Aguardando dados...</p>
          )}
        </div>

        {/* Formulário */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "1rem", boxShadow: "0 2px 10px rgba(0,0,0,.08)", border: "1px solid #e5e7eb" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 900, color: "#1e3a8a", textAlign: "center", textTransform: "uppercase", fontStyle: "italic", letterSpacing: -1, marginBottom: "1.5rem" }}>Nova Denúncia</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Título da Denúncia</label>
              <input placeholder="Ex: Buraco na via, Vazamento de água..." {...inp("titulo")} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Categoria</label>
              <select value={form.categoria} onChange={(e) => setForm((f) => ({ ...f, categoria: e.target.value }))} style={{ width: "100%", padding: ".75rem", border: "1.5px solid #9ca3af", borderRadius: ".5rem", fontSize: ".9rem", fontWeight: 600, background: "white", color: "#111827", cursor: "pointer" }}>
                <option value="">Selecione uma categoria...</option>
                {["SANEAMENTO", "AMBIENTAL", "INFRAESTRUTURA", "PERTURBAÇÃO"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>
                  CEP {loadingCep && <span className="animate-pulse">...</span>}
                </label>
                <input placeholder="00000-000" maxLength={9} value={form.cep} onChange={handleCep} style={{ width: "100%", padding: ".75rem", border: "1.5px solid #9ca3af", borderRadius: ".5rem", fontSize: ".9rem", fontWeight: 500, color: "#111827" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Bairro</label>
                <input readOnly placeholder="Seu bairro" {...inp("bairro", { background: "#f3f4f6", color: "#6b7280", border: "1.5px solid #d1d5db" })} />
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Cidade</label>
                <input readOnly placeholder="Sua cidade" {...inp("cidade", { background: "#f3f4f6", color: "#6b7280", border: "1.5px solid #d1d5db" })} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Estado (UF)</label>
                <input readOnly placeholder="Seu estado" {...inp("estado", { background: "#f3f4f6", color: "#6b7280", border: "1.5px solid #d1d5db" })} />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Número ou Referência</label>
              <input placeholder="Ex: 123 ou Próximo ao mercado" {...inp("numero")} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: ".75rem", fontWeight: 700, color: "#111827", textTransform: "uppercase", marginBottom: ".3rem" }}>Descrição Detalhada</label>
              <textarea rows={3} placeholder="Conte-nos o que está acontecendo..." value={form.descricao} onChange={(e) => setForm((f) => ({ ...f, descricao: e.target.value }))} style={{ width: "100%", padding: ".75rem", border: "1.5px solid #9ca3af", borderRadius: ".5rem", fontSize: ".9rem", fontWeight: 500, color: "#111827", resize: "vertical" }} />
            </div>
            <button onClick={enviar} disabled={loadingCep} style={{ width: "100%", background: "#1d4ed8", color: "white", padding: "1.1rem", border: "none", borderRadius: ".5rem", fontSize: "1.15rem", fontWeight: 900, fontStyle: "italic", letterSpacing: -1, textTransform: "uppercase", cursor: "pointer", boxShadow: "0 4px 16px rgba(29,78,216,.3)", opacity: loadingCep ? .5 : 1 }}>
              {loadingCep ? "Localizando..." : "Enviar Denúncia"}
            </button>
          </div>
        </div>

        {/* Tabela */}
        <div style={{ background: "white", borderRadius: "2.5rem", boxShadow: "0 4px 20px rgba(0,0,0,.08)", border: "1px solid #f3f4f6", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead style={{ background: "#f9fafb", borderBottom: "1px solid #f3f4f6" }}>
              <tr style={{ fontSize: ".65rem", fontWeight: 900, color: "#9ca3af", textTransform: "uppercase", letterSpacing: ".2em" }}>
                <th style={{ padding: "1.25rem 1.5rem" }}>Categoria</th>
                <th style={{ padding: "1.25rem 1.5rem", textAlign: "center" }}>Status</th>
                <th style={{ padding: "1.25rem 1.5rem" }}>Data</th>
                <th style={{ padding: "1.25rem 1.5rem", textAlign: "center" }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {denuncias.slice(0, exibidos).map((d) => {
                const st = statusStyle(d.status);
                return (
                  <tr key={d.id} style={{ borderBottom: "1px solid #f9fafb", fontWeight: 700 }}>
                    <td style={{ padding: "1.25rem 1.5rem", fontSize: ".85rem" }}>{d.categoria || "—"}</td>
                    <td style={{ padding: "1.25rem 1.5rem", textAlign: "center" }}>
                      <span style={{ ...st, padding: ".3rem 1rem", borderRadius: 999, fontSize: ".6rem", fontWeight: 900, border: "1px solid", textTransform: "uppercase", letterSpacing: ".15em" }}>
                        {(d.status || "PENDENTE").replace("_", " ")}
                      </span>
                    </td>
                    <td style={{ padding: "1.25rem 1.5rem", fontSize: ".85rem", color: "#6b7280" }}>
                      {new Date(d.data).toLocaleDateString("pt-BR")}
                    </td>
                    <td style={{ padding: "1.25rem 1.5rem", textAlign: "center" }}>
                      <button onClick={() => setSelecionada(d)} style={{ color: "#2563eb", fontSize: ".78rem", fontWeight: 900, background: "none", border: "none", cursor: "pointer" }}>DETALHES ▶</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {denuncias.length > exibidos && (
            <button onClick={() => setExibidos((p) => p + 5)} style={{ width: "100%", padding: "1.5rem", background: "rgba(249,250,251,.5)", color: "#2563eb", fontWeight: 900, fontSize: ".65rem", textTransform: "uppercase", letterSpacing: ".3em", border: "none", borderTop: "1px solid #f3f4f6", cursor: "pointer" }}>
              VER MAIS (+{denuncias.length - exibidos})
            </button>
          )}
        </div>
      </div>

      {selecionada && <ModalDenuncia denuncia={selecionada} onClose={() => setSelecionada(null)} />}
    </div>
  );
}
