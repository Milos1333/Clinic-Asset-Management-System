const API_BASE = "http://localhost:5000";

export const getSkladistaGrupe = async () => {
  const res = await fetch(`${API_BASE}/osnovna-sredstva/skladista-grupe`);
  if (!res.ok) throw new Error("Greška pri učitavanju klinika");
  const data = await res.json();
  return Array.from(
    new Map(data.map((item) => [item.skladiste_grupa, item])).values()
  );
};
