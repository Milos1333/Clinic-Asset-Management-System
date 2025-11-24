const API_BASE = "http://localhost:5000";

export const getIstorijaPoKlinici = async (grupaId) => {
  const res = await fetch(`${API_BASE}/istorija/grupa/${grupaId}`);
  if (!res.ok) throw new Error("Greška pri dohvaćanju istorije");
  return await res.json();
};
