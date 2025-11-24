import { Button } from "antd";
import { formatDatum } from "../../../utils/formaDatum";
import { FilterFilled, PrinterOutlined } from "@ant-design/icons";
import FilterZaKolone from "../../../components/filterZaKolone/FilterZaKolone";
import Istorija from "../Istorija";

export const statusBoje = {
  Aktivno: "#b3ffe6ff",
  Otpisano: "#ffd2d4ff",
  "Na popravci": "#fff1bdff",
  "Nije postojalo": "#e3e3e3ff",
};

export const istorijaKolone = (onOpenModal, istorija) => [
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
    dataIndex: "sredstvo_id",
    key: "sredstvo_id",
    width: 60,
    sorter: (a, b) => a.sredstvo_id.localeCompare(b.sredstvo_id),
  },
  {
    title: "Radnja",
    dataIndex: "radnja",
    key: "radnja",
    width: 180,
    ...FilterZaKolone({
      options: Array.from(
        new Set(istorija?.map((item) => item?.radnja || "Nepoznato"))
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) => record.radnja === value,
  },
  {
    title: "Stari status",
    dataIndex: "stari_status",
    key: "stari_status",
    ...FilterZaKolone({
      options: Array.from(
        new Set(istorija?.map((item) => item?.stari_status || "Nepoznato"))
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) => record.stari_status === value,
    width: 120,
    render: (text) => {
      const color = statusBoje[text] || "#d9d9d9";
      return (
        <Button
          size="small"
          style={{
            backgroundColor: color,
            borderColor: color,
          }}
        >
          {text}
        </Button>
      );
    },
  },
  {
    title: "Novi status",
    dataIndex: "novi_status",
    key: "novi_status",
    width: 120,
    ...FilterZaKolone({
      options: Array.from(
        new Set(istorija?.map((item) => item?.novi_status || "Nepoznato"))
      ),
      icon: FilterFilled,
      allowReset: true,
    }),
    onFilter: (value, record) => record.novi_status === value,
    render: (text) => {
      const color = statusBoje[text] || "#d9d9d9";
      return (
        <Button
          size="small"
          style={{
            backgroundColor: color,
            borderColor: color,
          }}
        >
          {text}
        </Button>
      );
    },
  },
  {
    title: "Naziv sredstva",
    dataIndex: "komentar",
    key: "komentar",
    width: 170,
    ...FilterZaKolone({ placeholder: "Pretraži naziv", dataIndex: "komentar" }),
  },

  {
    title: "Količina",
    dataIndex: "kolicina",
    key: "kolicina",
    width: 80,
    render: (text) => text || 0,
  },
  {
    title: "Datum",
    dataIndex: "datum",
    key: "datum",
    width: 130,
    render: formatDatum,
    sorter: (a, b) => new Date(a.datum) - new Date(b.datum),
  },
  {
    title: "Štampanje",
    key: "akcija",
    width: 50,
    render: (_, record) => (
      <Button
        type="primary"
        className="štampanje-button"
        onClick={() => onOpenModal(record)}
      >
        <PrinterOutlined style={{ color: "#fff" }} />
      </Button>
    ),
  },
];
