import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CHART_COLORS } from "../data/dados";

export default function GraficoPizza({ dados }) {
  return (
    <div style={{ background: "white", padding: "1.25rem", borderRadius: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,.07)" }}>
      <h3 style={{ fontWeight: 600, marginBottom: ".75rem", color: "#111827" }}>Distribuição Orçamentária</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={dados} dataKey="valor" nameKey="setor" cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={4}>
            {dados.map((_, i) => (
              <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
