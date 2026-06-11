import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function GraficoBarra({ dados }) {
  return (
    <div style={{ background: "white", padding: "1.25rem", borderRadius: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,.07)" }}>
      <h3 style={{ fontWeight: 600, marginBottom: ".75rem", color: "#111827" }}>Despesas por Setor</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={dados}>
          <XAxis dataKey="setor" interval={0} angle={-20} textAnchor="end" height={65} tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip formatter={(v) => [`R$ ${v} Mi`, "Valor"]} />
          <Bar dataKey="valor" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
