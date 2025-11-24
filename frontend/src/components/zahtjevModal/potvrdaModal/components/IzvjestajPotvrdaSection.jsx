import { formatDatum } from "../../../../utils/formaDatum";

const IzvjestajSection = ({ zahtjev }) => {
  if (!zahtjev) return null;

  return (
    <section className="izvještaj-section">
      <h3>Osnovni podaci zahtjeva</h3>
      {[
        { label: "ID Zahtjeva", value: zahtjev.id },
        { label: "ID Sredstva", value: zahtjev.osnovno_sredstvo_id || "-" },
        { label: "Vrsta zahtjeva", value: zahtjev.vrsta_zahtjeva },
        { label: "Naziv sredstva", value: zahtjev.naziv_sredstva },
        { label: "Vrsta sredstva", value: zahtjev.vrsta_osnovnog_sredstva },
        { label: "Količina", value: zahtjev.kolicina },
        {
          label: "Opis",
          value: zahtjev.opis || "-",
          className: "detalji-zahtjev-opis",
        },
        { label: "Pošiljalac", value: zahtjev.posiljalac },
        { label: "Vrijeme kreiranja", value: formatDatum(zahtjev.vrijeme) },
        {
          label: "Status",
          value: <span style={{ color: "green" }}>Aktivan</span>,
        },
      ].map((item, index) => (
        <p key={index} className={item.className || ""}>
          <strong>{item.label}:</strong> {item.value}
        </p>
      ))}
    </section>
  );
};

export default IzvjestajSection;
