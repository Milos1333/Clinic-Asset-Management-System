import { Tooltip } from "antd";
import FilterZaKolone from "../../../components/filterZaKolone/FilterZaKolone";
import { FilterFilled } from "@ant-design/icons";

export const osnovnaSredstvaKolone = (sredstva) => [
  {
    title: "RB",
    key: "redniBroj",
    render: (_, __, rowIndex) => (
      <span style={{ color: "blue" }}>{rowIndex + 1}</span>
    ),
    width: 40,
  },
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
    sorter: (a, b) => (a?.id || 0) - (b?.id || 0),
    width: 60,
  },
  {
    title: "Naziv sredstva",
    dataIndex: "naziv",
    key: "naziv",
    ...FilterZaKolone({ placeholder: "Pretraži naziv", dataIndex: "naziv" }),
    width: 200,
  },

  {
    title: "Vrsta",
    dataIndex: "vrsta_osnovnog_sredstva",
    key: "vrsta_osnovnog_sredstva",
    ...FilterZaKolone({
      dataIndex: "vrsta_osnovnog_sredstva",
      options: Array.from(
        new Set(
          sredstva?.map((item) => item?.vrsta_osnovnog_sredstva || "Nepoznato")
        )
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    render: (text) => text || "Nepoznato",
    width: 270,
  },
  {
    title: "Skladište grupa i naziv",
    key: "skladisteGrupaNaziv",
    render: (_, record) =>
      record
        ? `${record.skladiste_grupa || "-"} - ${
            record.skladiste_grupa_naziv || "-"
          }`
        : "-",
    width: 330,
  },
  {
    title: () => (
      <Tooltip title="Ukupna količina (Aktivno + Na popravci)">
        Količina
      </Tooltip>
    ),
    key: "ukupno",
    render: (_, record) =>
      (record?.kolicina || 0) + (record?.kolicina_na_popravci || 0),
    sorter: (a, b) => (a?.kolicina || 0) - (b?.kolicina || 0),
    width: 100,
  },
  {
    title: () => <Tooltip title="Aktivna količina">A</Tooltip>,
    key: "aktivno",
    render: (_, record) => (
      <span style={{ color: "green" }}>{record?.kolicina || 0}</span>
    ),
    width: 50,
  },
  {
    title: () => <Tooltip title="Na popravci">P</Tooltip>,
    key: "naPopravci",
    render: (_, record) => (
      <span style={{ color: "orange" }}>
        {record?.kolicina_na_popravci || 0}
      </span>
    ),
    width: 50,
  },
  {
    title: () => <Tooltip title="Otpisano">O</Tooltip>,
    key: "otpisano",
    render: (_, record) => (
      <span style={{ color: "red" }}>{record?.kolicina_otpisano || 0}</span>
    ),
    width: 50,
  },
  {
    title: "Nabavna vrijednost",
    dataIndex: "nabavna_vrijednost",
    key: "nabavna_vrijednost",
    align: "END",

    sorter: (a, b) =>
      (a?.nabavna_vrijednost || 0) - (b?.nabavna_vrijednost || 0),
    width: 150,
    render: (value) => `${value?.toLocaleString("bs-BA")} KM`,
  },
  {
    title: "Amortizovana vrijednost",
    dataIndex: "amortizovana_vrijednost",
    key: "amortizovana_vrijednost",
    sorter: (a, b) =>
      (a?.amortizovana_vrijednost || 0) - (b?.amortizovana_vrijednost || 0),
    width: 180,
    render: (value) => `${value?.toLocaleString("bs-BA")} KM`,
    align: "end",
  },
  {
    title: "Status",
    key: "status",
    ...FilterZaKolone({
      options: Array.from(
        new Set(sredstva?.map((item) => item?.status || "Nepoznato"))
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) => {
      const prikazStatusa =
        record?.kolicina > 0
          ? "Aktivno"
          : record?.kolicina_na_popravci > 0
          ? "Na popravci"
          : "Otpisano";
      return prikazStatusa === value;
    },
    render: (_, record) => {
      const prikazStatusa =
        record?.kolicina > 0
          ? "Aktivno"
          : record?.kolicina_na_popravci > 0
          ? "Na popravci"
          : "Otpisano";

      const color =
        prikazStatusa === "Aktivno"
          ? "green"
          : prikazStatusa === "Otpisano"
          ? "red"
          : "orange";

      return <span style={{ color }}>{prikazStatusa}</span>;
    },

    width: 120,
    align: "center",
  },
];
