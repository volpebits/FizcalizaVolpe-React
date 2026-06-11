import { useState } from "react";

const LINKS = [
  ["gestao", "Despesas Públicas"],
  ["projetos", "Projetos de Lei"],
  ["denuncias", "Denúncias"],
  ["sobre", "Sobre"],
];

export default function Header({ page, setPage }) {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        background: "linear-gradient(135deg,#1e40af,#3b82f6,#60a5fa)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 12px rgba(30,64,175,.2)",
      }}
    >
      <div
        style={{
          maxWidth: 1152,
          margin: "0 auto",
          padding: ".9rem 1.25rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button onClick={() => setPage("home")} style={styles.logo}>
          Fiscaliza Volpe
        </button>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "1.5rem" }}>
          {LINKS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => setPage(id)}
              style={{
                ...styles.navBtn,
                color: page === id ? "#fdba74" : "white",
                fontWeight: page === id ? 700 : 500,
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ ...styles.navBtn, fontSize: "1.5rem", display: "none" }}
          className="mobile-menu-btn"
        >
          ☰
        </button>
      </div>

      {open && (
        <div style={{ background: "#1d4ed8", padding: "1rem 1.25rem" }}>
          {LINKS.map(([id, label]) => (
            <button
              key={id}
              onClick={() => { setPage(id); setOpen(false); }}
              style={{ ...styles.navBtn, display: "block", width: "100%", textAlign: "left", padding: ".4rem 0" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

const styles = {
  logo: {
    color: "white",
    fontWeight: 700,
    fontSize: "1.15rem",
    background: "none",
    border: "none",
    cursor: "pointer",
    letterSpacing: "-.5px",
  },
  navBtn: {
    color: "white",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: ".9rem",
    transition: "color .15s",
  },
};
