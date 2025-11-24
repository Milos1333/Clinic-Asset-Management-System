const API_BASE = "http://localhost:5000";

export const getOsnovnaSredstvaPoGrupi = async (skladisteGrupa) => {
  const res = await fetch(
    `${API_BASE}/osnovna-sredstva/grupa/${skladisteGrupa}`
  );
  if (!res.ok) throw new Error("Greška pri učitavanju osnovnih sredstava");
  return await res.json();
};

export const promijeniStatusSredstva = async (id, radnja, kolicina) => {
  const res = await fetch(`${API_BASE}/osnovna-sredstva/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ radnja, kolicina }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || "Greška pri promjeni statusa sredstva");
  }

  return await res.json();
};

export const getIstorijaPoSredstvu = async (sredstvoId) => {
  const res = await fetch(`${API_BASE}/istorija/sredstvo/${sredstvoId}`);
  if (!res.ok) throw new Error("Greška pri učitavanju istorije sredstva");
  return await res.json();
};
