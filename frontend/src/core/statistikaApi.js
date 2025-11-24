const API_BASE = "http://localhost:5000";

export const getTopIstorijaPoSredstvu = async (klinika_id) => {
  const res = await fetch(
    `${API_BASE}/statistika/istorija/${klinika_id}/istorija-statistika`
  );
  if (!res.ok) throw new Error("Greška pri dohvaćanju istorija po grupi");
  return await res.json();
};

export const getStatistikaStatusaSredstava = async (klinika_id) => {
  const res = await fetch(
    `${API_BASE}/statistika/status/${klinika_id}/status-statistika`
  );
  if (!res.ok) throw new Error("Greška pri dohvaćanju zahtjeva po grupi");
  return await res.json();
};

export const getTopNabavnaVrijednost = async (klinika_id) => {
  const res = await fetch(
    `${API_BASE}/statistika/top-nabavna/${klinika_id}/nabavna-statistika`
  );
  return await res.json();
};

export const getTopAmortizovanaVrijednost = async (klinika_id) => {
  const res = await fetch(
    `${API_BASE}/statistika/top-amortizovana/${klinika_id}/amortizovana-statistika`
  );
  return await res.json();
};

export const getTopKolicinaSredstva = async (klinika_id) => {
  const res = await fetch(
    `${API_BASE}/statistika/top-kolicina/${klinika_id}/kolicina-statistika`
  );
  if (!res.ok)
    throw new Error(
      "Greška pri dohvaćanju top 20 po amortizovanoj vrijednosti"
    );
  return await res.json();
};
