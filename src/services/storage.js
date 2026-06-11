import { DENUNCIAS_DEFAULT } from "../data/dados";

const KEY = "fiscaliza_denuncias";

export function getDenuncias() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : DENUNCIAS_DEFAULT;
  } catch {
    return DENUNCIAS_DEFAULT;
  }
}

export function saveDenuncias(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}
