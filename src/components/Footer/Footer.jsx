const LINKS = [
  ["gestao", "Despesas Públicas"],
  ["projetos", "Projetos de Lei"],
  ["denuncias", "Denúncias"],
  ["sobre", "Sobre"],
];

export default function Footer({ setPage }) {
  return (
    <footer style={{ background: "linear-gradient(135deg,#1e40af,#2563eb,#60a5fa)", color: "white" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "3rem 1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "2.5rem" }}>
        <div>
          <h2 style={{ fontWeight: 700, fontSize: "1.1rem" }}>Fiscaliza Volpe</h2>
          <p style={{ fontSize: ".85rem", marginTop: ".75rem", color: "#bfdbfe", lineHeight: 1.65 }}>
            Plataforma de transparência pública que permite aos cidadãos acompanhar gastos da prefeitura, projetos de lei e realizar denúncias de forma simples e acessível.
          </p>
        </div>
        <div>
          <h3 style={{ fontWeight: 600, marginBottom: ".75rem" }}>Navegação</h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".5rem", fontSize: ".85rem" }}>
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <button onClick={() => setPage(id)} style={{ color: "white", background: "none", border: "none", cursor: "pointer" }}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 style={{ fontWeight: 600, marginBottom: ".75rem" }}>Transparência</h3>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".5rem", fontSize: ".85rem", color: "#bfdbfe" }}>
            <li>Dados atualizados periodicamente</li>
            <li>Projeto acadêmico de fiscalização pública</li>
            <li>contato@fiscalizavolpe.com</li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(147,197,253,.3)" }}>
        <div style={{ maxWidth: 1152, margin: "0 auto", padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: ".5rem", fontSize: ".85rem", color: "#bfdbfe" }}>
          <span>© {new Date().getFullYear()} Fiscaliza Volpe. Todos os direitos reservados.</span>
          <span style={{ fontSize: ".75rem", opacity: .75 }}>Portal de transparência pública</span>
        </div>
      </div>
    </footer>
  );
}
