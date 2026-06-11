import { EQUIPE } from "../data/dados";

export default function SobrePage({ setPage }) {
  return (
    <div style={{ background: "#eff6ff", padding: "3rem 0", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 1.5rem", display: "flex", flexDirection: "column", gap: "3rem" }}>

        {/* Hero */}
        <div style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)", color: "white", padding: "2.5rem", borderRadius: "1rem", boxShadow: "0 4px 20px rgba(29,78,216,.25)" }}>
          <h1 style={{ fontSize: "2.2rem", fontWeight: 800, marginBottom: "1rem" }}>Sobre o Projeto</h1>
          <p style={{ fontSize: "1.05rem", color: "#bfdbfe", lineHeight: 1.7, maxWidth: 700 }}>
            O <strong>Fiscaliza Volpe</strong> é uma plataforma criada para promover transparência pública e incentivar a participação cidadã. Nosso objetivo é tornar dados públicos mais acessíveis e permitir que qualquer pessoa acompanhe como os recursos estão sendo utilizados, além de registrar problemas da cidade de forma simples.
          </p>
          <p style={{ color: "#bfdbfe", marginTop: "1rem", maxWidth: 700, lineHeight: 1.7 }}>
            Acreditamos que tecnologia pode aproximar a população da gestão pública, criando uma cultura mais forte de fiscalização, responsabilidade e melhoria urbana.
          </p>
        </div>

        {/* Missão */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "1rem", boxShadow: "0 2px 10px rgba(0,0,0,.07)", border: "1px solid #f3f4f6" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1e3a8a", marginBottom: "1rem" }}>Nossa Missão</h2>
          <p style={{ color: "#374151", lineHeight: 1.7 }}>Facilitar o acesso à informação pública e incentivar a participação da sociedade no acompanhamento da gestão municipal. A plataforma reúne dados de despesas públicas, projetos de lei e denúncias urbanas em um ambiente simples e visual.</p>
          <p style={{ color: "#374151", marginTop: ".75rem", lineHeight: 1.7 }}>Com isso, buscamos contribuir para cidades mais transparentes, eficientes e participativas.</p>
        </div>

        {/* Funcionalidades */}
        <div>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#1e3a8a", marginBottom: "1.25rem" }}>O que você pode fazer</h2>
          <div className="func-grid">
            {[
              ["📊", "Acompanhar despesas públicas", "Visualize como os recursos públicos estão sendo utilizados através de gráficos e indicadores organizados por setor."],
              ["📜", "Consultar projetos de lei", "Acompanhe propostas legislativas e iniciativas que podem impactar diretamente a cidade."],
              ["📍", "Registrar denúncias", "Informe problemas urbanos como buracos na via, iluminação pública quebrada, lixo acumulado ou outros problemas da cidade."],
            ].map(([icon, titulo, desc]) => (
              <div key={titulo} style={{ background: "white", padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 2px 10px rgba(0,0,0,.07)", border: "1px solid #f3f4f6" }}>
                <h3 style={{ fontWeight: 600, color: "#1e40af", marginBottom: ".5rem" }}>{icon} {titulo}</h3>
                <p style={{ color: "#6b7280", fontSize: ".85rem", lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Estatísticas */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {[["2026","Ano de criação"],["5","Desenvolvedores"],["1 missão","Promover transparência"]].map(([n, l]) => (
            <div key={l} style={{ background: "#bfdbfe", padding: "1.5rem", borderRadius: "1rem", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,.07)" }}>
              <span style={{ fontSize: "2.5rem", fontWeight: 800, color: "#1e3a8a" }}>{n}</span>
              <p style={{ color: "#1e3a8a", marginTop: ".5rem" }}>{l}</p>
            </div>
          ))}
        </div>

        {/* Equipe */}
        <div>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#1e3a8a", marginBottom: "1.25rem" }}>Nossa Equipe</h2>
          <div className="equipe-grid">
            {EQUIPE.map((m, i) => (
              <div key={i} style={{ background: "white", padding: "1.5rem", borderRadius: "1rem", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,.07)", border: "1px solid #f3f4f6" }}>
                <div style={{ width: "3rem", height: "3rem", borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", color: "white", fontSize: "1.25rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto .75rem" }}>
                  {m.nome[0]}
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#1e3a8a" }}>{m.nome}</h3>
                <p style={{ color: "#2563eb", fontSize: ".8rem", marginTop: ".25rem" }}>{m.cargo}</p>
                <p style={{ color: "#6b7280", fontSize: ".8rem", marginTop: ".5rem" }}>{m.idade} anos</p>
                <p style={{ color: "#6b7280", fontSize: ".8rem" }}>📍 {m.local}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ background: "linear-gradient(135deg,#1d4ed8,#3b82f6)", color: "white", padding: "2rem", borderRadius: "1rem", textAlign: "center", boxShadow: "0 4px 20px rgba(29,78,216,.25)" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: ".75rem" }}>Quer contribuir com o projeto?</h2>
          <p style={{ color: "#bfdbfe", marginBottom: "1rem" }}>Sugestões, ideias e melhorias são sempre bem-vindas.</p>
          <button onClick={() => setPage("denuncias")} style={{ background: "white", color: "#1d4ed8", padding: ".75rem 1.5rem", border: "none", borderRadius: ".6rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,.15)" }}>
            Participar da plataforma
          </button>
        </div>
      </div>
    </div>
  );
}
