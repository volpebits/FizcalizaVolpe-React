import { useState, useCallback } from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import GestaoPage from "./pages/GestaoPage";
import ProjetosPage from "./pages/ProjetosPage";
import DenunciasPage from "./pages/DenunciasPage";
import SobrePage from "./pages/SobrePage";
import { getDenuncias } from "./services/storage";

export default function App() {
  const [page, setPage] = useState("home");
  const [denuncias, setDenuncias] = useState(getDenuncias);
  const [projetosTotal, setProjetosTotal] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }, []);

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage setPage={handleSetPage} denuncias={denuncias} projetosTotal={projetosTotal} />;
      case "gestao":
        return <GestaoPage />;
      case "projetos":
        return <ProjetosPage onTotalLoaded={setProjetosTotal} />;
      case "denuncias":
        return <DenunciasPage denuncias={denuncias} setDenuncias={setDenuncias} showToast={showToast} />;
      case "sobre":
        return <SobrePage setPage={handleSetPage} />;
      default:
        return <HomePage setPage={handleSetPage} denuncias={denuncias} projetosTotal={projetosTotal} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header page={page} setPage={handleSetPage} />
      <main style={{ flex: 1 }}>{renderPage()}</main>
      <Footer setPage={handleSetPage} />
      {toast && <Toast message={toast} />}
    </div>
  );
}
