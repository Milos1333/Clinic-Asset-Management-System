import { formatDatum } from "../../../utils/formaDatum";

export const kreirajSekcije = (record, statusBoje) => {
  if (!record) return [];

  return [
    {
      naslov: "Osnovni podaci sredstva",
      polja: [
        { label: "ID sredstva", value: record.sredstvo_id },
        { label: "Naziv sredstva", value: record.komentar || "-" },
        { label: "Količina", value: record.kolicina || 1 },
      ],
    },
    {
      naslov: "Promjene statusa",
      polja: [
        { label: "Radnja", value: record.radnja || "-" },
        {
          label: "Stari status",
          value: record.stari_status || "-",
          color: statusBoje[record.stari_status],
        },
        {
          label: "Novi status",
          value: record.novi_status || "-",
          color: statusBoje[record.novi_status],
        },
      ],
    },
    {
      naslov: "Dodatne informacije",
      polja: [
        {
          label: "Datum promjene",
          value: record.datum
            ? formatDatum(record.datum)
            : formatDatum(new Date()),
        },
        { label: "Osoba", value: record.posiljalac || "Admin" },
      ],
    },
  ];
};
