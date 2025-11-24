const API_BASE = "http://localhost:5000";

export const getZahtjeviPoGrupi = async (grupaId) => {
  const res = await fetch(`${API_BASE}/zahtjevi/grupa/${grupaId}`);
  if (!res.ok) throw new Error("Greška pri učitavanju zahtjeva");
  return await res.json();
};

export const kreirajZahtjev = async (objekat) => {
  const res = await fetch(`${API_BASE}/zahtjevi`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(objekat),
  });
  if (!res.ok) throw new Error("Greška pri slanju zahtjeva");
  return await res.json();
};

export const promijeniStatusZahtjeva = async (id, status) => {
  const res = await fetch(`${API_BASE}/zahtjevi/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Greška pri promjeni statusa zahtjeva");
  if (res.status === 204) return null;
  return await res.json();
};

export const azurirajZahtjev = async (id, updatedFields) => {
  const res = await fetch(`${API_BASE}/zahtjevi/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedFields),
  });
  if (!res.ok) throw new Error("Greška pri ažuriranju zahtjeva");
  return await res.json();
};
