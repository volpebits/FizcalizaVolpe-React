const BASE_URL = "https://dadosabertos.camara.leg.br/api/v2";

export async function buscarProposicoes({ itens = 150 } = {}) {
  try {
    const [res2025, res2026] = await Promise.all([
      fetch(`${BASE_URL}/proposicoes?ano=2025&itens=${itens}&ordem=DESC&ordenarPor=id`),
      fetch(`${BASE_URL}/proposicoes?ano=2026&itens=${itens}&ordem=DESC&ordenarPor=id`),
    ]);
    const data2025 = await res2025.json();
    const data2026 = await res2026.json();
    return { dados: [...(data2026.dados || []), ...(data2025.dados || [])] };
  } catch {
    return { dados: [] };
  }
}

export async function buscarDetalhesProposicao(id) {
  try {
    const [detRes, autRes] = await Promise.all([
      fetch(`${BASE_URL}/proposicoes/${id}`),
      fetch(`${BASE_URL}/proposicoes/${id}/autores`),
    ]);
    const det = detRes.ok ? await detRes.json() : { dados: {} };
    const aut = autRes.ok ? await autRes.json() : { dados: [] };
    return { detalhes: det.dados || {}, autores: aut.dados || [] };
  } catch {
    return { detalhes: {}, autores: [] };
  }
}
